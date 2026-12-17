
const __tpl0 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-" + __r[1]}>
														{ui.text("proposal-" + (__r[1] + 1), __r[2])}
													</option>),
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-" + __r[1]}>{ui.text("proposal-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows0 = [
[0,171,"Asphalt / hot mix plant"],
[0,173,"Hot-dip galvanizing"],
[0,175,"Pharmaceuticals & bulk drugs"],
[0,177,"Food processing"],
[0,179,"Bakery & biscuits"],
[1,181,"Dairy"],
[0,183,"Edible oil refinery / solvent extraction"],
[0,185,"Textiles, dyeing & processing"],
[0,187,"Chemicals, dyes & paints"],
[0,189,"Powder coating & paint shops"],
[0,191,"Forging & heat treatment"],
[1,193,"Foundry"],
[0,195,"Steel re-rolling mill"],
[0,197,"Aluminium & non-ferrous"],
[0,199,"Ceramics, tiles & sanitaryware"],
[1,201,"Glass"],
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
																data-native-key={"proposal-" + __r[1]}
																onClick={(event) => ui.activate("proposal-" + __r[1], event)}
															>
																{ui.text("proposal-" + (__r[1] + 1), __r[3])}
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
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-" + __r[1]}>
																						{ui.text("proposal-" + (__r[1] + 1), __r[2])}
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
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-" + __r[1]}>
																						{ui.text("proposal-" + (__r[1] + 1), __r[2])}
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
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-" + __r[1]}>
																						{ui.text("proposal-" + (__r[1] + 1), __r[2])}
																					</option>)
]
const __rows4 = [
[0,343,"Kiln (tunnel, roller or shuttle)"],
[0,345,"Rotary kiln"],
[0,347,"Dryer (tray, tunnel or belt)"],
[0,349,"Rotary dryer"],
[0,351,"Spray dryer"],
[0,353,"Glass melting furnace"],
[0,355,"Annealing lehr"]
]
const __tpl5 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-" + __r[1]}>
																						{ui.text("proposal-" + (__r[1] + 1), __r[2])}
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
(ui, __r) => (<option key={__r[1]} data-native-key={"proposal-" + __r[1]}></option>)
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
													className={ui.className("proposal-" + __r[1], "sz-tile")}
													data-native-key={"proposal-" + __r[1]}
												>
													<b data-native-key={"proposal-" + (__r[1] + 1)}>{ui.text("proposal-" + (__r[1] + 2), __r[2])}</b>
													<span data-native-key={"proposal-" + (__r[1] + 3)}>
														{ui.text("proposal-" + (__r[1] + 4), __r[3])}
													</span>
												</div>)
]
const __rows7 = [
[0,607,"9","manifolds · 2 × 425 kg each"],
[0,612,"18","cylinders · 7,650 kg storage · 2 days basis"],
[0,617,"3","vaporisers · 2 duty + 1 standby"],
[0,622,"13 m × 6 m","gas bank footprint · 78 sqm"],
[0,627,"25 m × 6 m","area to be provided · 150 sqm"],
[0,632,"1.6 days","LPG in the bank at full draw"]
]
const __tpl8 = [
(ui, __r) => (ui.visible("proposal-" + __r[1]) && (
																<tr key={__r[1]}
																	className={ui.className("proposal-" + __r[1], "")}
																	data-native-key={"proposal-" + __r[1]}
																	onClick={(event) => ui.activate("proposal-" + __r[1], event)}
																>
																	<td data-native-key={"proposal-" + (__r[1] + 1)}>
																		<textarea
																			data-k={"item"}
																			rows={"1"}
																			aria-label={__r[2]}
																			style={{ height: "34px" }}
																			data-native-key={"proposal-" + (__r[1] + 2)}
																			value={ui.value("proposal-" + (__r[1] + 2), "")}
																			onChange={(event) =>
																				ui.change("proposal-" + (__r[1] + 2), event.target.value, event)
																			}
																		></textarea>
																	</td>
																	<td data-native-key={"proposal-" + (__r[1] + 3)}>
																		<input
																			type={"text"}
																			data-k={"qty"}
																			aria-label={__r[3]}
																			data-native-key={"proposal-" + (__r[1] + 4)}
																			value={ui.value("proposal-" + (__r[1] + 4), "")}
																			onChange={(event) =>
																				ui.change("proposal-" + (__r[1] + 4), event.target.value, event)
																			}
																		/>
																	</td>
																	<td data-native-key={"proposal-" + (__r[1] + 5)}>
																		<input
																			type={"number"}
																			step={"0.01"}
																			min={"0"}
																			inputMode={"decimal"}
																			placeholder={"0"}
																			data-k={"amount"}
																			aria-label={__r[4]}
																			data-native-key={"proposal-" + (__r[1] + 6)}
																			value={ui.value("proposal-" + (__r[1] + 6), "")}
																			onChange={(event) =>
																				ui.change("proposal-" + (__r[1] + 6), event.target.value, event)
																			}
																		/>
																	</td>
																	<td data-native-key={"proposal-" + (__r[1] + 7)}>
																		<select
																			data-k={"gst"}
																			aria-label={__r[5]}
																			data-native-key={"proposal-" + (__r[1] + 8)}
																			value={ui.value("proposal-" + (__r[1] + 8), "18")}
																			onChange={(event) =>
																				ui.change("proposal-" + (__r[1] + 8), event.target.value, event)
																			}
																		>
																			<option data-native-key={"proposal-" + (__r[1] + 9)}>
																				{ui.text("proposal-" + (__r[1] + 10), "18%")}
																			</option>
																			<option data-native-key={"proposal-" + (__r[1] + 11)}>
																				{ui.text("proposal-" + (__r[1] + 12), "5%")}
																			</option>
																		</select>
																	</td>
																	<td data-native-key={"proposal-" + (__r[1] + 13)}>
																		<button
																			type={"button"}
																			className={ui.className("proposal-" + (__r[1] + 14), "btn small ghost danger")}
																			title={"Remove line"}
																			aria-label={__r[6]}
																			data-rm={__r[7]}
																			data-native-key={"proposal-" + (__r[1] + 14)}
																			onClick={(event) => ui.activate("proposal-" + (__r[1] + 14), event)}
																		>
																			{ui.text("proposal-" + (__r[1] + 15), "✕")}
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
(ui, __r) => (<th key={__r[1]}
												style={{ width: "170px" }}
												data-native-key={"proposal-" + __r[1]}
												onClick={(event) => ui.activate("proposal-" + __r[1], event)}
											>
												{ui.text("proposal-" + (__r[1] + 1), __r[2])}
											</th>),
(ui, __r) => (<th key={__r[1]}
												data-native-key={"proposal-" + __r[1]}
												onClick={(event) => ui.activate("proposal-" + __r[1], event)}
											>
												{ui.text("proposal-" + (__r[1] + 1), __r[2])}
											</th>)
]
const __rows9 = [
[0,1136,"Month"],
[0,1138,"Price date"],
[1,1140,"Furnace oil ₹/L"],
[1,1142,"LDO ₹/L"],
[1,1144,"HSD ₹/L"],
[1,1146,"LPG ₹/kg (HPCL)"]
]
const __tpl10 = [
(ui, __r) => (ui.visible("proposal-" + __r[1]) && (
													<tr key={__r[1]}
														data-month={__r[2]}
														data-native-key={"proposal-" + __r[1]}
														onClick={(event) => ui.activate("proposal-" + __r[1], event)}
													>
														<td data-native-key={"proposal-" + (__r[1] + 1)}>
															<input
																type={"month"}
																data-k={"month"}
																aria-label={"Month"}
																data-native-key={"proposal-" + (__r[1] + 2)}
																value={ui.value("proposal-" + (__r[1] + 2), "")}
																onChange={(event) => ui.change("proposal-" + (__r[1] + 2), event.target.value, event)}
															/>
														</td>
														<td data-native-key={"proposal-" + (__r[1] + 3)}>
															<input
																type={"date"}
																data-k={"date"}
																aria-label={__r[3]}
																data-native-key={"proposal-" + (__r[1] + 4)}
																value={ui.value("proposal-" + (__r[1] + 4), "")}
																onChange={(event) => ui.change("proposal-" + (__r[1] + 4), event.target.value, event)}
															/>
														</td>
														<td data-native-key={"proposal-" + (__r[1] + 5)}>
															<input
																type={"number"}
																step={"0.01"}
																inputMode={"decimal"}
																data-k={"FO"}
																aria-label={__r[4]}
																data-native-key={"proposal-" + (__r[1] + 6)}
																value={ui.value("proposal-" + (__r[1] + 6), "")}
																onChange={(event) => ui.change("proposal-" + (__r[1] + 6), event.target.value, event)}
															/>
														</td>
														<td data-native-key={"proposal-" + (__r[1] + 7)}>
															<input
																type={"number"}
																step={"0.01"}
																inputMode={"decimal"}
																data-k={"LDO"}
																aria-label={__r[5]}
																data-native-key={"proposal-" + (__r[1] + 8)}
																value={ui.value("proposal-" + (__r[1] + 8), "")}
																onChange={(event) => ui.change("proposal-" + (__r[1] + 8), event.target.value, event)}
															/>
														</td>
														<td data-native-key={"proposal-" + (__r[1] + 9)}>
															<input
																type={"number"}
																step={"0.01"}
																inputMode={"decimal"}
																data-k={"HSD"}
																aria-label={__r[6]}
																className={ui.className("proposal-" + (__r[1] + 10), "missing")}
																data-native-key={"proposal-" + (__r[1] + 10)}
																value={ui.value("proposal-" + (__r[1] + 10), "")}
																onChange={(event) => ui.change("proposal-" + (__r[1] + 10), event.target.value, event)}
															/>
														</td>
														<td data-native-key={"proposal-" + (__r[1] + 11)}>
															<input
																type={"number"}
																step={"0.01"}
																inputMode={"decimal"}
																data-k={"LPG"}
																aria-label={__r[7]}
																data-native-key={"proposal-" + (__r[1] + 12)}
																value={ui.value("proposal-" + (__r[1] + 12), "")}
																onChange={(event) => ui.change("proposal-" + (__r[1] + 12), event.target.value, event)}
															/>
														</td>
														<td data-native-key={"proposal-" + (__r[1] + 13)}>
															<button
																type={"button"}
																className={ui.className("proposal-" + (__r[1] + 14), "btn small ghost danger")}
																data-del={__r[8]}
																data-native-key={"proposal-" + (__r[1] + 14)}
																onClick={(event) => ui.activate("proposal-" + (__r[1] + 14), event)}
															>
																{ui.text("proposal-" + (__r[1] + 15), "Remove")}
															</button>
														</td>
													</tr>
												))
]
const __rows10 = [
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
const __tpl11 = [
(ui, __r) => (<label key={__r[1]} className={ui.className("proposal-" + __r[1], "f")} data-native-key={"proposal-" + __r[1]}>
										<span data-native-key={"proposal-" + (__r[1] + 1)}>
											{ui.text("proposal-" + (__r[1] + 2), __r[2])}
										</span>
										<input
											type={"number"}
											step={"any"}
											data-key={__r[3]}
											id={__r[4]}
											data-native-key={"proposal-" + (__r[1] + 3)}
											value={ui.value("proposal-" + (__r[1] + 3), "")}
											onChange={(event) => ui.change("proposal-" + (__r[1] + 3), event.target.value, event)}
										/>
									</label>),
(ui, __r) => (<label key={__r[1]} className={ui.className("proposal-" + __r[1], "f")} data-native-key={"proposal-" + __r[1]}>
										<span data-native-key={"proposal-" + (__r[1] + 1)}>{ui.text("proposal-" + (__r[1] + 2), __r[2])}</span>
										<input
											type={"number"}
											step={"any"}
											data-key={__r[3]}
											id={__r[4]}
											data-native-key={"proposal-" + (__r[1] + 3)}
											value={ui.value("proposal-" + (__r[1] + 3), "")}
											onChange={(event) => ui.change("proposal-" + (__r[1] + 3), event.target.value, event)}
										/>
									</label>)
]
const __rows11 = [
[0,1478,"Factor, furnace oil","factor.FO","set-factor-FO"],
[1,1482,"Factor, LDO","factor.LDO","set-factor-LDO"],
[1,1486,"Factor, HSD","factor.HSD","set-factor-HSD"],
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
export default function ProposalScreen({ ui }) {
	return (
		<div className="native-document native-proposal" data-native-screen="proposal">
			<div className={ui.className("proposal-1", "app-shell")} id={"shell"} data-native-key="proposal-1">
				{ui.text("proposal-2", "\n  ")}
				<aside
					className={ui.className("proposal-3", "app-side")}
					aria-label={"Grid"}
					data-native-key="proposal-3"
				>
					{ui.text("proposal-4", "\n    ")}
					<span className={ui.className("proposal-5", "brand")} data-native-key="proposal-5">
						<span
							className={ui.className("proposal-6", "brand-logo")}
							role={"img"}
							aria-label={"Clear Energy"}
							data-native-key="proposal-6"
							onClick={(event) => ui.activate("proposal-6", event)}
						></span>
					</span>
					{ui.text("proposal-7", "\n    ")}
					<nav
						className={ui.className("proposal-8", "app-nav")}
						aria-label={"Proposal builder"}
						data-native-key="proposal-8"
					>
						{ui.text("proposal-9", "\n      ")}
						<div className={ui.className("proposal-10", "nav-group")} data-native-key="proposal-10">
							<h6 data-native-key="proposal-11">{ui.text("proposal-12", "Proposals")}</h6>
							{ui.text("proposal-13", "\n        ")}
							<button
								className={ui.className("proposal-14", "nav-item")}
								type={"button"}
								data-tab={"new"}
								aria-selected={"true"}
								data-native-key="proposal-14"
								onClick={(event) => ui.activate("proposal-14", event)}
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
									data-native-key="proposal-15"
								>
									<path d={"M6 2h8l6 6v14H6z"} data-native-key="proposal-16"></path>
									<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="proposal-17"></path>
								</svg>
								{ui.text("proposal-18", "New proposal")}
							</button>
							{ui.text("proposal-19", "\n        ")}
							<button
								className={ui.className("proposal-20", "nav-item")}
								type={"button"}
								data-tab={"saved"}
								aria-selected={"false"}
								data-native-key="proposal-20"
								onClick={(event) => ui.activate("proposal-20", event)}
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
									data-native-key="proposal-21"
								>
									<path
										d={"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}
										data-native-key="proposal-22"
									></path>
								</svg>
								{ui.text("proposal-23", "Saved proposals")}
								<span
									className={ui.className("proposal-24", "cnt")}
									data-saved-count={""}
									data-native-key="proposal-24"
									onClick={(event) => ui.activate("proposal-24", event)}
								>
									{ui.text("proposal-25", "0")}
								</span>
							</button>
							{ui.text("proposal-26", "\n      ")}
						</div>
						{ui.text("proposal-27", "\n      ")}
						<div className={ui.className("proposal-28", "nav-group")} data-native-key="proposal-28">
							<h6 data-native-key="proposal-29">{ui.text("proposal-30", "Admin")}</h6>
							{ui.text("proposal-31", "\n        ")}
							<button
								className={ui.className("proposal-32", "nav-item")}
								type={"button"}
								data-tab={"prices"}
								aria-selected={"false"}
								data-native-key="proposal-32"
								onClick={(event) => ui.activate("proposal-32", event)}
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
									data-native-key="proposal-33"
								>
									<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="proposal-34"></path>
								</svg>
								{ui.text("proposal-35", "Monthly prices")}
							</button>
							{ui.text("proposal-36", "\n      ")}
						</div>
						{ui.text("proposal-37", "\n    ")}
					</nav>
					{ui.text("proposal-38", "\n    ")}
					<div className={ui.className("proposal-39", "side-foot")} data-native-key="proposal-39">
						{ui.text("proposal-40", "Clear Energy · Proposal builder")}
					</div>
					{ui.text("proposal-41", "\n  ")}
				</aside>
				{ui.text("proposal-42", "\n\n  ")}
				<div className={ui.className("proposal-43", "app-main")} data-native-key="proposal-43">
					{ui.text("proposal-44", "\n    ")}
					<header className={ui.className("proposal-45", "topbar")} data-native-key="proposal-45">
						{ui.text("proposal-46", "\n      ")}
						<span
							className={ui.className("proposal-47", "brand-mark")}
							role={"img"}
							aria-label={"Clear Energy"}
							id={"topMark"}
							hidden={true}
							data-native-key="proposal-47"
							onClick={(event) => ui.activate("proposal-47", event)}
						></span>
						{ui.text("proposal-48", "\n      ")}
						<div data-native-key="proposal-49">
							<div
								className={ui.className("proposal-50", "crumb")}
								id={"crumb"}
								data-native-key="proposal-50"
							>
								{ui.text("proposal-51", "Workspace › ")}
								<b data-native-key="proposal-52">{ui.text("proposal-53", "Proposals")}</b>
							</div>
							<h1 id={"pageTitle"} data-native-key="proposal-54">
								{ui.heading("proposal-55", "Proposal builder")}
							</h1>
						</div>
						{ui.text("proposal-56", "\n      ")}
						<div className={ui.className("proposal-57", "t-right")} data-native-key="proposal-57">
							<div
								className="cmdk"
								role="button"
								tabIndex={0}
								title="Search · ⌘K"
								data-native-key="proposal-cmdk"
								onClick={() => ui.openSearch?.()}
								onKeyDown={(event) => {
									if (event.key === 'Enter' || event.key === ' ') {
										event.preventDefault()
										ui.openSearch?.()
									}
								}}
							>
								<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
									<circle cx="11" cy="11" r="7" />
									<path d="m20 20-3.5-3.5" />
								</svg>
								Search CRM…
								<kbd>⌘K</kbd>
							</div>
							{ui.text("proposal-58", "\n        ")}
							<div
								className={ui.className("proposal-59", "seg")}
								role={"tablist"}
								aria-label={"Sections"}
								id={"topTabs"}
								hidden={true}
								data-native-key="proposal-59"
								onClick={(event) => ui.activate("proposal-59", event)}
							>
								{ui.text("proposal-60", "\n          ")}
								<button
									role={"tab"}
									type={"button"}
									data-tab={"new"}
									aria-selected={"true"}
									data-native-key="proposal-61"
									onClick={(event) => ui.activate("proposal-61", event)}
								>
									{ui.text("proposal-62", "New proposal")}
								</button>
								{ui.text("proposal-63", "\n          ")}
								<button
									role={"tab"}
									type={"button"}
									data-tab={"saved"}
									aria-selected={"false"}
									data-native-key="proposal-64"
									onClick={(event) => ui.activate("proposal-64", event)}
								>
									{ui.text("proposal-65", "Saved ")}
									<span
										className={ui.className("proposal-66", "cnt")}
										data-saved-count={""}
										data-native-key="proposal-66"
										onClick={(event) => ui.activate("proposal-66", event)}
									>
										{ui.text("proposal-67", "0")}
									</span>
								</button>
								{ui.text("proposal-68", "\n          ")}
								<button
									role={"tab"}
									type={"button"}
									data-tab={"prices"}
									aria-selected={"false"}
									data-native-key="proposal-69"
									onClick={(event) => ui.activate("proposal-69", event)}
								>
									{ui.text("proposal-70", "Monthly prices")}
								</button>
								{ui.text("proposal-71", "\n        ")}
							</div>
							{ui.text("proposal-72", "\n      ")}
						</div>
						{ui.text("proposal-73", "\n    ")}
					</header>
					{ui.text("proposal-74", "\n\n    ")}
					<div className={ui.className("proposal-75", "content")} data-native-key="proposal-75">
						{ui.text("proposal-76", "\n      ")}
						{ui.text("proposal-78", "\n      ")}
						<section
							id={"view-new"}
							role={"tabpanel"}
							data-native-key="proposal-79"
							onClick={(event) => ui.activate("proposal-79", event)}
						>
							{ui.text("proposal-80", "\n        ")}
							<div
								className={ui.className("proposal-81", "callout info")}
								id={"leadBar"}
								hidden={true}
								style={{ marginBottom: "14px" }}
								data-native-key="proposal-81"
							>
								<span id={"leadBarText"} data-native-key="proposal-82"></span>
								<button
									className={ui.className("proposal-83", "btn small")}
									id={"leadBarClose"}
									type={"button"}
									data-native-key="proposal-83"
									onClick={(event) => ui.activate("proposal-83", event)}
								>
									{ui.text("proposal-84", "Dismiss")}
								</button>
							</div>
							{ui.text("proposal-85", "\n        ")}
							<div
								className={ui.className("proposal-86", "callout")}
								id={"exampleBar"}
								style={{ marginBottom: "14px" }}
								data-native-key="proposal-86"
							>
								<span id={"exampleText"} data-native-key="proposal-87">
									{ui.text(
										"proposal-88",
										"Example filled in: KNR Constructions Limited. Replace with your customer’s details.",
									)}
								</span>
								<button
									className={ui.className("proposal-89", "btn small")}
									id={"clearForm"}
									type={"button"}
									data-native-key="proposal-89"
									onClick={(event) => ui.activate("proposal-89", event)}
								>
									{ui.text("proposal-90", "Start blank")}
								</button>
							</div>
							{ui.text("proposal-91", "\n        ")}
							<div className={ui.className("proposal-92", "grid")} data-native-key="proposal-92">
								{ui.text("proposal-93", "\n          ")}
								<form
									id={"form"}
									autoComplete={"off"}
									noValidate={true}
									data-native-key="proposal-94"
									onSubmit={(event) => ui.submit("proposal-94", event)}
								>
									{ui.text("proposal-95", "\n            ")}
									<fieldset
										className={ui.className("proposal-96", "card v11box")}
										data-native-key="proposal-96"
									>
										{ui.text("proposal-97", "\n              ")}
										<legend
											className={ui.className("proposal-98", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-98"
										>
											<b data-native-key="proposal-99">{ui.text("proposal-100", "Customer")}</b>
											<small data-native-key="proposal-101">
												{ui.text("proposal-102", "shown on the cover and throughout")}
											</small>
											<button
												type={"button"}
												className={ui.className("proposal-103", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-103"
												onClick={(event) => ui.activate("proposal-103", event)}
											></button>
										</legend>
										{ui.text("proposal-104", "\n              ")}
										<div className={ui.className("proposal-105", "row")} data-native-key="proposal-105">
											{ui.text("proposal-106", "\n                ")}
											<label
												className={ui.className("proposal-107", "f span2")}
												data-native-key="proposal-107"
											>
												<span data-native-key="proposal-108">{ui.text("proposal-109", "Company name")}</span>
												<input
													type={"text"}
													id={"company"}
													placeholder={"e.g. KNR Constructions Limited"}
													data-native-key="proposal-110"
													value={ui.value("proposal-110", "")}
													onChange={(event) => ui.change("proposal-110", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-111", "\n                ")}
											<label className={ui.className("proposal-112", "f")} data-native-key="proposal-112">
												<span data-native-key="proposal-113">
													{ui.text("proposal-114", "Short name used in the text")}
												</span>
												<input
													type={"text"}
													id={"shortName"}
													placeholder={"e.g. KNR"}
													data-native-key="proposal-115"
													value={ui.value("proposal-115", "")}
													onChange={(event) => ui.change("proposal-115", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-116", "\n                ")}
											<label className={ui.className("proposal-117", "f")} data-native-key="proposal-117">
												<span data-native-key="proposal-118">
													{ui.text("proposal-119", "Kind attention ")}
													<i data-native-key="proposal-120">
														{ui.text("proposal-121", "(name, designation)")}
													</i>
												</span>
												<input
													type={"text"}
													id={"attention"}
													placeholder={"Mr. A. Sridhar Reddy, DGM – Mechanical"}
													data-native-key="proposal-122"
													value={ui.value("proposal-122", "")}
													onChange={(event) => ui.change("proposal-122", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-123", "\n                ")}
											<label
												className={ui.className("proposal-124", "f span2")}
												data-native-key="proposal-124"
											>
												<span data-native-key="proposal-125">{ui.text("proposal-126", "Address")}</span>
												<input
													type={"text"}
													id={"address"}
													placeholder={"Plot No., area, city PIN, state"}
													data-native-key="proposal-127"
													value={ui.value("proposal-127", "")}
													onChange={(event) => ui.change("proposal-127", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-128", "\n              ")}
										</div>
										{ui.text("proposal-129", "\n              ")}
										<div className={ui.className("proposal-130", "row")} data-native-key="proposal-130">
											{ui.text("proposal-131", "\n                ")}
											<div className={ui.className("proposal-132", "f span2")} data-native-key="proposal-132">
												<span data-native-key="proposal-133">
													{ui.text("proposal-134", "Customer logo ")}
													<i data-native-key="proposal-135">
														{ui.text("proposal-136", "(PNG or JPG, optional)")}
													</i>
												</span>
												{ui.text("proposal-137", "\n                  ")}
												<div
													className={ui.className("proposal-138", "logo-drop")}
													data-native-key="proposal-138"
												>
													{ui.text("proposal-139", "\n                    ")}
													<div
														className={ui.className("proposal-140", "logo-box")}
														id={"logoBox"}
														data-native-key="proposal-140"
													>
														<em data-native-key="proposal-141">{ui.text("proposal-142", "No logo")}</em>
													</div>
													{ui.text("proposal-143", "\n                    ")}
													<label
														className={ui.className("proposal-144", "btn small")}
														htmlFor={"logoFile"}
														data-native-key="proposal-144"
													>
														{ui.text("proposal-145", "Upload logo")}
													</label>
													{ui.text("proposal-146", "\n                    ")}
													<input
														type={"file"}
														id={"logoFile"}
														accept={"image/png,image/jpeg,image/webp"}
														hidden={true}
														data-native-key="proposal-147"
														onChange={(event) => ui.file("proposal-147", event.target.files)}
													/>
													{ui.text("proposal-148", "\n                    ")}
													<button
														className={ui.className("proposal-149", "btn small ghost")}
														type={"button"}
														id={"logoRemove"}
														hidden={true}
														data-native-key="proposal-149"
														onClick={(event) => ui.activate("proposal-149", event)}
													>
														{ui.text("proposal-150", "Remove")}
													</button>
													{ui.text("proposal-151", "\n                  ")}
												</div>
												{ui.text("proposal-152", "\n                ")}
											</div>
											{ui.text("proposal-153", "\n              ")}
										</div>
										{ui.text("proposal-154", "\n            ")}
									</fieldset>
									{ui.text("proposal-155", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-156", "card v11box")}
										data-native-key="proposal-156"
									>
										{ui.text("proposal-157", "\n              ")}
										<legend
											className={ui.className("proposal-158", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-158"
										>
											<b data-native-key="proposal-159">{ui.text("proposal-160", "Plant")}</b>
											<small data-native-key="proposal-161">
												{ui.text("proposal-162", "industry sets the wording · equipment optional")}
											</small>
											<button
												type={"button"}
												className={ui.className("proposal-163", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-163"
												onClick={(event) => ui.activate("proposal-163", event)}
											></button>
										</legend>
										{ui.text("proposal-164", "\n              ")}
										<div className={ui.className("proposal-165", "row")} data-native-key="proposal-165">
											{ui.text("proposal-166", "\n                ")}
											<label className={ui.className("proposal-167", "f")} data-native-key="proposal-167">
												<span data-native-key="proposal-168">
													{ui.text("proposal-169", "Industry (plant type)")}
												</span>
												<select
													id={"industry"}
													data-native-key="proposal-170"
													value={ui.value("proposal-170", "asphalt")}
													onChange={(event) => ui.change("proposal-170", event.target.value, event)}
												>
													{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
												</select>
											</label>
											{ui.text("proposal-217", "\n                ")}
											<label
												className={ui.className("proposal-218", "f")}
												id={"industryOtherWrap"}
												hidden={true}
												data-native-key="proposal-218"
											>
												<span data-native-key="proposal-219">
													{ui.text("proposal-220", "Industry name ")}
													<i data-native-key="proposal-221">{ui.text("proposal-222", "(optional)")}</i>
												</span>
												<input
													type={"text"}
													id={"industryOther"}
													placeholder={"e.g. Asbestos sheet manufacturing"}
													data-native-key="proposal-223"
													value={ui.value("proposal-223", "")}
													onChange={(event) => ui.change("proposal-223", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-224", "\n                ")}
											<label
												className={ui.className("proposal-225", "f")}
												id={"plantTypeWrap"}
												data-native-key="proposal-225"
											>
												<span data-native-key="proposal-226">
													{ui.text("proposal-227", "Plant type ")}
													<i data-native-key="proposal-228">{ui.text("proposal-229", "(optional)")}</i>
												</span>
												<select
													id={"plantType"}
													data-native-key="proposal-230"
													value={ui.value("proposal-230", "")}
													onChange={(event) => ui.change("proposal-230", event.target.value, event)}
												>
													<option data-native-key="proposal-231">
														{ui.text("proposal-232", "Not specified")}
													</option>
													<option data-native-key="proposal-233">
														{ui.text("proposal-234", "Batch Mix")}
													</option>
													<option data-native-key="proposal-235">
														{ui.text("proposal-236", "Drum Mix")}
													</option>
												</select>
											</label>
											{ui.text("proposal-237", "\n              ")}
										</div>
										{ui.text("proposal-238", "\n              ")}
										<div
											className={ui.className("proposal-239", "f")}
											style={{ marginTop: "12px" }}
											data-native-key="proposal-239"
										>
											<span data-native-key="proposal-240">
												{ui.text("proposal-241", "Fuel the plant runs on today")}
											</span>
											{ui.text("proposal-242", "\n                ")}
											<div
												className={ui.className("proposal-243", "segs")}
												id={"fuelSegs"}
												data-native-key="proposal-243"
											>
												{ui.text("proposal-244", "\n                  ")}
												<label className={ui.className("proposal-245", "seg")} data-native-key="proposal-245">
													<input
														type={"radio"}
														name={"fuel"}
														data-native-key="proposal-246"
														checked={ui.checked("proposal-246", false)}
														onChange={(event) => { ui.change("proposal-246", event.target.checked, event); ui.change("proposal-selected-fuel-code", "FO", event) }}
													/>
													{ui.text("proposal-247", "Furnace oil ")}
													<small data-native-key="proposal-248">{ui.text("proposal-249", "FO")}</small>
												</label>
												{ui.text("proposal-250", "\n                  ")}
												<label className={ui.className("proposal-251", "seg")} data-native-key="proposal-251">
													<input
														type={"radio"}
														name={"fuel"}
														data-native-key="proposal-252"
														checked={ui.checked("proposal-252", false)}
														onChange={(event) => { ui.change("proposal-252", event.target.checked, event); ui.change("proposal-selected-fuel-code", "LDO", event) }}
													/>
													{ui.text("proposal-253", "Light diesel oil ")}
													<small data-native-key="proposal-254">{ui.text("proposal-255", "LDO")}</small>
												</label>
												{ui.text("proposal-256", "\n                  ")}
												<label className={ui.className("proposal-257", "seg")} data-native-key="proposal-257">
													<input
														type={"radio"}
														name={"fuel"}
														data-native-key="proposal-258"
														checked={ui.checked("proposal-258", false)}
														onChange={(event) => { ui.change("proposal-258", event.target.checked, event); ui.change("proposal-selected-fuel-code", "HSD", event) }}
													/>
													{ui.text("proposal-259", "High speed diesel ")}
													<small data-native-key="proposal-260">{ui.text("proposal-261", "HSD")}</small>
												</label>
												{ui.text("proposal-262", "\n                  ")}
												<label className={ui.className("proposal-263", "seg")} data-native-key="proposal-263">
													<input
														type={"radio"}
														name={"fuel"}
														data-native-key="proposal-264"
														checked={ui.checked("proposal-264", false)}
														onChange={(event) => { ui.change("proposal-264", event.target.checked, event); ui.change("proposal-selected-fuel-code", "TYRE", event) }}
													/>
													{ui.text("proposal-265", "Tyre oil ")}
													<small data-native-key="proposal-266">
														{ui.text("proposal-267", "sold as LDO")}
													</small>
												</label>
												{ui.text("proposal-268", "\n                ")}
											</div>
											{ui.text("proposal-269", "\n              ")}
										</div>
										{ui.text("proposal-270", "\n              ")}
										<div
											className={ui.className("proposal-271", "f")}
											style={{ marginTop: "14px" }}
											data-native-key="proposal-271"
										>
											<span data-native-key="proposal-272">
												{ui.text("proposal-273", "Equipment being converted ")}
												<i data-native-key="proposal-274">
													{ui.text(
														"proposal-275",
														"(none listed → the proposal says “process heating equipment”)",
													)}
												</i>
											</span>
											{ui.text("proposal-276", "\n                ")}
											<div
												className={ui.className("proposal-277", "tablewrap")}
												data-native-key="proposal-277"
											>
												{ui.text("proposal-278", "\n                  ")}
												<table
													className={ui.className("proposal-279", "grid-t eqt")}
													id={"eqTable"}
													data-native-key="proposal-279"
												>
													{ui.text("proposal-280", "\n                    ")}
													<thead data-native-key="proposal-281">
														<tr
															data-native-key="proposal-282"
															onClick={(event) => ui.activate("proposal-282", event)}
														>
															<th
																data-native-key="proposal-283"
																onClick={(event) => ui.activate("proposal-283", event)}
															>
																{ui.text("proposal-284", "Equipment")}
															</th>
															{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
															<th
																style={{ width: "40px" }}
																data-native-key="proposal-295"
																onClick={(event) => ui.activate("proposal-295", event)}
															></th>
														</tr>
													</thead>
													{ui.text("proposal-296", "\n                    ")}
													<tbody data-native-key="proposal-297">
														{ui.rows(
															"proposal-297",
															<>
																{ui.visible("proposal-298") && (
																	<tr
																		data-i={"0"}
																		data-native-key="proposal-298"
																		onClick={(event) => ui.activate("proposal-298", event)}
																	>
																		<td data-native-key="proposal-299">
																			<select
																				data-k={"eq"}
																				aria-label={"Equipment 1"}
																				data-native-key="proposal-300"
																				value={ui.value("proposal-300", "dryerdrum")}
																				onChange={(event) =>
																					ui.change("proposal-300", event.target.value, event)
																				}
																			>
																				<optgroup
																					label={"Typical for asphalt / hot mix plant"}
																					data-native-key="proposal-301"
																				>
																					<option data-native-key="proposal-302">
																						{ui.text("proposal-303", "Asphalt dryer drum burner")}
																					</option>
																					<option data-native-key="proposal-304">
																						{ui.text("proposal-305", "Thermic fluid heater")}
																					</option>
																					<option data-native-key="proposal-306">
																						{ui.text("proposal-307", "Bitumen heater / decanter")}
																					</option>
																				</optgroup>
																				<optgroup
																					label={"Steam and heat transfer"}
																					data-native-key="proposal-308"
																				>
																					{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
																				</optgroup>
																				<optgroup
																					label={"Furnaces and metal heating"}
																					data-native-key="proposal-319"
																				>
																					<option data-native-key="proposal-320">
																						{ui.text("proposal-321", "Reheating furnace")}
																					</option>
																					<option data-native-key="proposal-322">
																						{ui.text("proposal-323", "Forging furnace")}
																					</option>
																					<option data-native-key="proposal-324">
																						{ui.text(
																							"proposal-325",
																							"Heat-treatment furnace (hardening, annealing, tempering)",
																						)}
																					</option>
																					{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
																				</optgroup>
																				<optgroup
																					label={"Kilns, dryers and glass"}
																					data-native-key="proposal-342"
																				>
																					{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
																				</optgroup>
																				<optgroup
																					label={"Ovens and process heating"}
																					data-native-key="proposal-357"
																				>
																					{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
																				</optgroup>
																				<optgroup label={"Not in the list"} data-native-key="proposal-380">
																					<option data-native-key="proposal-381">
																						{ui.text("proposal-382", "Other equipment (type it)")}
																					</option>
																				</optgroup>
																			</select>
																			<input
																				type={"text"}
																				data-k={"other"}
																				placeholder={"Name the equipment"}
																				aria-label={"Equipment name 1"}
																				hidden={true}
																				data-native-key="proposal-383"
																				value={ui.value("proposal-383", "")}
																				onChange={(event) =>
																					ui.change("proposal-383", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-384">
																			<input
																				type={"number"}
																				data-k={"qty"}
																				placeholder={"1"}
																				min={"0"}
																				step={"any"}
																				inputMode={"decimal"}
																				aria-label={"Quantity 1"}
																				data-native-key="proposal-385"
																				value={ui.value("proposal-385", "")}
																				onChange={(event) =>
																					ui.change("proposal-385", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-386">
																			<input
																				type={"number"}
																				data-k={"cap"}
																				placeholder={"optional"}
																				min={"0"}
																				step={"any"}
																				inputMode={"decimal"}
																				aria-label={"Capacity 1"}
																				data-native-key="proposal-387"
																				value={ui.value("proposal-387", "")}
																				onChange={(event) =>
																					ui.change("proposal-387", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-388">
																			<input
																				type={"text"}
																				data-k={"unit"}
																				placeholder={"TPH"}
																				aria-label={"Unit 1"}
																				list={"unitList"}
																				data-native-key="proposal-389"
																				value={ui.value("proposal-389", "")}
																				onChange={(event) =>
																					ui.change("proposal-389", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-390">
																			<input
																				type={"text"}
																				data-k={"make"}
																				placeholder={"optional"}
																				aria-label={"Make 1"}
																				data-native-key="proposal-391"
																				value={ui.value("proposal-391", "")}
																				onChange={(event) =>
																					ui.change("proposal-391", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-392">
																			<input
																				type={"number"}
																				data-k={"lpd"}
																				placeholder={"optional"}
																				min={"0"}
																				step={"any"}
																				inputMode={"decimal"}
																				aria-label={"Fuel use litres per day 1"}
																				data-native-key="proposal-393"
																				value={ui.value("proposal-393", "")}
																				onChange={(event) =>
																					ui.change("proposal-393", event.target.value, event)
																				}
																			/>
																		</td>
																		<td data-native-key="proposal-394">
																			<button
																				type={"button"}
																				className={ui.className("proposal-395", "btn small ghost danger")}
																				title={"Remove equipment"}
																				data-rmeq={"0"}
																				aria-label={"Remove equipment 1"}
																				data-native-key="proposal-395"
																				onClick={(event) => ui.activate("proposal-395", event)}
																			>
																				{ui.text("proposal-396", "✕")}
																			</button>
																		</td>
																	</tr>
																)}
															</>,
														)}
													</tbody>
													{ui.text("proposal-397", "\n                  ")}
												</table>
												{ui.text("proposal-398", "\n                ")}
											</div>
											{ui.text("proposal-399", "\n                ")}
											<div
												className={ui.className("proposal-400", "actions")}
												style={{ marginTop: "8px" }}
												data-native-key="proposal-400"
											>
												<button
													className={ui.className("proposal-401", "btn small")}
													type={"button"}
													id={"eqAdd"}
													data-native-key="proposal-401"
													onClick={(event) => ui.activate("proposal-401", event)}
												>
													{ui.text("proposal-402", "Add equipment")}
												</button>
												<span
													className={ui.className("proposal-403", "hint")}
													id={"eqHint"}
													data-native-key="proposal-403"
												></span>
											</div>
											{ui.text("proposal-404", "\n              ")}
										</div>
										{ui.text("proposal-405", "\n              ")}
										<datalist id={"unitList"} data-native-key="proposal-406">
											{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
										</datalist>
										{ui.text("proposal-415", "\n              ")}
										<div
											className={ui.className("proposal-416", "row")}
											id={"mobileWrap"}
											style={{ marginTop: "10px" }}
											data-native-key="proposal-416"
										>
											<label
												className={ui.className("proposal-417", "check f span2")}
												data-native-key="proposal-417"
											>
												<input
													type={"checkbox"}
													id={"mobile"}
													data-native-key="proposal-418"
													checked={ui.checked("proposal-418", false)}
													onChange={(event) => ui.change("proposal-418", event.target.checked, event)}
												/>
												{ui.text("proposal-419", " ")}
												<span data-native-key="proposal-420">
													{ui.text("proposal-421", "Plant moves between project sites ")}
													<span
														className={ui.className("proposal-422", "muted")}
														data-native-key="proposal-422"
													>
														{ui.text("proposal-423", "(adds the relocation clause; zero capex only)")}
													</span>
												</span>
											</label>
										</div>
										{ui.text("proposal-424", "\n            ")}
									</fieldset>
									{ui.text("proposal-425", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-426", "card v11box")}
										data-native-key="proposal-426"
									>
										{ui.text("proposal-427", "\n              ")}
										<legend
											className={ui.className("proposal-428", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-428"
										>
											<b data-native-key="proposal-429">{ui.text("proposal-430", "Operation")}</b>
											<small data-native-key="proposal-431">
												{ui.text("proposal-432", "litres of the present fuel")}
											</small>
											<button
												type={"button"}
												className={ui.className("proposal-433", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-433"
												onClick={(event) => ui.activate("proposal-433", event)}
											></button>
										</legend>
										{ui.text("proposal-434", "\n              ")}
										<div className={ui.className("proposal-435", "row three")} data-native-key="proposal-435">
											{ui.text("proposal-436", "\n                ")}
											<label className={ui.className("proposal-437", "f")} data-native-key="proposal-437">
												<span data-native-key="proposal-438">
													{ui.text("proposal-439", "Operating hours per day")}
												</span>
												<input
													type={"number"}
													id={"hours"}
													min={"1"}
													max={"24"}
													step={"0.5"}
													inputMode={"decimal"}
													data-native-key="proposal-440"
													value={ui.value("proposal-440", "")}
													onChange={(event) => ui.change("proposal-440", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-441", "\n                ")}
											<label className={ui.className("proposal-442", "f")} data-native-key="proposal-442">
												<span data-native-key="proposal-443">
													{ui.text("proposal-444", "Daily consumption (litres)")}
												</span>
												<input
													type={"number"}
													id={"dailyL"}
													min={"1"}
													step={"1"}
													inputMode={"decimal"}
													data-native-key="proposal-445"
													value={ui.value("proposal-445", "")}
													onChange={(event) => ui.change("proposal-445", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-446", "\n                ")}
											<label className={ui.className("proposal-447", "f")} data-native-key="proposal-447">
												<span data-native-key="proposal-448">
													{ui.text("proposal-449", "Monthly consumption (litres)")}
												</span>
												<input
													type={"number"}
													id={"monthlyL"}
													min={"1"}
													step={"1"}
													inputMode={"decimal"}
													data-native-key="proposal-450"
													value={ui.value("proposal-450", "")}
													onChange={(event) => ui.change("proposal-450", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-451", "\n              ")}
										</div>
										{ui.text("proposal-452", "\n              ")}
										<div
											className={ui.className("proposal-453", "derived")}
											id={"derived"}
											data-native-key="proposal-453"
										>
											<b data-native-key="proposal-454">{ui.text("proposal-455", "700")}</b>
											{ui.text("proposal-456", " L/hr  ·  ")}
											<b data-native-key="proposal-457">{ui.text("proposal-458", "30")}</b>
											{ui.text("proposal-459", " days a month  ·  LPG ")}
											<b data-native-key="proposal-460">{ui.text("proposal-461", "476")}</b>
											{ui.text("proposal-462", " kg/hr at 0.68 kg per litre")}
										</div>
										{ui.text("proposal-463", "\n            ")}
									</fieldset>
									{ui.text("proposal-464", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-465", "card v11box")}
										data-native-key="proposal-465"
									>
										{ui.text("proposal-466", "\n              ")}
										<legend
											className={ui.className("proposal-467", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-467"
										>
											<b data-native-key="proposal-468">{ui.text("proposal-469", "Commercial")}</b>
											<button
												type={"button"}
												className={ui.className("proposal-470", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-470"
												onClick={(event) => ui.activate("proposal-470", event)}
											></button>
										</legend>
										{ui.text("proposal-471", "\n              ")}
										<div className={ui.className("proposal-472", "f")} data-native-key="proposal-472">
											<span data-native-key="proposal-473">
												{ui.text("proposal-474", "Commercial model")}
											</span>
											{ui.text("proposal-475", "\n                ")}
											<div
												className={ui.className("proposal-476", "segs")}
												id={"modelSegs"}
												data-native-key="proposal-476"
											>
												{ui.text("proposal-477", "\n                  ")}
												<label className={ui.className("proposal-478", "seg")} data-native-key="proposal-478">
													<input
														type={"radio"}
														name={"model"}
														data-native-key="proposal-479"
														checked={ui.checked("proposal-479", true)}
														onChange={(event) => ui.change("proposal-479", event.target.checked, event)}
													/>
													{ui.text("proposal-480", "Zero capex ")}
													<small data-native-key="proposal-481">
														{ui.text("proposal-482", "Clear Energy funds, 7-year LPG offtake")}
													</small>
												</label>
												{ui.text("proposal-483", "\n                  ")}
												<label className={ui.className("proposal-484", "seg")} data-native-key="proposal-484">
													<input
														type={"radio"}
														name={"model"}
														data-native-key="proposal-485"
														checked={ui.checked("proposal-485", false)}
														onChange={(event) => ui.change("proposal-485", event.target.checked, event)}
													/>
													{ui.text("proposal-486", "Customer pays ")}
													<small data-native-key="proposal-487">
														{ui.text("proposal-488", "EPC project price")}
													</small>
												</label>
												{ui.text("proposal-489", "\n                ")}
											</div>
											{ui.text("proposal-490", "\n              ")}
										</div>
										{ui.text("proposal-491", "\n              ")}
										<div
											className={ui.className("proposal-492", "row three")}
											style={{ marginTop: "12px" }}
											data-native-key="proposal-492"
										>
											{ui.text("proposal-493", "\n                ")}
											<label className={ui.className("proposal-494", "f")} data-native-key="proposal-494">
												<span data-native-key="proposal-495">
													{ui.text("proposal-496", "Customer’s fuel price, ₹/L ")}
													<i data-native-key="proposal-497">{ui.text("proposal-498", "(optional)")}</i>
												</span>
												<input
													type={"number"}
													id={"customerPrice"}
													min={"0"}
													step={"0.01"}
													inputMode={"decimal"}
													placeholder={"e.g. 58"}
													data-native-key="proposal-499"
													value={ui.value("proposal-499", "")}
													onChange={(event) => ui.change("proposal-499", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-500", "\n                ")}
											<label className={ui.className("proposal-501", "f")} data-native-key="proposal-501">
												<span data-native-key="proposal-502">
													{ui.text("proposal-503", "LPG discount, ₹/kg ")}
													<i data-native-key="proposal-504">
														{ui.text("proposal-505", "(calculation only)")}
													</i>
												</span>
												<input
													type={"number"}
													id={"discount"}
													min={"0"}
													step={"0.01"}
													inputMode={"decimal"}
													data-native-key="proposal-506"
													value={ui.value("proposal-506", "")}
													onChange={(event) => ui.change("proposal-506", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-507", "\n                ")}
											<label className={ui.className("proposal-508", "f")} data-native-key="proposal-508">
												<span data-native-key="proposal-509">
													{ui.text("proposal-510", "Installation, working days")}
												</span>
												<input
													type={"number"}
													id={"installDays"}
													min={"1"}
													step={"1"}
													inputMode={"numeric"}
													data-native-key="proposal-511"
													value={ui.value("proposal-511", "")}
													onChange={(event) => ui.change("proposal-511", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-512", "\n              ")}
										</div>
										{ui.text("proposal-513", "\n              ")}
										<div
											className={ui.className("proposal-514", "row")}
											id={"epcWrap"}
											hidden={true}
											data-native-key="proposal-514"
										>
											{ui.text("proposal-515", "\n                ")}
											<label
												className={ui.className("proposal-516", "f span2")}
												data-native-key="proposal-516"
											>
												<span data-native-key="proposal-517">
													{ui.text("proposal-518", "Payment terms ")}
													<i data-native-key="proposal-519">
														{ui.text("proposal-520", "(blank = “to be agreed with the purchase order”)")}
													</i>
												</span>
												<input
													type={"text"}
													id={"payTerms"}
													placeholder={"e.g. 40% advance with PO, 50% on delivery, 10% on commissioning"}
													data-native-key="proposal-521"
													value={ui.value("proposal-521", "")}
													onChange={(event) => ui.change("proposal-521", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-522", "\n                ")}
											<label className={ui.className("proposal-523", "f")} data-native-key="proposal-523">
												<span data-native-key="proposal-524">
													{ui.text("proposal-525", "Warranty ")}
													<i data-native-key="proposal-526">{ui.text("proposal-527", "(optional)")}</i>
												</span>
												<input
													type={"text"}
													id={"warranty"}
													placeholder={"e.g. 12 months from commissioning"}
													data-native-key="proposal-528"
													value={ui.value("proposal-528", "")}
													onChange={(event) => ui.change("proposal-528", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-529", "\n                ")}
											<label className={ui.className("proposal-530", "f")} data-native-key="proposal-530">
												<span data-native-key="proposal-531">
													{ui.text("proposal-532", "Validity of offer ")}
													<i data-native-key="proposal-533">{ui.text("proposal-534", "(optional)")}</i>
												</span>
												<input
													type={"text"}
													id={"validity"}
													placeholder={"e.g. 30 days"}
													data-native-key="proposal-535"
													value={ui.value("proposal-535", "")}
													onChange={(event) => ui.change("proposal-535", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-536", "\n              ")}
										</div>
										{ui.text("proposal-537", "\n              ")}
										<p
											className={ui.className("proposal-538", "hint")}
											style={{ margin: "8px 0 0" }}
											data-native-key="proposal-538"
										>
											{ui.text(
												"proposal-539",
												"The discount lowers the LPG price used in every saving. The files show only the resulting LPG price: no discount column, no “less ₹12”, no HPCL figure beside it.",
											)}
										</p>
										{ui.text("proposal-540", "\n            ")}
									</fieldset>
									{ui.text("proposal-541", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-542", "card v11box")}
										data-native-key="proposal-542"
									>
										{ui.text("proposal-543", "\n              ")}
										<legend
											className={ui.className("proposal-544", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-544"
										>
											<b data-native-key="proposal-545">{ui.text("proposal-546", "Equipment & cost")}</b>
											<small data-native-key="proposal-547">
												{ui.text("proposal-548", "scope, section 7 table, project value")}
											</small>
											<button
												type={"button"}
												className={ui.className("proposal-549", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-549"
												onClick={(event) => ui.activate("proposal-549", event)}
											></button>
										</legend>
										{ui.text("proposal-550", "\n              ")}
										<div className={ui.className("proposal-551", "row three")} data-native-key="proposal-551">
											{ui.text("proposal-552", "\n                ")}
											<label className={ui.className("proposal-553", "f")} data-native-key="proposal-553">
												<span data-native-key="proposal-554">
													{ui.text("proposal-555", "Cylinders in the gas bank ")}
													<i data-native-key="proposal-556">
														{ui.text("proposal-557", "(425 kg · blank = from capacity)")}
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
													data-native-key="proposal-558"
													value={ui.value("proposal-558", "")}
													onChange={(event) => ui.change("proposal-558", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-559", "\n                ")}
											<label className={ui.className("proposal-560", "f")} data-native-key="proposal-560">
												<span data-native-key="proposal-561">
													{ui.text("proposal-562", "Vaporisers ")}
													<i data-native-key="proposal-563">
														{ui.text("proposal-564", "(250 kg/hr each · blank = from capacity)")}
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
													data-native-key="proposal-565"
													value={ui.value("proposal-565", "")}
													onChange={(event) => ui.change("proposal-565", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-566", "\n                ")}
											<label className={ui.className("proposal-567", "f")} data-native-key="proposal-567">
												<span data-native-key="proposal-568">
													{ui.text("proposal-569", "Area to be provided ")}
													<i data-native-key="proposal-570">
														{ui.text("proposal-571", "(blank = from capacity)")}
													</i>
												</span>
												<input
													type={"text"}
													id={"area"}
													placeholder={"25 m × 6 m"}
													data-native-key="proposal-572"
													value={ui.value("proposal-572", "")}
													onChange={(event) => ui.change("proposal-572", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-573", "\n                ")}
											<label
												className={ui.className("proposal-574", "f span2")}
												style={{ gridColumn: "1/-1" }}
												data-native-key="proposal-574"
											>
												<span data-native-key="proposal-575">
													{ui.text("proposal-576", "Burner description for the scope ")}
													<i data-native-key="proposal-577">
														{ui.text("proposal-578", "(blank = standard text)")}
													</i>
												</span>
												<textarea
													id={"burnerText"}
													rows={"2"}
													placeholder={
														"TBR FGR 16 A.C.250 with flue gas recirculation… (standard asphalt text)"
													}
													data-native-key="proposal-579"
													value={ui.value("proposal-579", "")}
													onChange={(event) => ui.change("proposal-579", event.target.value, event)}
												></textarea>
											</label>
											{ui.text("proposal-580", "\n              ")}
										</div>
										{ui.text("proposal-581", "\n              ")}
										<p
											className={ui.className("proposal-582", "hint")}
											id={"kitHint"}
											style={{ margin: "6px 0 10px" }}
											data-native-key="proposal-582"
										>
											{ui.text(
												"proposal-583",
												"Blank uses the sizing below: 18 cylinders in 9 manifolds and 3 vaporisers. The list below starts from these; fill in the amounts marked in amber.",
											)}
										</p>
										{ui.text("proposal-584", "\n              ")}
										<div
											className={ui.className("proposal-585", "sizing v11box")}
											id={"sizing"}
											aria-live={"polite"}
											data-native-key="proposal-585"
										>
											{ui.text("proposal-586", "\n                ")}
											<div
												className={ui.className("proposal-587", "sz-head v11h")}
												aria-expanded={"true"}
												tabIndex={"0"}
												data-native-key="proposal-587"
											>
												<b data-native-key="proposal-588">
													{ui.text("proposal-589", "Installation sizing from plant capacity")}
												</b>
												<span
													className={ui.className("proposal-590", "hint")}
													id={"szBasis"}
													data-native-key="proposal-590"
												>
													{ui.text(
														"proposal-591",
														"From the consumption entered: 476 kg/hr of LPG over 10 hours a day. Cylinders capped at 18 to stay under 8,000 kg connected storage (no explosives licence).",
													)}
												</span>
												<button
													className={ui.className("proposal-592", "btn small")}
													type={"button"}
													id={"szUse"}
													data-native-key="proposal-592"
													onClick={(event) => ui.activate("proposal-592", event)}
												>
													{ui.text("proposal-593", "Use these numbers")}
												</button>
												<button
													type={"button"}
													className={ui.className("proposal-594", "v11chev")}
													aria-label={"Fold or open this box"}
													tabIndex={"-1"}
													data-native-key="proposal-594"
													onClick={(event) => ui.activate("proposal-594", event)}
												></button>
											</div>
											{ui.text("proposal-595", "\n                ")}
											<div
												className={ui.className("proposal-596", "sz-tiles")}
												id={"szTiles"}
												data-native-key="proposal-596"
											>
												<div
													className={ui.className("proposal-597", "sz-tile")}
													data-native-key="proposal-597"
												>
													<b data-native-key="proposal-598">{ui.text("proposal-599", "160 TPH")}</b>
													<span data-native-key="proposal-600">
														{ui.text("proposal-601", "plant capacity")}
													</span>
												</div>
												<div
													className={ui.className("proposal-602", "sz-tile")}
													data-native-key="proposal-602"
												>
													<b data-native-key="proposal-603">{ui.text("proposal-604", "476 kg/hr")}</b>
													<span data-native-key="proposal-605">{ui.text("proposal-606", "LPG draw")}</span>
												</div>
												{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
											</div>
											{ui.text("proposal-637", "\n              ")}
										</div>
										{ui.text("proposal-638", "\n              ")}
										<div className={ui.className("proposal-639", "tablewrap")} data-native-key="proposal-639">
											{ui.text("proposal-640", "\n                ")}
											<table
												className={ui.className("proposal-641", "grid-t boq")}
												id={"boqTable"}
												data-native-key="proposal-641"
											>
												{ui.text("proposal-642", "\n                  ")}
												<thead data-native-key="proposal-643">
													<tr
														data-native-key="proposal-644"
														onClick={(event) => ui.activate("proposal-644", event)}
													>
														<th
															data-native-key="proposal-645"
															onClick={(event) => ui.activate("proposal-645", event)}
														>
															{ui.text("proposal-646", "Item and description")}
														</th>
														<th
															style={{ width: "96px" }}
															data-native-key="proposal-647"
															onClick={(event) => ui.activate("proposal-647", event)}
														>
															{ui.text("proposal-648", "Quantity")}
														</th>
														<th
															style={{ width: "128px" }}
															data-native-key="proposal-649"
															onClick={(event) => ui.activate("proposal-649", event)}
														>
															{ui.text("proposal-650", "Amount ₹ ")}
															<span
																style={{ textTransform: "none", letterSpacing: "0" }}
																data-native-key="proposal-651"
															>
																{ui.text("proposal-652", "(before GST)")}
															</span>
														</th>
														<th
															style={{ width: "78px" }}
															data-native-key="proposal-653"
															onClick={(event) => ui.activate("proposal-653", event)}
														>
															{ui.text("proposal-654", "GST")}
														</th>
														<th
															style={{ width: "40px" }}
															data-native-key="proposal-655"
															onClick={(event) => ui.activate("proposal-655", event)}
														></th>
													</tr>
												</thead>
												{ui.text("proposal-656", "\n                  ")}
												<tbody data-native-key="proposal-657">
													{ui.rows(
														"proposal-657",
														<>
															{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
														</>,
													)}
												</tbody>
												{ui.text("proposal-914", "\n                ")}
											</table>
											{ui.text("proposal-915", "\n              ")}
										</div>
										{ui.text("proposal-916", "\n              ")}
										<div className={ui.className("proposal-917", "boq-foot")} data-native-key="proposal-917">
											{ui.text("proposal-918", "\n                ")}
											<div className={ui.className("proposal-919", "actions")} data-native-key="proposal-919">
												<button
													className={ui.className("proposal-920", "btn small")}
													type={"button"}
													id={"boqAdd"}
													data-native-key="proposal-920"
													onClick={(event) => ui.activate("proposal-920", event)}
												>
													{ui.text("proposal-921", "Add line")}
												</button>
												<button
													className={ui.className("proposal-922", "btn small")}
													type={"button"}
													id={"boqPick"}
													data-native-key="proposal-922"
													onClick={(event) => ui.activate("proposal-922", event)}
												>
													{ui.text("proposal-923", "Add from Items master")}
												</button>
												<button
													className={ui.className("proposal-924", "btn small ghost")}
													type={"button"}
													id={"boqReset"}
													data-native-key="proposal-924"
													onClick={(event) => ui.activate("proposal-924", event)}
												>
													{ui.text("proposal-925", "Reset to standard list")}
												</button>
											</div>
											{ui.text("proposal-926", "\n                ")}
											<div
												className={ui.className("proposal-927", "boq-total")}
												id={"boqTotal"}
												data-native-key="proposal-927"
											>
												<span data-native-key="proposal-928">
													{ui.text("proposal-929", "Sub total ₹76,15,298.00 · GST ₹13,69,236.54 · ")}
													<b data-native-key="proposal-930">
														{ui.text("proposal-931", "Total ₹89,84,534.54")}
													</b>
													{ui.text("proposal-932", " (₹89.85 lakh)")}
												</span>
											</div>
											{ui.text("proposal-933", "\n              ")}
										</div>
										{ui.text("proposal-934", "\n            ")}
									</fieldset>
									{ui.text("proposal-935", "\n\n            ")}
									<fieldset
										className={ui.className("proposal-936", "card v11box")}
										data-native-key="proposal-936"
									>
										{ui.text("proposal-937", "\n              ")}
										<legend
											className={ui.className("proposal-938", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-938"
										>
											<b data-native-key="proposal-939">{ui.text("proposal-940", "Document")}</b>
											<button
												type={"button"}
												className={ui.className("proposal-941", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-941"
												onClick={(event) => ui.activate("proposal-941", event)}
											></button>
										</legend>
										{ui.text("proposal-942", "\n              ")}
										<div className={ui.className("proposal-943", "row")} data-native-key="proposal-943">
											{ui.text("proposal-944", "\n                ")}
											<label className={ui.className("proposal-945", "f")} data-native-key="proposal-945">
												<span data-native-key="proposal-946">
													{ui.text("proposal-947", "Reference number")}
												</span>
												<input
													type={"text"}
													id={"ref"}
													placeholder={"CE/KNR/LPG/2026-01"}
													data-native-key="proposal-948"
													value={ui.value("proposal-948", "")}
													onChange={(event) => ui.change("proposal-948", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-949", "\n                ")}
											<label className={ui.className("proposal-950", "f")} data-native-key="proposal-950">
												<span data-native-key="proposal-951">
													{ui.text("proposal-952", "Date on the cover")}
												</span>
												<input
													type={"date"}
													id={"date"}
													data-native-key="proposal-953"
													value={ui.value("proposal-953", "")}
													onChange={(event) => ui.change("proposal-953", event.target.value, event)}
												/>
											</label>
											{ui.text("proposal-954", "\n                ")}
											<label
												className={ui.className("proposal-955", "f span2")}
												data-native-key="proposal-955"
											>
												<span data-native-key="proposal-956">
													{ui.text("proposal-957", "Site note for the Introduction ")}
													<i data-native-key="proposal-958">
														{ui.text("proposal-959", "(optional paragraph)")}
													</i>
												</span>
												<textarea
													id={"siteNote"}
													placeholder={"e.g. The plant reports soot on the kettle walls with furnace oil."}
													data-native-key="proposal-960"
													value={ui.value("proposal-960", "")}
													onChange={(event) => ui.change("proposal-960", event.target.value, event)}
												></textarea>
											</label>
											{ui.text("proposal-961", "\n              ")}
										</div>
										{ui.text("proposal-962", "\n            ")}
									</fieldset>
									{ui.text("proposal-963", "\n\n            ")}
									<div className={ui.className("proposal-964", "actions")} data-native-key="proposal-964">
										{ui.text("proposal-965", "\n              ")}
										<button
											className={ui.className("proposal-966", "btn")}
											type={"button"}
											id={"saveProposal"}
											data-native-key="proposal-966"
											onClick={(event) => ui.activate("proposal-966", event)}
										>
											{ui.text("proposal-967", "Save proposal")}
										</button>
										{ui.text("proposal-968", "\n              ")}
										<select
											id={"exampleSel"}
											aria-label={"Load an example"}
											style={{ width: "auto" }}
											data-native-key="proposal-969"
											value={ui.value("proposal-969", "")}
											onChange={(event) => ui.change("proposal-969", event.target.value, event)}
										>
											<option data-native-key="proposal-970">
												{ui.text("proposal-971", "Load an example…")}
											</option>
											<option data-native-key="proposal-972">
												{ui.text("proposal-973", "KNR Constructions (LDO)")}
											</option>
											<option data-native-key="proposal-974">
												{ui.text("proposal-975", "SLMI Infra (tyre oil)")}
											</option>
										</select>
										{ui.text("proposal-976", "\n            ")}
									</div>
									{ui.text("proposal-977", "\n          ")}
								</form>
								{ui.text("proposal-978", "\n\n          ")}
								<aside
									className={ui.className("proposal-979", "panel")}
									aria-label={"Summary and download"}
									data-native-key="proposal-979"
								>
									{ui.text("proposal-980", "\n            ")}
									<div className={ui.className("proposal-981", "card v11box")} data-native-key="proposal-981">
										{ui.text("proposal-982", "\n              ")}
										<div
											style={{
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between",
												gap: "10px",
											}}
											className={ui.className("proposal-983", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="proposal-983"
										>
											<h2 data-native-key="proposal-984" onClick={(event) => ui.fold("proposal-984", event)}>
												{ui.text("proposal-985", "Proposal summary")}
											</h2>
											<span
												className={ui.className("proposal-986", "chip ok")}
												id={"readyChip"}
												style={{ cursor: "pointer" }}
												role={"button"}
												tabIndex={"0"}
												title={"Show what needs fixing, or the downloads"}
												data-native-key="proposal-986"
												onClick={(event) => ui.activate("proposal-986", event)}
											>
												{ui.text("proposal-987", "Ready")}
											</span>
											<button
												type={"button"}
												className={ui.className("proposal-988", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="proposal-988"
												onClick={(event) => ui.activate("proposal-988", event)}
											></button>
										</div>
										{ui.text("proposal-989", "\n              ")}
										<p
											className={ui.className("proposal-990", "sub")}
											id={"sumSub"}
											data-native-key="proposal-990"
										>
											{ui.text(
												"proposal-991",
												"Asphalt plant · Light Diesel Oil → LPG · zero capex · March 2025 to September 2026",
											)}
										</p>
										{ui.text("proposal-992", "\n              ")}
										<div
											className={ui.className("proposal-993", "kpis")}
											id={"kpis"}
											data-native-key="proposal-993"
										>
											<div className={ui.className("proposal-994", "kpi")} data-native-key="proposal-994">
												<b data-native-key="proposal-995">{ui.text("proposal-996", "₹42.56 L")}</b>
												<span data-native-key="proposal-997">
													{ui.text("proposal-998", "saved a month, average over available periods")}
												</span>
											</div>
											<div className={ui.className("proposal-999", "kpi")} data-native-key="proposal-999">
												<b data-native-key="proposal-1000">{ui.text("proposal-1001", "₹8.09 Cr")}</b>
												<span data-native-key="proposal-1002">
													{ui.text("proposal-1003", "saved across available periods")}
												</span>
											</div>
											<div className={ui.className("proposal-1004", "kpi")} data-native-key="proposal-1004">
												<b data-native-key="proposal-1005">{ui.text("proposal-1006", "₹5.11 Cr")}</b>
												<span data-native-key="proposal-1007">
													{ui.text("proposal-1008", "saved a year, annualised")}
												</span>
											</div>
											<div className={ui.className("proposal-1009", "kpi")} data-native-key="proposal-1009">
												<b data-native-key="proposal-1010">{ui.text("proposal-1011", "1,635 t")}</b>
												<span data-native-key="proposal-1012">
													{ui.text("proposal-1013", "CO₂ avoided a year (−24.2%)")}
												</span>
											</div>
											<div className={ui.className("proposal-1014", "kpi")} data-native-key="proposal-1014">
												<b data-native-key="proposal-1015">{ui.text("proposal-1016", "₹0.19 Cr")}</b>
												<span data-native-key="proposal-1017">
													{ui.text("proposal-1018", "vs furnace oil across available periods (Annexure II)")}
												</span>
											</div>
											<div className={ui.className("proposal-1019", "kpi")} data-native-key="proposal-1019">
												<b data-native-key="proposal-1020">{ui.text("proposal-1021", "₹89.85 L")}</b>
												<span data-native-key="proposal-1022">
													{ui.text("proposal-1023", "funded by Clear Energy (zero capex)")}
												</span>
											</div>
											<div className={ui.className("proposal-1024", "kpi")} data-native-key="proposal-1024">
												<b data-native-key="proposal-1025">{ui.text("proposal-1026", "476 kg/hr")}</b>
												<span data-native-key="proposal-1027">
													{ui.text("proposal-1028", "LPG draw vs 750 kg/hr of vaporisers")}
												</span>
											</div>
											<div className={ui.className("proposal-1029", "kpi")} data-native-key="proposal-1029">
												<b data-native-key="proposal-1030">{ui.text("proposal-1031", "9 × 2")}</b>
												<span data-native-key="proposal-1032">
													{ui.text("proposal-1033", "manifolds · 18 cylinders of 425 kg · 3 vaporisers")}
												</span>
											</div>
											<div className={ui.className("proposal-1034", "kpi")} data-native-key="proposal-1034">
												<b data-native-key="proposal-1035">{ui.text("proposal-1036", "25 m × 6 m")}</b>
												<span data-native-key="proposal-1037">
													{ui.text("proposal-1038", "area to be provided at site")}
												</span>
											</div>
										</div>
										{ui.text("proposal-1039", "\n              ")}
										<div
											className={ui.className("proposal-1040", "bars")}
											id={"bars"}
											data-native-key="proposal-1040"
										>
											<svg
												viewBox={"0 0 320 84"}
												role={"img"}
												aria-label={"Monthly savings across available historical price periods"}
												data-native-key="proposal-1041"
												onClick={(event) => ui.activate("proposal-1041", event)}
											>
												<line
													x1={"0"}
													x2={"320"}
													y1={"43.4"}
													y2={"43.4"}
													stroke={"var(--line)"}
													strokeWidth={"1"}
													data-native-key="proposal-1042"
												></line>
												{ui.proposalRows().map((row, index, rows) => {
	const amount = Number(row.saveMonth || 0)
	const limit = Math.max(1, ...rows.map((item) => Math.abs(Number(item.saveMonth || 0))))
	const slot = 320 / Math.max(rows.length, 1)
	const width = Math.max(2, Math.min(13.8, slot - 3))
	const height = Math.max(1, Math.abs(amount) / limit * 39.4)
	return (
		<rect
			key={row.month || index}
			x={index * slot + (slot - width) / 2}
			y={amount >= 0 ? 43.4 - height : 43.4}
			width={width}
			height={height}
			rx={1.5}
			fill={amount >= 0 ? "var(--accent)" : "var(--red)"}
			data-native-key={"proposal-bar-" + index}
		></rect>
	)
})}
												<text
													x={"0"}
													y={"82"}
													fontSize={"10"}
													fill={"var(--faint)"}
													data-native-key="proposal-1062"
												>
													{ui.text("proposal-1063", "Mar-25")}
												</text>
												<text
													x={"320"}
													y={"82"}
													fontSize={"10"}
													fill={"var(--faint)"}
													textAnchor={"end"}
													data-native-key="proposal-1064"
												>
													{ui.text("proposal-1065", "Sep-26")}
												</text>
											</svg>
											<p data-native-key="proposal-1066">
												{ui.text("proposal-1067", "Monthly savings across the available historical price periods.")}
											</p>
										</div>
										{ui.text("proposal-1068", "\n              ")}
										<ul
											className={ui.className("proposal-1069", "msgs")}
											id={"msgs"}
											data-native-key="proposal-1069"
										></ul>
										{ui.text("proposal-1070", "\n              ")}
										<div className={ui.className("proposal-1071", "gen")} data-native-key="proposal-1071">
											{ui.text("proposal-1072", "\n                ")}
											<button
												className={ui.className("proposal-1073", "btn primary wide")}
												type={"button"}
												id={"genZip"}
												data-native-key="proposal-1073"
												onClick={(event) => ui.activate("proposal-1073", event)}
											>
												{ui.text("proposal-1074", "Download all three (.zip)")}
											</button>
											{ui.text("proposal-1075", "\n                ")}
											<button
												className={ui.className("proposal-1076", "btn")}
												type={"button"}
												id={"genDocx"}
												data-native-key="proposal-1076"
												onClick={(event) => ui.activate("proposal-1076", event)}
											>
												{ui.text("proposal-1077", "Word")}
											</button>
											{ui.text("proposal-1078", "\n                ")}
											<button
												className={ui.className("proposal-1079", "btn")}
												type={"button"}
												id={"genPdf"}
												data-native-key="proposal-1079"
												onClick={(event) => ui.activate("proposal-1079", event)}
											>
												{ui.text("proposal-1080", "PDF")}
											</button>
											{ui.text("proposal-1081", "\n                ")}
											<button
												className={ui.className("proposal-1082", "btn wide")}
												type={"button"}
												id={"genXlsx"}
												data-native-key="proposal-1082"
												onClick={(event) => ui.activate("proposal-1082", event)}
											>
												{ui.text("proposal-1083", "Excel comparison sheet")}
											</button>
											{ui.text("proposal-1084", "\n              ")}
										</div>
										{ui.text("proposal-1085", "\n              ")}
										<div
											className={ui.className("proposal-1086", "status")}
											id={"status"}
											role={"status"}
											aria-live={"polite"}
											data-native-key="proposal-1086"
											onClick={(event) => ui.activate("proposal-1086", event)}
										></div>
										{ui.text("proposal-1087", "\n              ")}
										<div
											className={ui.className("proposal-1088", "meta")}
											id={"meta"}
											data-native-key="proposal-1088"
										>
											{ui.text(
												"proposal-1089",
												"Using prices built into the Proposal Builder, latest month September 2026. Update them under Monthly prices.",
											)}
										</div>
										{ui.text("proposal-1090", "\n            ")}
									</div>
									{ui.text("proposal-1091", "\n          ")}
								</aside>
								{ui.text("proposal-1092", "\n        ")}
							</div>
							{ui.text("proposal-1093", "\n      ")}
						</section>
						{ui.text("proposal-1094", "\n\n      ")}
						{ui.text("proposal-1096", "\n      ")}
						<section
							id={"view-saved"}
							role={"tabpanel"}
							hidden={true}
							data-native-key="proposal-1097"
							onClick={(event) => ui.activate("proposal-1097", event)}
						>
							{ui.text("proposal-1098", "\n        ")}
							<div
								className={ui.className("proposal-1099", "section-head")}
								style={{ marginBottom: "12px" }}
								data-native-key="proposal-1099"
							>
								<div data-native-key="proposal-1100">
									<h2 data-native-key="proposal-1101" onClick={(event) => ui.fold("proposal-1101", event)}>
										{ui.text("proposal-1102", "Saved proposals")}
									</h2>
									<p id={"savedNote"} data-native-key="proposal-1103">
										{ui.text(
											"proposal-1104",
											"Saved on this device. Open one to make it again with this month’s prices, or copy it for a new customer.",
										)}
									</p>
								</div>
							</div>
							{ui.text("proposal-1105", "\n        ")}
							<div
								className={ui.className("proposal-1106", "saved")}
								id={"savedList"}
								data-native-key="proposal-1106"
							>
								<div className={ui.className("proposal-1107", "card empty")} data-native-key="proposal-1107">
									{ui.text(
										"proposal-1108",
										"No saved proposals yet. Use Save proposal on the New proposal tab.",
									)}
								</div>
							</div>
							{ui.text("proposal-1109", "\n      ")}
						</section>
						{ui.text("proposal-1110", "\n\n      ")}
						{ui.text("proposal-1112", "\n      ")}
						<section
							id={"view-prices"}
							role={"tabpanel"}
							hidden={true}
							data-native-key="proposal-1113"
							onClick={(event) => ui.activate("proposal-1113", event)}
						>
							{ui.text("proposal-1114", "\n        ")}
							<div
								className={ui.className("proposal-1115", "section-head")}
								style={{ marginBottom: "12px" }}
								data-native-key="proposal-1115"
							>
								{ui.text("proposal-1116", "\n          ")}
								<div data-native-key="proposal-1117">
									<h2 data-native-key="proposal-1118" onClick={(event) => ui.fold("proposal-1118", event)}>
										{ui.text("proposal-1119", "Monthly prices")}
									</h2>
									<p data-native-key="proposal-1120">
										{ui.text(
											"proposal-1121",
											"HPCL prices before GST, with the date each price took effect. Every proposal uses the latest months here, so add the new month when HPCL notifies it.",
										)}
									</p>
								</div>
								{ui.text("proposal-1122", "\n          ")}
								<div className={ui.className("proposal-1123", "actions")} data-native-key="proposal-1123">
									<button
										className={ui.className("proposal-1124", "btn")}
										type={"button"}
										id={"addMonth"}
										data-native-key="proposal-1124"
										onClick={(event) => ui.activate("proposal-1124", event)}
									>
										{ui.text("proposal-1125", "Add next month")}
									</button>
									<button
										className={ui.className("proposal-1126", "btn primary")}
										type={"button"}
										id={"savePrices"}
										data-native-key="proposal-1126"
										onClick={(event) => ui.activate("proposal-1126", event)}
									>
										{ui.text("proposal-1127", "Save prices")}
									</button>
								</div>
								{ui.text("proposal-1128", "\n        ")}
							</div>
							{ui.text("proposal-1129", "\n        ")}
							<div className={ui.className("proposal-1130", "tablewrap")} data-native-key="proposal-1130">
								{ui.text("proposal-1131", "\n          ")}
								<table
									className={ui.className("proposal-1132", "grid-t")}
									id={"priceTable"}
									data-native-key="proposal-1132"
								>
									{ui.text("proposal-1133", "\n            ")}
									<thead data-native-key="proposal-1134">
										<tr
											data-native-key="proposal-1135"
											onClick={(event) => ui.activate("proposal-1135", event)}
										>
											{__rows9.map((__r) => __tpl9[__r[0]](ui, __r))}
											<th
												style={{ width: "70px" }}
												data-native-key="proposal-1148"
												onClick={(event) => ui.activate("proposal-1148", event)}
											></th>
										</tr>
									</thead>
									{ui.text("proposal-1149", "\n            ")}
									<tbody data-native-key="proposal-1150">
										{ui.rows(
											"proposal-1150",
											<>
												{__rows10.map((__r) => __tpl10[__r[0]](ui, __r))}
											</>,
										)}
									</tbody>
									{ui.text("proposal-1455", "\n          ")}
								</table>
								{ui.text("proposal-1456", "\n        ")}
							</div>
							{ui.text("proposal-1457", "\n        ")}
							<p
								className={ui.className("proposal-1458", "hint")}
								id={"priceNote"}
								style={{ margin: "8px 2px 0" }}
								data-native-key="proposal-1458"
							>
								{ui.text(
									"proposal-1459",
									"DEMO-PRICE sample data copied from the original HTML. Confirm the current effective prices in Admin settings before relying on an estimate.",
								)}
							</p>
							{ui.text("proposal-1460", "\n        ")}
							<div
								className={ui.className("proposal-1461", "section-head")}
								style={{ margin: "26px 0 12px" }}
								data-native-key="proposal-1461"
							>
								{ui.text("proposal-1462", "\n          ")}
								<div data-native-key="proposal-1463">
									<h2 data-native-key="proposal-1464" onClick={(event) => ui.fold("proposal-1464", event)}>
										{ui.text("proposal-1465", "Calculation settings")}
									</h2>
									<p data-native-key="proposal-1466">
										{ui.text(
											"proposal-1467",
											"Used by every proposal. Conversion factor = kg of LPG that replaces one litre of the fuel.",
										)}
									</p>
								</div>
								{ui.text("proposal-1468", "\n          ")}
								<div className={ui.className("proposal-1469", "actions")} data-native-key="proposal-1469">
									<button
										className={ui.className("proposal-1470", "btn")}
										type={"button"}
										id={"resetSettings"}
										data-native-key="proposal-1470"
										onClick={(event) => ui.activate("proposal-1470", event)}
									>
										{ui.text("proposal-1471", "Reset to defaults")}
									</button>
									<button
										className={ui.className("proposal-1472", "btn primary")}
										type={"button"}
										id={"saveSettings"}
										data-native-key="proposal-1472"
										onClick={(event) => ui.activate("proposal-1472", event)}
									>
										{ui.text("proposal-1473", "Save settings")}
									</button>
								</div>
								{ui.text("proposal-1474", "\n        ")}
							</div>
							{ui.text("proposal-1475", "\n        ")}
							<div
								className={ui.className("proposal-1476", "card")}
								style={{ padding: "16px 18px" }}
								data-native-key="proposal-1476"
							>
								<div
									className={ui.className("proposal-1477", "settings")}
									id={"settingsGrid"}
									data-native-key="proposal-1477"
								>
									{__rows11.map((__r) => __tpl11[__r[0]](ui, __r))}
								</div>
							</div>
							{ui.text("proposal-1534", "\n      ")}
						</section>
						{ui.text("proposal-1535", "\n    ")}
					</div>
					{ui.text("proposal-1536", "\n  ")}
				</div>
				{ui.text("proposal-1537", "\n")}
			</div>
			{ui.text("proposal-1538", "\n")}
			<div
				className={ui.className("proposal-1539", "pick-wrap")}
				id={"itemPick"}
				hidden={true}
				data-native-key="proposal-1539"
			>
				{ui.text("proposal-1540", "\n  ")}
				<div
					className={ui.className("proposal-1541", "pick")}
					role={"dialog"}
					aria-label={"Items master"}
					data-native-key="proposal-1541"
					onClick={(event) => ui.activate("proposal-1541", event)}
				>
					{ui.text("proposal-1542", "\n    ")}
					<div className={ui.className("proposal-1543", "pick-head")} data-native-key="proposal-1543">
						<div data-native-key="proposal-1544">
							<b data-native-key="proposal-1545">{ui.text("proposal-1546", "Items master")}</b>
							<span
								className={ui.className("proposal-1547", "hint")}
								id={"pickMeta"}
								data-native-key="proposal-1547"
							>
								{ui.text("proposal-1548", "Zoho item master with vendor quotes, from Grid › Vendors › Items")}
							</span>
						</div>
						<button
							className={ui.className("proposal-1549", "btn small ghost")}
							type={"button"}
							id={"pickClose"}
							data-native-key="proposal-1549"
							onClick={(event) => ui.activate("proposal-1549", event)}
						>
							{ui.text("proposal-1550", "✕")}
						</button>
					</div>
					{ui.text("proposal-1551", "\n    ")}
					<input
						type={"search"}
						id={"pickQ"}
						placeholder={"Search item, SKU, category or vendor…"}
						autoComplete={"off"}
						data-native-key="proposal-1552"
						value={ui.value("proposal-1552", "")}
						onChange={(event) => ui.change("proposal-1552", event.target.value, event)}
					/>
					{ui.text("proposal-1553", "\n    ")}
					<div
						className={ui.className("proposal-1554", "pick-list")}
						id={"pickList"}
						data-native-key="proposal-1554"
					></div>
					{ui.text("proposal-1555", "\n    ")}
					<p
						className={ui.className("proposal-1556", "hint")}
						style={{ margin: "8px 0 0" }}
						data-native-key="proposal-1556"
					>
						{ui.text(
							"proposal-1557",
							"Picking an item adds a line to the equipment list at the vendor's L1 quote. Vendor names stay inside Grid — the customer's proposal shows only the item and the amount.",
						)}
					</p>
					{ui.text("proposal-1558", "\n  ")}
				</div>
				{ui.text("proposal-1559", "\n")}
			</div>
			{ui.text("proposal-1560", "\n")}
			<div
				className={ui.className("proposal-1561", "toast")}
				id={"toast"}
				hidden={true}
				data-native-key="proposal-1561"
			></div>
			{ui.text("proposal-1562", "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n")}
		</div>
	);
}
