
const __tpl0 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-saved-" + __r[1]}>
														{ui.text("proposal-saved-" + (__r[1] + 1), __r[2])}
													</option>)
]
const __rows0 = [
[0,171,"Asphalt / hot mix plant"],
[0,173,"Hot-dip galvanizing"],
[0,175,"Pharmaceuticals & bulk drugs"],
[0,177,"Food processing"],
[0,179,"Bakery & biscuits"],
[0,181,"Dairy"],
[0,183,"Edible oil refinery / solvent extraction"],
[0,185,"Textiles, dyeing & processing"],
[0,187,"Chemicals, dyes & paints"],
[0,189,"Powder coating & paint shops"],
[0,191,"Forging & heat treatment"],
[0,193,"Foundry"],
[0,195,"Steel re-rolling mill"],
[0,197,"Aluminium & non-ferrous"],
[0,199,"Ceramics, tiles & sanitaryware"],
[0,201,"Glass"],
[0,203,"Rubber & tyre"],
[0,205,"Paper & corrugated packaging"],
[0,207,"Distillery & brewery"],
[0,209,"Hotels, hospitals & laundries"],
[0,211,"Agro processing (rice, spices, tea, seeds)"],
[0,213,"Plastics & PVC"],
[0,215,"Other industry (type it)"]
]
const __tpl1 = [
(ui, __r) => (<th key={__r[1]}
																style={{ width: __r[2] }}
																data-native-key={"proposal-saved-" + __r[1]}
																onClick={(event) => ui.activate("proposal-saved-" + __r[1], event)}
															>
																{ui.text("proposal-saved-" + (__r[1] + 1), __r[3])}
															</th>)
]
const __rows1 = [
[0,285,"62px","Qty"],
[0,287,"92px","Capacity"],
[0,289,"116px","Unit"],
[0,291,"118px","Make"],
[0,293,"100px","Fuel L/day"]
]
const __tpl2 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-saved-" + __r[1]}>
																						{ui.text("proposal-saved-" + (__r[1] + 1), __r[2])}
																					</option>)
]
const __rows2 = [
[0,309,"Steam boiler (fire-tube)"],
[0,311,"Water-tube boiler"],
[0,313,"Coil-type steam generator"],
[0,315,"Hot water generator"],
[0,317,"Hot air generator"]
]
const __tpl3 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-saved-" + __r[1]}>
																						{ui.text("proposal-saved-" + (__r[1] + 1), __r[2])}
																					</option>)
]
const __rows3 = [
[0,326,"Bogie hearth furnace"],
[0,328,"Melting furnace"],
[0,330,"Crucible furnace"],
[0,332,"Rotary furnace"],
[0,334,"Holding furnace"],
[0,336,"Zinc kettle furnace"],
[0,338,"Ladle preheater"],
[0,340,"Billet heater"]
]
const __tpl4 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-saved-" + __r[1]}>
																						{ui.text("proposal-saved-" + (__r[1] + 1), __r[2])}
																					</option>)
]
const __rows4 = [
[0,345,"Rotary kiln"],
[0,347,"Dryer (tray, tunnel or belt)"],
[0,349,"Rotary dryer"],
[0,351,"Spray dryer"],
[0,353,"Glass melting furnace"],
[0,355,"Annealing lehr"]
]
const __tpl5 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-saved-" + __r[1]}>
																						{ui.text("proposal-saved-" + (__r[1] + 1), __r[2])}
																					</option>)
]
const __rows5 = [
[0,358,"Batch oven"],
[0,360,"Tunnel oven"],
[0,362,"Curing / paint baking oven"],
[0,364,"Drying oven"],
[0,366,"Continuous fryer"],
[0,368,"Stenter"],
[0,370,"Singeing machine"],
[0,372,"Reactor heating"],
[0,374,"Pre-treatment tank heating"],
[0,376,"Tank / bath heating"],
[0,378,"Incinerator / thermal oxidiser"]
]
const __tpl6 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-saved-" + __r[1]}></option>)
]
const __rows6 = [
[0,407],
[0,408],
[0,409],
[0,410],
[0,411],
[0,412],
[0,413],
[0,414]
]
const __tpl7 = [
(ui, __r) => (<div key={__r[1]}
													className={ui.className("proposal-saved-" + __r[1], "sz-tile")}
													data-native-key={"proposal-saved-" + __r[1]}
												>
													<b data-native-key={"proposal-saved-" + (__r[1] + 1)}>
														{ui.text("proposal-saved-" + (__r[1] + 2), __r[2])}
													</b>
													<span data-native-key={"proposal-saved-" + (__r[1] + 3)}>
														{ui.text("proposal-saved-" + (__r[1] + 4), __r[3])}
													</span>
												</div>),
(ui, __r) => (<div key={__r[1]}
													className={ui.className("proposal-saved-" + __r[1], "sz-tile")}
													data-native-key={"proposal-saved-" + __r[1]}
												>
													<b data-native-key={"proposal-saved-" + (__r[1] + 1)}>{ui.text("proposal-saved-" + (__r[1] + 2), __r[2])}</b>
													<span data-native-key={"proposal-saved-" + (__r[1] + 3)}>
														{ui.text("proposal-saved-" + (__r[1] + 4), __r[3])}
													</span>
												</div>)
]
const __rows7 = [
[0,597,"160 TPH","plant capacity"],
[0,602,"—","LPG draw"],
[1,607,"9","manifolds · 2 × 425 kg each"],
[1,612,"18","cylinders · 7,650 kg storage · 2 days basis"],
[1,617,"3","vaporisers · 2 duty + 1 standby"],
[0,622,"13 m × 6 m","gas bank footprint · 78 sqm"],
[0,627,"—","area to be provided · 150 sqm"],
[0,632,"1.6 days","LPG in the bank at full draw"]
]
const __tpl8 = [
(ui, __r) => (ui.visible("proposal-saved-" + __r[1]) && (
																<tr key={__r[1]}
																	className={ui.className("proposal-saved-" + __r[1], "")}
																	data-native-key={"proposal-saved-" + __r[1]}
																	onClick={(event) => ui.activate("proposal-saved-" + __r[1], event)}
																>
																	<td data-native-key={"proposal-saved-" + (__r[1] + 1)}>
																		<textarea
																			data-k={"item"}
																			rows={"1"}
																			aria-label={__r[2]}
																			style={{ height: "34px" }}
																			data-native-key={"proposal-saved-" + (__r[1] + 2)}
																			value={ui.value("proposal-saved-" + (__r[1] + 2), "")}
																			onChange={(event) =>
																				ui.change("proposal-saved-" + (__r[1] + 2), event.target.value, event)
																			}
																		></textarea>
																	</td>
																	<td data-native-key={"proposal-saved-" + (__r[1] + 3)}>
																		<input
																			type={"text"}
																			data-k={"qty"}
																			aria-label={__r[3]}
																			data-native-key={"proposal-saved-" + (__r[1] + 4)}
																			value={ui.value("proposal-saved-" + (__r[1] + 4), "")}
																			onChange={(event) =>
																				ui.change("proposal-saved-" + (__r[1] + 4), event.target.value, event)
																			}
																		/>
																	</td>
																	<td data-native-key={"proposal-saved-" + (__r[1] + 5)}>
																		<input
																			type={"number"}
																			step={"0.01"}
																			min={"0"}
																			inputMode={"decimal"}
																			placeholder={"0"}
																			data-k={"amount"}
																			aria-label={__r[4]}
																			data-native-key={"proposal-saved-" + (__r[1] + 6)}
																			value={ui.value("proposal-saved-" + (__r[1] + 6), "")}
																			onChange={(event) =>
																				ui.change("proposal-saved-" + (__r[1] + 6), event.target.value, event)
																			}
																		/>
																	</td>
																	<td data-native-key={"proposal-saved-" + (__r[1] + 7)}>
																		<select
																			data-k={"gst"}
																			aria-label={__r[5]}
																			data-native-key={"proposal-saved-" + (__r[1] + 8)}
																			value={ui.value("proposal-saved-" + (__r[1] + 8), "18")}
																			onChange={(event) =>
																				ui.change("proposal-saved-" + (__r[1] + 8), event.target.value, event)
																			}
																		>
																			<option data-native-key={"proposal-saved-" + (__r[1] + 9)}>
																				{ui.text("proposal-saved-" + (__r[1] + 10), "18%")}
																			</option>
																			<option data-native-key={"proposal-saved-" + (__r[1] + 11)}>
																				{ui.text("proposal-saved-" + (__r[1] + 12), "5%")}
																			</option>
																		</select>
																	</td>
																	<td data-native-key={"proposal-saved-" + (__r[1] + 13)}>
																		<button
																			type={"button"}
																			className={ui.className("proposal-saved-" + (__r[1] + 14), "btn small ghost danger")}
																			title={"Remove line"}
																			aria-label={__r[6]}
																			data-rm={__r[7]}
																			data-native-key={"proposal-saved-" + (__r[1] + 14)}
																			onClick={(event) => ui.activate("proposal-saved-" + (__r[1] + 14), event)}
																		>
																			{ui.text("proposal-saved-" + (__r[1] + 15), "✕")}
																		</button>
																	</td>
																</tr>
															))
]
const __rows8 = [
[0,658,"Item 1","Quantity 1","Amount 1","GST 1","Remove line 1","0"],
[0,674,"Item 2","Quantity 2","Amount 2","GST 2","Remove line 2","1"],
[0,690,"Item 3","Quantity 3","Amount 3","GST 3","Remove line 3","2"],
[0,706,"Item 4","Quantity 4","Amount 4","GST 4","Remove line 4","3"],
[0,722,"Item 5","Quantity 5","Amount 5","GST 5","Remove line 5","4"],
[0,738,"Item 6","Quantity 6","Amount 6","GST 6","Remove line 6","5"],
[0,754,"Item 7","Quantity 7","Amount 7","GST 7","Remove line 7","6"],
[0,770,"Item 8","Quantity 8","Amount 8","GST 8","Remove line 8","7"],
[0,786,"Item 9","Quantity 9","Amount 9","GST 9","Remove line 9","8"],
[0,802,"Item 10","Quantity 10","Amount 10","GST 10","Remove line 10","9"],
[0,818,"Item 11","Quantity 11","Amount 11","GST 11","Remove line 11","10"],
[0,834,"Item 12","Quantity 12","Amount 12","GST 12","Remove line 12","11"],
[0,850,"Item 13","Quantity 13","Amount 13","GST 13","Remove line 13","12"],
[0,866,"Item 14","Quantity 14","Amount 14","GST 14","Remove line 14","13"],
[0,882,"Item 15","Quantity 15","Amount 15","GST 15","Remove line 15","14"],
[0,898,"Item 16","Quantity 16","Amount 16","GST 16","Remove line 16","15"]
]
const __tpl9 = [
(ui, __r) => (<div key={__r[1]}
												className={ui.className("proposal-saved-" + __r[1], "kpi")}
												data-native-key={"proposal-saved-" + __r[1]}
											>
												<b data-native-key={"proposal-saved-" + (__r[1] + 1)}>
													{ui.text("proposal-saved-" + (__r[1] + 2), "—")}
												</b>
												<span data-native-key={"proposal-saved-" + (__r[1] + 3)}>
													{ui.text("proposal-saved-" + (__r[1] + 4), __r[2])}
												</span>
											</div>)
]
const __rows9 = [
[0,994,"saved a month, 19-month average"],
[0,999,"saved across the historical price records"],
[0,1004,"saved a year, annualised"],
[0,1009,"CO₂ avoided a year (−24.2%)"],
[0,1014,"vs furnace oil (Annexure II)"],
[0,1019,"funded by Clear Energy (zero capex)"],
[0,1024,"LPG draw vs 750 kg/hr of vaporisers"]
]
const __tpl10 = [
(ui, __r) => (<th key={__r[1]}
												style={{ width: "170px" }}
												data-native-key={"proposal-saved-" + __r[1]}
												onClick={(event) => ui.activate("proposal-saved-" + __r[1], event)}
											>
												{ui.text("proposal-saved-" + (__r[1] + 1), __r[2])}
											</th>),
(ui, __r) => (<th key={__r[1]}
												data-native-key={"proposal-saved-" + __r[1]}
												onClick={(event) => ui.activate("proposal-saved-" + __r[1], event)}
											>
												{ui.text("proposal-saved-" + (__r[1] + 1), __r[2])}
											</th>)
]
const __rows10 = [
[0,1136,"Month"],
[0,1138,"Price date"],
[1,1140,"Furnace oil ₹/L"],
[1,1142,"LDO ₹/L"],
[1,1144,"HSD ₹/L"],
[1,1146,"LPG ₹/kg (HPCL)"]
]
const __tpl11 = [
(ui, __r) => (ui.visible("proposal-saved-" + __r[1]) && (
													<tr key={__r[1]}
														data-month={__r[2]}
														data-native-key={"proposal-saved-" + __r[1]}
														onClick={(event) => ui.activate("proposal-saved-" + __r[1], event)}
													>
														<td data-native-key={"proposal-saved-" + (__r[1] + 1)}>
															<input
																type={"month"}
																data-k={"month"}
																aria-label={"Month"}
																data-native-key={"proposal-saved-" + (__r[1] + 2)}
																value={ui.value("proposal-saved-" + (__r[1] + 2), "")}
																onChange={(event) =>
																	ui.change("proposal-saved-" + (__r[1] + 2), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"proposal-saved-" + (__r[1] + 3)}>
															<input
																type={"date"}
																data-k={"date"}
																aria-label={__r[3]}
																data-native-key={"proposal-saved-" + (__r[1] + 4)}
																value={ui.value("proposal-saved-" + (__r[1] + 4), "")}
																onChange={(event) =>
																	ui.change("proposal-saved-" + (__r[1] + 4), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"proposal-saved-" + (__r[1] + 5)}>
															<input
																type={"number"}
																step={"0.01"}
																inputMode={"decimal"}
																data-k={"FO"}
																aria-label={__r[4]}
																data-native-key={"proposal-saved-" + (__r[1] + 6)}
																value={ui.value("proposal-saved-" + (__r[1] + 6), "")}
																onChange={(event) =>
																	ui.change("proposal-saved-" + (__r[1] + 6), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"proposal-saved-" + (__r[1] + 7)}>
															<input
																type={"number"}
																step={"0.01"}
																inputMode={"decimal"}
																data-k={"LDO"}
																aria-label={__r[5]}
																data-native-key={"proposal-saved-" + (__r[1] + 8)}
																value={ui.value("proposal-saved-" + (__r[1] + 8), "")}
																onChange={(event) =>
																	ui.change("proposal-saved-" + (__r[1] + 8), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"proposal-saved-" + (__r[1] + 9)}>
															<input
																type={"number"}
																step={"0.01"}
																inputMode={"decimal"}
																data-k={"HSD"}
																aria-label={__r[6]}
																className={ui.className("proposal-saved-" + (__r[1] + 10), "missing")}
																data-native-key={"proposal-saved-" + (__r[1] + 10)}
																value={ui.value("proposal-saved-" + (__r[1] + 10), "")}
																onChange={(event) =>
																	ui.change("proposal-saved-" + (__r[1] + 10), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"proposal-saved-" + (__r[1] + 11)}>
															<input
																type={"number"}
																step={"0.01"}
																inputMode={"decimal"}
																data-k={"LPG"}
																aria-label={__r[7]}
																data-native-key={"proposal-saved-" + (__r[1] + 12)}
																value={ui.value("proposal-saved-" + (__r[1] + 12), "")}
																onChange={(event) =>
																	ui.change("proposal-saved-" + (__r[1] + 12), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"proposal-saved-" + (__r[1] + 13)}>
															<button
																type={"button"}
																className={ui.className("proposal-saved-" + (__r[1] + 14), "btn small ghost danger")}
																data-del={__r[8]}
																data-native-key={"proposal-saved-" + (__r[1] + 14)}
																onClick={(event) => ui.activate("proposal-saved-" + (__r[1] + 14), event)}
															>
																{ui.text("proposal-saved-" + (__r[1] + 15), "Remove")}
															</button>
														</td>
													</tr>
												))
]
const __rows11 = [
[0,1151,"2026-09","Price date September 2026","FO price September 2026","LDO price September 2026","HSD price September 2026","LPG price September 2026","2026-09"],
[0,1167,"2026-08","Price date August 2026","FO price August 2026","LDO price August 2026","HSD price August 2026","LPG price August 2026","2026-08"],
[0,1183,"2026-07","Price date July 2026","FO price July 2026","LDO price July 2026","HSD price July 2026","LPG price July 2026","2026-07"],
[0,1199,"2026-06","Price date June 2026","FO price June 2026","LDO price June 2026","HSD price June 2026","LPG price June 2026","2026-06"],
[0,1215,"2026-05","Price date May 2026","FO price May 2026","LDO price May 2026","HSD price May 2026","LPG price May 2026","2026-05"],
[0,1231,"2026-04","Price date April 2026","FO price April 2026","LDO price April 2026","HSD price April 2026","LPG price April 2026","2026-04"],
[0,1247,"2026-03","Price date March 2026","FO price March 2026","LDO price March 2026","HSD price March 2026","LPG price March 2026","2026-03"],
[0,1263,"2026-02","Price date February 2026","FO price February 2026","LDO price February 2026","HSD price February 2026","LPG price February 2026","2026-02"],
[0,1279,"2026-01","Price date January 2026","FO price January 2026","LDO price January 2026","HSD price January 2026","LPG price January 2026","2026-01"],
[0,1295,"2025-12","Price date December 2025","FO price December 2025","LDO price December 2025","HSD price December 2025","LPG price December 2025","2025-12"],
[0,1311,"2025-11","Price date November 2025","FO price November 2025","LDO price November 2025","HSD price November 2025","LPG price November 2025","2025-11"],
[0,1327,"2025-10","Price date October 2025","FO price October 2025","LDO price October 2025","HSD price October 2025","LPG price October 2025","2025-10"],
[0,1343,"2025-09","Price date September 2025","FO price September 2025","LDO price September 2025","HSD price September 2025","LPG price September 2025","2025-09"],
[0,1359,"2025-08","Price date August 2025","FO price August 2025","LDO price August 2025","HSD price August 2025","LPG price August 2025","2025-08"],
[0,1375,"2025-07","Price date July 2025","FO price July 2025","LDO price July 2025","HSD price July 2025","LPG price July 2025","2025-07"],
[0,1391,"2025-06","Price date June 2025","FO price June 2025","LDO price June 2025","HSD price June 2025","LPG price June 2025","2025-06"],
[0,1407,"2025-05","Price date May 2025","FO price May 2025","LDO price May 2025","HSD price May 2025","LPG price May 2025","2025-05"],
[0,1423,"2025-04","Price date April 2025","FO price April 2025","LDO price April 2025","HSD price April 2025","LPG price April 2025","2025-04"],
[0,1439,"2025-03","Price date March 2025","FO price March 2025","LDO price March 2025","HSD price March 2025","LPG price March 2025","2025-03"]
]
const __tpl12 = [
(ui, __r) => (<label key={__r[1]}
										className={ui.className("proposal-saved-" + __r[1], "f")}
										data-native-key={"proposal-saved-" + __r[1]}
									>
										<span data-native-key={"proposal-saved-" + (__r[1] + 1)}>
											{ui.text("proposal-saved-" + (__r[1] + 2), __r[2])}
										</span>
										<input
											type={"number"}
											step={"any"}
											data-key={__r[3]}
											id={__r[4]}
											data-native-key={"proposal-saved-" + (__r[1] + 3)}
											value={ui.value("proposal-saved-" + (__r[1] + 3), "")}
											onChange={(event) => ui.change("proposal-saved-" + (__r[1] + 3), event.target.value, event)}
										/>
									</label>)
]
const __rows12 = [
[0,1478,"Factor, furnace oil","factor.FO","set-factor-FO"],
[0,1482,"Factor, LDO","factor.LDO","set-factor-LDO"],
[0,1486,"Factor, HSD","factor.HSD","set-factor-HSD"],
[0,1490,"Factor, tyre oil","factor.TYRE","set-factor-TYRE"],
[0,1494,"Pre-heating FO, ₹/L","preheat.FO","set-preheat-FO"],
[0,1498,"Pre-heating LDO, ₹/L","preheat.LDO","set-preheat-LDO"],
[0,1502,"Pre-heating HSD, ₹/L","preheat.HSD","set-preheat-HSD"],
[0,1506,"Pre-heating tyre oil, ₹/L","preheat.TYRE","set-preheat-TYRE"],
[0,1510,"Liquid-fuel transport, ₹/L","transport","set-transport"],
[0,1514,"Maintenance loading, %","maintPct","set-maintPct"],
[0,1518,"Months in comparison","months","set-months"],
[0,1522,"Months at customer price","customerPriceMonths","set-customerPriceMonths"],
[0,1526,"Default LPG discount, ₹/kg","discount","set-discount"],
[0,1530,"Default installation days","installDays","set-installDays"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ProposalSavedScreen({ ui }) {
	return (
		<div className="native-document native-proposal" data-native-screen="proposal-saved">
			<div
				className={ui.className("proposal-saved-1", "app-shell")}
				id={"shell"}
				data-native-key="proposal-saved-1"
			>
				{ui.text("proposal-saved-2", "\n  ")}
				<aside
					className={ui.className("proposal-saved-3", "app-side")}
					aria-label={"Grid"}
					data-native-key="proposal-saved-3"
				>
					{ui.text("proposal-saved-4", "\n    ")}
					<span className={ui.className("proposal-saved-5", "brand")} data-native-key="proposal-saved-5">
						<span
							className={ui.className("proposal-saved-6", "brand-logo")}
							role={"img"}
							aria-label={"Clear Energy"}
							data-native-key="proposal-saved-6"
							onClick={(event) => ui.activate("proposal-saved-6", event)}
						></span>
					</span>
					{ui.text("proposal-saved-7", "\n    ")}
					<nav
						className={ui.className("proposal-saved-8", "app-nav")}
						aria-label={"Proposal builder"}
						data-native-key="proposal-saved-8"
					>
						{ui.text("proposal-saved-9", "\n      ")}
						<div
							className={ui.className("proposal-saved-10", "nav-group")}
							data-native-key="proposal-saved-10"
						>
							<h6 data-native-key="proposal-saved-11">{ui.text("proposal-saved-12", "Proposals")}</h6>
							{ui.text("proposal-saved-13", "\n        ")}
							<button
								className={ui.className("proposal-saved-14", "nav-item")}
								type={"button"}
								data-tab={"new"}
								aria-selected={"false"}
								data-native-key="proposal-saved-14"
								onClick={(event) => ui.activate("proposal-saved-14", event)}
							>
								<svg
									width={"16"}
									height={"16"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									strokeLinecap={"round"}
									strokeLinejoin={"round"}
									data-native-key="proposal-saved-15"
								>
									<path d={"M6 2h8l6 6v14H6z"} data-native-key="proposal-saved-16"></path>
									<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="proposal-saved-17"></path>
								</svg>
								{ui.text("proposal-saved-18", "New proposal")}
							</button>
							{ui.text("proposal-saved-19", "\n        ")}
							<button
								className={ui.className("proposal-saved-20", "nav-item")}
								type={"button"}
								data-tab={"saved"}
								aria-selected={"true"}
								data-native-key="proposal-saved-20"
								onClick={(event) => ui.activate("proposal-saved-20", event)}
							>
								<svg
									width={"16"}
									height={"16"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									strokeLinecap={"round"}
									strokeLinejoin={"round"}
									data-native-key="proposal-saved-21"
								>
									<path
										d={"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}
										data-native-key="proposal-saved-22"
									></path>
								</svg>
								{ui.text("proposal-saved-23", "Saved proposals")}
								<span
									className={ui.className("proposal-saved-24", "cnt")}
									data-saved-count={""}
									data-native-key="proposal-saved-24"
									onClick={(event) => ui.activate("proposal-saved-24", event)}
								>
									{ui.text("proposal-saved-25", "0")}
								</span>
							</button>
							{ui.text("proposal-saved-26", "\n      ")}
						</div>
						{ui.text("proposal-saved-27", "\n      ")}
						<div
							className={ui.className("proposal-saved-28", "nav-group")}
							data-native-key="proposal-saved-28"
						>
							<h6 data-native-key="proposal-saved-29">{ui.text("proposal-saved-30", "Admin")}</h6>
							{ui.text("proposal-saved-31", "\n        ")}
							<button
								className={ui.className("proposal-saved-32", "nav-item")}
								type={"button"}
								data-tab={"prices"}
								aria-selected={"false"}
								data-native-key="proposal-saved-32"
								onClick={(event) => ui.activate("proposal-saved-32", event)}
							>
								<svg
									width={"16"}
									height={"16"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									strokeLinecap={"round"}
									strokeLinejoin={"round"}
									data-native-key="proposal-saved-33"
								>
									<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="proposal-saved-34"></path>
								</svg>
								{ui.text("proposal-saved-35", "Monthly prices")}
							</button>
							{ui.text("proposal-saved-36", "\n      ")}
						</div>
						{ui.text("proposal-saved-37", "\n    ")}
					</nav>
					{ui.text("proposal-saved-38", "\n    ")}
					<div className={ui.className("proposal-saved-39", "side-foot")} data-native-key="proposal-saved-39">
						{ui.text("proposal-saved-40", "Clear Energy · Proposal builder")}
					</div>
					{ui.text("proposal-saved-41", "\n  ")}
				</aside>
				{ui.text("proposal-saved-42", "\n\n  ")}
				<div className={ui.className("proposal-saved-43", "app-main")} data-native-key="proposal-saved-43">
					{ui.text("proposal-saved-44", "\n    ")}
					<header className={ui.className("proposal-saved-45", "topbar")} data-native-key="proposal-saved-45">
						{ui.text("proposal-saved-46", "\n      ")}
						<span
							className={ui.className("proposal-saved-47", "brand-mark")}
							role={"img"}
							aria-label={"Clear Energy"}
							id={"topMark"}
							hidden={true}
							data-native-key="proposal-saved-47"
							onClick={(event) => ui.activate("proposal-saved-47", event)}
						></span>
						{ui.text("proposal-saved-48", "\n      ")}
						<div data-native-key="proposal-saved-49">
							<div
								className={ui.className("proposal-saved-50", "crumb")}
								id={"crumb"}
								data-native-key="proposal-saved-50"
							>
								{ui.text("proposal-saved-51", "Workspace › ")}
								<b data-native-key="proposal-saved-52">{ui.text("proposal-saved-53", "Proposals")}</b>
							</div>
							<h1 id={"pageTitle"} data-native-key="proposal-saved-54">
								{ui.heading("proposal-saved-55", "Proposal builder")}
							</h1>
						</div>
						{ui.text("proposal-saved-56", "\n      ")}
						<div className={ui.className("proposal-saved-57", "t-right")} data-native-key="proposal-saved-57">
							{ui.text("proposal-saved-58", "\n        ")}
							<div
								className={ui.className("proposal-saved-59", "seg")}
								role={"tablist"}
								aria-label={"Sections"}
								id={"topTabs"}
								hidden={true}
								data-native-key="proposal-saved-59"
								onClick={(event) => ui.activate("proposal-saved-59", event)}
							>
								{ui.text("proposal-saved-60", "\n          ")}
								<button
									role={"tab"}
									type={"button"}
									data-tab={"new"}
									aria-selected={"false"}
									data-native-key="proposal-saved-61"
									onClick={(event) => ui.activate("proposal-saved-61", event)}
								>
									{ui.text("proposal-saved-62", "New proposal")}
								</button>
								{ui.text("proposal-saved-63", "\n          ")}
								<button
									role={"tab"}
									type={"button"}
									data-tab={"saved"}
									aria-selected={"true"}
									data-native-key="proposal-saved-64"
									onClick={(event) => ui.activate("proposal-saved-64", event)}
								>
									{ui.text("proposal-saved-65", "Saved ")}
									<span
										className={ui.className("proposal-saved-66", "cnt")}
										data-saved-count={""}
										data-native-key="proposal-saved-66"
										onClick={(event) => ui.activate("proposal-saved-66", event)}
									>
										{ui.text("proposal-saved-67", "0")}
									</span>
								</button>
								{ui.text("proposal-saved-68", "\n          ")}
								<button
									role={"tab"}
									type={"button"}
									data-tab={"prices"}
									aria-selected={"false"}
									data-native-key="proposal-saved-69"
									onClick={(event) => ui.activate("proposal-saved-69", event)}
								>
									{ui.text("proposal-saved-70", "Monthly prices")}
								</button>
								{ui.text("proposal-saved-71", "\n        ")}
							</div>
							{ui.text("proposal-saved-72", "\n      ")}
						</div>
						{ui.text("proposal-saved-73", "\n    ")}
					</header>
					{ui.text("proposal-saved-74", "\n\n    ")}
					<div className={ui.className("proposal-saved-75", "content")} data-native-key="proposal-saved-75">
						{ui.text("proposal-saved-76", "\n      ")}
						{ui.text("proposal-saved-78", "\n      ")}
						<section
							id={"view-new"}
							role={"tabpanel"}
							hidden={true}
							data-native-key="proposal-saved-79"
							onClick={(event) => ui.activate("proposal-saved-79", event)}
						>
							{ui.text("proposal-saved-80", "\n        ")}
							<div
								className={ui.className("proposal-saved-81", "callout info")}
								id={"leadBar"}
								hidden={true}
								style={{ marginBottom: "14px" }}
								data-native-key="proposal-saved-81"
							>
								<span id={"leadBarText"} data-native-key="proposal-saved-82"></span>
								<button
									className={ui.className("proposal-saved-83", "btn small")}
									id={"leadBarClose"}
									type={"button"}
									data-native-key="proposal-saved-83"
									onClick={(event) => ui.activate("proposal-saved-83", event)}
								>
									{ui.text("proposal-saved-84", "Dismiss")}
								</button>
							</div>
							{ui.text("proposal-saved-85", "\n        ")}
							<div
								className={ui.className("proposal-saved-86", "callout")}
								id={"exampleBar"}
								style={{ marginBottom: "14px" }}
								data-native-key="proposal-saved-86"
							>
								<span id={"exampleText"} data-native-key="proposal-saved-87">
									{ui.text(
										"proposal-saved-88",
										"Example filled in: KNR Constructions Limited. Replace with your customer’s details.",
									)}
								</span>
								<button
									className={ui.className("proposal-saved-89", "btn small")}
									id={"clearForm"}
									type={"button"}
									data-native-key="proposal-saved-89"
									onClick={(event) => ui.activate("proposal-saved-89", event)}
								>
									{ui.text("proposal-saved-90", "Start blank")}
								</button>
							</div>
							{ui.text("proposal-saved-91", "\n        ")}
							<div className={ui.className("proposal-saved-92", "grid")} data-native-key="proposal-saved-92">
								{ui.text("proposal-saved-93", "\n          ")}
								<form
									id={"form"}
									autoComplete={"off"}
									noValidate={true}
									data-native-key="proposal-saved-94"
									onSubmit={(event) => ui.submit("proposal-saved-94", event)}
								>
									{ui.text("proposal-saved-95", "\n            ")}
									<fieldset
										className={ui.className("proposal-saved-96", "card v11box")}
										data-native-key="proposal-saved-96"
									>
										{ui.text("proposal-saved-97", "\n              ")}
										<legend
											className={ui.className("proposal-saved-98", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-saved-98"
										>
											<b data-native-key="proposal-saved-99">{ui.text("proposal-saved-100", "Customer")}</b>
											<small data-native-key="proposal-saved-101">
												{ui.text("proposal-saved-102", "shown on the cover and throughout")}
											</small>
											<button
												type={"button"}
												className={ui.className("proposal-saved-103", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-saved-103"
												onClick={(event) => ui.activate("proposal-saved-103", event)}
											></button>
										</legend>
										{ui.text("proposal-saved-104", "\n              ")}
										<div
											className={ui.className("proposal-saved-105", "row")}
											data-native-key="proposal-saved-105"
										>
											{ui.text("proposal-saved-106", "\n                ")}
											<label
												className={ui.className("proposal-saved-107", "f span2")}
												data-native-key="proposal-saved-107"
											>
												<span data-native-key="proposal-saved-108">
													{ui.text("proposal-saved-109", "Company name")}
												</span>
												<input
													type={"text"}
													id={"company"}
													placeholder={"e.g. KNR Constructions Limited"}
													data-native-key="proposal-saved-110"
													value={ui.value("proposal-saved-110", "")}
													onChange={(event) => ui.change("proposal-saved-110", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-111", "\n                ")}
											<label
												className={ui.className("proposal-saved-112", "f")}
												data-native-key="proposal-saved-112"
											>
												<span data-native-key="proposal-saved-113">
													{ui.text("proposal-saved-114", "Short name used in the text")}
												</span>
												<input
													type={"text"}
													id={"shortName"}
													placeholder={"e.g. KNR"}
													data-native-key="proposal-saved-115"
													value={ui.value("proposal-saved-115", "")}
													onChange={(event) => ui.change("proposal-saved-115", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-116", "\n                ")}
											<label
												className={ui.className("proposal-saved-117", "f")}
												data-native-key="proposal-saved-117"
											>
												<span data-native-key="proposal-saved-118">
													{ui.text("proposal-saved-119", "Kind attention ")}
													<i data-native-key="proposal-saved-120">
														{ui.text("proposal-saved-121", "(name, designation)")}
													</i>
												</span>
												<input
													type={"text"}
													id={"attention"}
													placeholder={"Mr. A. Sridhar Reddy, DGM – Mechanical"}
													data-native-key="proposal-saved-122"
													value={ui.value("proposal-saved-122", "")}
													onChange={(event) => ui.change("proposal-saved-122", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-123", "\n                ")}
											<label
												className={ui.className("proposal-saved-124", "f span2")}
												data-native-key="proposal-saved-124"
											>
												<span data-native-key="proposal-saved-125">
													{ui.text("proposal-saved-126", "Address")}
												</span>
												<input
													type={"text"}
													id={"address"}
													placeholder={"Plot No., area, city PIN, state"}
													data-native-key="proposal-saved-127"
													value={ui.value("proposal-saved-127", "")}
													onChange={(event) => ui.change("proposal-saved-127", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-128", "\n              ")}
										</div>
										{ui.text("proposal-saved-129", "\n              ")}
										<div
											className={ui.className("proposal-saved-130", "row")}
											data-native-key="proposal-saved-130"
										>
											{ui.text("proposal-saved-131", "\n                ")}
											<div
												className={ui.className("proposal-saved-132", "f span2")}
												data-native-key="proposal-saved-132"
											>
												<span data-native-key="proposal-saved-133">
													{ui.text("proposal-saved-134", "Customer logo ")}
													<i data-native-key="proposal-saved-135">
														{ui.text("proposal-saved-136", "(PNG or JPG, optional)")}
													</i>
												</span>
												{ui.text("proposal-saved-137", "\n                  ")}
												<div
													className={ui.className("proposal-saved-138", "logo-drop")}
													data-native-key="proposal-saved-138"
												>
													{ui.text("proposal-saved-139", "\n                    ")}
													<div
														className={ui.className("proposal-saved-140", "logo-box")}
														id={"logoBox"}
														data-native-key="proposal-saved-140"
													>
														<em data-native-key="proposal-saved-141">
															{ui.text("proposal-saved-142", "No logo")}
														</em>
													</div>
													{ui.text("proposal-saved-143", "\n                    ")}
													<label
														className={ui.className("proposal-saved-144", "btn small")}
														htmlFor={"logoFile"}
														data-native-key="proposal-saved-144"
													>
														{ui.text("proposal-saved-145", "Upload logo")}
													</label>
													{ui.text("proposal-saved-146", "\n                    ")}
													<input
														type={"file"}
														id={"logoFile"}
														accept={"image/png,image/jpeg,image/webp"}
														hidden={true}
														data-native-key="proposal-saved-147"
														onChange={(event) => ui.file("proposal-saved-147", event.target.files)}
													/>
													{ui.text("proposal-saved-148", "\n                    ")}
													<button
														className={ui.className("proposal-saved-149", "btn small ghost")}
														type={"button"}
														id={"logoRemove"}
														hidden={true}
														data-native-key="proposal-saved-149"
														onClick={(event) => ui.activate("proposal-saved-149", event)}
													>
														{ui.text("proposal-saved-150", "Remove")}
													</button>
													{ui.text("proposal-saved-151", "\n                  ")}
												</div>
												{ui.text("proposal-saved-152", "\n                ")}
											</div>
											{ui.text("proposal-saved-153", "\n              ")}
										</div>
										{ui.text("proposal-saved-154", "\n            ")}
									</fieldset>
									{ui.text("proposal-saved-155", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-saved-156", "card v11box")}
										data-native-key="proposal-saved-156"
									>
										{ui.text("proposal-saved-157", "\n              ")}
										<legend
											className={ui.className("proposal-saved-158", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-saved-158"
										>
											<b data-native-key="proposal-saved-159">{ui.text("proposal-saved-160", "Plant")}</b>
											<small data-native-key="proposal-saved-161">
												{ui.text("proposal-saved-162", "industry sets the wording · equipment optional")}
											</small>
											<button
												type={"button"}
												className={ui.className("proposal-saved-163", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-saved-163"
												onClick={(event) => ui.activate("proposal-saved-163", event)}
											></button>
										</legend>
										{ui.text("proposal-saved-164", "\n              ")}
										<div
											className={ui.className("proposal-saved-165", "row")}
											data-native-key="proposal-saved-165"
										>
											{ui.text("proposal-saved-166", "\n                ")}
											<label
												className={ui.className("proposal-saved-167", "f")}
												data-native-key="proposal-saved-167"
											>
												<span data-native-key="proposal-saved-168">
													{ui.text("proposal-saved-169", "Industry (plant type)")}
												</span>
												<select
													id={"industry"}
													data-native-key="proposal-saved-170"
													value={ui.value("proposal-saved-170", "asphalt")}
													onChange={(event) => ui.change("proposal-saved-170", event.target.value, event)}
												>
													{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
												</select>
											</label>
											{ui.text("proposal-saved-217", "\n                ")}
											<label
												className={ui.className("proposal-saved-218", "f")}
												id={"industryOtherWrap"}
												hidden={true}
												data-native-key="proposal-saved-218"
											>
												<span data-native-key="proposal-saved-219">
													{ui.text("proposal-saved-220", "Industry name ")}
													<i data-native-key="proposal-saved-221">
														{ui.text("proposal-saved-222", "(optional)")}
													</i>
												</span>
												<input
													type={"text"}
													id={"industryOther"}
													placeholder={"e.g. Asbestos sheet manufacturing"}
													data-native-key="proposal-saved-223"
													value={ui.value("proposal-saved-223", "")}
													onChange={(event) => ui.change("proposal-saved-223", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-224", "\n                ")}
											<label
												className={ui.className("proposal-saved-225", "f")}
												id={"plantTypeWrap"}
												data-native-key="proposal-saved-225"
											>
												<span data-native-key="proposal-saved-226">
													{ui.text("proposal-saved-227", "Plant type ")}
													<i data-native-key="proposal-saved-228">
														{ui.text("proposal-saved-229", "(optional)")}
													</i>
												</span>
												<select
													id={"plantType"}
													data-native-key="proposal-saved-230"
													value={ui.value("proposal-saved-230", "")}
													onChange={(event) => ui.change("proposal-saved-230", event.target.value, event)}
												>
													<option data-native-key="proposal-saved-231">
														{ui.text("proposal-saved-232", "Not specified")}
													</option>
													<option data-native-key="proposal-saved-233">
														{ui.text("proposal-saved-234", "Batch Mix")}
													</option>
													<option data-native-key="proposal-saved-235">
														{ui.text("proposal-saved-236", "Drum Mix")}
													</option>
												</select>
											</label>
											{ui.text("proposal-saved-237", "\n              ")}
										</div>
										{ui.text("proposal-saved-238", "\n              ")}
										<div
											className={ui.className("proposal-saved-239", "f")}
											style={{ marginTop: "12px" }}
											data-native-key="proposal-saved-239"
										>
											<span data-native-key="proposal-saved-240">
												{ui.text("proposal-saved-241", "Fuel the plant runs on today")}
											</span>
											{ui.text("proposal-saved-242", "\n                ")}
											<div
												className={ui.className("proposal-saved-243", "segs")}
												id={"fuelSegs"}
												data-native-key="proposal-saved-243"
											>
												{ui.text("proposal-saved-244", "\n                  ")}
												<label
													className={ui.className("proposal-saved-245", "seg")}
													data-native-key="proposal-saved-245"
												>
													<input
														type={"radio"}
														name={"fuel"}
														data-native-key="proposal-saved-246"
														checked={ui.checked("proposal-saved-246", false)}
														onChange={(event) => ui.change("proposal-saved-246", event.target.checked, event)}
													/>
													{ui.text("proposal-saved-247", "Furnace oil ")}
													<small data-native-key="proposal-saved-248">
														{ui.text("proposal-saved-249", "FO")}
													</small>
												</label>
												{ui.text("proposal-saved-250", "\n                  ")}
												<label
													className={ui.className("proposal-saved-251", "seg")}
													data-native-key="proposal-saved-251"
												>
													<input
														type={"radio"}
														name={"fuel"}
														data-native-key="proposal-saved-252"
														checked={ui.checked("proposal-saved-252", false)}
														onChange={(event) => ui.change("proposal-saved-252", event.target.checked, event)}
													/>
													{ui.text("proposal-saved-253", "Light diesel oil ")}
													<small data-native-key="proposal-saved-254">
														{ui.text("proposal-saved-255", "LDO")}
													</small>
												</label>
												{ui.text("proposal-saved-256", "\n                  ")}
												<label
													className={ui.className("proposal-saved-257", "seg")}
													data-native-key="proposal-saved-257"
												>
													<input
														type={"radio"}
														name={"fuel"}
														data-native-key="proposal-saved-258"
														checked={ui.checked("proposal-saved-258", false)}
														onChange={(event) => ui.change("proposal-saved-258", event.target.checked, event)}
													/>
													{ui.text("proposal-saved-259", "High speed diesel ")}
													<small data-native-key="proposal-saved-260">
														{ui.text("proposal-saved-261", "HSD")}
													</small>
												</label>
												{ui.text("proposal-saved-262", "\n                  ")}
												<label
													className={ui.className("proposal-saved-263", "seg")}
													data-native-key="proposal-saved-263"
												>
													<input
														type={"radio"}
														name={"fuel"}
														data-native-key="proposal-saved-264"
														checked={ui.checked("proposal-saved-264", false)}
														onChange={(event) => ui.change("proposal-saved-264", event.target.checked, event)}
													/>
													{ui.text("proposal-saved-265", "Tyre oil ")}
													<small data-native-key="proposal-saved-266">
														{ui.text("proposal-saved-267", "sold as LDO")}
													</small>
												</label>
												{ui.text("proposal-saved-268", "\n                ")}
											</div>
											{ui.text("proposal-saved-269", "\n              ")}
										</div>
										{ui.text("proposal-saved-270", "\n              ")}
										<div
											className={ui.className("proposal-saved-271", "f")}
											style={{ marginTop: "14px" }}
											data-native-key="proposal-saved-271"
										>
											<span data-native-key="proposal-saved-272">
												{ui.text("proposal-saved-273", "Equipment being converted ")}
												<i data-native-key="proposal-saved-274">
													{ui.text(
														"proposal-saved-275",
														"(none listed → the proposal says “process heating equipment”)",
													)}
												</i>
											</span>
											{ui.text("proposal-saved-276", "\n                ")}
											<div
												className={ui.className("proposal-saved-277", "tablewrap")}
												data-native-key="proposal-saved-277"
											>
												{ui.text("proposal-saved-278", "\n                  ")}
												<table
													className={ui.className("proposal-saved-279", "grid-t eqt")}
													id={"eqTable"}
													data-native-key="proposal-saved-279"
												>
													{ui.text("proposal-saved-280", "\n                    ")}
													<thead data-native-key="proposal-saved-281">
														<tr
															data-native-key="proposal-saved-282"
															onClick={(event) => ui.activate("proposal-saved-282", event)}
														>
															<th
																data-native-key="proposal-saved-283"
																onClick={(event) => ui.activate("proposal-saved-283", event)}
															>
																{ui.text("proposal-saved-284", "Equipment")}
															</th>
															{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
															<th
																style={{ width: "40px" }}
																data-native-key="proposal-saved-295"
																onClick={(event) => ui.activate("proposal-saved-295", event)}
															></th>
														</tr>
													</thead>
													{ui.text("proposal-saved-296", "\n                    ")}
													<tbody data-native-key="proposal-saved-297">
														{ui.rows(
															"proposal-saved-297",
															<>
																{ui.visible("proposal-saved-298") && (
																	<tr
																		data-i={"0"}
																		data-native-key="proposal-saved-298"
																		onClick={(event) => ui.activate("proposal-saved-298", event)}
																	>
																		<td data-native-key="proposal-saved-299">
																			<select
																				data-k={"eq"}
																				aria-label={"Equipment 1"}
																				data-native-key="proposal-saved-300"
																				value={ui.value("proposal-saved-300", "dryerdrum")}
																				onChange={(event) =>
																					ui.change("proposal-saved-300", event.target.value, event)
																				}
																			>
																				<optgroup
																					label={"Typical for asphalt / hot mix plant"}
																					data-native-key="proposal-saved-301"
																				>
																					<option data-native-key="proposal-saved-302">
																						{ui.text("proposal-saved-303", "Asphalt dryer drum burner")}
																					</option>
																					<option data-native-key="proposal-saved-304">
																						{ui.text("proposal-saved-305", "Thermic fluid heater")}
																					</option>
																					<option data-native-key="proposal-saved-306">
																						{ui.text("proposal-saved-307", "Bitumen heater / decanter")}
																					</option>
																				</optgroup>
																				<optgroup
																					label={"Steam and heat transfer"}
																					data-native-key="proposal-saved-308"
																				>
																					{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
																				</optgroup>
																				<optgroup
																					label={"Furnaces and metal heating"}
																					data-native-key="proposal-saved-319"
																				>
																					<option data-native-key="proposal-saved-320">
																						{ui.text("proposal-saved-321", "Reheating furnace")}
																					</option>
																					<option data-native-key="proposal-saved-322">
																						{ui.text("proposal-saved-323", "Forging furnace")}
																					</option>
																					<option data-native-key="proposal-saved-324">
																						{ui.text(
																							"proposal-saved-325",
																							"Heat-treatment furnace (hardening, annealing, tempering)",
																						)}
																					</option>
																					{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
																				</optgroup>
																				<optgroup
																					label={"Kilns, dryers and glass"}
																					data-native-key="proposal-saved-342"
																				>
																					<option data-native-key="proposal-saved-343">
																						{ui.text(
																							"proposal-saved-344",
																							"Kiln (tunnel, roller or shuttle)",
																						)}
																					</option>
																					{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
																				</optgroup>
																				<optgroup
																					label={"Ovens and process heating"}
																					data-native-key="proposal-saved-357"
																				>
																					{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
																				</optgroup>
																				<optgroup
																					label={"Not in the list"}
																					data-native-key="proposal-saved-380"
																				>
																					<option data-native-key="proposal-saved-381">
																						{ui.text("proposal-saved-382", "Other equipment (type it)")}
																					</option>
																				</optgroup>
																			</select>
																			<input
																				type={"text"}
																				data-k={"other"}
																				placeholder={"Name the equipment"}
																				aria-label={"Equipment name 1"}
																				hidden={true}
																				data-native-key="proposal-saved-383"
																				value={ui.value("proposal-saved-383", "")}
																				onChange={(event) =>
																					ui.change("proposal-saved-383", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-saved-384">
																			<input
																				type={"number"}
																				data-k={"qty"}
																				placeholder={"1"}
																				min={"0"}
																				step={"any"}
																				inputMode={"decimal"}
																				aria-label={"Quantity 1"}
																				data-native-key="proposal-saved-385"
																				value={ui.value("proposal-saved-385", "")}
																				onChange={(event) =>
																					ui.change("proposal-saved-385", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-saved-386">
																			<input
																				type={"number"}
																				data-k={"cap"}
																				placeholder={"optional"}
																				min={"0"}
																				step={"any"}
																				inputMode={"decimal"}
																				aria-label={"Capacity 1"}
																				data-native-key="proposal-saved-387"
																				value={ui.value("proposal-saved-387", "")}
																				onChange={(event) =>
																					ui.change("proposal-saved-387", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-saved-388">
																			<input
																				type={"text"}
																				data-k={"unit"}
																				placeholder={"TPH"}
																				aria-label={"Unit 1"}
																				list={"unitList"}
																				data-native-key="proposal-saved-389"
																				value={ui.value("proposal-saved-389", "")}
																				onChange={(event) =>
																					ui.change("proposal-saved-389", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-saved-390">
																			<input
																				type={"text"}
																				data-k={"make"}
																				placeholder={"optional"}
																				aria-label={"Make 1"}
																				data-native-key="proposal-saved-391"
																				value={ui.value("proposal-saved-391", "")}
																				onChange={(event) =>
																					ui.change("proposal-saved-391", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-saved-392">
																			<input
																				type={"number"}
																				data-k={"lpd"}
																				placeholder={"optional"}
																				min={"0"}
																				step={"any"}
																				inputMode={"decimal"}
																				aria-label={"Fuel use litres per day 1"}
																				data-native-key="proposal-saved-393"
																				value={ui.value("proposal-saved-393", "")}
																				onChange={(event) =>
																					ui.change("proposal-saved-393", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-saved-394">
																			<button
																				type={"button"}
																				className={ui.className(
																					"proposal-saved-395",
																					"btn small ghost danger",
																				)}
																				title={"Remove equipment"}
																				data-rmeq={"0"}
																				aria-label={"Remove equipment 1"}
																				data-native-key="proposal-saved-395"
																				onClick={(event) => ui.activate("proposal-saved-395", event)}
																			>
																				{ui.text("proposal-saved-396", "✕")}
																			</button>
																		</td>
																	</tr>
																)}
															</>,
														)}
													</tbody>
													{ui.text("proposal-saved-397", "\n                  ")}
												</table>
												{ui.text("proposal-saved-398", "\n                ")}
											</div>
											{ui.text("proposal-saved-399", "\n                ")}
											<div
												className={ui.className("proposal-saved-400", "actions")}
												style={{ marginTop: "8px" }}
												data-native-key="proposal-saved-400"
											>
												<button
													className={ui.className("proposal-saved-401", "btn small")}
													type={"button"}
													id={"eqAdd"}
													data-native-key="proposal-saved-401"
													onClick={(event) => ui.activate("proposal-saved-401", event)}
												>
													{ui.text("proposal-saved-402", "Add equipment")}
												</button>
												<span
													className={ui.className("proposal-saved-403", "hint")}
													id={"eqHint"}
													data-native-key="proposal-saved-403"
												></span>
											</div>
											{ui.text("proposal-saved-404", "\n              ")}
										</div>
										{ui.text("proposal-saved-405", "\n              ")}
										<datalist id={"unitList"} data-native-key="proposal-saved-406">
											{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
										</datalist>
										{ui.text("proposal-saved-415", "\n              ")}
										<div
											className={ui.className("proposal-saved-416", "row")}
											id={"mobileWrap"}
											style={{ marginTop: "10px" }}
											data-native-key="proposal-saved-416"
										>
											<label
												className={ui.className("proposal-saved-417", "check f span2")}
												data-native-key="proposal-saved-417"
											>
												<input
													type={"checkbox"}
													id={"mobile"}
													data-native-key="proposal-saved-418"
													checked={ui.checked("proposal-saved-418", false)}
													onChange={(event) => ui.change("proposal-saved-418", event.target.checked, event)}
												/>
												{ui.text("proposal-saved-419", " ")}
												<span data-native-key="proposal-saved-420">
													{ui.text("proposal-saved-421", "Plant moves between project sites ")}
													<span
														className={ui.className("proposal-saved-422", "muted")}
														data-native-key="proposal-saved-422"
													>
														{ui.text("proposal-saved-423", "(adds the relocation clause; zero capex only)")}
													</span>
												</span>
											</label>
										</div>
										{ui.text("proposal-saved-424", "\n            ")}
									</fieldset>
									{ui.text("proposal-saved-425", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-saved-426", "card v11box")}
										data-native-key="proposal-saved-426"
									>
										{ui.text("proposal-saved-427", "\n              ")}
										<legend
											className={ui.className("proposal-saved-428", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-saved-428"
										>
											<b data-native-key="proposal-saved-429">{ui.text("proposal-saved-430", "Operation")}</b>
											<small data-native-key="proposal-saved-431">
												{ui.text("proposal-saved-432", "litres of the present fuel")}
											</small>
											<button
												type={"button"}
												className={ui.className("proposal-saved-433", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-saved-433"
												onClick={(event) => ui.activate("proposal-saved-433", event)}
											></button>
										</legend>
										{ui.text("proposal-saved-434", "\n              ")}
										<div
											className={ui.className("proposal-saved-435", "row three")}
											data-native-key="proposal-saved-435"
										>
											{ui.text("proposal-saved-436", "\n                ")}
											<label
												className={ui.className("proposal-saved-437", "f")}
												data-native-key="proposal-saved-437"
											>
												<span data-native-key="proposal-saved-438">
													{ui.text("proposal-saved-439", "Operating hours per day")}
												</span>
												<input
													type={"number"}
													id={"hours"}
													min={"1"}
													max={"24"}
													step={"0.5"}
													inputMode={"decimal"}
													data-native-key="proposal-saved-440"
													value={ui.value("proposal-saved-440", "")}
													onChange={(event) => ui.change("proposal-saved-440", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-441", "\n                ")}
											<label
												className={ui.className("proposal-saved-442", "f")}
												data-native-key="proposal-saved-442"
											>
												<span data-native-key="proposal-saved-443">
													{ui.text("proposal-saved-444", "Daily consumption (litres)")}
												</span>
												<input
													type={"number"}
													id={"dailyL"}
													min={"1"}
													step={"1"}
													inputMode={"decimal"}
													data-native-key="proposal-saved-445"
													value={ui.value("proposal-saved-445", "")}
													onChange={(event) => ui.change("proposal-saved-445", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-446", "\n                ")}
											<label
												className={ui.className("proposal-saved-447", "f")}
												data-native-key="proposal-saved-447"
											>
												<span data-native-key="proposal-saved-448">
													{ui.text("proposal-saved-449", "Monthly consumption (litres)")}
												</span>
												<input
													type={"number"}
													id={"monthlyL"}
													min={"1"}
													step={"1"}
													inputMode={"decimal"}
													data-native-key="proposal-saved-450"
													value={ui.value("proposal-saved-450", "")}
													onChange={(event) => ui.change("proposal-saved-450", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-451", "\n              ")}
										</div>
										{ui.text("proposal-saved-452", "\n              ")}
										<div
											className={ui.className("proposal-saved-453", "derived")}
											id={"derived"}
											data-native-key="proposal-saved-453"
										>
											<b data-native-key="proposal-saved-454">{ui.text("proposal-saved-455", "700")}</b>
											{ui.text("proposal-saved-456", " L/hr  ·  ")}
											<b data-native-key="proposal-saved-457">{ui.text("proposal-saved-458", "30")}</b>
											{ui.text("proposal-saved-459", " days a month  ·  LPG ")}
											<b data-native-key="proposal-saved-460">{ui.text("proposal-saved-461", "476")}</b>
											{ui.text("proposal-saved-462", " kg/hr at 0.68 kg per litre")}
										</div>
										{ui.text("proposal-saved-463", "\n            ")}
									</fieldset>
									{ui.text("proposal-saved-464", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-saved-465", "card v11box")}
										data-native-key="proposal-saved-465"
									>
										{ui.text("proposal-saved-466", "\n              ")}
										<legend
											className={ui.className("proposal-saved-467", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-saved-467"
										>
											<b data-native-key="proposal-saved-468">
												{ui.text("proposal-saved-469", "Commercial")}
											</b>
											<button
												type={"button"}
												className={ui.className("proposal-saved-470", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-saved-470"
												onClick={(event) => ui.activate("proposal-saved-470", event)}
											></button>
										</legend>
										{ui.text("proposal-saved-471", "\n              ")}
										<div
											className={ui.className("proposal-saved-472", "f")}
											data-native-key="proposal-saved-472"
										>
											<span data-native-key="proposal-saved-473">
												{ui.text("proposal-saved-474", "Commercial model")}
											</span>
											{ui.text("proposal-saved-475", "\n                ")}
											<div
												className={ui.className("proposal-saved-476", "segs")}
												id={"modelSegs"}
												data-native-key="proposal-saved-476"
											>
												{ui.text("proposal-saved-477", "\n                  ")}
												<label
													className={ui.className("proposal-saved-478", "seg")}
													data-native-key="proposal-saved-478"
												>
													<input
														type={"radio"}
														name={"model"}
														data-native-key="proposal-saved-479"
														checked={ui.checked("proposal-saved-479", true)}
														onChange={(event) => ui.change("proposal-saved-479", event.target.checked, event)}
													/>
													{ui.text("proposal-saved-480", "Zero capex ")}
													<small data-native-key="proposal-saved-481">
														{ui.text("proposal-saved-482", "Clear Energy funds, 7-year LPG offtake")}
													</small>
												</label>
												{ui.text("proposal-saved-483", "\n                  ")}
												<label
													className={ui.className("proposal-saved-484", "seg")}
													data-native-key="proposal-saved-484"
												>
													<input
														type={"radio"}
														name={"model"}
														data-native-key="proposal-saved-485"
														checked={ui.checked("proposal-saved-485", false)}
														onChange={(event) => ui.change("proposal-saved-485", event.target.checked, event)}
													/>
													{ui.text("proposal-saved-486", "Customer pays ")}
													<small data-native-key="proposal-saved-487">
														{ui.text("proposal-saved-488", "EPC project price")}
													</small>
												</label>
												{ui.text("proposal-saved-489", "\n                ")}
											</div>
											{ui.text("proposal-saved-490", "\n              ")}
										</div>
										{ui.text("proposal-saved-491", "\n              ")}
										<div
											className={ui.className("proposal-saved-492", "row three")}
											style={{ marginTop: "12px" }}
											data-native-key="proposal-saved-492"
										>
											{ui.text("proposal-saved-493", "\n                ")}
											<label
												className={ui.className("proposal-saved-494", "f")}
												data-native-key="proposal-saved-494"
											>
												<span data-native-key="proposal-saved-495">
													{ui.text("proposal-saved-496", "Customer’s fuel price, ₹/L ")}
													<i data-native-key="proposal-saved-497">
														{ui.text("proposal-saved-498", "(optional)")}
													</i>
												</span>
												<input
													type={"number"}
													id={"customerPrice"}
													min={"0"}
													step={"0.01"}
													inputMode={"decimal"}
													placeholder={"e.g. 58"}
													data-native-key="proposal-saved-499"
													value={ui.value("proposal-saved-499", "")}
													onChange={(event) => ui.change("proposal-saved-499", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-500", "\n                ")}
											<label
												className={ui.className("proposal-saved-501", "f")}
												data-native-key="proposal-saved-501"
											>
												<span data-native-key="proposal-saved-502">
													{ui.text("proposal-saved-503", "LPG discount, ₹/kg ")}
													<i data-native-key="proposal-saved-504">
														{ui.text("proposal-saved-505", "(calculation only)")}
													</i>
												</span>
												<input
													type={"number"}
													id={"discount"}
													min={"0"}
													step={"0.01"}
													inputMode={"decimal"}
													data-native-key="proposal-saved-506"
													value={ui.value("proposal-saved-506", "")}
													onChange={(event) => ui.change("proposal-saved-506", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-507", "\n                ")}
											<label
												className={ui.className("proposal-saved-508", "f")}
												data-native-key="proposal-saved-508"
											>
												<span data-native-key="proposal-saved-509">
													{ui.text("proposal-saved-510", "Installation, working days")}
												</span>
												<input
													type={"number"}
													id={"installDays"}
													min={"1"}
													step={"1"}
													inputMode={"numeric"}
													data-native-key="proposal-saved-511"
													value={ui.value("proposal-saved-511", "")}
													onChange={(event) => ui.change("proposal-saved-511", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-512", "\n              ")}
										</div>
										{ui.text("proposal-saved-513", "\n              ")}
										<div
											className={ui.className("proposal-saved-514", "row")}
											id={"epcWrap"}
											hidden={true}
											data-native-key="proposal-saved-514"
										>
											{ui.text("proposal-saved-515", "\n                ")}
											<label
												className={ui.className("proposal-saved-516", "f span2")}
												data-native-key="proposal-saved-516"
											>
												<span data-native-key="proposal-saved-517">
													{ui.text("proposal-saved-518", "Payment terms ")}
													<i data-native-key="proposal-saved-519">
														{ui.text(
															"proposal-saved-520",
															"(blank = “to be agreed with the purchase order”)",
														)}
													</i>
												</span>
												<input
													type={"text"}
													id={"payTerms"}
													placeholder={"e.g. 40% advance with PO, 50% on delivery, 10% on commissioning"}
													data-native-key="proposal-saved-521"
													value={ui.value("proposal-saved-521", "")}
													onChange={(event) => ui.change("proposal-saved-521", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-522", "\n                ")}
											<label
												className={ui.className("proposal-saved-523", "f")}
												data-native-key="proposal-saved-523"
											>
												<span data-native-key="proposal-saved-524">
													{ui.text("proposal-saved-525", "Warranty ")}
													<i data-native-key="proposal-saved-526">
														{ui.text("proposal-saved-527", "(optional)")}
													</i>
												</span>
												<input
													type={"text"}
													id={"warranty"}
													placeholder={"e.g. 12 months from commissioning"}
													data-native-key="proposal-saved-528"
													value={ui.value("proposal-saved-528", "")}
													onChange={(event) => ui.change("proposal-saved-528", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-529", "\n                ")}
											<label
												className={ui.className("proposal-saved-530", "f")}
												data-native-key="proposal-saved-530"
											>
												<span data-native-key="proposal-saved-531">
													{ui.text("proposal-saved-532", "Validity of offer ")}
													<i data-native-key="proposal-saved-533">
														{ui.text("proposal-saved-534", "(optional)")}
													</i>
												</span>
												<input
													type={"text"}
													id={"validity"}
													placeholder={"e.g. 30 days"}
													data-native-key="proposal-saved-535"
													value={ui.value("proposal-saved-535", "")}
													onChange={(event) => ui.change("proposal-saved-535", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-536", "\n              ")}
										</div>
										{ui.text("proposal-saved-537", "\n              ")}
										<p
											className={ui.className("proposal-saved-538", "hint")}
											style={{ margin: "8px 0 0" }}
											data-native-key="proposal-saved-538"
										>
											{ui.text(
												"proposal-saved-539",
												"The discount lowers the LPG price used in every saving. The files show only the resulting LPG price: no discount column, no “less ₹12”, no HPCL figure beside it.",
											)}
										</p>
										{ui.text("proposal-saved-540", "\n            ")}
									</fieldset>
									{ui.text("proposal-saved-541", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-saved-542", "card v11box")}
										data-native-key="proposal-saved-542"
									>
										{ui.text("proposal-saved-543", "\n              ")}
										<legend
											className={ui.className("proposal-saved-544", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-saved-544"
										>
											<b data-native-key="proposal-saved-545">
												{ui.text("proposal-saved-546", "Equipment & cost")}
											</b>
											<small data-native-key="proposal-saved-547">
												{ui.text("proposal-saved-548", "scope, section 7 table, project value")}
											</small>
											<button
												type={"button"}
												className={ui.className("proposal-saved-549", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-saved-549"
												onClick={(event) => ui.activate("proposal-saved-549", event)}
											></button>
										</legend>
										{ui.text("proposal-saved-550", "\n              ")}
										<div
											className={ui.className("proposal-saved-551", "row three")}
											data-native-key="proposal-saved-551"
										>
											{ui.text("proposal-saved-552", "\n                ")}
											<label
												className={ui.className("proposal-saved-553", "f")}
												data-native-key="proposal-saved-553"
											>
												<span data-native-key="proposal-saved-554">
													{ui.text("proposal-saved-555", "Cylinders in the gas bank ")}
													<i data-native-key="proposal-saved-556">
														{ui.text("proposal-saved-557", "(425 kg · blank = from capacity)")}
													</i>
												</span>
												<input
													type={"number"}
													id={"cylinders"}
													min={"1"}
													max={"40"}
													step={"1"}
													inputMode={"numeric"}
													placeholder={"18"}
													data-native-key="proposal-saved-558"
													value={ui.value("proposal-saved-558", "")}
													onChange={(event) => ui.change("proposal-saved-558", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-559", "\n                ")}
											<label
												className={ui.className("proposal-saved-560", "f")}
												data-native-key="proposal-saved-560"
											>
												<span data-native-key="proposal-saved-561">
													{ui.text("proposal-saved-562", "Vaporisers ")}
													<i data-native-key="proposal-saved-563">
														{ui.text("proposal-saved-564", "(250 kg/hr each · blank = from capacity)")}
													</i>
												</span>
												<input
													type={"number"}
													id={"vaporisers"}
													min={"0"}
													max={"12"}
													step={"1"}
													inputMode={"numeric"}
													placeholder={"3"}
													data-native-key="proposal-saved-565"
													value={ui.value("proposal-saved-565", "")}
													onChange={(event) => ui.change("proposal-saved-565", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-566", "\n                ")}
											<label
												className={ui.className("proposal-saved-567", "f")}
												data-native-key="proposal-saved-567"
											>
												<span data-native-key="proposal-saved-568">
													{ui.text("proposal-saved-569", "Area to be provided ")}
													<i data-native-key="proposal-saved-570">
														{ui.text("proposal-saved-571", "(blank = from capacity)")}
													</i>
												</span>
												<input
													type={"text"}
													id={"area"}
													placeholder={"—"}
													data-native-key="proposal-saved-572"
													value={ui.value("proposal-saved-572", "")}
													onChange={(event) => ui.change("proposal-saved-572", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-573", "\n                ")}
											<label
												className={ui.className("proposal-saved-574", "f span2")}
												style={{ gridColumn: "1/-1" }}
												data-native-key="proposal-saved-574"
											>
												<span data-native-key="proposal-saved-575">
													{ui.text("proposal-saved-576", "Burner description for the scope ")}
													<i data-native-key="proposal-saved-577">
														{ui.text("proposal-saved-578", "(blank = standard text)")}
													</i>
												</span>
												<textarea
													id={"burnerText"}
													rows={"2"}
													placeholder={
														"TBR FGR 16 A.C.250 with flue gas recirculation… (standard asphalt text)"
													}
													data-native-key="proposal-saved-579"
													value={ui.value("proposal-saved-579", "")}
													onChange={(event) => ui.change("proposal-saved-579", event.target.value, event)}
												></textarea>
											</label>
											{ui.text("proposal-saved-580", "\n              ")}
										</div>
										{ui.text("proposal-saved-581", "\n              ")}
										<p
											className={ui.className("proposal-saved-582", "hint")}
											id={"kitHint"}
											style={{ margin: "6px 0 10px" }}
											data-native-key="proposal-saved-582"
										>
											{ui.text(
												"proposal-saved-583",
												"Blank uses the sizing below: 18 cylinders in 9 manifolds and 3 vaporisers. The list below starts from these; fill in the amounts marked in amber.",
											)}
										</p>
										{ui.text("proposal-saved-584", "\n              ")}
										<div
											className={ui.className("proposal-saved-585", "sizing v11box")}
											id={"sizing"}
											aria-live={"polite"}
											data-native-key="proposal-saved-585"
										>
											{ui.text("proposal-saved-586", "\n                ")}
											<div
												className={ui.className("proposal-saved-587", "sz-head v11h")}
												aria-expanded={"true"}
												tabIndex={"0"}
												data-native-key="proposal-saved-587"
											>
												<b data-native-key="proposal-saved-588">
													{ui.text("proposal-saved-589", "Installation sizing from plant capacity")}
												</b>
												<span
													className={ui.className("proposal-saved-590", "hint")}
													id={"szBasis"}
													data-native-key="proposal-saved-590"
												>
													{ui.text(
														"proposal-saved-591",
														"From the consumption entered: — of LPG over 10 hours a day. Cylinders capped at 18 to stay under 8,000 kg connected storage (no explosives licence).",
													)}
												</span>
												<button
													className={ui.className("proposal-saved-592", "btn small")}
													type={"button"}
													id={"szUse"}
													data-native-key="proposal-saved-592"
													onClick={(event) => ui.activate("proposal-saved-592", event)}
												>
													{ui.text("proposal-saved-593", "Use these numbers")}
												</button>
												<button
													type={"button"}
													className={ui.className("proposal-saved-594", "v11chev")}
													aria-label={"Fold or open this box"}
													tabIndex={"-1"}
													data-native-key="proposal-saved-594"
													onClick={(event) => ui.activate("proposal-saved-594", event)}
												></button>
											</div>
											{ui.text("proposal-saved-595", "\n                ")}
											<div
												className={ui.className("proposal-saved-596", "sz-tiles")}
												id={"szTiles"}
												data-native-key="proposal-saved-596"
											>
												{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
											</div>
											{ui.text("proposal-saved-637", "\n              ")}
										</div>
										{ui.text("proposal-saved-638", "\n              ")}
										<div
											className={ui.className("proposal-saved-639", "tablewrap")}
											data-native-key="proposal-saved-639"
										>
											{ui.text("proposal-saved-640", "\n                ")}
											<table
												className={ui.className("proposal-saved-641", "grid-t boq")}
												id={"boqTable"}
												data-native-key="proposal-saved-641"
											>
												{ui.text("proposal-saved-642", "\n                  ")}
												<thead data-native-key="proposal-saved-643">
													<tr
														data-native-key="proposal-saved-644"
														onClick={(event) => ui.activate("proposal-saved-644", event)}
													>
														<th
															data-native-key="proposal-saved-645"
															onClick={(event) => ui.activate("proposal-saved-645", event)}
														>
															{ui.text("proposal-saved-646", "Item and description")}
														</th>
														<th
															style={{ width: "96px" }}
															data-native-key="proposal-saved-647"
															onClick={(event) => ui.activate("proposal-saved-647", event)}
														>
															{ui.text("proposal-saved-648", "Quantity")}
														</th>
														<th
															style={{ width: "128px" }}
															data-native-key="proposal-saved-649"
															onClick={(event) => ui.activate("proposal-saved-649", event)}
														>
															{ui.text("proposal-saved-650", "Amount ₹ ")}
															<span
																style={{ textTransform: "none", letterSpacing: "0" }}
																data-native-key="proposal-saved-651"
															>
																{ui.text("proposal-saved-652", "(before GST)")}
															</span>
														</th>
														<th
															style={{ width: "78px" }}
															data-native-key="proposal-saved-653"
															onClick={(event) => ui.activate("proposal-saved-653", event)}
														>
															{ui.text("proposal-saved-654", "GST")}
														</th>
														<th
															style={{ width: "40px" }}
															data-native-key="proposal-saved-655"
															onClick={(event) => ui.activate("proposal-saved-655", event)}
														></th>
													</tr>
												</thead>
												{ui.text("proposal-saved-656", "\n                  ")}
												<tbody data-native-key="proposal-saved-657">
													{ui.rows(
														"proposal-saved-657",
														<>
															{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
														</>,
													)}
												</tbody>
												{ui.text("proposal-saved-914", "\n                ")}
											</table>
											{ui.text("proposal-saved-915", "\n              ")}
										</div>
										{ui.text("proposal-saved-916", "\n              ")}
										<div
											className={ui.className("proposal-saved-917", "boq-foot")}
											data-native-key="proposal-saved-917"
										>
											{ui.text("proposal-saved-918", "\n                ")}
											<div
												className={ui.className("proposal-saved-919", "actions")}
												data-native-key="proposal-saved-919"
											>
												<button
													className={ui.className("proposal-saved-920", "btn small")}
													type={"button"}
													id={"boqAdd"}
													data-native-key="proposal-saved-920"
													onClick={(event) => ui.activate("proposal-saved-920", event)}
												>
													{ui.text("proposal-saved-921", "Add line")}
												</button>
												<button
													className={ui.className("proposal-saved-922", "btn small")}
													type={"button"}
													id={"boqPick"}
													data-native-key="proposal-saved-922"
													onClick={(event) => ui.activate("proposal-saved-922", event)}
												>
													{ui.text("proposal-saved-923", "Add from Items master")}
												</button>
												<button
													className={ui.className("proposal-saved-924", "btn small ghost")}
													type={"button"}
													id={"boqReset"}
													data-native-key="proposal-saved-924"
													onClick={(event) => ui.activate("proposal-saved-924", event)}
												>
													{ui.text("proposal-saved-925", "Reset to standard list")}
												</button>
											</div>
											{ui.text("proposal-saved-926", "\n                ")}
											<div
												className={ui.className("proposal-saved-927", "boq-total")}
												id={"boqTotal"}
												data-native-key="proposal-saved-927"
											>
												<span data-native-key="proposal-saved-928">
													{ui.text("proposal-saved-929", "Sub total ₹76,15,298.00 · GST ₹13,69,236.54 · ")}
													<b data-native-key="proposal-saved-930">
														{ui.text("proposal-saved-931", "Total ₹89,84,534.54")}
													</b>
													{ui.text("proposal-saved-932", " (₹89.85 lakh)")}
												</span>
											</div>
											{ui.text("proposal-saved-933", "\n              ")}
										</div>
										{ui.text("proposal-saved-934", "\n            ")}
									</fieldset>
									{ui.text("proposal-saved-935", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-saved-936", "card v11box")}
										data-native-key="proposal-saved-936"
									>
										{ui.text("proposal-saved-937", "\n              ")}
										<legend
											className={ui.className("proposal-saved-938", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-saved-938"
										>
											<b data-native-key="proposal-saved-939">{ui.text("proposal-saved-940", "Document")}</b>
											<button
												type={"button"}
												className={ui.className("proposal-saved-941", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-saved-941"
												onClick={(event) => ui.activate("proposal-saved-941", event)}
											></button>
										</legend>
										{ui.text("proposal-saved-942", "\n              ")}
										<div
											className={ui.className("proposal-saved-943", "row")}
											data-native-key="proposal-saved-943"
										>
											{ui.text("proposal-saved-944", "\n                ")}
											<label
												className={ui.className("proposal-saved-945", "f")}
												data-native-key="proposal-saved-945"
											>
												<span data-native-key="proposal-saved-946">
													{ui.text("proposal-saved-947", "Reference number")}
												</span>
												<input
													type={"text"}
													id={"ref"}
													placeholder={"CE/KNR/LPG/2026-01"}
													data-native-key="proposal-saved-948"
													value={ui.value("proposal-saved-948", "")}
													onChange={(event) => ui.change("proposal-saved-948", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-949", "\n                ")}
											<label
												className={ui.className("proposal-saved-950", "f")}
												data-native-key="proposal-saved-950"
											>
												<span data-native-key="proposal-saved-951">
													{ui.text("proposal-saved-952", "Date on the cover")}
												</span>
												<input
													type={"date"}
													id={"date"}
													data-native-key="proposal-saved-953"
													value={ui.value("proposal-saved-953", "")}
													onChange={(event) => ui.change("proposal-saved-953", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-saved-954", "\n                ")}
											<label
												className={ui.className("proposal-saved-955", "f span2")}
												data-native-key="proposal-saved-955"
											>
												<span data-native-key="proposal-saved-956">
													{ui.text("proposal-saved-957", "Site note for the Introduction ")}
													<i data-native-key="proposal-saved-958">
														{ui.text("proposal-saved-959", "(optional paragraph)")}
													</i>
												</span>
												<textarea
													id={"siteNote"}
													placeholder={"e.g. The plant reports soot on the kettle walls with furnace oil."}
													data-native-key="proposal-saved-960"
													value={ui.value("proposal-saved-960", "")}
													onChange={(event) => ui.change("proposal-saved-960", event.target.value, event)}
												></textarea>
											</label>
											{ui.text("proposal-saved-961", "\n              ")}
										</div>
										{ui.text("proposal-saved-962", "\n            ")}
									</fieldset>
									{ui.text("proposal-saved-963", "\n\n            ")}
									<div
										className={ui.className("proposal-saved-964", "actions")}
										data-native-key="proposal-saved-964"
									>
										{ui.text("proposal-saved-965", "\n              ")}
										<button
											className={ui.className("proposal-saved-966", "btn")}
											type={"button"}
											id={"saveProposal"}
											data-native-key="proposal-saved-966"
											onClick={(event) => ui.activate("proposal-saved-966", event)}
										>
											{ui.text("proposal-saved-967", "Save proposal")}
										</button>
										{ui.text("proposal-saved-968", "\n              ")}
										<select
											id={"exampleSel"}
											aria-label={"Load an example"}
											style={{ width: "auto" }}
											data-native-key="proposal-saved-969"
											value={ui.value("proposal-saved-969", "")}
											onChange={(event) => ui.change("proposal-saved-969", event.target.value, event)}
										>
											<option data-native-key="proposal-saved-970">
												{ui.text("proposal-saved-971", "Load an example…")}
											</option>
											<option data-native-key="proposal-saved-972">
												{ui.text("proposal-saved-973", "KNR Constructions (LDO)")}
											</option>
											<option data-native-key="proposal-saved-974">
												{ui.text("proposal-saved-975", "SLMI Infra (tyre oil)")}
											</option>
										</select>
										{ui.text("proposal-saved-976", "\n            ")}
									</div>
									{ui.text("proposal-saved-977", "\n          ")}
								</form>
								{ui.text("proposal-saved-978", "\n\n          ")}
								<aside
									className={ui.className("proposal-saved-979", "panel")}
									aria-label={"Summary and download"}
									data-native-key="proposal-saved-979"
								>
									{ui.text("proposal-saved-980", "\n            ")}
									<div
										className={ui.className("proposal-saved-981", "card v11box")}
										data-native-key="proposal-saved-981"
									>
										{ui.text("proposal-saved-982", "\n              ")}
										<div
											style={{
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between",
												gap: "10px",
											}}
											className={ui.className("proposal-saved-983", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-saved-983"
										>
											<h2
												data-native-key="proposal-saved-984"
												onClick={(event) => ui.fold("proposal-saved-984", event)}
											>
												{ui.text("proposal-saved-985", "Proposal summary")}
											</h2>
											<span
												className={ui.className("proposal-saved-986", "chip ok")}
												id={"readyChip"}
												style={{ cursor: "pointer" }}
												role={"button"}
												tabIndex={"0"}
												title={"Show what needs fixing, or the downloads"}
												data-native-key="proposal-saved-986"
												onClick={(event) => ui.activate("proposal-saved-986", event)}
											>
												{ui.text("proposal-saved-987", "Ready")}
											</span>
											<button
												type={"button"}
												className={ui.className("proposal-saved-988", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-saved-988"
												onClick={(event) => ui.activate("proposal-saved-988", event)}
											></button>
										</div>
										{ui.text("proposal-saved-989", "\n              ")}
										<p
											className={ui.className("proposal-saved-990", "sub")}
											id={"sumSub"}
											data-native-key="proposal-saved-990"
										>
											{ui.text(
												"proposal-saved-991",
												"Asphalt plant · Light Diesel Oil → LPG · zero capex · March 2025 to September 2026",
											)}
										</p>
										{ui.text("proposal-saved-992", "\n              ")}
										<div
											className={ui.className("proposal-saved-993", "kpis")}
											id={"kpis"}
											data-native-key="proposal-saved-993"
										>
											{__rows9.map((__r) => __tpl9[__r[0]](ui, __r))}
											<div
												className={ui.className("proposal-saved-1029", "kpi")}
												data-native-key="proposal-saved-1029"
											>
												<b data-native-key="proposal-saved-1030">{ui.text("proposal-saved-1031", "—")}</b>
												<span data-native-key="proposal-saved-1032">
													{ui.text(
														"proposal-saved-1033",
														"manifolds · 18 cylinders of 425 kg · 3 vaporisers",
													)}
												</span>
											</div>
											<div
												className={ui.className("proposal-saved-1034", "kpi")}
												data-native-key="proposal-saved-1034"
											>
												<b data-native-key="proposal-saved-1035">
													{ui.text("proposal-saved-1036", "—")}
												</b>
												<span data-native-key="proposal-saved-1037">
													{ui.text("proposal-saved-1038", "area to be provided at site")}
												</span>
											</div>
										</div>
										{ui.text("proposal-saved-1039", "\n              ")}
										<div
											className={ui.className("proposal-saved-1040", "bars")}
											id={"bars"}
											data-native-key="proposal-saved-1040"
										>
											<svg
												viewBox={"0 0 320 84"}
												role={"img"}
												aria-label={"Monthly savings across available historical price periods"}
												data-native-key="proposal-saved-1041"
												onClick={(event) => ui.activate("proposal-saved-1041", event)}
											>
												<line
													x1={"0"}
													x2={"320"}
													y1={"43.4"}
													y2={"43.4"}
													stroke={"var(--line)"}
													strokeWidth={"1"}
													data-native-key="proposal-saved-1042"
												></line>
												{ui.proposalRows().map((row, index, rows) => {
	const amount = Number(row.saveMonth || 0)
	const limit = Math.max(1, ...rows.map((entry) => Math.abs(Number(entry.saveMonth || 0))))
	const slot = 320 / Math.max(rows.length, 1)
	const width = Math.max(2, Math.min(13.8, slot - 3))
	const height = Math.max(1, Math.abs(amount) / limit * 39.4)
	return <rect key={row.month || index} x={index * slot + (slot - width) / 2} y={amount >= 0 ? 43.4 - height : 43.4} width={width} height={height} rx={1.5} fill={amount >= 0 ? "var(--accent)" : "var(--red)"} data-native-key={"proposal-bar-" + index}></rect>
})}
												<text
													x={"0"}
													y={"82"}
													fontSize={"10"}
													fill={"var(--faint)"}
													data-native-key="proposal-saved-1062"
												>
													{ui.text("proposal-saved-1063", "—")}
												</text>
												<text
													x={"320"}
													y={"82"}
													fontSize={"10"}
													fill={"var(--faint)"}
													textAnchor={"end"}
													data-native-key="proposal-saved-1064"
												>
													{ui.text("proposal-saved-1065", "—")}
												</text>
											</svg>
											<p data-native-key="proposal-saved-1066">
												{ui.text("proposal-saved-1067", "Monthly savings across the available historical price periods.")}
											</p>
										</div>
										{ui.text("proposal-saved-1068", "\n              ")}
										<ul
											className={ui.className("proposal-saved-1069", "msgs")}
											id={"msgs"}
											data-native-key="proposal-saved-1069"
										></ul>
										{ui.text("proposal-saved-1070", "\n              ")}
										<div
											className={ui.className("proposal-saved-1071", "gen")}
											data-native-key="proposal-saved-1071"
										>
											{ui.text("proposal-saved-1072", "\n                ")}
											<button
												className={ui.className("proposal-saved-1073", "btn primary wide")}
												type={"button"}
												id={"genZip"}
												data-native-key="proposal-saved-1073"
												onClick={(event) => ui.activate("proposal-saved-1073", event)}
											>
												{ui.text("proposal-saved-1074", "Download all three (.zip)")}
											</button>
											{ui.text("proposal-saved-1075", "\n                ")}
											<button
												className={ui.className("proposal-saved-1076", "btn")}
												type={"button"}
												id={"genDocx"}
												data-native-key="proposal-saved-1076"
												onClick={(event) => ui.activate("proposal-saved-1076", event)}
											>
												{ui.text("proposal-saved-1077", "Word")}
											</button>
											{ui.text("proposal-saved-1078", "\n                ")}
											<button
												className={ui.className("proposal-saved-1079", "btn")}
												type={"button"}
												id={"genPdf"}
												data-native-key="proposal-saved-1079"
												onClick={(event) => ui.activate("proposal-saved-1079", event)}
											>
												{ui.text("proposal-saved-1080", "PDF")}
											</button>
											{ui.text("proposal-saved-1081", "\n                ")}
											<button
												className={ui.className("proposal-saved-1082", "btn wide")}
												type={"button"}
												id={"genXlsx"}
												data-native-key="proposal-saved-1082"
												onClick={(event) => ui.activate("proposal-saved-1082", event)}
											>
												{ui.text("proposal-saved-1083", "Excel comparison sheet")}
											</button>
											{ui.text("proposal-saved-1084", "\n              ")}
										</div>
										{ui.text("proposal-saved-1085", "\n              ")}
										<div
											className={ui.className("proposal-saved-1086", "status")}
											id={"status"}
											role={"status"}
											aria-live={"polite"}
											data-native-key="proposal-saved-1086"
											onClick={(event) => ui.activate("proposal-saved-1086", event)}
										></div>
										{ui.text("proposal-saved-1087", "\n              ")}
										<div
											className={ui.className("proposal-saved-1088", "meta")}
											id={"meta"}
											data-native-key="proposal-saved-1088"
										>
											{ui.text(
												"proposal-saved-1089",
												"Using prices built into the Proposal Builder, latest month September 2026. Update them under Monthly prices.",
											)}
										</div>
										{ui.text("proposal-saved-1090", "\n            ")}
									</div>
									{ui.text("proposal-saved-1091", "\n          ")}
								</aside>
								{ui.text("proposal-saved-1092", "\n        ")}
							</div>
							{ui.text("proposal-saved-1093", "\n      ")}
						</section>
						{ui.text("proposal-saved-1094", "\n\n      ")}
						{ui.text("proposal-saved-1096", "\n      ")}
						<section
							id={"view-saved"}
							role={"tabpanel"}
							data-native-key="proposal-saved-1097"
							onClick={(event) => ui.activate("proposal-saved-1097", event)}
						>
							{ui.text("proposal-saved-1098", "\n        ")}
							<div
								className={ui.className("proposal-saved-1099", "section-head")}
								style={{ marginBottom: "12px" }}
								data-native-key="proposal-saved-1099"
							>
								<div data-native-key="proposal-saved-1100">
									<h2
										data-native-key="proposal-saved-1101"
										onClick={(event) => ui.fold("proposal-saved-1101", event)}
									>
										{ui.text("proposal-saved-1102", "Saved proposals")}
									</h2>
									<p id={"savedNote"} data-native-key="proposal-saved-1103">
										{ui.text(
											"proposal-saved-1104",
											"Saved on this device. Open one to make it again with this month’s prices, or copy it for a new customer.",
										)}
									</p>
								</div>
							</div>
							{ui.text("proposal-saved-1105", "\n        ")}
							<div
								className={ui.className("proposal-saved-1106", "saved")}
								id={"savedList"}
								data-native-key="proposal-saved-1106"
							>
								<div
									className={ui.className("proposal-saved-1107", "card empty")}
									data-native-key="proposal-saved-1107"
								>
									{ui.text(
										"proposal-saved-1108",
										"No saved proposals yet. Use Save proposal on the New proposal tab.",
									)}
								</div>
							</div>
							{ui.text("proposal-saved-1109", "\n      ")}
						</section>
						{ui.text("proposal-saved-1110", "\n\n      ")}
						{ui.text("proposal-saved-1112", "\n      ")}
						<section
							id={"view-prices"}
							role={"tabpanel"}
							hidden={true}
							data-native-key="proposal-saved-1113"
							onClick={(event) => ui.activate("proposal-saved-1113", event)}
						>
							{ui.text("proposal-saved-1114", "\n        ")}
							<div
								className={ui.className("proposal-saved-1115", "section-head")}
								style={{ marginBottom: "12px" }}
								data-native-key="proposal-saved-1115"
							>
								{ui.text("proposal-saved-1116", "\n          ")}
								<div data-native-key="proposal-saved-1117">
									<h2
										data-native-key="proposal-saved-1118"
										onClick={(event) => ui.fold("proposal-saved-1118", event)}
									>
										{ui.text("proposal-saved-1119", "Monthly prices")}
									</h2>
									<p data-native-key="proposal-saved-1120">
										{ui.text(
											"proposal-saved-1121",
											"HPCL prices before GST, with the date each price took effect. Every proposal uses the latest months here, so add the new month when HPCL notifies it.",
										)}
									</p>
								</div>
								{ui.text("proposal-saved-1122", "\n          ")}
								<div
									className={ui.className("proposal-saved-1123", "actions")}
									data-native-key="proposal-saved-1123"
								>
									<button
										className={ui.className("proposal-saved-1124", "btn")}
										type={"button"}
										id={"addMonth"}
										data-native-key="proposal-saved-1124"
										onClick={(event) => ui.activate("proposal-saved-1124", event)}
									>
										{ui.text("proposal-saved-1125", "Add next month")}
									</button>
									<button
										className={ui.className("proposal-saved-1126", "btn primary")}
										type={"button"}
										id={"savePrices"}
										data-native-key="proposal-saved-1126"
										onClick={(event) => ui.activate("proposal-saved-1126", event)}
									>
										{ui.text("proposal-saved-1127", "Save prices")}
									</button>
								</div>
								{ui.text("proposal-saved-1128", "\n        ")}
							</div>
							{ui.text("proposal-saved-1129", "\n        ")}
							<div
								className={ui.className("proposal-saved-1130", "tablewrap")}
								data-native-key="proposal-saved-1130"
							>
								{ui.text("proposal-saved-1131", "\n          ")}
								<table
									className={ui.className("proposal-saved-1132", "grid-t")}
									id={"priceTable"}
									data-native-key="proposal-saved-1132"
								>
									{ui.text("proposal-saved-1133", "\n            ")}
									<thead data-native-key="proposal-saved-1134">
										<tr
											data-native-key="proposal-saved-1135"
											onClick={(event) => ui.activate("proposal-saved-1135", event)}
										>
											{__rows10.map((__r) => __tpl10[__r[0]](ui, __r))}
											<th
												style={{ width: "70px" }}
												data-native-key="proposal-saved-1148"
												onClick={(event) => ui.activate("proposal-saved-1148", event)}
											></th>
										</tr>
									</thead>
									{ui.text("proposal-saved-1149", "\n            ")}
									<tbody data-native-key="proposal-saved-1150">
										{ui.rows(
											"proposal-saved-1150",
											<>
												{__rows11.map((__r) => __tpl11[__r[0]](ui, __r))}
											</>,
										)}
									</tbody>
									{ui.text("proposal-saved-1455", "\n          ")}
								</table>
								{ui.text("proposal-saved-1456", "\n        ")}
							</div>
							{ui.text("proposal-saved-1457", "\n        ")}
							<p
								className={ui.className("proposal-saved-1458", "hint")}
								id={"priceNote"}
								style={{ margin: "8px 2px 0" }}
								data-native-key="proposal-saved-1458"
							>
								{ui.text(
									"proposal-saved-1459",
									"DEMO-PRICE sample data copied from the original HTML. Confirm the current effective prices before relying on an estimate.",
								)}
							</p>
							{ui.text("proposal-saved-1460", "\n        ")}
							<div
								className={ui.className("proposal-saved-1461", "section-head")}
								style={{ margin: "26px 0 12px" }}
								data-native-key="proposal-saved-1461"
							>
								{ui.text("proposal-saved-1462", "\n          ")}
								<div data-native-key="proposal-saved-1463">
									<h2
										data-native-key="proposal-saved-1464"
										onClick={(event) => ui.fold("proposal-saved-1464", event)}
									>
										{ui.text("proposal-saved-1465", "Calculation settings")}
									</h2>
									<p data-native-key="proposal-saved-1466">
										{ui.text(
											"proposal-saved-1467",
											"Used by every proposal. Conversion factor = kg of LPG that replaces one litre of the fuel.",
										)}
									</p>
								</div>
								{ui.text("proposal-saved-1468", "\n          ")}
								<div
									className={ui.className("proposal-saved-1469", "actions")}
									data-native-key="proposal-saved-1469"
								>
									<button
										className={ui.className("proposal-saved-1470", "btn")}
										type={"button"}
										id={"resetSettings"}
										data-native-key="proposal-saved-1470"
										onClick={(event) => ui.activate("proposal-saved-1470", event)}
									>
										{ui.text("proposal-saved-1471", "Reset to defaults")}
									</button>
									<button
										className={ui.className("proposal-saved-1472", "btn primary")}
										type={"button"}
										id={"saveSettings"}
										data-native-key="proposal-saved-1472"
										onClick={(event) => ui.activate("proposal-saved-1472", event)}
									>
										{ui.text("proposal-saved-1473", "Save settings")}
									</button>
								</div>
								{ui.text("proposal-saved-1474", "\n        ")}
							</div>
							{ui.text("proposal-saved-1475", "\n        ")}
							<div
								className={ui.className("proposal-saved-1476", "card")}
								style={{ padding: "16px 18px" }}
								data-native-key="proposal-saved-1476"
							>
								<div
									className={ui.className("proposal-saved-1477", "settings")}
									id={"settingsGrid"}
									data-native-key="proposal-saved-1477"
								>
									{__rows12.map((__r) => __tpl12[__r[0]](ui, __r))}
								</div>
							</div>
							{ui.text("proposal-saved-1534", "\n      ")}
						</section>
						{ui.text("proposal-saved-1535", "\n    ")}
					</div>
					{ui.text("proposal-saved-1536", "\n  ")}
				</div>
				{ui.text("proposal-saved-1537", "\n")}
			</div>
			{ui.text("proposal-saved-1538", "\n")}
			<div
				className={ui.className("proposal-saved-1539", "pick-wrap")}
				id={"itemPick"}
				hidden={true}
				data-native-key="proposal-saved-1539"
			>
				{ui.text("proposal-saved-1540", "\n  ")}
				<div
					className={ui.className("proposal-saved-1541", "pick")}
					role={"dialog"}
					aria-label={"Items master"}
					data-native-key="proposal-saved-1541"
					onClick={(event) => ui.activate("proposal-saved-1541", event)}
				>
					{ui.text("proposal-saved-1542", "\n    ")}
					<div
						className={ui.className("proposal-saved-1543", "pick-head")}
						data-native-key="proposal-saved-1543"
					>
						<div data-native-key="proposal-saved-1544">
							<b data-native-key="proposal-saved-1545">{ui.text("proposal-saved-1546", "Items master")}</b>
							<span
								className={ui.className("proposal-saved-1547", "hint")}
								id={"pickMeta"}
								data-native-key="proposal-saved-1547"
							>
								{ui.text(
									"proposal-saved-1548",
									"Zoho item master with vendor quotes, from Grid › Vendors › Items",
								)}
							</span>
						</div>
						<button
							className={ui.className("proposal-saved-1549", "btn small ghost")}
							type={"button"}
							id={"pickClose"}
							data-native-key="proposal-saved-1549"
							onClick={(event) => ui.activate("proposal-saved-1549", event)}
						>
							{ui.text("proposal-saved-1550", "✕")}
						</button>
					</div>
					{ui.text("proposal-saved-1551", "\n    ")}
					<input
						type={"search"}
						id={"pickQ"}
						placeholder={"Search item, SKU, category or vendor…"}
						autoComplete={"off"}
						data-native-key="proposal-saved-1552"
						value={ui.value("proposal-saved-1552", "")}
						onChange={(event) => ui.change("proposal-saved-1552", event.target.value, event)}
					/>
					{ui.text("proposal-saved-1553", "\n    ")}
					<div
						className={ui.className("proposal-saved-1554", "pick-list")}
						id={"pickList"}
						data-native-key="proposal-saved-1554"
					></div>
					{ui.text("proposal-saved-1555", "\n    ")}
					<p
						className={ui.className("proposal-saved-1556", "hint")}
						style={{ margin: "8px 0 0" }}
						data-native-key="proposal-saved-1556"
					>
						{ui.text(
							"proposal-saved-1557",
							"Picking an item adds a line to the equipment list at the vendor's L1 quote. Vendor names stay inside Grid — the customer's proposal shows only the item and the amount.",
						)}
					</p>
					{ui.text("proposal-saved-1558", "\n  ")}
				</div>
				{ui.text("proposal-saved-1559", "\n")}
			</div>
			{ui.text("proposal-saved-1560", "\n")}
			<div
				className={ui.className("proposal-saved-1561", "toast")}
				id={"toast"}
				hidden={true}
				data-native-key="proposal-saved-1561"
			></div>
			{ui.text("proposal-saved-1562", "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n")}
		</div>
	);
}
