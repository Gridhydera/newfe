import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/router"
import { apiRequest } from "../../../lib/api"
import { buildApiUrl } from "../../../lib/apiUrl"

export default function Content({ ui }) {
  const router = useRouter()
  const vSup = ui.vendorSupport
  const items = useMemo(
    () => (Array.isArray(vSup?.items) ? vSup.items.filter((it) => it.active !== false && it.status !== "merged") : []),
    [vSup?.items],
  )
  const vendors = useMemo(() => (Array.isArray(vSup?.vendors) ? vSup.vendors : []), [vSup?.vendors])
  const eligibleVendors = useMemo(
    () => vendors.filter((v) => String(v.status || "Active").toLowerCase() !== "blacklisted"),
    [vendors],
  )
  const allQuotes = useMemo(
    () => (Array.isArray(vSup?.activeQuotes) ? vSup.activeQuotes : (Array.isArray(vSup?.allQuotes) ? vSup.allQuotes.filter((q) => !q.superseded) : [])),
    [vSup?.activeQuotes, vSup?.allQuotes],
  )
  const unitById = useMemo(() => new Map((vSup?.masters?.units || []).map((u) => [u.id, u.code || u.name])), [vSup?.masters?.units])
  const catById = useMemo(() => new Map((vSup?.masters?.itemCategories || []).map((c) => [c.id, c.name || c.code])), [vSup?.masters?.itemCategories])
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), [])

  const defaultItemId = useMemo(() => {
    const queryItemId = typeof router.query?.itemId === "string" ? router.query.itemId : ""
    if (queryItemId && items.some((it) => it.id === queryItemId)) return queryItemId
    const counts = allQuotes.reduce((acc, q) => {
      if (q.itemId) acc[q.itemId] = (acc[q.itemId] || 0) + 1
      return acc
    }, {})
    const multi = items.find((it) => (counts[it.id] || 0) >= 2)
    if (multi) return multi.id
    const anyQuoted = items.find((it) => (counts[it.id] || 0) >= 1)
    return anyQuoted?.id || items[0]?.id || ""
  }, [router.query?.itemId, items, allQuotes])

  const [selectedItemId, setSelectedItemId] = useState("")
  const [vendorId, setVendorId] = useState("")
  const [unitPrice, setUnitPrice] = useState("")
  const [gstPercent, setGstPercent] = useState("18")
  const [moq, setMoq] = useState("1")
  const [leadTimeDays, setLeadTimeDays] = useState("")
  const [validUntil, setValidUntil] = useState("")
  const [paymentTerms, setPaymentTerms] = useState("Against PI")
  const [productNote, setProductNote] = useState("")
  const [quoteFile, setQuoteFile] = useState(null)
  const [savingQuote, setSavingQuote] = useState(false)
  const [raisingBatchPo, setRaisingBatchPo] = useState(false)
  const [onlyMulti, setOnlyMulti] = useState(false)
  const [serverRow, setServerRow] = useState(null)

  useEffect(() => {
    const qId = typeof router.query?.itemId === "string" ? router.query.itemId : ""
    if (qId && items.some((it) => it.id === qId)) {
      setSelectedItemId(qId)
      return
    }
    if (!selectedItemId && defaultItemId) setSelectedItemId(defaultItemId)
  }, [router.query?.itemId, selectedItemId, defaultItemId, items])

  const selectedItem = items.find((it) => it.id === selectedItemId) || items[0] || null
  const vendorById = useMemo(() => new Map(vendors.map((v) => [v.id, v])), [vendors])

  useEffect(() => {
    if (!selectedItem?.id || !vSup?.compareItems) {
      setServerRow(null)
      return
    }
    let alive = true
    vSup.compareItems([selectedItem.id])
      .then((rows) => {
        if (alive) setServerRow(Array.isArray(rows) ? rows[0] || null : null)
      })
      .catch(() => {
        if (alive) setServerRow(null)
      })
    return () => { alive = false }
  }, [selectedItem?.id, allQuotes.length])

  const itemQuotes = useMemo(() => {
    if (!selectedItem) return []
    const source = Array.isArray(serverRow?.quotes) && serverRow.itemId === selectedItem.id
      ? serverRow.quotes
      : allQuotes.filter((q) => q.itemId === selectedItem.id || q.itemName === selectedItem.name)
    return source
      .filter((q) => !q.superseded)
      .map((q) => {
        const vid = q.vendorId || q.parentId || q.vendor?.id
        const v = vendorById.get(vid) || q.vendor || {}
        const price = Number(q.unitPrice ?? q.price ?? 0)
        const gst = q.gstPercent != null && q.gstPercent !== "" ? Number(q.gstPercent) : 18
        const validStr = q.validUntil ? String(q.validUntil).slice(0, 10) : ""
        const expired = q.expired != null ? Boolean(q.expired) : Boolean(validStr && validStr < todayIso)
        const blacklisted = q.blacklisted != null ? Boolean(q.blacklisted) : String(q.status || v.status || "Active").toLowerCase() === "blacklisted"
        const eligible = q.eligible != null ? Boolean(q.eligible) : (!expired && !blacklisted && price > 0)
        return {
          ...q,
          vendorId: vid,
          vendorObj: v,
          vendorName: q.vendorName || v.name || "Vendor",
          price,
          gstPercent: gst,
          landedPrice: q.landedPrice != null ? Number(q.landedPrice) : Number((price * (1 + gst / 100)).toFixed(2)),
          fileId: q.fileId || q.attachmentIds?.[0] || "",
          productNote: q.productNote || q.notes || "",
          expired,
          blacklisted,
          eligible,
        }
      })
      .sort((a, b) => (a.eligible === b.eligible ? a.price - b.price : a.eligible ? -1 : 1))
  }, [serverRow, allQuotes, selectedItem, vendorById, todayIso])

  const eligibleQuotes = useMemo(() => itemQuotes.filter((q) => q.eligible), [itemQuotes])
  const l1Quote = eligibleQuotes[0] || null
  const minPrice = l1Quote ? l1Quote.price : 0
  const maxPrice = eligibleQuotes.length > 1 ? eligibleQuotes[eligibleQuotes.length - 1].price : minPrice
  const spreadAbs = Math.max(0, maxPrice - minPrice)
  const spreadPct = minPrice > 0 ? ((spreadAbs / minPrice) * 100).toFixed(1) : "0.0"

  const handleSaveQuote = async (e) => {
    e.preventDefault()
    if (!selectedItem?.id) {
      ui.notify?.("Select an item before adding a quote.")
      return
    }
    if (!vendorId) {
      ui.notify?.("Select a vendor before saving.")
      return
    }
    const priceNum = Number(unitPrice)
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      ui.notify?.("Enter a valid unit price.")
      return
    }
    setSavingQuote(true)
    try {
      let uploadedFileId = ""
      let uploadedFileName = ""
      if (quoteFile) {
        const fd = new FormData()
        fd.append("file", quoteFile)
        fd.append("purpose", "quotation")
        const up = await apiRequest("/files", { method: "POST", body: fd })
        const f = up?.data ?? up
        if (f?.id) {
          uploadedFileId = f.id
          uploadedFileName = quoteFile.name
        }
      }
      await vSup.addQuote(vendorId, {
        itemId: selectedItem.id,
        unitId: selectedItem.unitId || vSup.masters?.units?.[0]?.id,
        unitPrice: String(priceNum),
        gstPercent: Number(gstPercent || 18),
        minimumOrderQuantity: String(Number(moq || 1)),
        ...(leadTimeDays ? { leadTimeDays: String(Number(leadTimeDays)) } : {}),
        ...(validUntil ? { validUntil } : {}),
        ...(paymentTerms ? { paymentTerms } : {}),
        ...(productNote.trim() ? { productNote: productNote.trim(), notes: productNote.trim() } : {}),
        ...(uploadedFileId ? { fileId: uploadedFileId, attachmentIds: [uploadedFileId], quotationFile: uploadedFileName } : {}),
      })
      setUnitPrice("")
      setLeadTimeDays("")
      setValidUntil("")
      setProductNote("")
      setQuoteFile(null)
      ui.notify?.("Vendor quote saved (any older quote from this vendor for this item is superseded in history).")
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not save quote.")
    } finally {
      setSavingQuote(false)
    }
  }

  // Comparative statement matrix across quoted items (active, non-expired, non-blacklisted for L1)
  const comparative = useMemo(() => {
    const byItem = new Map()
    const vendorCols = new Map()
    for (const q of allQuotes) {
      const iKey = q.itemId || q.itemName
      if (!iKey) continue
      const vid = q.vendorId || q.parentId || q.vendor?.id
      const v = vendorById.get(vid) || q.vendor || {}
      const vId = v.id || vid || v.name
      if (String(q.status || v.status || "Active").toLowerCase() === "blacklisted") continue
      const validStr = q.validUntil ? String(q.validUntil).slice(0, 10) : ""
      if (validStr && validStr < todayIso) continue
      if (vId) vendorCols.set(vId, v.name || q.vendorName || "Vendor")
      const itemObj = items.find((x) => x.id === q.itemId)
      const entry = byItem.get(iKey) || {
        itemId: q.itemId,
        itemName: q.itemName || itemObj?.name || "Item",
        unitId: q.unitId || itemObj?.unitId || "",
        categoryName: q.categoryName || catById.get(itemObj?.categoryId) || "—",
        quotesByVendor: new Map(),
      }
      const p = Number(q.unitPrice ?? q.price ?? 0)
      if (!Number.isFinite(p) || p <= 0) continue
      const prev = entry.quotesByVendor.get(vId)
      if (prev == null || p < prev) entry.quotesByVendor.set(vId, p)
      byItem.set(iKey, entry)
    }
    let rows = Array.from(byItem.values())
    if (onlyMulti) rows = rows.filter((r) => r.quotesByVendor.size >= 2)
    return {
      rows,
      vendors: Array.from(vendorCols.entries()).map(([id, name]) => ({ id, name })),
    }
  }, [allQuotes, vendorById, items, catById, onlyMulti, todayIso])

  const handleDownloadComparative = async () => {
    const itemIds = comparative.rows.map((r) => r.itemId).filter(Boolean)
    if (!itemIds.length) {
      ui.notify?.("No quoted items available to export.")
      return
    }
    try {
      await vSup.exportComparison(itemIds, "xlsx")
      ui.notify?.("Comparative statement Excel downloaded.")
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not download Excel comparative statement.")
    }
  }

  const handleRaisePosToL1PerLine = async () => {
    if (!comparative.rows.length || !vSup?.createPurchaseOrder) return
    const byVendor = new Map()
    for (const row of comparative.rows) {
      if (!row.itemId) continue
      let bestVendorId = null
      let bestPrice = Infinity
      for (const [vid, price] of row.quotesByVendor.entries()) {
        if (price < bestPrice) {
          bestPrice = price
          bestVendorId = vid
        }
      }
      if (bestVendorId && Number.isFinite(bestPrice)) {
        if (!byVendor.has(bestVendorId)) byVendor.set(bestVendorId, [])
        byVendor.get(bestVendorId).push({
          itemId: row.itemId,
          quantity: 1,
          unitId: row.unitId || vSup.masters?.units?.[0]?.id,
          unitPrice: bestPrice,
          description: row.itemName,
        })
      }
    }
    if (!byVendor.size) {
      ui.notify?.("No eligible L1 quotes available to raise POs.")
      return
    }
    setRaisingBatchPo(true)
    const createdCodes = []
    const errors = []
    try {
      for (const [vid, lines] of byVendor.entries()) {
        try {
          const po = await vSup.createPurchaseOrder({ vendorId: vid, lines })
          createdCodes.push(po?.code || vendorById.get(vid)?.name || vid)
        } catch (err) {
          const vName = vendorById.get(vid)?.name || vid
          errors.push(`${vName}: ${err?.payload?.error?.message || err?.message || "failed"}`)
        }
      }
      if (createdCodes.length && !errors.length) {
        ui.notify?.(`Created ${createdCodes.length} L1 PO${createdCodes.length === 1 ? "" : "s"} (${createdCodes.join(", ")}) with delivery tasks.`)
      } else if (createdCodes.length && errors.length) {
        ui.notify?.(`Created ${createdCodes.length} PO(s); skipped ${errors.join("; ")}`)
      } else {
        ui.notify?.(errors.join("; ") || "Could not raise L1 POs.")
      }
    } finally {
      setRaisingBatchPo(false)
    }
  }

  const selectedUnitLabel = selectedItem?.unitName || unitById.get(selectedItem?.unitId) || "unit"
  const selectedCatLabel = selectedItem?.categoryName || catById.get(selectedItem?.categoryId) || "—"

  return (
    <div className={ui.className("compare-184", "content")} data-native-key="compare-184">
      <div className="grid2">
        {/* Left: Side by side quotes */}
        <div className="card v11box">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
            <div>
              <h3 className="v11h" style={{ margin: 0 }}>
                Vendor quotes — side by side
                <span className="muted" style={{ fontSize: 11, fontWeight: 600, marginLeft: 8 }}>LOWEST FIRST</span>
              </h3>
            </div>
            <select
              className="select"
              style={{ minWidth: 260 }}
              value={selectedItem?.id || ""}
              onChange={(e) => setSelectedItemId(e.target.value)}
            >
              {items.length === 0 ? (
                <option value="">No items available</option>
              ) : (
                items.map((it) => (
                  <option key={it.id} value={it.id}>
                    {it.name} {it.sku || it.code ? `(${it.sku || it.code})` : ""}
                  </option>
                ))
              )}
            </select>
          </div>

          {vSup?.loading && !allQuotes.length ? (
            <div className="muted" style={{ padding: "24px 0", textAlign: "center" }}>Loading vendor quotes…</div>
          ) : itemQuotes.length === 0 ? (
            <div className="muted" style={{ padding: "24px 0", textAlign: "center" }}>
              No vendor quotes recorded for this item yet. Use &ldquo;Add vendor quote&rdquo; on the right to add one.
            </div>
          ) : (
            <>
              <div className="qgrid">
                {itemQuotes.map((q, idx) => {
                  const isL1 = Boolean(l1Quote && q.id === l1Quote.id)
                  const diff = q.diffVsL1 != null ? Number(q.diffVsL1) : (minPrice > 0 ? q.price - minPrice : 0)
                  const diffPct = q.diffVsL1Pct != null ? Number(q.diffVsL1Pct).toFixed(1) : (minPrice > 0 ? ((diff / minPrice) * 100).toFixed(1) : "0.0")
                  const isMuted = q.expired || q.blacklisted
                  return (
                    <div
                      key={q.id || idx}
                      className={isL1 ? "qcard l1" : "qcard"}
                      style={isMuted ? { opacity: 0.55, filter: "grayscale(0.6)" } : undefined}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                        <b>{q.vendorName}</b>
                        {isL1 ? (
                          <span className="pill active">L1 · lowest</span>
                        ) : q.expired ? (
                          <span className="pill">Expired</span>
                        ) : q.blacklisted ? (
                          <span className="pill">Blacklisted</span>
                        ) : null}
                      </div>
                      <div style={{ fontSize: 22, fontWeight: 700, margin: "8px 0 10px" }}>
                        ₹{q.price.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                        <span className="muted" style={{ fontSize: 12, fontWeight: 400 }}> / {selectedUnitLabel}</span>
                      </div>
                      <dl className="kv">
                        <dt>GST &amp; landed</dt>
                        <dd>{q.gstPercent}% → ₹{q.landedPrice.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</dd>
                        <dt>vs L1</dt>
                        <dd style={{ color: isL1 || isMuted ? "inherit" : "#B42318", fontWeight: isL1 ? 400 : 600 }}>
                          {isL1 ? "—" : minPrice > 0 ? `+₹${diff.toLocaleString("en-IN", { maximumFractionDigits: 2 })} (+${diffPct}%)` : "—"}
                        </dd>
                        <dt>MOQ</dt>
                        <dd>{q.minimumOrderQuantity ?? q.moq ?? "—"}</dd>
                        <dt>Lead time</dt>
                        <dd>{q.leadTimeDays != null ? `${q.leadTimeDays} days` : "—"}</dd>
                        <dt>Valid till</dt>
                        <dd>{q.validUntil ? String(q.validUntil).slice(0, 10) : "—"}{q.expired ? " (expired)" : ""}</dd>
                        <dt>Terms</dt>
                        <dd>{q.paymentTerms || q.paymentTerm || "—"}</dd>
                        <dt>Last PO price</dt>
                        <dd>{q.lastPoPrice != null ? `₹${Number(q.lastPoPrice).toLocaleString("en-IN", { maximumFractionDigits: 2 })}${q.lastPoCode ? ` (${q.lastPoCode})` : ""}` : "—"}</dd>
                        <dt>Rating</dt>
                        <dd>{q.vendorRating != null ? `${Number(q.vendorRating).toFixed(1)}★ / 5` : "Not rated"}</dd>
                        <dt>Quotation</dt>
                        <dd>
                          {q.fileId ? (
                            <a href={buildApiUrl(`/files/${encodeURIComponent(q.fileId)}/download`)} target="_blank" rel="noopener noreferrer">
                              {q.quotationFile || "Download quotation"}
                            </a>
                          ) : (q.quotationFile || q.referenceNumber || "—")}
                        </dd>
                        {q.productNote ? (
                          <>
                            <dt>Product note</dt>
                            <dd>{q.productNote}</dd>
                          </>
                        ) : null}
                      </dl>
                      <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
                        <button
                          type="button"
                          className={isL1 ? "btn pri sm" : "btn sm"}
                          style={{ flex: 1 }}
                          disabled={q.blacklisted}
                          onClick={() => ui.openRaisePoForVendor && ui.openRaisePoForVendor(q.vendorObj?.id || q.vendorId, selectedItem?.id || "", q.price || "")}
                        >
                          Raise PO
                        </button>
                        {q.vendorObj?.phone && (
                          <a className="btn sm" href={`tel:${q.vendorObj.phone}`} title={`Call ${q.vendorObj.phone}`}>
                            Call
                          </a>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
              {eligibleQuotes.length >= 2 && (
                <div
                  style={{
                    marginTop: 12,
                    padding: "10px 14px",
                    borderRadius: 8,
                    background: "#FBF7EC",
                    border: "1px solid #E8DFC5",
                    fontSize: 12.5,
                  }}
                >
                  Spread between L1 and L{eligibleQuotes.length} is{" "}
                  <b>₹{spreadAbs.toLocaleString("en-IN", { maximumFractionDigits: 2 })} ({spreadPct}%)</b>.
                </div>
              )}
            </>
          )}
        </div>

        {/* Right: Item summary + Add vendor quote */}
        <div className="stack">
          <div className="card v11box">
            <h3 className="v11h" style={{ marginTop: 0 }}>Item</h3>
            <dl className="kv">
              <dt>SKU</dt>
              <dd>{selectedItem?.sku || selectedItem?.code || "—"}</dd>
              <dt>HSN</dt>
              <dd>{selectedItem?.hsnCode || selectedItem?.hsn || "—"}</dd>
              <dt>Unit</dt>
              <dd>{selectedUnitLabel}</dd>
              <dt>Zoho ref. cost</dt>
              <dd>{selectedItem?.purchaseCost != null ? `₹${Number(selectedItem.purchaseCost).toLocaleString("en-IN")}` : "—"}</dd>
              <dt>Selling price</dt>
              <dd>{selectedItem?.sellingPrice != null ? `₹${Number(selectedItem.sellingPrice).toLocaleString("en-IN")}` : "—"}</dd>
              <dt>Category</dt>
              <dd>{selectedCatLabel}</dd>
            </dl>
          </div>

          <div className="card v11box">
            <h3 className="v11h" style={{ marginTop: 0 }}>Add vendor quote</h3>
            <form onSubmit={handleSaveQuote} style={{ display: "grid", gap: 10 }}>
              <div className="fl">
                <label>Vendor</label>
                <select className="sel" value={vendorId} onChange={(e) => setVendorId(e.target.value)}>
                  <option value="">Select vendor…</option>
                  {eligibleVendors.map((v) => (
                    <option key={v.id} value={v.id}>{v.name}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div className="fl">
                  <label>Price (₹ / unit)</label>
                  <input className="inp" type="number" step="0.01" placeholder="0.00" value={unitPrice} onChange={(e) => setUnitPrice(e.target.value)} />
                </div>
                <div className="fl">
                  <label>GST %</label>
                  <input className="inp" type="number" value={gstPercent} onChange={(e) => setGstPercent(e.target.value)} />
                </div>
                <div className="fl">
                  <label>MOQ</label>
                  <input className="inp" type="number" value={moq} onChange={(e) => setMoq(e.target.value)} />
                </div>
                <div className="fl">
                  <label>Lead time (days)</label>
                  <input className="inp" type="number" placeholder="e.g. 5" value={leadTimeDays} onChange={(e) => setLeadTimeDays(e.target.value)} />
                </div>
                <div className="fl">
                  <label>Valid till</label>
                  <input className="inp" type="date" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
                </div>
                <div className="fl">
                  <label>Terms</label>
                  <select className="sel" value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)}>
                    <option value="Against PI">Against PI</option>
                    <option value="15 days">15 days</option>
                    <option value="30 days">30 days</option>
                    <option value="45 days">45 days</option>
                  </select>
                </div>
              </div>
              <div className="fl">
                <label>Product note (make, model, certificates)</label>
                <input className="inp" type="text" placeholder="Optional note…" value={productNote} onChange={(e) => setProductNote(e.target.value)} />
              </div>
              <div className="fl">
                <label>Quotation file (PDF or photo)</label>
                <input className="inp" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" onChange={(e) => setQuoteFile(e.target.files?.[0] || null)} />
              </div>
              <button className="btn pri" type="submit" disabled={savingQuote}>
                {savingQuote ? "Saving…" : "Save quote"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom: Comparative statement */}
      <div className="card v11box" style={{ marginTop: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 10 }}>
          <div>
            <h3 className="v11h" style={{ margin: 0 }}>
              Comparative statement
              <span className="muted" style={{ fontSize: 11.5, fontWeight: 500, marginLeft: 8 }}>
                {comparative.rows.length} items · {comparative.vendors.length} vendors
              </span>
            </h3>
          </div>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, cursor: "pointer" }}>
            <input type="checkbox" checked={onlyMulti} onChange={(e) => setOnlyMulti(e.target.checked)} />
            Items with 2+ quotes only
          </label>
        </div>
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                {comparative.vendors.map((v) => (
                  <th key={v.id} className="r">{v.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparative.rows.length === 0 ? (
                <tr>
                  <td colSpan={Math.max(3, 2 + comparative.vendors.length)} className="muted" style={{ textAlign: "center", padding: 18 }}>
                    No quoted items to compare yet.
                  </td>
                </tr>
              ) : (
                comparative.rows.map((row, idx) => {
                  const prices = Array.from(row.quotesByVendor.values())
                  const minP = prices.length ? Math.min(...prices) : 0
                  return (
                    <tr key={row.itemId || idx} style={{ cursor: "pointer" }} onClick={() => row.itemId && setSelectedItemId(row.itemId)}>
                      <td><b>{row.itemName}</b></td>
                      <td>{row.categoryName}</td>
                      {comparative.vendors.map((v) => {
                        const p = row.quotesByVendor.get(v.id)
                        if (p == null) return <td key={v.id} className="r muted">not quoted</td>
                        const isL1 = p === minP
                        const diffPct = minP > 0 ? (((p - minP) / minP) * 100).toFixed(1) : "0.0"
                        return (
                          <td
                            key={v.id}
                            className="r mono"
                            style={isL1 ? { background: "rgba(27, 94, 63, 0.08)" } : undefined}
                          >
                            <b style={{ color: isL1 ? "#1B5E3F" : "inherit" }}>
                              ₹{p.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                            </b>
                            {isL1 ? (
                              <span className="pill active" style={{ marginLeft: 6, fontSize: 10 }}>L1</span>
                            ) : (
                              <div className="muted" style={{ fontSize: 10.5 }}>+{diffPct}%</div>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  )
                })
              )}
            </tbody>
            {comparative.rows.length > 0 && (
              <tfoot>
                <tr style={{ background: "#F9F6EE", fontWeight: 700 }}>
                  <td colSpan={2}>Total for lines quoted</td>
                  {comparative.vendors.map((v) => {
                    let sum = 0
                    let count = 0
                    for (const row of comparative.rows) {
                      const p = row.quotesByVendor.get(v.id)
                      if (p != null) {
                        sum += p
                        count += 1
                      }
                    }
                    return (
                      <td key={v.id} className="r mono">
                        <div>₹{sum.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</div>
                        <div className="muted" style={{ fontSize: 10.5, fontWeight: 400 }}>
                          {count} of {comparative.rows.length} lines
                        </div>
                      </td>
                    )
                  })}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 12 }}>
          <span className="muted" style={{ fontSize: 12 }}>
            L1 per line highlighted · items not quoted stay marked · totals compare what each vendor quoted
          </span>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn sm"
              disabled={comparative.rows.length === 0}
              onClick={handleDownloadComparative}
            >
              ↓ Download comparative statement (Excel)
            </button>
            <button
              type="button"
              className="btn pri sm"
              disabled={comparative.rows.length === 0 || raisingBatchPo}
              onClick={handleRaisePosToL1PerLine}
            >
              {raisingBatchPo ? "Raising L1 POs…" : "Raise POs to L1 per line"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
