import { useEffect, useMemo, useState } from "react"

export default function Content({ ui }) {
  const vSup = ui.vendorSupport
  const items = useMemo(() => (Array.isArray(vSup?.items) ? vSup.items : []), [vSup?.items])
  const vendors = useMemo(() => (Array.isArray(vSup?.vendors) ? vSup.vendors : []), [vSup?.vendors])
  const allQuotes = useMemo(() => (Array.isArray(vSup?.allQuotes) ? vSup.allQuotes : []), [vSup?.allQuotes])

  const defaultItemId = useMemo(() => {
    const counts = allQuotes.reduce((acc, q) => {
      if (q.itemId) acc[q.itemId] = (acc[q.itemId] || 0) + 1
      return acc
    }, {})
    const multi = items.find((it) => (counts[it.id] || 0) >= 2)
    if (multi) return multi.id
    const anyQuoted = items.find((it) => (counts[it.id] || 0) >= 1)
    return anyQuoted?.id || items[0]?.id || ""
  }, [items, allQuotes])

  const [selectedItemId, setSelectedItemId] = useState("")
  const [vendorId, setVendorId] = useState("")
  const [unitPrice, setUnitPrice] = useState("")
  const [gstPercent, setGstPercent] = useState("18")
  const [moq, setMoq] = useState("1")
  const [leadTimeDays, setLeadTimeDays] = useState("")
  const [validUntil, setValidUntil] = useState("")
  const [paymentTerms, setPaymentTerms] = useState("Against PI")
  const [savingQuote, setSavingQuote] = useState(false)
  const [onlyMulti, setOnlyMulti] = useState(false)

  useEffect(() => {
    if (!selectedItemId && defaultItemId) setSelectedItemId(defaultItemId)
  }, [selectedItemId, defaultItemId])

  const selectedItem = items.find((it) => it.id === selectedItemId) || items[0] || null
  const vendorById = useMemo(() => new Map(vendors.map((v) => [v.id, v])), [vendors])

  const itemQuotes = useMemo(() => {
    if (!selectedItem) return []
    return allQuotes
      .filter((q) => q.itemId === selectedItem.id || q.itemName === selectedItem.name)
      .map((q) => {
        const v = vendorById.get(q.vendorId) || q.vendor || {}
        return {
          ...q,
          vendorObj: v,
          vendorName: v.name || q.vendorName || "Vendor",
          price: Number(q.unitPrice ?? q.price ?? 0),
        }
      })
      .sort((a, b) => a.price - b.price)
  }, [allQuotes, selectedItem, vendorById])

  const minPrice = itemQuotes.length ? itemQuotes[0].price : 0
  const maxPrice = itemQuotes.length ? itemQuotes[itemQuotes.length - 1].price : 0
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
      await vSup.addQuote(vendorId, {
        itemId: selectedItem.id,
        unitPrice: priceNum,
        gstPercent: Number(gstPercent || 18),
        moq: Number(moq || 1),
        ...(leadTimeDays ? { leadTimeDays: Number(leadTimeDays) } : {}),
        ...(validUntil ? { validUntil } : {}),
        paymentTerms,
      })
      setUnitPrice("")
      setLeadTimeDays("")
      setValidUntil("")
      ui.notify?.("Vendor quote saved.")
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not save quote.")
    } finally {
      setSavingQuote(false)
    }
  }

  // Comparative statement matrix across quoted items
  const comparative = useMemo(() => {
    const byItem = new Map()
    const vendorCols = new Map()
    for (const q of allQuotes) {
      const iKey = q.itemId || q.itemName
      if (!iKey) continue
      const v = vendorById.get(q.vendorId) || q.vendor || {}
      const vId = v.id || q.vendorId || v.name
      if (vId) vendorCols.set(vId, v.name || q.vendorName || "Vendor")
      const entry = byItem.get(iKey) || {
        itemId: q.itemId,
        itemName: q.itemName || items.find((x) => x.id === q.itemId)?.name || "Item",
        categoryName: q.categoryName || "—",
        quotesByVendor: new Map(),
      }
      const p = Number(q.unitPrice ?? q.price ?? 0)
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
  }, [allQuotes, vendorById, items, onlyMulti])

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
                    {it.name} {it.code ? `(${it.code})` : ""}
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
                  const isL1 = idx === 0
                  const diff = q.price - minPrice
                  const diffPct = minPrice > 0 ? ((diff / minPrice) * 100).toFixed(1) : "0.0"
                  const gstAmt = q.gstPercent != null ? q.price * (1 + Number(q.gstPercent) / 100) : null
                  return (
                    <div key={q.id || idx} className={isL1 ? "qcard l1" : "qcard"}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                        <b>{q.vendorName}</b>
                        {isL1 && <span className="pill active">L1 · lowest</span>}
                      </div>
                      <div style={{ fontSize: 22, fontWeight: 700, margin: "8px 0 10px" }}>
                        ₹{q.price.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                        <span className="muted" style={{ fontSize: 12, fontWeight: 400 }}> / {selectedItem?.unitName || "unit"}</span>
                      </div>
                      <dl className="kv">
                        <dt>GST</dt>
                        <dd>{q.gstPercent != null ? `${q.gstPercent}% → ₹${gstAmt.toLocaleString("en-IN", { maximumFractionDigits: 2 })}` : "—"}</dd>
                        <dt>vs L1</dt>
                        <dd style={{ color: isL1 ? "inherit" : "#B42318", fontWeight: isL1 ? 400 : 600 }}>
                          {isL1 ? "—" : `+₹${diff.toLocaleString("en-IN", { maximumFractionDigits: 2 })} (+${diffPct}%)`}
                        </dd>
                        <dt>MOQ</dt>
                        <dd>{q.moq ?? "—"}</dd>
                        <dt>Lead time</dt>
                        <dd>{q.leadTimeDays != null ? `${q.leadTimeDays} days` : "—"}</dd>
                        <dt>Valid till</dt>
                        <dd>{q.validUntil ? String(q.validUntil).slice(0, 10) : "—"}</dd>
                        <dt>Terms</dt>
                        <dd>{q.paymentTerms || q.paymentTerm || "—"}</dd>
                      </dl>
                      <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
                        <button
                          type="button"
                          className={isL1 ? "btn pri sm" : "btn sm"}
                          style={{ flex: 1 }}
                          onClick={() => ui.openRaisePoForVendor && ui.openRaisePoForVendor(q.vendorObj?.id || q.vendorId, selectedItem?.id || '', q.price || '')}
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
              {itemQuotes.length >= 2 && (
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
                  Spread between L1 and L{itemQuotes.length} is{" "}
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
              <dd>{selectedItem?.code || "—"}</dd>
              <dt>HSN</dt>
              <dd>{selectedItem?.hsnCode || "—"}</dd>
              <dt>Unit</dt>
              <dd>{selectedItem?.unitName || "—"}</dd>
              <dt>Purchase cost</dt>
              <dd>{selectedItem?.purchaseCost != null ? `₹${Number(selectedItem.purchaseCost).toLocaleString("en-IN")}` : "—"}</dd>
              <dt>Selling price</dt>
              <dd>{selectedItem?.sellingPrice != null ? `₹${Number(selectedItem.sellingPrice).toLocaleString("en-IN")}` : "—"}</dd>
              <dt>Category</dt>
              <dd>{selectedItem?.categoryName || "—"}</dd>
            </dl>
          </div>

          <div className="card v11box">
            <h3 className="v11h" style={{ marginTop: 0 }}>Add vendor quote</h3>
            <form onSubmit={handleSaveQuote} style={{ display: "grid", gap: 10 }}>
              <div className="fl">
                <label>Vendor</label>
                <select className="sel" value={vendorId} onChange={(e) => setVendorId(e.target.value)}>
                  <option value="">Select vendor…</option>
                  {vendors.map((v) => (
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
              onClick={() => {
                const header = ["Item", "Category", ...comparative.vendors.map((v) => v.name)]
                const lines = [header.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(",")]
                for (const row of comparative.rows) {
                  const vals = [row.itemName, row.categoryName, ...comparative.vendors.map((v) => row.quotesByVendor.get(v.id) ?? "")]
                  lines.push(vals.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(","))
                }
                const blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" })
                const url = URL.createObjectURL(blob)
                const a = document.createElement("a")
                a.href = url
                a.download = "comparative_statement.csv"
                document.body.appendChild(a)
                a.click()
                a.remove()
                URL.revokeObjectURL(url)
              }}
            >
              ↓ Download comparative statement
            </button>
            <button
              type="button"
              className="btn pri sm"
              disabled={!itemQuotes.length}
              onClick={() => itemQuotes[0] && ui.openRaisePoForVendor && ui.openRaisePoForVendor(itemQuotes[0].vendorObj?.id || itemQuotes[0].vendorId, selectedItem?.id || '', itemQuotes[0].price || '')}
            >
              Raise PO to L1
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
