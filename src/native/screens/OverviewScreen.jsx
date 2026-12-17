
const __tpl0 = [
(ui, __r) => (<th key={__r[1]}
												className={ui.className("overview-" + __r[1], "gs-h")}
												tabIndex={"0"}
												title={__r[2]}
												aria-sort={"none"}
												data-native-key={"overview-" + __r[1]}
												onClick={(event) => ui.activate("overview-" + __r[1], event)}
											>
												{ui.text("overview-" + (__r[1] + 1), __r[3])}
											</th>)
]
const __rows0 = [
[0,215,"Sort by Field","Field"],
[0,217,"Sort by Type","Type"],
[0,219,"Sort by Req.","Req."],
[0,221,"Sort by Rule / values","Rule / values"]
]
const __tpl1 = [
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>{ui.text("overview-" + (__r[1] + 3), __r[2])}</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), __r[3])}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), "yes")}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text(
																"overview-" + (__r[1] + 9),
																__r[4],
															)}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>
																{ui.text("overview-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), __r[3])}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), "no")}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text(
																"overview-" + (__r[1] + 9),
																__r[4],
															)}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>
																{ui.text("overview-" + (__r[1] + 3), "City / Location · State")}
															</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), "text")}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), "no")}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text("overview-" + (__r[1] + 9), "Plant location, not registered office")}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>{ui.text("overview-" + (__r[1] + 3), "Owner")}</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), "user")}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), "no")}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text("overview-" + (__r[1] + 9), "Assignment; unassigned leads flagged")}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>
																{ui.text("overview-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), __r[3])}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>
															{ui.text("overview-" + (__r[1] + 7), "yes, to check out")}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text(
																"overview-" + (__r[1] + 9),
																__r[4],
															)}
														</td>
													</tr>
												))
]
const __rows1 = [
[0,224,"Lead type","enum","Industrial | Retail Business | SAAS / TEaaS — decides which section set the form shows"],
[0,234,"Company","text","Duplicate check on save (case-insensitive) with 'open existing' link"],
[1,244,"GSTIN · PAN · CIN · Udyam","text","GSTIN validated (15 chars, state code, check digit); shown on the lead page"],
[1,254,"Plant type (industry)","enum (searchable)","Plant-type master — 22 plant types where liquid fuel is burnt (asphalt / hot mix, galvanizing, pharma, food, bakery, dairy, edible oil, textiles, chemicals & paints, powder coating, forging & heat treatment, foundry, re-rolling, aluminium, ceramics, glass, rubber, paper, distillery, hotels & hospitals, agro processing, plastics) + Other (typed) + 37 extended types Admin can enable"],
[2,264],
[1,274,"Site location (lat, long)","map pin","Set from Google Maps (current location or dragged pin); the reference point for visit check-in — 200 m radius"],
[1,284,"Contact · Designation · Phone · Email","text","Phone enables Call / WhatsApp; designation feeds the contact score"],
[3,294],
[1,304,"Site visit — check-in","location (lat, long, accuracy, address)","Google Maps location read from the device; must be within 200 m of the site pin or a reason is required; time from the server; distance from the pin is stored"],
[4,314,"Site visit — outcome","enum + Met / Partly met / Not met","Filled in on the lead page after check-in and before check-out: Positive — technical agreement / Positive — ready for proposal / Neutral / Customer not available / Negative; plus whether the visit objective was met"],
[4,324,"Site visit — next step + follow-up date","enum or text + date","Required before check-out; the follow-up date is filled automatically from the stage rule (e.g. Negotiation +2 days, customer not available +1 day, closing = none) and can be edited; it creates the lead's next task and shows in Tasks"],
[1,334,"Site visit — notes, photos, voice","text + files + audio","Written during the visit, before check-out: free-text note, photos (nameplate, gas bank, burner) and a voice note; saved with the visit and shown in the visit log and timeline"]
]
const __tpl2 = [
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>{ui.text("overview-" + (__r[1] + 3), __r[2])}</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), __r[3])}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), __r[4])}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text(
																"overview-" + (__r[1] + 9),
																__r[5],
															)}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>
																{ui.text("overview-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), __r[3])}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), __r[4])}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text(
																"overview-" + (__r[1] + 9),
																__r[5],
															)}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>
																{ui.text("overview-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), __r[3])}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), "no")}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text("overview-" + (__r[1] + 9), __r[4])}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>{ui.text("overview-" + (__r[1] + 3), "Plant is")}</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), "enum")}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), "no")}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text("overview-" + (__r[1] + 9), "Fixed | Mobile — relocation clause flag")}
														</td>
													</tr>
												))
]
const __rows2 = [
[0,354,"Fuel","enum (grouped)","yes","Fuel master — 32 fuels: 11 liquid (per L), 15 solid (per kg), electricity (per kWh), 5 gaseous (record only); every fuel with a conversion factor gets an estimate"],
[1,364,"Equipment · Capacity","dropdown → chips · text","no","Dropdown is linked to the plant type and lists the main equipment to be changed for LPG (e.g. galvanizing → zinc kettle furnace, pre-treatment tank heating, drying oven); Other → typed; capacity text per pick"],
[1,374,"Daily consumption","number + unit (+ range)","no","Unit follows the fuel: litres (KL × 1,000; MT ÷ density), kg (t × 1,000) or kWh (MWh × 1,000); range stored as min–max, midpoint used"],
[1,384,"Monthly consumption","number + unit","no","Litres; derived from daily × working days when blank"],
[2,394,"Hours / day · Working days / month","number","Defaults blank · 30; L/hr = daily ÷ hours"],
[1,404,"Notes — fuel & consumption","text","no","Separate from Notes / Remarks: how the fuel is bought and stored, seasonal swings, who confirmed the figures"],
[2,414,"Their fuel price","₹/L","Before GST; blank → benchmark for the fuel"],
[3,424],
[0,434,"Stage","enum","yes","New, Contacted, Qualified, Site Survey, Proposal Sent, Negotiation, Won, On Hold, Lost — with stage dates"],
[1,444,"Follow-up date","date","no","Suggested from cadence; creates / updates the linked Task"],
[1,454,"Notes / Remarks","text","no","Free text on the lead; separate Notes module for unattached notes"],
[1,464,"Estimate (computed)","server","—","L/hr, LPG kg/hr·day·month, saving ₹/hr·day·month·year, saving %, CO₂ — from Priority parameters prices; recomputed on price change"],
[1,474,"Score · Priority (computed)","server","—","0–100 and High / Medium / Low band; stored with breakdown for the page"],
[0,484,"Trash","flag","—","Soft delete with 30-day retention; restore from Trash bin"]
]
const __tpl3 = [
(ui, __r) => (<th key={__r[1]}
												className={ui.className("overview-" + __r[1], "gs-h")}
												tabIndex={"0"}
												title={__r[2]}
												aria-sort={"none"}
												data-native-key={"overview-" + __r[1]}
												onClick={(event) => ui.activate("overview-" + __r[1], event)}
											>
												{ui.text("overview-" + (__r[1] + 1), __r[3])}
											</th>)
]
const __rows3 = [
[0,502,"Sort by Field","Field"],
[0,504,"Sort by Type","Type"],
[0,506,"Sort by Req.","Req."],
[0,508,"Sort by Rule / values","Rule / values"]
]
const __tpl4 = [
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>{ui.text("overview-" + (__r[1] + 3), __r[2])}</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), __r[3])}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), __r[4])}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text(
																"overview-" + (__r[1] + 9),
																__r[5],
															)}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>
																{ui.text(
																	"overview-" + (__r[1] + 3),
																	__r[2],
																)}
															</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), __r[3])}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), "no")}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text("overview-" + (__r[1] + 9), __r[4])}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("overview-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"overview-" + __r[1]}
														onClick={(event) => ui.activate("overview-" + __r[1], event)}
													>
														<td data-native-key={"overview-" + (__r[1] + 1)}>
															<b data-native-key={"overview-" + (__r[1] + 2)}>
																{ui.text("overview-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("overview-" + (__r[1] + 4), "mono nowrap")}
															data-native-key={"overview-" + (__r[1] + 4)}
														>
															{ui.text("overview-" + (__r[1] + 5), __r[3])}
														</td>
														<td data-native-key={"overview-" + (__r[1] + 6)}>{ui.text("overview-" + (__r[1] + 7), __r[4])}</td>
														<td data-native-key={"overview-" + (__r[1] + 8)}>
															{ui.text(
																"overview-" + (__r[1] + 9),
																__r[5],
															)}
														</td>
													</tr>
												))
]
const __rows4 = [
[0,589,"Documents","files","no","GST, PAN, cheque, MSME, PESO / test certs, rate contract"],
[0,599,"PO history","list","—","PO no., project / lead, amount, date, rating; creates delivery task"],
[1,609,"Year established · brands / OEM authorisation · delivery area","text","Who they are and what they are authorised to sell"],
[1,619,"Credit limit · price validity · MOQ · freight · warranty · after-sales · returns","text · enum","Commercial terms used on every PO"],
[2,629,"Approvals with expiry","files + dates","no","OEM authorisation, PESO / CCOE, ISO, test certificates, agreement / NDA — expiry raises a task, expired mandatory document blocks POs"],
[0,639,"Performance","computed","—","Rating, on-time %, rejections, quote response time, L1 share, disputes"],
[2,649,"Items supplied · quotes","list","—","Items from the Zoho item master this vendor quotes for; each quote = price, GST, MOQ, lead time, validity, terms, file — many vendors per item, compared side by side"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function OverviewScreen({ ui }) {
	return (
		<div className="native-document native-outer" data-native-screen="overview">
			<section
				className={ui.className("overview-1", "mockup-section active")}
				id={"overview"}
				data-native-key="overview-1"
			>
				{ui.text("overview-2", "\n  \n  ")}
				<div
					className={ui.className("overview-3", "grid2")}
					style={{ alignItems: "start" }}
					data-native-key="overview-3"
				>
					{ui.text("overview-4", "\n    ")}
					<div className={ui.className("overview-5", "stack")} data-native-key="overview-5">
						{ui.text("overview-6", "\n      ")}
						<div className={ui.className("overview-7", "card")} data-native-key="overview-7">
							<h3 data-native-key="overview-8" onClick={(event) => ui.fold("overview-8", event)}>
								{ui.text("overview-9", "What this plan covers")}
							</h3>
							{ui.text("overview-10", "\n        ")}
							<p style={{ margin: "0 0 8px" }} data-native-key="overview-11">
								{ui.text(
									"overview-12",
									"Grid's Leads module today is built around retail LPG (cylinders per month, cylinder type, deal value at ₹100 per cylinder). Clear Energy's industrial business — converting asphalt plants, boilers, furnaces and dryers from furnace oil, LDO, HSD or tyre oil to LPG — needs a second lead type with fuel and consumption fields, an estimate of the customer's saving, and a score that sets priority. It also needs the Vendor module raised as ",
								)}
								<span className={ui.className("overview-13", "cr-ref")} data-native-key="overview-13">
									{ui.text("overview-14", "CR-14")}
								</span>
								{ui.text("overview-15", ".")}
							</p>
							{ui.text("overview-16", "\n        ")}
							<ol
								style={{ margin: "0", paddingLeft: "18px", display: "grid", gap: "4px" }}
								data-native-key="overview-17"
							>
								{ui.text("overview-18", "\n          ")}
								<li data-native-key="overview-19">
									<b data-native-key="overview-20">
										<a
											className={ui.className("overview-21", "v4-x")}
											href={"#leads"}
											data-v4tab={"leads"}
											data-native-key="overview-21"
											onClick={(event) => ui.activate("overview-21", event)}
										>
											{ui.text("overview-22", "Leads grid")}
										</a>
									</b>
									{ui.text(
										"overview-23",
										" — industrial list with estimate and score columns, filters, follow-ups due, download / import.",
									)}
								</li>
								{ui.text("overview-24", "\n          ")}
								<li data-native-key="overview-25">
									<b data-native-key="overview-26">
										<a
											className={ui.className("overview-27", "v4-x")}
											href={"#lead-form"}
											data-v4tab={"lead-form"}
											data-native-key="overview-27"
											onClick={(event) => ui.activate("overview-27", event)}
										>
											{ui.text("overview-28", "Lead form")}
										</a>
									</b>
									{ui.text(
										"overview-29",
										" — all capture fields; plant type linked to a main-equipment dropdown; fuel & consumption notes; KL → litres; ranges accepted; live estimate and score.",
									)}
								</li>
								{ui.text("overview-30", "\n          ")}
								<li data-native-key="overview-31">
									<b data-native-key="overview-32">
										<a
											className={ui.className("overview-33", "v4-x")}
											href={"#lead-detail"}
											data-v4tab={"lead-detail"}
											data-native-key="overview-33"
											onClick={(event) => ui.activate("overview-33", event)}
										>
											{ui.text("overview-34", "Lead page")}
										</a>
									</b>
									{ui.text("overview-35", " — stage stepper, Call / WhatsApp / Email, ")}
									<b data-native-key="overview-36">
										{ui.text(
											"overview-37",
											"site visit with Google Maps location — check in at the site, log outcome / next step / notes, then check out from anywhere",
										)}
									</b>
									{ui.text("overview-38", ", tasks and timeline, notes.")}
								</li>
								{ui.text("overview-39", "\n          ")}
								<li data-native-key="overview-40">
									<b data-native-key="overview-41">
										<a
											className={ui.className("overview-42", "v4-x")}
											href={"#vendors"}
											data-v4tab={"vendors"}
											data-native-key="overview-42"
											onClick={(event) => ui.activate("overview-42", event)}
										>
											{ui.text("overview-43", "Vendors")}
										</a>
									</b>
									{ui.text(
										"overview-44",
										" — new module: list with automatic price comparison, vendor form, and the vendor page (registration, contacts, terms, approvals, performance).",
									)}
								</li>
								{ui.text("overview-45", "\n          ")}
								<li data-native-key="overview-46">
									<b data-native-key="overview-47">
										<a
											className={ui.className("overview-48", "v4-x")}
											href={"#items"}
											data-v4tab={"items"}
											data-native-key="overview-48"
											onClick={(event) => ui.activate("overview-48", event)}
										>
											{ui.text("overview-49", "Items & Price comparison")}
										</a>
									</b>
									{ui.text(
										"overview-50",
										" — the Zoho item master (927 items in 17 categories and 121 sub-categories) inside the Vendor module; every item holds quotes from several vendors shown side by side, plus a comparative statement per BOQ.",
									)}
								</li>
								{ui.text("overview-51", "\n          ")}
								<li data-native-key="overview-52">
									<b data-native-key="overview-53">
										<a
											className={ui.className("overview-54", "v4-x")}
											href={"#priority"}
											data-v4tab={"priority"}
											data-native-key="overview-54"
											onClick={(event) => ui.activate("overview-54", event)}
										>
											{ui.text("overview-55", "Priority parameters")}
										</a>
									</b>
									{ui.text("overview-56", " — score rubric, price basis, follow-up cadence (Admin).")}
								</li>
								{ui.text("overview-57", "\n          ")}
								<li data-native-key="overview-58">
									<b data-native-key="overview-59">
										<a
											className={ui.className("overview-60", "v4-x")}
											href={"#reports"}
											data-v4tab={"reports"}
											data-native-key="overview-60"
											onClick={(event) => ui.activate("overview-60", event)}
										>
											{ui.text("overview-61", "Reports & analytics")}
										</a>
									</b>
									{ui.text(
										"overview-62",
										" — charts for every module (pipeline funnel, lead mix, savings, site visits, vendors, price spread) with one filter row, table views and Excel / PDF download.",
									)}
								</li>
								{ui.text("overview-63", "\n          ")}
								<li data-native-key="overview-64">
									<b data-native-key="overview-65">
										<a
											className={ui.className("overview-66", "v4-x")}
											href={"#masters"}
											data-v4tab={"masters"}
											data-native-key="overview-66"
											onClick={(event) => ui.activate("overview-66", event)}
										>
											{ui.text("overview-67", "Masters")}
										</a>
									</b>
									{ui.text(
										"overview-68",
										" — plant type → main equipment, equipment master with the gas-side change, fuel master.",
									)}
								</li>
								{ui.text("overview-69", "\n          ")}
								<li data-native-key="overview-70">
									<b data-native-key="overview-71">
										<a
											className={ui.className("overview-72", "v4-x")}
											href={"#proposal"}
											data-v4tab={"proposal"}
											data-native-key="overview-72"
											onClick={(event) => ui.activate("overview-72", event)}
										>
											{ui.text("overview-73", "Proposal builder")}
										</a>
									</b>
									{ui.text(
										"overview-74",
										" — the live proposal tool as a Grid screen: filled from the lead (one click from the leads grid or the lead page), equipment lines picked from the Items master at the vendor’s L1 quote, and the installation sized from the plant capacity — manifolds of 2 × 425 kg cylinders, vaporisers and the area to be provided.",
									)}
								</li>
								{ui.text("overview-75", "\n          ")}
								<li data-native-key="overview-76">
									<b data-native-key="overview-77">
										<a
											className={ui.className("overview-78", "v4-x")}
											href={"#field-activity"}
											data-v4tab={"field-activity"}
											data-native-key="overview-78"
											onClick={(event) => ui.activate("overview-78", event)}
										>
											{ui.text("overview-79", "Field Activity")}
										</a>
									</b>
									{ui.text(
										"overview-80",
										" — live map of the field team with each person’s route, customer visits (arrived, left, time on site), travel time and km between stops, unplanned stops and lost signal; today’s check-ins; a day report for any date with Excel / PDF download.",
									)}
								</li>
								{ui.text("overview-81", "\n        ")}
								<li data-native-key="overview-82">
									<b data-native-key="overview-83">
										<a
											className={ui.className("overview-84", "v4-x")}
											href={"#system-activity"}
											data-v4tab={"system-activity"}
											data-native-key="overview-84"
											onClick={(event) => ui.activate("overview-84", event)}
										>
											{ui.text("overview-85", "System Activity")}
										</a>
									</b>
									{ui.text(
										"overview-86",
										" — one central log of every action by members, managers and admins: sign-ins, lead / task / people changes, field check-ins, leave, attendance, exports and settings, with filters, a page for every entry, a full-day page per person and one-click download of all activity.",
									)}
								</li>
								{ui.text("overview-87", "\n        ")}
								<li data-native-key="overview-88">
									<b data-native-key="overview-89">
										<a
											className={ui.className("overview-90", "v4-x")}
											href={"#task-filters"}
											data-v4tab={"task-filters"}
											data-native-key="overview-90"
											onClick={(event) => ui.activate("overview-90", event)}
										>
											{ui.text("overview-91", "Task filters")}
										</a>
									</b>
									{ui.text("overview-92", " — filter tasks by date, age, member name and priority (CR-28).")}
								</li>
								{ui.text("overview-93", "\n        ")}
								<li data-native-key="overview-94">
									<b data-native-key="overview-95">
										<a
											className={ui.className("overview-96", "v4-x")}
											href={"#reminders-comments"}
											data-v4tab={"reminders-comments"}
											data-native-key="overview-96"
											onClick={(event) => ui.activate("overview-96", event)}
										>
											{ui.text("overview-97", "Reminders")}
										</a>
									</b>
									{ui.text(
										"overview-98",
										" — admins and managers remind people about tasks and leads on app, email or WhatsApp; now, scheduled or daily (CR-29).",
									)}
								</li>
								{ui.text("overview-99", "\n        ")}
								<li data-native-key="overview-100">
									<b data-native-key="overview-101">
										<a
											className={ui.className("overview-102", "v4-x")}
											href={"#reminders-comments"}
											data-v4tab={"reminders-comments"}
											data-native-key="overview-102"
											onClick={(event) => ui.activate("overview-102", event)}
										>
											{ui.text("overview-103", "Next-generation comment box")}
										</a>
									</b>
									{ui.text(
										"overview-104",
										" — on leads, tasks and leave: @mentions, attachments, voice notes, reactions, replies, pins and internal notes (CR-30).",
									)}
								</li>
								{ui.text("overview-105", "\n        ")}
								<li data-native-key="overview-106">
									<b data-native-key="overview-107">
										<a
											className={ui.className("overview-108", "v4-x")}
											href={"#leave-appeals"}
											data-v4tab={"leave-appeals"}
											data-native-key="overview-108"
											onClick={(event) => ui.activate("overview-108", event)}
										>
											{ui.text("overview-109", "Leave appeals")}
										</a>
									</b>
									{ui.text(
										"overview-110",
										" — a rejected leave can be appealed and then re-approved (CR-31).",
									)}
								</li>
								{ui.text("overview-111", "\n        ")}
								<li data-native-key="overview-112">
									<b data-native-key="overview-113">
										<a
											className={ui.className("overview-114", "v4-x")}
											href={"#announcements"}
											data-v4tab={"announcements"}
											data-native-key="overview-114"
											onClick={(event) => ui.activate("overview-114", event)}
										>
											{ui.text("overview-115", "Announcements")}
										</a>
									</b>
									{ui.text(
										"overview-116",
										" — admin page that pushes announcements to the app, email and WhatsApp (CR-32).",
									)}
								</li>
								{ui.text("overview-117", "\n        ")}
								<li data-native-key="overview-118">
									<b data-native-key="overview-119">
										<a
											className={ui.className("overview-120", "v4-x")}
											href={"#reporting-timings"}
											data-v4tab={"reporting-timings"}
											data-native-key="overview-120"
											onClick={(event) => ui.activate("overview-120", event)}
										>
											{ui.text("overview-121", "Reporting timings")}
										</a>
									</b>
									{ui.text(
										"overview-122",
										" — reporting time, end time and grace period set for each user by name in Settings (CR-33).",
									)}
								</li>
								{ui.text("overview-123", "\n        ")}
								<li data-native-key="overview-124">
									<b data-native-key="overview-125">
										<a
											className={ui.className("overview-126", "v4-x")}
											href={"#today"}
											data-v4tab={"today"}
											data-native-key="overview-126"
											onClick={(event) => ui.activate("overview-126", event)}
										>
											{ui.text("overview-127", "Today")}
										</a>
									</b>
									{ui.text("overview-128", " ")}
									<span
										className={ui.className("overview-129", "badge new")}
										style={{ fontSize: "9px", verticalAlign: "1px" }}
										data-native-key="overview-129"
									>
										{ui.text("overview-130", "V5")}
									</span>
									{ui.text(
										"overview-131",
										" — a personal launchpad: check-in, everything waiting for you, your tasks and follow-ups, the team today and what is coming up.",
									)}
								</li>
								{ui.text("overview-132", "\n        ")}
								<li data-native-key="overview-133">
									<b data-native-key="overview-134">
										<a
											className={ui.className("overview-135", "v4-x")}
											href={"#dashboard"}
											data-v4tab={"dashboard"}
											data-native-key="overview-135"
											onClick={(event) => ui.activate("overview-135", event)}
										>
											{ui.text("overview-136", "Dashboard")}
										</a>
									</b>
									{ui.text("overview-137", " ")}
									<span
										className={ui.className("overview-138", "badge new")}
										style={{ fontSize: "9px", verticalAlign: "1px" }}
										data-native-key="overview-138"
									>
										{ui.text("overview-139", "V5")}
									</span>
									{ui.text(
										"overview-140",
										" — sales from the Reports engine above today’s operations, the pipeline, the sales engineers and who is out.",
									)}
								</li>
								{ui.text("overview-141", "\n        ")}
								<li data-native-key="overview-142">
									<b data-native-key="overview-143">
										<a
											className={ui.className("overview-144", "v4-x")}
											href={"#people"}
											data-v4tab={"people"}
											data-native-key="overview-144"
											onClick={(event) => ui.activate("overview-144", event)}
										>
											{ui.text("overview-145", "People")}
										</a>
									</b>
									{ui.text("overview-146", " ")}
									<span
										className={ui.className("overview-147", "badge new")}
										style={{ fontSize: "9px", verticalAlign: "1px" }}
										data-native-key="overview-147"
									>
										{ui.text("overview-148", "V5")}
									</span>
									{ui.text(
										"overview-149",
										" — directory, attendance, leaves, org chart and office calendar, with a profile for every person.",
									)}
								</li>
								{ui.text("overview-150", "\n        ")}
								<li data-native-key="overview-151">
									<b data-native-key="overview-152">
										<a
											className={ui.className("overview-153", "v4-x")}
											href={"#leads"}
											data-v4tab={"leads"}
											data-native-key="overview-153"
											onClick={(event) => ui.activate("overview-153", event)}
										>
											{ui.text("overview-154", "One data store")}
										</a>
									</b>
									{ui.text("overview-155", " ")}
									<span
										className={ui.className("overview-156", "badge new")}
										style={{ fontSize: "9px", verticalAlign: "1px" }}
										data-native-key="overview-156"
									>
										{ui.text("overview-157", "V6")}
									</span>
									{ui.text(
										"overview-158",
										" — the Leads grid, Lead page, Lead form, Task filters, Lead follow-ups, Today, Dashboard, People, Field Activity and System Activity read and write the same leads, follow-ups, tasks and visits (29 industrial leads and 15 retail accounts in one list). Every open lead has a follow-up task; completing it sets the next follow-up by stage and makes the next task. Changing a stage, owner or follow-up date anywhere moves the task, the grid row and the thread, and every Field Activity check-in is logged on its lead. All screens are dated Thu 03 Dec 2026.",
									)}
								</li>
								{ui.text("overview-159", "\n        ")}
							</ol>
							{ui.text("overview-160", "\n        ")}
							<p
								className={ui.className("overview-161", "note")}
								style={{ marginTop: "10px" }}
								data-native-key="overview-161"
							>
								{ui.text(
									"overview-162",
									'Numbered gold markers on each screen match the "What changes" list below it. Change-request references are to the CR document of 24-Sep-2026. Figures on the screens are computed with the same formula as the customer proposals (SLMI: ₹1,342.88/hr saving, 75,000 kg LPG/month).',
								)}
							</p>
							{ui.text("overview-163", "\n      ")}
						</div>
						{ui.text("overview-164", "\n      ")}
						<div className={ui.className("overview-165", "card")} data-native-key="overview-165">
							<h3 data-native-key="overview-166" onClick={(event) => ui.fold("overview-166", event)}>
								{ui.text("overview-167", "Estimate formula ")}
								<small data-native-key="overview-168">{ui.text("overview-169", "server-side")}</small>
							</h3>
							{ui.text("overview-170", "\n        ")}
							<div
								className={ui.className("overview-171", "kv")}
								style={{ marginTop: "0" }}
								data-native-key="overview-171"
							>
								{ui.text("overview-172", "\n          ")}
								<dt data-native-key="overview-173">{ui.text("overview-174", "Liquid all-in ₹/L")}</dt>
								<dd data-native-key="overview-175">
									{ui.text(
										"overview-176",
										"(price + transport 2.36) × (1 + 1 %) + pre-heat (2 for FO/LDO/tyre oil)",
									)}
								</dd>
								{ui.text("overview-177", "\n          ")}
								<dt data-native-key="overview-178">{ui.text("overview-179", "LPG ₹ per litre displaced")}</dt>
								<dd data-native-key="overview-180">
									{ui.text("overview-181", "(HPCL price − net-off) × factor")}
								</dd>
								{ui.text("overview-182", "\n          ")}
								<dt data-native-key="overview-183">{ui.text("overview-184", "Factor kg LPG / unit")}</dt>
								<dd data-native-key="overview-185">
									{ui.text(
										"overview-186",
										"proposal fuels as used today (tyre oil 0.50 · FO 0.60 · LDO 0.68 · HSD/SKO 0.65); other fuels derived = NCV × efficiency ÷ (11,300 × 95 %)",
									)}
								</dd>
								{ui.text("overview-187", "\n          ")}
								<dt data-native-key="overview-188">{ui.text("overview-189", "Saving")}</dt>
								<dd data-native-key="overview-190">
									{ui.text("overview-191", "(liquid − LPG) × L/hr · L/day · L/month · × 12")}
								</dd>
								{ui.text("overview-192", "\n          ")}
								<dt data-native-key="overview-193">{ui.text("overview-194", "CO₂ avoided")}</dt>
								<dd data-native-key="overview-195">
									{ui.text("overview-196", "L/month × fuel factor − kg LPG/month × 2.9816")}
								</dd>
								{ui.text("overview-197", "\n          ")}
								<dt data-native-key="overview-198">{ui.text("overview-199", "Score")}</dt>
								<dd data-native-key="overview-200">
									{ui.text("overview-201", "volume 30 + saving 20 + fuel fit 15 + contact 15 + stage 20")}
								</dd>
								{ui.text("overview-202", "\n        ")}
							</div>
							{ui.text("overview-203", "\n      ")}
						</div>
						{ui.text("overview-204", "\n    ")}
					</div>
					{ui.text("overview-205", "\n    ")}
					<div className={ui.className("overview-206", "stack")} data-native-key="overview-206">
						{ui.text("overview-207", "\n      ")}
						<div className={ui.className("overview-208", "card")} data-native-key="overview-208">
							<h3 data-native-key="overview-209" onClick={(event) => ui.fold("overview-209", event)}>
								{ui.text("overview-210", "Industrial lead — fields")}
							</h3>
							<div
								className={ui.className("overview-211", "tablewrap")}
								style={{ marginTop: "8px" }}
								data-native-key="overview-211"
							>
								<table style={{ minWidth: "0" }} data-native-key="overview-212">
									<thead data-native-key="overview-213">
										<tr
											data-native-key="overview-214"
											onClick={(event) => ui.activate("overview-214", event)}
										>
											{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
										</tr>
									</thead>
									<tbody data-native-key="overview-223">
										{ui.rows(
											"overview-223",
											<>
												{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
												{ui.visible("overview-344") && (
													<tr
														data-native-key="overview-344"
														onClick={(event) => ui.activate("overview-344", event)}
													>
														<td data-native-key="overview-345">
															<b data-native-key="overview-346">
																{ui.text("overview-347", "Site visit — check-out")}
															</b>
														</td>
														<td
															className={ui.className("overview-348", "mono nowrap")}
															data-native-key="overview-348"
														>
															{ui.text("overview-349", "location + time")}
														</td>
														<td data-native-key="overview-350">{ui.text("overview-351", "no")}</td>
														<td data-native-key="overview-352">
															{ui.text(
																"overview-353",
																'Can be done from anywhere — a different place from check-in is fine; no radius check, no reason, no flag; the place and its distance from check-in and from the pin are saved for information; blocked location saves "not captured"',
															)}
														</td>
													</tr>
												)}
												{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
											</>,
										)}
									</tbody>
								</table>
							</div>
						</div>
						{ui.text("overview-494", "\n      ")}
						<div className={ui.className("overview-495", "card")} data-native-key="overview-495">
							<h3 data-native-key="overview-496" onClick={(event) => ui.fold("overview-496", event)}>
								{ui.text("overview-497", "Vendor — fields")}
							</h3>
							<div
								className={ui.className("overview-498", "tablewrap")}
								style={{ marginTop: "8px" }}
								data-native-key="overview-498"
							>
								<table style={{ minWidth: "0" }} data-native-key="overview-499">
									<thead data-native-key="overview-500">
										<tr
											data-native-key="overview-501"
											onClick={(event) => ui.activate("overview-501", event)}
										>
											{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
										</tr>
									</thead>
									<tbody data-native-key="overview-510">
										{ui.rows(
											"overview-510",
											<>
												{ui.visible("overview-511") && (
													<tr
														data-native-key="overview-511"
														onClick={(event) => ui.activate("overview-511", event)}
													>
														<td data-native-key="overview-512">
															<b data-native-key="overview-513">
																{ui.text("overview-514", "Vendor name · Vendor type")}
															</b>
														</td>
														<td
															className={ui.className("overview-515", "mono nowrap")}
															data-native-key="overview-515"
														>
															{ui.text("overview-516", "text · enum")}
														</td>
														<td data-native-key="overview-517">{ui.text("overview-518", "yes")}</td>
														<td data-native-key="overview-519">
															{ui.text("overview-520", "OEM, Dealer, Contractor, Service provider")}
														</td>
													</tr>
												)}
												{ui.visible("overview-521") && (
													<tr
														data-native-key="overview-521"
														onClick={(event) => ui.activate("overview-521", event)}
													>
														<td data-native-key="overview-522">
															<b data-native-key="overview-523">
																{ui.text("overview-524", "Category (BOQ head)")}
															</b>
														</td>
														<td
															className={ui.className("overview-525", "mono nowrap")}
															data-native-key="overview-525"
														>
															{ui.text("overview-526", "enum")}
														</td>
														<td data-native-key="overview-527">{ui.text("overview-528", "yes")}</td>
														<td data-native-key="overview-529">
															{ui.text(
																"overview-530",
																"Burner, Vaporiser, Cylinder manifold / LOT, Gas detection, Fire protection, Pipeline & fittings, Valves & instrumentation, Civil & shed, Electrical & cabling, Installation contractor, Scissor lift / equipment, Transport, PESO / consultant",
															)}
														</td>
													</tr>
												)}
												{ui.visible("overview-531") && (
													<tr
														data-native-key="overview-531"
														onClick={(event) => ui.activate("overview-531", event)}
													>
														<td data-native-key="overview-532">
															<b data-native-key="overview-533">
																{ui.text("overview-534", "GSTIN · PAN · Udyam · approvals")}
															</b>
														</td>
														<td
															className={ui.className("overview-535", "mono nowrap")}
															data-native-key="overview-535"
														>
															{ui.text("overview-536", "text")}
														</td>
														<td data-native-key="overview-537">{ui.text("overview-538", "no")}</td>
														<td data-native-key="overview-539">
															{ui.text("overview-540", "GSTIN validated; approvals free text")}
														</td>
													</tr>
												)}
												{ui.visible("overview-541") && (
													<tr
														data-native-key="overview-541"
														onClick={(event) => ui.activate("overview-541", event)}
													>
														<td data-native-key="overview-542">
															<b data-native-key="overview-543">
																{ui.text("overview-544", "Address · City · State")}
															</b>
														</td>
														<td
															className={ui.className("overview-545", "mono nowrap")}
															data-native-key="overview-545"
														>
															{ui.text("overview-546", "text")}
														</td>
														<td data-native-key="overview-547">{ui.text("overview-548", "no")}</td>
														<td data-native-key="overview-549"></td>
													</tr>
												)}
												{ui.visible("overview-550") && (
													<tr
														data-native-key="overview-550"
														onClick={(event) => ui.activate("overview-550", event)}
													>
														<td data-native-key="overview-551">
															<b data-native-key="overview-552">
																{ui.text(
																	"overview-553",
																	"Contact · Designation · Phone · Email · Alt · Website",
																)}
															</b>
														</td>
														<td
															className={ui.className("overview-554", "mono nowrap")}
															data-native-key="overview-554"
														>
															{ui.text("overview-555", "text")}
														</td>
														<td data-native-key="overview-556">{ui.text("overview-557", "no")}</td>
														<td data-native-key="overview-558">
															{ui.text("overview-559", "Call / WhatsApp from list and page")}
														</td>
													</tr>
												)}
												{ui.visible("overview-560") && (
													<tr
														data-native-key="overview-560"
														onClick={(event) => ui.activate("overview-560", event)}
													>
														<td data-native-key="overview-561">
															<b data-native-key="overview-562">
																{ui.text("overview-563", "Items / services · Lead time · Payment terms")}
															</b>
														</td>
														<td
															className={ui.className("overview-564", "mono nowrap")}
															data-native-key="overview-564"
														>
															{ui.text("overview-565", "text · text · enum")}
														</td>
														<td data-native-key="overview-566">{ui.text("overview-567", "no")}</td>
														<td data-native-key="overview-568"></td>
													</tr>
												)}
												{ui.visible("overview-569") && (
													<tr
														data-native-key="overview-569"
														onClick={(event) => ui.activate("overview-569", event)}
													>
														<td data-native-key="overview-570">
															<b data-native-key="overview-571">
																{ui.text("overview-572", "Rating 1–5 · Status")}
															</b>
														</td>
														<td
															className={ui.className("overview-573", "mono nowrap")}
															data-native-key="overview-573"
														>
															{ui.text("overview-574", "number · enum")}
														</td>
														<td data-native-key="overview-575">{ui.text("overview-576", "no")}</td>
														<td data-native-key="overview-577">
															{ui.text(
																"overview-578",
																"Status Active / On Hold / Blacklisted (reason + Admin)",
															)}
														</td>
													</tr>
												)}
												{ui.visible("overview-579") && (
													<tr
														data-native-key="overview-579"
														onClick={(event) => ui.activate("overview-579", event)}
													>
														<td data-native-key="overview-580">
															<b data-native-key="overview-581">{ui.text("overview-582", "Bank details")}</b>
														</td>
														<td
															className={ui.className("overview-583", "mono nowrap")}
															data-native-key="overview-583"
														>
															{ui.text("overview-584", "text")}
														</td>
														<td data-native-key="overview-585">{ui.text("overview-586", "no")}</td>
														<td data-native-key="overview-587">
															{ui.text("overview-588", "Admin-only visibility")}
														</td>
													</tr>
												)}
												{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
											</>,
										)}
									</tbody>
								</table>
							</div>
						</div>
						{ui.text("overview-659", "\n    ")}
					</div>
					{ui.text("overview-660", "\n  ")}
				</div>
				{ui.text("overview-661", "\n")}
			</section>
		</div>
	);
}
