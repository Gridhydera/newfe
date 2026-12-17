
const __tpl0 = [
(ui, __r) => (<button key={__r[1]}
									className={ui.className("lead-followups-" + __r[1], __r[2])}
									data-fu={__r[3]}
									type={"button"}
									data-native-key={"lead-followups-" + __r[1]}
									onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
								>
									{ui.text("lead-followups-" + (__r[1] + 1), __r[4])}
								</button>)
]
const __rows0 = [
[0,271,"pc on","all","Any"],
[0,273,"pc","over","Overdue"],
[0,275,"pc","today","Today"],
[0,277,"pc","week","This week"]
]
const __tpl1 = [
(ui, __r) => (<th key={__r[1]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												{ui.text("lead-followups-" + (__r[1] + 1), __r[2])}
											</th>),
(ui, __r) => (<th key={__r[1]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<svg
													width={"12"}
													height={"12"}
													viewBox={"0 0 24 24"}
													fill={"none"}
													stroke={"currentColor"}
													strokeWidth={"1.8"}
													strokeLinecap={"round"}
													strokeLinejoin={"round"}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													<path
														d={__r[2]}
														data-native-key={"lead-followups-" + (__r[1] + 2)}
													></path>
												</svg>
											</th>)
]
const __rows1 = [
[0,285,"Lead"],
[0,287,"Owner"],
[0,289,"Stage"],
[0,291,"Fuel · volume"],
[0,293,"Next follow-up"],
[0,295,"Last update"],
[1,297,"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"],
[1,300,"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"]
]
const __tpl2 = [
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), __r[10])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[11])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[12])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), __r[13])}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[14])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[15])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), __r[16])}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[17]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>{ui.text("lead-followups-" + (__r[1] + 14), "New")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[10])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[11])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), __r[12])}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[13])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[14])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[15]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), __r[10])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[11])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[12])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), __r[13])}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[14])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[15])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 25)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 27), "btn sm")}
														data-lrem={__r[16]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 27)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 27), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 28)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 29)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 30), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={"L-0433"}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), "20")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), "Raghava Constructions (India) Pvt Ltd")}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), "L-0433 · Valigonda (NH-930P)")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															style={{
																background: "#B8BDB9",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "?")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), "Unassigned")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>{ui.text("lead-followups-" + (__r[1] + 14), "New")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), "Other / to confirm ask on first call")}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), "to confirm")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), "05 Dec 2026")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), "03 Dec")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={"L-0433"}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={"L-0550"}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), "26")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), "Nizam Biscuits Pvt Ltd")}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), "L-0550 · Patancheru")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={"Sneha Verma"}
															style={{
																background: "#3B82F6",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "SV")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), "Sneha Verma")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), "Negotiation")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), "Furnace oil (FO)")}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text(
															"lead-followups-" + (__r[1] + 18),
															"Thermic fluid heater 6 L kcal/hr · Hot air generator 3 L kcal/hr",
														)}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), "05 Dec 2026")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), "02 Dec")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={"L-0550"}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										))
]
const __rows2 = [
[0,433,"L-0398","5","KNR Constructions Ltd","L-0398 · Hyderabad","Sneha Verma","#3B82F6","SV","Sneha Verma","Proposal Sent","Light diesel oil (LDO)","2,10,000 L/month","due over","02 Dec 2026 · 1 d overdue","29 Nov","1","L-0398"],
[1,465,"L-0530","6","Nellore Aqua Feeds Ltd","L-0530 · Nellore","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","HSD / diesel","31,200 L/month","due over","02 Dec 2026 · 1 d overdue","30 Nov","L-0530"],
[2,497,"L-0190","7","Annapurna Rice Mills","L-0190 · Medchal","Anil","#C2410C","A","Anil","Proposal Sent","Indian coal (G-grade)","40 t/month coal","due over","02 Dec 2026 · 1 d overdue","27 Nov","L-0190"],
[0,528,"L-0421","8","SLMI Infra Projects Pvt Ltd","L-0421 · Nalgonda","Sneha Verma","#3B82F6","SV","Sneha Verma","Proposal Sent","Tyre pyrolysis oil (sold as LDO) ₹58/L own price","1,50,000 L/month","due","03 Dec 2026 · today","30 Nov","1","L-0421"],
[0,560,"L-0519","9","Paradip Agro Chemicals Pvt Ltd","L-0519 · Paradip","Bijay Nayak","#0E7490","BN","Bijay Nayak","Contacted","Light diesel oil (LDO)","61,600 L/month","due","03 Dec 2026 · today","30 Nov","1","L-0519"],
[2,592,"L-0198","10","Kakatiya Foods","L-0198 · Nacharam","Ravi Kumar","#0F766E","RK","Ravi Kumar","Proposal Sent","HSD / diesel","9,000 L/month","due","03 Dec 2026 · today","03 Dec","L-0198"],
[0,623,"L-0548","11","Godavari Rice Industries","L-0548 · Kakinada","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Contacted","Rice husk","Boiler 1.5 TPH · Hot air generator 8 L kcal/hr","due","03 Dec 2026 · today","29 Nov","1","L-0548"],
[0,655,"L-0412","12","K2 Infragen Ltd","L-0412 · Bhongir","Sneha Verma","#3B82F6","SV","Sneha Verma","Negotiation","Light diesel oil (LDO)","2,70,000 L/month","due","04 Dec 2026","02 Dec","1","L-0412"],
[2,687,"L-0161","13","MRK Castings","L-0161 · Balanagar","Sneha Verma","#3B82F6","SV","Sneha Verma","Negotiation","Light diesel oil (LDO)","9,000 L/month","due","04 Dec 2026","03 Dec","L-0161"],
[0,718,"L-0449","14","Maryadha Ramana","L-0449 · Dilsukhnagar","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Site Survey","LPG cylinders","47.5 kg Go Gas × 26 a month","due","04 Dec 2026","30 Nov","1","L-0449"],
[0,750,"L-0459","15","Deccan Pharma canteen","L-0459 · Dundigal","Ravi Kumar","#0F766E","RK","Ravi Kumar","Proposal Sent","LPG cylinders","47.5 kg Total × 12 a month","due","04 Dec 2026","01 Dec","1","L-0459"],
[0,782,"L-0543","16","Sunrise Hospitals – central kitchen","L-0543 · Gachibowli","Akshay","#A855F7","A","Akshay","Negotiation","LPG cylinders","47.5 kg Bharat × 1200 + 19 kg HP × 500 a month","due","04 Dec 2026","01 Dec","1","L-0543"],
[0,814,"L-0547","17","Medchal Pharma Labs Pvt Ltd","L-0547 · Medchal","Akshay","#A855F7","A","Akshay","Proposal Sent","HSD / diesel","Boiler 3 TPH","due","04 Dec 2026","27 Nov","1","L-0547"],
[0,846,"L-0507","18","Jharsuguda Alu Products Pvt Ltd","L-0507 · Jharsuguda","Bijay Nayak","#0E7490","BN","Bijay Nayak","Site Survey","Light diesel oil (LDO)","98,000 L/month","due","05 Dec 2026","28 Nov","1","L-0507"],
[0,878,"L-0533","19","Peenya Forge Works","L-0533 · Bengaluru","Ravi Teja","#B45309","RT","Ravi Teja","Negotiation","Light diesel oil (LDO)","46,800 L/month","due","05 Dec 2026","03 Dec","1","L-0533"],
[3,910],
[0,942,"L-0447","21","Deccan Alloys Pvt Ltd","L-0447 · Cherlapally","Sneha Verma","#3B82F6","SV","Sneha Verma","Negotiation","Furnace oil (FO)","16,000 L/month","due","05 Dec 2026","03 Dec","2","L-0447"],
[0,974,"L-0452","22","Hotel Minerva Grand","L-0452 · Secunderabad","Akshay","#A855F7","A","Akshay","Negotiation","LPG cylinders","19 kg Indane × 40 + 47.5 kg HP × 6 a month","due","05 Dec 2026","02 Dec","1","L-0452"],
[0,1006,"L-0461","23","Sangam Dhaba","L-0461 · Nagole","Sneha Verma","#3B82F6","SV","Sneha Verma","Contacted","LPG cylinders","47.5 kg Bharat × 10 a month","due","05 Dec 2026","03 Dec","1","L-0461"],
[1,1038,"L-0466","24","City Care Clinic","L-0466 · Nagole","Ravi Kumar","#0F766E","RK","Ravi Kumar","LPG cylinders","19 kg Pure × 8 a month","due","05 Dec 2026","03 Dec","L-0466"],
[0,1070,"L-0542","25","Annapurna Caterers","L-0542 · Begumpet","Sneha Verma","#3B82F6","SV","Sneha Verma","Proposal Sent","LPG cylinders","47.5 kg Indane × 800 a month","due","05 Dec 2026","28 Nov","1","L-0542"],
[4,1102],
[0,1134,"L-0522","27","Vizag Hot Mix Infra Pvt Ltd","L-0522 · Visakhapatnam","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Proposal Sent","Light diesel oil (LDO)","1,80,000 L/month","due","06 Dec 2026","03 Dec","1","L-0522"]
]
const __tpl3 = [
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "A")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[8])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), "Site Survey")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[9])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[10])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[11])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[12])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 25)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 27), "btn sm")}
														data-lrem={__r[13]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 27)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 27), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 28)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 29)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 30), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), __r[10])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[11])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[12])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[13])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[14])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[15]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={"Bijay Nayak"}
															style={{
																background: "#0E7490",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "BN")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), "Bijay Nayak")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>{ui.text("lead-followups-" + (__r[1] + 14), "New")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[6])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[7])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[8])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[9])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[10]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={"L-0435"}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), "35")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), "Ciro Pharma Pvt Ltd")}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), "L-0435 · Siddipet")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															style={{
																background: "#B8BDB9",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "?")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), "Unassigned")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>{ui.text("lead-followups-" + (__r[1] + 14), "New")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), "Other / to confirm ask on first call")}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), "to confirm")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), "08 Dec 2026")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), "06 Dec")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={"L-0435"}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), "Qualified")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[10])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text(
															"lead-followups-" + (__r[1] + 18),
															__r[11],
														)}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[12])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[13])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[14]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										))
]
const __rows3 = [
[0,1198,"L-0214","29","Sri Venkateswara Industries","L-0214 · Pashamylaram","Anil","#C2410C","Anil","Furnace oil (FO)","22,000 L/month","06 Dec 2026","03 Dec","L-0214"],
[1,1229,"L-0545","30","Sri Lakshmi Dairy Products Pvt Ltd","L-0545 · Shamshabad","Sneha Verma","#3B82F6","SV","Sneha Verma","Site Survey","Furnace oil (FO)","Boiler 2 TPH · Hot water generator 3 L kcal/hr","06 Dec 2026","30 Nov","L-0545"],
[1,1261,"L-0501","31","Rourkela Steel Re-Rolling Mills Ltd","L-0501 · Rourkela","Bijay Nayak","#0E7490","BN","Bijay Nayak","Qualified","Furnace oil (FO)","1,56,000 L/month","07 Dec 2026","30 Nov","L-0501"],
[1,1293,"L-0540","32","Nashik Bio Pharma Ltd","L-0540 · Nashik","Amit Patil","#9D174D","AP","Amit Patil","Contacted","HSD / diesel","60,000 L/month","07 Dec 2026","04 Dec","L-0540"],
[2,1325,"L-0549","33","Krishna Galvanisers","L-0549 · Jharsuguda","Light diesel oil (LDO)","Hot water generator 4 L kcal/hr","07 Dec 2026","02 Dec","L-0549"],
[1,1357,"L-0526","34","Guntur Spices & Foods","L-0526 · Guntur","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Qualified","Furnace oil (FO)","39,000 L/month","08 Dec 2026","01 Dec","L-0526"],
[3,1389],
[0,1421,"L-0207","36","Venus Polymers","L-0207 · Cherlapally","Akshay","#A855F7","Akshay","Light diesel oil (LDO)","11,000 L/month","08 Dec 2026","30 Nov","L-0207"],
[4,1452,"L-0546","37","Mahaveer Textile Processors","L-0546 · Ichalkaranji","Amit Patil","#9D174D","AP","Amit Patil","Indian coal (G-grade)","Boiler 4 TPH · Thermic fluid heater 10 L kcal/hr","08 Dec 2026","01 Dec","L-0546"],
[1,1484,"L-0536","38","Hubli Textile Processors","L-0536 · Hubballi","Ravi Teja","#B45309","RT","Ravi Teja","Site Survey","Furnace oil (FO)","84,000 L/month","09 Dec 2026","02 Dec","L-0536"],
[4,1516,"L-0544","39","Hyderabad Food Court Co.","L-0544 · Hitec City","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","LPG cylinders","19 kg Go Gas × 900 + 47.5 kg Local refiller × 120 a month","09 Dec 2026","02 Dec","L-0544"],
[2,1548,"L-0516","40","Utkal Dairy Cooperative","L-0516 · Bhubaneswar","Indian coal (G-grade)","to confirm","10 Dec 2026","08 Dec","L-0516"],
[1,1580,"L-0463","41","Khadyam Tiffins","L-0463 · Uppal","Sneha Verma","#3B82F6","SV","Sneha Verma","Qualified","LPG cylinders","19 kg Super Gas × 8 a month","10 Dec 2026","03 Dec","L-0463"],
[1,1612,"L-0372","42","SAPL Industries","L-0372 · Patancheru","Dhiraj","#E0574F","D","Dhiraj","On Hold","HSD / diesel","12,000 L/month","15 Dec 2026","15 Nov","L-0372"]
]
const __tpl4 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"lead-followups-" + __r[1]}></rect>)
]
const __rows4 = [
[0,16,"3","3"],
[0,17,"14","3"],
[0,18,"3","14"],
[0,19,"14","14"]
]
const __tpl5 = [
(ui, __r) => (<button key={__r[1]}
									className={ui.className("lead-followups-" + __r[1], __r[2])}
									data-fu={__r[3]}
									type={"button"}
									data-native-key={"lead-followups-" + __r[1]}
									onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
								>
									{ui.text("lead-followups-" + (__r[1] + 1), __r[4])}
								</button>)
]
const __rows5 = [
[0,271,"pc on","all","Any"],
[0,273,"pc","over","Overdue"],
[0,275,"pc","today","Today"],
[0,277,"pc","week","This week"]
]
const __tpl6 = [
(ui, __r) => (<th key={__r[1]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												{ui.text("lead-followups-" + (__r[1] + 1), __r[2])}
											</th>),
(ui, __r) => (<th key={__r[1]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<svg
													width={"12"}
													height={"12"}
													viewBox={"0 0 24 24"}
													fill={"none"}
													stroke={"currentColor"}
													strokeWidth={"1.8"}
													strokeLinecap={"round"}
													strokeLinejoin={"round"}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													<path
														d={__r[2]}
														data-native-key={"lead-followups-" + (__r[1] + 2)}
													></path>
												</svg>
											</th>)
]
const __rows6 = [
[0,285,"Lead"],
[0,287,"Owner"],
[0,289,"Stage"],
[0,291,"Fuel · volume"],
[0,293,"Next follow-up"],
[0,295,"Last update"],
[1,297,"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"],
[1,300,"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"]
]
const __tpl7 = [
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), __r[10])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[11])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[12])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), __r[13])}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[14])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[15])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), __r[16])}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[17]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>{ui.text("lead-followups-" + (__r[1] + 14), "New")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[10])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[11])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), __r[12])}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[13])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[14])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[15]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), __r[10])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[11])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[12])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), __r[13])}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[14])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[15])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 25)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 27), "btn sm")}
														data-lrem={__r[16]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 27)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 27), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 28)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 29)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 30), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={"L-0433"}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), "20")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), "Raghava Constructions (India) Pvt Ltd")}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), "L-0433 · Valigonda (NH-930P)")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															style={{
																background: "#B8BDB9",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "?")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), "Unassigned")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>{ui.text("lead-followups-" + (__r[1] + 14), "New")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), "Other / to confirm ask on first call")}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), "to confirm")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), "05 Dec 2026")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), "03 Dec")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={"L-0433"}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={"L-0550"}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), "26")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), "Nizam Biscuits Pvt Ltd")}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), "L-0550 · Patancheru")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={"Sneha Verma"}
															style={{
																background: "#3B82F6",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "SV")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), "Sneha Verma")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), "Negotiation")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), "Furnace oil (FO)")}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text(
															"lead-followups-" + (__r[1] + 18),
															"Thermic fluid heater 6 L kcal/hr · Hot air generator 3 L kcal/hr",
														)}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), "05 Dec 2026")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), "02 Dec")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={"L-0550"}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										))
]
const __rows7 = [
[0,433,"L-0398","5","KNR Constructions Ltd","L-0398 · Hyderabad","Sneha Verma","#3B82F6","SV","Sneha Verma","Proposal Sent","Light diesel oil (LDO)","2,10,000 L/month","due over","02 Dec 2026 · 1 d overdue","29 Nov","1","L-0398"],
[1,465,"L-0530","6","Nellore Aqua Feeds Ltd","L-0530 · Nellore","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","HSD / diesel","31,200 L/month","due over","02 Dec 2026 · 1 d overdue","30 Nov","L-0530"],
[2,497,"L-0190","7","Annapurna Rice Mills","L-0190 · Medchal","Anil","#C2410C","A","Anil","Proposal Sent","Indian coal (G-grade)","40 t/month coal","due over","02 Dec 2026 · 1 d overdue","27 Nov","L-0190"],
[0,528,"L-0421","8","SLMI Infra Projects Pvt Ltd","L-0421 · Nalgonda","Sneha Verma","#3B82F6","SV","Sneha Verma","Proposal Sent","Tyre pyrolysis oil (sold as LDO) ₹58/L own price","1,50,000 L/month","due","03 Dec 2026 · today","30 Nov","1","L-0421"],
[0,560,"L-0519","9","Paradip Agro Chemicals Pvt Ltd","L-0519 · Paradip","Bijay Nayak","#0E7490","BN","Bijay Nayak","Contacted","Light diesel oil (LDO)","61,600 L/month","due","03 Dec 2026 · today","30 Nov","1","L-0519"],
[2,592,"L-0198","10","Kakatiya Foods","L-0198 · Nacharam","Ravi Kumar","#0F766E","RK","Ravi Kumar","Proposal Sent","HSD / diesel","9,000 L/month","due","03 Dec 2026 · today","03 Dec","L-0198"],
[0,623,"L-0548","11","Godavari Rice Industries","L-0548 · Kakinada","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Contacted","Rice husk","Boiler 1.5 TPH · Hot air generator 8 L kcal/hr","due","03 Dec 2026 · today","29 Nov","1","L-0548"],
[0,655,"L-0412","12","K2 Infragen Ltd","L-0412 · Bhongir","Sneha Verma","#3B82F6","SV","Sneha Verma","Negotiation","Light diesel oil (LDO)","2,70,000 L/month","due","04 Dec 2026","02 Dec","1","L-0412"],
[2,687,"L-0161","13","MRK Castings","L-0161 · Balanagar","Sneha Verma","#3B82F6","SV","Sneha Verma","Negotiation","Light diesel oil (LDO)","9,000 L/month","due","04 Dec 2026","03 Dec","L-0161"],
[0,718,"L-0449","14","Maryadha Ramana","L-0449 · Dilsukhnagar","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Site Survey","LPG cylinders","47.5 kg Go Gas × 26 a month","due","04 Dec 2026","30 Nov","1","L-0449"],
[0,750,"L-0459","15","Deccan Pharma canteen","L-0459 · Dundigal","Ravi Kumar","#0F766E","RK","Ravi Kumar","Proposal Sent","LPG cylinders","47.5 kg Total × 12 a month","due","04 Dec 2026","01 Dec","1","L-0459"],
[0,782,"L-0543","16","Sunrise Hospitals – central kitchen","L-0543 · Gachibowli","Akshay","#A855F7","A","Akshay","Negotiation","LPG cylinders","47.5 kg Bharat × 1200 + 19 kg HP × 500 a month","due","04 Dec 2026","01 Dec","1","L-0543"],
[0,814,"L-0547","17","Medchal Pharma Labs Pvt Ltd","L-0547 · Medchal","Akshay","#A855F7","A","Akshay","Proposal Sent","HSD / diesel","Boiler 3 TPH","due","04 Dec 2026","27 Nov","1","L-0547"],
[0,846,"L-0507","18","Jharsuguda Alu Products Pvt Ltd","L-0507 · Jharsuguda","Bijay Nayak","#0E7490","BN","Bijay Nayak","Site Survey","Light diesel oil (LDO)","98,000 L/month","due","05 Dec 2026","28 Nov","1","L-0507"],
[0,878,"L-0533","19","Peenya Forge Works","L-0533 · Bengaluru","Ravi Teja","#B45309","RT","Ravi Teja","Negotiation","Light diesel oil (LDO)","46,800 L/month","due","05 Dec 2026","03 Dec","1","L-0533"],
[3,910],
[0,942,"L-0447","21","Deccan Alloys Pvt Ltd","L-0447 · Cherlapally","Sneha Verma","#3B82F6","SV","Sneha Verma","Negotiation","Furnace oil (FO)","16,000 L/month","due","05 Dec 2026","03 Dec","2","L-0447"],
[0,974,"L-0452","22","Hotel Minerva Grand","L-0452 · Secunderabad","Akshay","#A855F7","A","Akshay","Negotiation","LPG cylinders","19 kg Indane × 40 + 47.5 kg HP × 6 a month","due","05 Dec 2026","02 Dec","1","L-0452"],
[0,1006,"L-0461","23","Sangam Dhaba","L-0461 · Nagole","Sneha Verma","#3B82F6","SV","Sneha Verma","Contacted","LPG cylinders","47.5 kg Bharat × 10 a month","due","05 Dec 2026","03 Dec","1","L-0461"],
[1,1038,"L-0466","24","City Care Clinic","L-0466 · Nagole","Ravi Kumar","#0F766E","RK","Ravi Kumar","LPG cylinders","19 kg Pure × 8 a month","due","05 Dec 2026","03 Dec","L-0466"],
[0,1070,"L-0542","25","Annapurna Caterers","L-0542 · Begumpet","Sneha Verma","#3B82F6","SV","Sneha Verma","Proposal Sent","LPG cylinders","47.5 kg Indane × 800 a month","due","05 Dec 2026","28 Nov","1","L-0542"],
[4,1102],
[0,1134,"L-0522","27","Vizag Hot Mix Infra Pvt Ltd","L-0522 · Visakhapatnam","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Proposal Sent","Light diesel oil (LDO)","1,80,000 L/month","due","06 Dec 2026","03 Dec","1","L-0522"]
]
const __tpl8 = [
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "A")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[8])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), "Site Survey")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[9])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[10])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[11])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[12])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 25)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 27), "btn sm")}
														data-lrem={__r[13]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 27)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 27), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 28)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 29)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 30), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), __r[10])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[11])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[12])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[13])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[14])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[15]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={"Bijay Nayak"}
															style={{
																background: "#0E7490",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "BN")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), "Bijay Nayak")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>{ui.text("lead-followups-" + (__r[1] + 14), "New")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[6])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), __r[7])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[8])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[9])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[10]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={"L-0435"}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), "35")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), "Ciro Pharma Pvt Ltd")}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), "L-0435 · Siddipet")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															style={{
																background: "#B8BDB9",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), "?")}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), "Unassigned")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>{ui.text("lead-followups-" + (__r[1] + 14), "New")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), "Other / to confirm ask on first call")}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text("lead-followups-" + (__r[1] + 18), "to confirm")}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), "08 Dec 2026")}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), "06 Dec")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={"L-0435"}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										)),
(ui, __r) => (ui.visible("lead-followups-" + __r[1]) && (
											<tr key={__r[1]}
												className={ui.className("lead-followups-" + __r[1], "rw")}
												data-l={__r[2]}
												data-native-key={"lead-followups-" + __r[1]}
												onClick={(event) => ui.activate("lead-followups-" + __r[1], event)}
											>
												<td
													className={ui.className("lead-followups-" + (__r[1] + 1), "sno")}
													data-native-key={"lead-followups-" + (__r[1] + 1)}
												>
													{ui.text("lead-followups-" + (__r[1] + 2), __r[3])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 3)}>
													<b data-native-key={"lead-followups-" + (__r[1] + 4)}>
														{ui.text("lead-followups-" + (__r[1] + 5), __r[4])}
													</b>
													<small data-native-key={"lead-followups-" + (__r[1] + 6)}>
														{ui.text("lead-followups-" + (__r[1] + 7), __r[5])}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 8)}>
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key={"lead-followups-" + (__r[1] + 9)}
													>
														<span
															className={ui.className("lead-followups-" + (__r[1] + 10), "avt")}
															title={__r[6]}
															style={{
																background: __r[7],
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key={"lead-followups-" + (__r[1] + 10)}
														>
															{ui.text("lead-followups-" + (__r[1] + 11), __r[8])}
														</span>
														{ui.text("lead-followups-" + (__r[1] + 12), __r[9])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 13)}>
													{ui.text("lead-followups-" + (__r[1] + 14), "Qualified")}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 15)}>
													{ui.text("lead-followups-" + (__r[1] + 16), __r[10])}
													<small data-native-key={"lead-followups-" + (__r[1] + 17)}>
														{ui.text(
															"lead-followups-" + (__r[1] + 18),
															__r[11],
														)}
													</small>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 19)}>
													<span
														className={ui.className("lead-followups-" + (__r[1] + 20), "due")}
														data-native-key={"lead-followups-" + (__r[1] + 20)}
													>
														{ui.text("lead-followups-" + (__r[1] + 21), __r[12])}
													</span>
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 22)}>
													{ui.text("lead-followups-" + (__r[1] + 23), __r[13])}
												</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 24)}>{ui.text("lead-followups-" + (__r[1] + 25), "1")}</td>
												<td data-native-key={"lead-followups-" + (__r[1] + 26)}></td>
												<td data-native-key={"lead-followups-" + (__r[1] + 27)}>
													<button
														className={ui.className("lead-followups-" + (__r[1] + 28), "btn sm")}
														data-lrem={__r[14]}
														type={"button"}
														data-native-key={"lead-followups-" + (__r[1] + 28)}
														onClick={(event) => ui.activate("lead-followups-" + (__r[1] + 28), event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key={"lead-followups-" + (__r[1] + 29)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"lead-followups-" + (__r[1] + 30)}
															></path>
														</svg>
														{ui.text("lead-followups-" + (__r[1] + 31), "Remind")}
													</button>
												</td>
											</tr>
										))
]
const __rows8 = [
[0,1198,"L-0214","29","Sri Venkateswara Industries","L-0214 · Pashamylaram","Anil","#C2410C","Anil","Furnace oil (FO)","22,000 L/month","06 Dec 2026","03 Dec","L-0214"],
[1,1229,"L-0545","30","Sri Lakshmi Dairy Products Pvt Ltd","L-0545 · Shamshabad","Sneha Verma","#3B82F6","SV","Sneha Verma","Site Survey","Furnace oil (FO)","Boiler 2 TPH · Hot water generator 3 L kcal/hr","06 Dec 2026","30 Nov","L-0545"],
[1,1261,"L-0501","31","Rourkela Steel Re-Rolling Mills Ltd","L-0501 · Rourkela","Bijay Nayak","#0E7490","BN","Bijay Nayak","Qualified","Furnace oil (FO)","1,56,000 L/month","07 Dec 2026","30 Nov","L-0501"],
[1,1293,"L-0540","32","Nashik Bio Pharma Ltd","L-0540 · Nashik","Amit Patil","#9D174D","AP","Amit Patil","Contacted","HSD / diesel","60,000 L/month","07 Dec 2026","04 Dec","L-0540"],
[2,1325,"L-0549","33","Krishna Galvanisers","L-0549 · Jharsuguda","Light diesel oil (LDO)","Hot water generator 4 L kcal/hr","07 Dec 2026","02 Dec","L-0549"],
[1,1357,"L-0526","34","Guntur Spices & Foods","L-0526 · Guntur","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Qualified","Furnace oil (FO)","39,000 L/month","08 Dec 2026","01 Dec","L-0526"],
[3,1389],
[0,1421,"L-0207","36","Venus Polymers","L-0207 · Cherlapally","Akshay","#A855F7","Akshay","Light diesel oil (LDO)","11,000 L/month","08 Dec 2026","30 Nov","L-0207"],
[4,1452,"L-0546","37","Mahaveer Textile Processors","L-0546 · Ichalkaranji","Amit Patil","#9D174D","AP","Amit Patil","Indian coal (G-grade)","Boiler 4 TPH · Thermic fluid heater 10 L kcal/hr","08 Dec 2026","01 Dec","L-0546"],
[1,1484,"L-0536","38","Hubli Textile Processors","L-0536 · Hubballi","Ravi Teja","#B45309","RT","Ravi Teja","Site Survey","Furnace oil (FO)","84,000 L/month","09 Dec 2026","02 Dec","L-0536"],
[4,1516,"L-0544","39","Hyderabad Food Court Co.","L-0544 · Hitec City","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","LPG cylinders","19 kg Go Gas × 900 + 47.5 kg Local refiller × 120 a month","09 Dec 2026","02 Dec","L-0544"],
[2,1548,"L-0516","40","Utkal Dairy Cooperative","L-0516 · Bhubaneswar","Indian coal (G-grade)","to confirm","10 Dec 2026","08 Dec","L-0516"],
[1,1580,"L-0463","41","Khadyam Tiffins","L-0463 · Uppal","Sneha Verma","#3B82F6","SV","Sneha Verma","Qualified","LPG cylinders","19 kg Super Gas × 8 a month","10 Dec 2026","03 Dec","L-0463"],
[1,1612,"L-0372","42","SAPL Industries","L-0372 · Patancheru","Dhiraj","#E0574F","D","Dhiraj","On Hold","HSD / diesel","12,000 L/month","15 Dec 2026","15 Nov","L-0372"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadFollowupsScreen({ ui, shell = false }) {
	if (shell) return (
<div
					className={ui.className("lead-followups-166", "wrap")}
					id={"view"}
					data-native-key="lead-followups-166"
				>
					<div className={ui.className("lead-followups-167", "hd")} data-native-key="lead-followups-167">
						<div data-native-key="lead-followups-168">
							<h1 data-native-key="lead-followups-169">
								{ui.heading("lead-followups-170", "Leads ")}
								<em data-native-key="lead-followups-171">{ui.text("lead-followups-172", "follow-ups.")}</em>
							</h1>
							<div className={ui.className("lead-followups-173", "sub")} data-native-key="lead-followups-173">
								{ui.text(
									"lead-followups-174",
									"Send a reminder for any lead and discuss it in the comment thread. Admins and managers can remind any owner.",
								)}
							</div>
						</div>
						<div className={ui.className("lead-followups-175", "r")} data-native-key="lead-followups-175">
							<button
								className={ui.className("lead-followups-176", "btn")}
								id={"lnew"}
								type={"button"}
								data-native-key="lead-followups-176"
								onClick={(event) => ui.activate("lead-followups-176", event)}
							>
								<svg
									width={"14"}
									height={"14"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									strokeLinecap={"round"}
									strokeLinejoin={"round"}
									data-native-key="lead-followups-177"
								>
									<path d={"M12 5v14M5 12h14"} data-native-key="lead-followups-178"></path>
								</svg>
								{ui.text("lead-followups-179", "New lead")}
							</button>
						</div>
					</div>
					<div className={ui.className("lead-followups-180", "kpis dk")} data-native-key="lead-followups-180">
						<div className={ui.className("lead-followups-181", "kpi")} data-native-key="lead-followups-181">
							<div className={ui.className("lead-followups-182", "l")} data-native-key="lead-followups-182">
								{ui.text("lead-followups-183", "Leads")}
							</div>
							<div className={ui.className("lead-followups-184", "v")} data-native-key="lead-followups-184">
								{ui.text("lead-followups-185", "42")}
							</div>
							<div className={ui.className("lead-followups-186", "s")} data-native-key="lead-followups-186">
								{ui.text("lead-followups-187", "in this view")}
							</div>
						</div>
						<div className={ui.className("lead-followups-188", "kpi")} data-native-key="lead-followups-188">
							<div className={ui.className("lead-followups-189", "l")} data-native-key="lead-followups-189">
								{ui.text("lead-followups-190", "Follow-up overdue")}
							</div>
							<div
								className={ui.className("lead-followups-191", "v")}
								style={{ color: "var(--red)" }}
								data-native-key="lead-followups-191"
							>
								{ui.text("lead-followups-192", "7")}
							</div>
							<div className={ui.className("lead-followups-193", "s")} data-native-key="lead-followups-193">
								{ui.text("lead-followups-194", "need a reminder")}
							</div>
						</div>
						<div className={ui.className("lead-followups-195", "kpi")} data-native-key="lead-followups-195">
							<div className={ui.className("lead-followups-196", "l")} data-native-key="lead-followups-196">
								{ui.text("lead-followups-197", "Due today")}
							</div>
							<div className={ui.className("lead-followups-198", "v")} data-native-key="lead-followups-198">
								{ui.text("lead-followups-199", "4")}
							</div>
							<div className={ui.className("lead-followups-200", "s")} data-native-key="lead-followups-200">
								{ui.text("lead-followups-201", "follow-ups")}
							</div>
						</div>
						<div className={ui.className("lead-followups-202", "kpi")} data-native-key="lead-followups-202">
							<div className={ui.className("lead-followups-203", "l")} data-native-key="lead-followups-203">
								{ui.text("lead-followups-204", "Reminders running")}
							</div>
							<div className={ui.className("lead-followups-205", "v")} data-native-key="lead-followups-205">
								{ui.text("lead-followups-206", "2")}
							</div>
							<div className={ui.className("lead-followups-207", "s")} data-native-key="lead-followups-207">
								{ui.text("lead-followups-208", "sent or scheduled")}
							</div>
						</div>
					</div>
					<div className={ui.className("lead-followups-209", "fbar")} data-native-key="lead-followups-209">
						<div className={ui.className("lead-followups-210", "fl")} data-native-key="lead-followups-210">
							<label data-native-key="lead-followups-211">{ui.text("lead-followups-212", "Search")}</label>
							<label
								className={ui.className("lead-followups-213", "pill")}
								style={{ padding: "6px 12px" }}
								data-native-key="lead-followups-213"
							>
								<svg
									width={"13"}
									height={"13"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									strokeLinecap={"round"}
									strokeLinejoin={"round"}
									data-native-key="lead-followups-214"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="lead-followups-215"></circle>
									<path d={"m20 20-3.5-3.5"} data-native-key="lead-followups-216"></path>
								</svg>
								<input
									id={"lq"}
									placeholder={"Lead or area"}
									style={{ width: "150px" }}
									data-native-key="lead-followups-217"
									value={ui.value("lead-followups-217", "")}
									onChange={(event) => ui.change("lead-followups-217", event.target.value, event)}
								/>
							</label>
						</div>
						<div className={ui.className("lead-followups-218", "fl")} data-native-key="lead-followups-218">
							<label data-native-key="lead-followups-219">{ui.text("lead-followups-220", "Owner")}</label>
							<select
								className={ui.className("lead-followups-221", "sel")}
								id={"lown"}
								data-native-key="lead-followups-221"
								value={ui.value("lead-followups-221", "All owners")}
								onChange={(event) => ui.change("lead-followups-221", event.target.value, event)}
							>
								<option data-native-key="lead-followups-222">
									{ui.text("lead-followups-223", "All owners")}
								</option>
								{ui.followUpOwners().map((owner) => <option key={owner} value={owner}>{owner}</option>)}
							</select>
						</div>
						<div className={ui.className("lead-followups-243", "fl")} data-native-key="lead-followups-243">
							<label data-native-key="lead-followups-244">{ui.text("lead-followups-245", "Stage")}</label>
							<select
								className={ui.className("lead-followups-246", "sel")}
								id={"lst"}
								data-native-key="lead-followups-246"
								value={ui.value("lead-followups-246", "All stages")}
								onChange={(event) => ui.change("lead-followups-246", event.target.value, event)}
							>
								<option data-native-key="lead-followups-247">
									{ui.text("lead-followups-248", "All stages")}
								</option>
								{ui.followUpStages().map((stage) => <option key={stage} value={stage}>{stage}</option>)}
							</select>
						</div>
						<div className={ui.className("lead-followups-267", "fl")} data-native-key="lead-followups-267">
							<label data-native-key="lead-followups-268">
								{ui.text("lead-followups-269", "Next follow-up")}
							</label>
							<div className={ui.className("lead-followups-270", "grp")} data-native-key="lead-followups-270">
								{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
							</div>
						</div>
					</div>
					<div className={ui.className("lead-followups-279", "tw")} data-native-key="lead-followups-279">
						<table className={ui.className("lead-followups-280", "at")} data-native-key="lead-followups-280">
							<tbody data-native-key="lead-followups-281">
								{ui.rows(
									"lead-followups-281",
									<>
										<tr
											data-native-key="lead-followups-282"
											onClick={(event) => ui.activate("lead-followups-282", event)}
										>
											<th
												className={ui.className("lead-followups-283", "sno")}
												data-native-key="lead-followups-283"
												onClick={(event) => ui.activate("lead-followups-283", event)}
											>
												{ui.text("lead-followups-284", "S.No")}
											</th>
											{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
											<th
												data-native-key="lead-followups-303"
												onClick={(event) => ui.activate("lead-followups-303", event)}
											></th>
										</tr>
										{ui.visible("lead-followups-304") && (
											<tr
												className={ui.className("lead-followups-304", "rw")}
												data-l={"L-0458"}
												data-native-key="lead-followups-304"
												onClick={(event) => ui.activate("lead-followups-304", event)}
											>
												<td
													className={ui.className("lead-followups-305", "sno")}
													data-native-key="lead-followups-305"
												>
													{ui.text("lead-followups-306", "1")}
												</td>
												<td data-native-key="lead-followups-307">
													<b data-native-key="lead-followups-308">
														{ui.text("lead-followups-309", "Dwarka Tiffins")}
													</b>
													<small data-native-key="lead-followups-310">
														{ui.text("lead-followups-311", "L-0458 · Lakdi-ka-pul")}
													</small>
												</td>
												<td data-native-key="lead-followups-312">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-313"
													>
														<span
															className={ui.className("lead-followups-314", "avt")}
															title={"Sneha Verma"}
															style={{
																background: "#3B82F6",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-314"
														>
															{ui.text("lead-followups-315", "SV")}
														</span>
														{ui.text("lead-followups-316", "Sneha Verma")}
													</span>
												</td>
												<td data-native-key="lead-followups-317">
													{ui.text("lead-followups-318", "Negotiation")}
												</td>
												<td data-native-key="lead-followups-319">
													{ui.text("lead-followups-320", "LPG cylinders")}
													<small data-native-key="lead-followups-321">
														{ui.text("lead-followups-322", "19 kg HP × 12 a month")}
													</small>
												</td>
												<td data-native-key="lead-followups-323">
													<span
														className={ui.className("lead-followups-324", "due over")}
														data-native-key="lead-followups-324"
													>
														{ui.text("lead-followups-325", "28 Nov 2026 · 5 d overdue")}
													</span>
												</td>
												<td data-native-key="lead-followups-326">
													{ui.text("lead-followups-327", "24 Nov")}
												</td>
												<td data-native-key="lead-followups-328">{ui.text("lead-followups-329", "1")}</td>
												<td data-native-key="lead-followups-330"></td>
												<td data-native-key="lead-followups-331">
													<button
														className={ui.className("lead-followups-332", "btn sm")}
														data-lrem={"L-0458"}
														type={"button"}
														data-native-key="lead-followups-332"
														onClick={(event) => ui.activate("lead-followups-332", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-333"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-334"
															></path>
														</svg>
														{ui.text("lead-followups-335", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{ui.visible("lead-followups-336") && (
											<tr
												className={ui.className("lead-followups-336", "rw")}
												data-l={"L-0203"}
												data-native-key="lead-followups-336"
												onClick={(event) => ui.activate("lead-followups-336", event)}
											>
												<td
													className={ui.className("lead-followups-337", "sno")}
													data-native-key="lead-followups-337"
												>
													{ui.text("lead-followups-338", "2")}
												</td>
												<td data-native-key="lead-followups-339">
													<b data-native-key="lead-followups-340">
														{ui.text("lead-followups-341", "Hyderabad Forgings")}
													</b>
													<small data-native-key="lead-followups-342">
														{ui.text("lead-followups-343", "L-0203 · Balanagar")}
													</small>
												</td>
												<td data-native-key="lead-followups-344">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-345"
													>
														<span
															className={ui.className("lead-followups-346", "avt")}
															title={"Akshay"}
															style={{
																background: "#A855F7",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-346"
														>
															{ui.text("lead-followups-347", "A")}
														</span>
														{ui.text("lead-followups-348", "Akshay")}
													</span>
												</td>
												<td data-native-key="lead-followups-349">
													{ui.text("lead-followups-350", "Contacted")}
												</td>
												<td data-native-key="lead-followups-351">
													{ui.text("lead-followups-352", "Furnace oil (FO)")}
													<small data-native-key="lead-followups-353">
														{ui.text("lead-followups-354", "30,000 L/month")}
													</small>
												</td>
												<td data-native-key="lead-followups-355">
													<span
														className={ui.className("lead-followups-356", "due over")}
														data-native-key="lead-followups-356"
													>
														{ui.text("lead-followups-357", "29 Nov 2026 · 4 d overdue")}
													</span>
												</td>
												<td data-native-key="lead-followups-358">
													{ui.text("lead-followups-359", "25 Nov")}
												</td>
												<td data-native-key="lead-followups-360"></td>
												<td data-native-key="lead-followups-361">{ui.text("lead-followups-362", "1")}</td>
												<td data-native-key="lead-followups-363">
													<button
														className={ui.className("lead-followups-364", "btn sm")}
														data-lrem={"L-0203"}
														type={"button"}
														data-native-key="lead-followups-364"
														onClick={(event) => ui.activate("lead-followups-364", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-365"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-366"
															></path>
														</svg>
														{ui.text("lead-followups-367", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{ui.visible("lead-followups-368") && (
											<tr
												className={ui.className("lead-followups-368", "rw")}
												data-l={"L-0512"}
												data-native-key="lead-followups-368"
												onClick={(event) => ui.activate("lead-followups-368", event)}
											>
												<td
													className={ui.className("lead-followups-369", "sno")}
													data-native-key="lead-followups-369"
												>
													{ui.text("lead-followups-370", "3")}
												</td>
												<td data-native-key="lead-followups-371">
													<b data-native-key="lead-followups-372">
														{ui.text("lead-followups-373", "Cuttack Agro Oils Ltd")}
													</b>
													<small data-native-key="lead-followups-374">
														{ui.text("lead-followups-375", "L-0512 · Cuttack")}
													</small>
												</td>
												<td data-native-key="lead-followups-376">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-377"
													>
														<span
															className={ui.className("lead-followups-378", "avt")}
															title={"Bijay Nayak"}
															style={{
																background: "#0E7490",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-378"
														>
															{ui.text("lead-followups-379", "BN")}
														</span>
														{ui.text("lead-followups-380", "Bijay Nayak")}
													</span>
												</td>
												<td data-native-key="lead-followups-381">
													{ui.text("lead-followups-382", "Proposal Sent")}
												</td>
												<td data-native-key="lead-followups-383">
													{ui.text("lead-followups-384", "Furnace oil (FO)")}
													<small data-native-key="lead-followups-385">
														{ui.text("lead-followups-386", "84,000 L/month")}
													</small>
												</td>
												<td data-native-key="lead-followups-387">
													<span
														className={ui.className("lead-followups-388", "due over")}
														data-native-key="lead-followups-388"
													>
														{ui.text("lead-followups-389", "01 Dec 2026 · 2 d overdue")}
													</span>
												</td>
												<td data-native-key="lead-followups-390">
													{ui.text("lead-followups-391", "28 Nov")}
												</td>
												<td data-native-key="lead-followups-392">{ui.text("lead-followups-393", "1")}</td>
												<td data-native-key="lead-followups-394"></td>
												<td data-native-key="lead-followups-395">
													<button
														className={ui.className("lead-followups-396", "btn sm")}
														data-lrem={"L-0512"}
														type={"button"}
														data-native-key="lead-followups-396"
														onClick={(event) => ui.activate("lead-followups-396", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-397"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-398"
															></path>
														</svg>
														{ui.text("lead-followups-399", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{ui.visible("lead-followups-400") && (
											<tr
												className={ui.className("lead-followups-400", "rw")}
												data-l={"L-0176"}
												data-native-key="lead-followups-400"
												onClick={(event) => ui.activate("lead-followups-400", event)}
											>
												<td
													className={ui.className("lead-followups-401", "sno")}
													data-native-key="lead-followups-401"
												>
													{ui.text("lead-followups-402", "4")}
												</td>
												<td data-native-key="lead-followups-403">
													<b data-native-key="lead-followups-404">
														{ui.text("lead-followups-405", "Bharat Polymers")}
													</b>
													<small data-native-key="lead-followups-406">
														{ui.text("lead-followups-407", "L-0176 · Jeedimetla")}
													</small>
												</td>
												<td data-native-key="lead-followups-408">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-409"
													>
														<span
															className={ui.className("lead-followups-410", "avt")}
															title={"Ravi Kumar"}
															style={{
																background: "#0F766E",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-410"
														>
															{ui.text("lead-followups-411", "RK")}
														</span>
														{ui.text("lead-followups-412", "Ravi Kumar")}
													</span>
												</td>
												<td data-native-key="lead-followups-413">
													{ui.text("lead-followups-414", "Contacted")}
												</td>
												<td data-native-key="lead-followups-415">
													{ui.text("lead-followups-416", "HSD / diesel")}
													<small data-native-key="lead-followups-417">
														{ui.text("lead-followups-418", "6,000 L/month")}
													</small>
												</td>
												<td data-native-key="lead-followups-419">
													<span
														className={ui.className("lead-followups-420", "due over")}
														data-native-key="lead-followups-420"
													>
														{ui.text("lead-followups-421", "01 Dec 2026 · 2 d overdue")}
													</span>
												</td>
												<td data-native-key="lead-followups-422">
													{ui.text("lead-followups-423", "03 Dec")}
												</td>
												<td data-native-key="lead-followups-424">{ui.text("lead-followups-425", "1")}</td>
												<td data-native-key="lead-followups-426">{ui.text("lead-followups-427", "1")}</td>
												<td data-native-key="lead-followups-428">
													<button
														className={ui.className("lead-followups-429", "btn sm")}
														data-lrem={"L-0176"}
														type={"button"}
														data-native-key="lead-followups-429"
														onClick={(event) => ui.activate("lead-followups-429", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-430"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-431"
															></path>
														</svg>
														{ui.text("lead-followups-432", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
										{ui.visible("lead-followups-1166") && (
											<tr
												className={ui.className("lead-followups-1166", "rw")}
												data-l={"L-0434"}
												data-native-key="lead-followups-1166"
												onClick={(event) => ui.activate("lead-followups-1166", event)}
											>
												<td
													className={ui.className("lead-followups-1167", "sno")}
													data-native-key="lead-followups-1167"
												>
													{ui.text("lead-followups-1168", "28")}
												</td>
												<td data-native-key="lead-followups-1169">
													<b data-native-key="lead-followups-1170">
														{ui.text("lead-followups-1171", "Vintage Coffee and Beverages Ltd")}
													</b>
													<small data-native-key="lead-followups-1172">
														{ui.text("lead-followups-1173", "L-0434 · Mahabubnagar")}
													</small>
												</td>
												<td data-native-key="lead-followups-1174">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-1175"
													>
														<span
															className={ui.className("lead-followups-1176", "avt")}
															style={{
																background: "#B8BDB9",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-1176"
														>
															{ui.text("lead-followups-1177", "?")}
														</span>
														{ui.text("lead-followups-1178", "Unassigned")}
													</span>
												</td>
												<td data-native-key="lead-followups-1179">
													{ui.text("lead-followups-1180", "Contacted")}
												</td>
												<td data-native-key="lead-followups-1181">
													{ui.text("lead-followups-1182", "Furnace oil (FO)")}
													<small data-native-key="lead-followups-1183">
														{ui.text("lead-followups-1184", "to confirm")}
													</small>
												</td>
												<td data-native-key="lead-followups-1185">
													<span
														className={ui.className("lead-followups-1186", "due")}
														data-native-key="lead-followups-1186"
													>
														{ui.text("lead-followups-1187", "06 Dec 2026")}
													</span>
												</td>
												<td data-native-key="lead-followups-1188">
													{ui.text("lead-followups-1189", "03 Dec")}
												</td>
												<td data-native-key="lead-followups-1190">{ui.text("lead-followups-1191", "1")}</td>
												<td data-native-key="lead-followups-1192"></td>
												<td data-native-key="lead-followups-1193">
													<button
														className={ui.className("lead-followups-1194", "btn sm")}
														data-lrem={"L-0434"}
														type={"button"}
														data-native-key="lead-followups-1194"
														onClick={(event) => ui.activate("lead-followups-1194", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-1195"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-1196"
															></path>
														</svg>
														{ui.text("lead-followups-1197", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
									</>,
								)}
							</tbody>
						</table>
					</div>
				</div>
	);
	return (
		<div className="native-document native-shared" data-native-screen="lead-followups">
			<aside className={ui.className("lead-followups-1", "side")} data-native-key="lead-followups-1">
				{ui.text("lead-followups-2", "\n  ")}
				<div className={ui.className("lead-followups-3", "brand")} data-native-key="lead-followups-3">
					<img
						className={ui.className("lead-followups-4", "v11lock")}
						alt={"Clear Energy · Grid"}
						src={"/assets/89cf749235ef1a9bbc.png"}
						data-native-key="lead-followups-4"
					/>
				</div>
				{ui.text("lead-followups-5", "\n  ")}
				<nav
					className={ui.className("lead-followups-6", "nav")}
					id={"nav"}
					aria-label={"Grid menu"}
					data-native-key="lead-followups-6"
				>
					<a
						href={"#"}
						data-v4={"today"}
						data-r={"today"}
						title={"Opens the Today tab"}
						data-native-key="lead-followups-7"
						onClick={(event) => ui.activate("lead-followups-7", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-8"
						>
							<circle cx={"12"} cy={"12"} r={"10"} data-native-key="lead-followups-9"></circle>
							<path d={"M12 6v6l4 2"} data-native-key="lead-followups-10"></path>
						</svg>
						{ui.text("lead-followups-11", "Today")}
						<span className={ui.className("lead-followups-12", "nw")} data-native-key="lead-followups-12">
							{ui.text("lead-followups-13", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"dashboard"}
						data-r={"dash"}
						title={"Opens the Dashboard tab"}
						data-native-key="lead-followups-14"
						onClick={(event) => ui.activate("lead-followups-14", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-15"
						>
							{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
						</svg>
						{ui.text("lead-followups-20", "Dashboard")}
						<span className={ui.className("lead-followups-21", "nw")} data-native-key="lead-followups-21">
							{ui.text("lead-followups-22", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"task-filters"}
						data-r={"tasks"}
						title={"Opens the Tasks tab"}
						data-native-key="lead-followups-23"
						onClick={(event) => ui.activate("lead-followups-23", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-24"
						>
							<rect
								x={"3"}
								y={"3"}
								width={"18"}
								height={"18"}
								rx={"2"}
								data-native-key="lead-followups-25"
							></rect>
							<path d={"M9 11l2 2 4-4"} data-native-key="lead-followups-26"></path>
						</svg>
						{ui.text("lead-followups-27", "Tasks")}
						<span
							className={ui.className("lead-followups-28", "cnt")}
							data-v6cnt={"task-filters"}
							data-native-key="lead-followups-28"
							onClick={(event) => ui.activate("lead-followups-28", event)}
						>
							{ui.text("lead-followups-29", "50")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leads"}
						data-r={""}
						className={ui.className("lead-followups-30", "on")}
						aria-current={"page"}
						title={"Opens the Leads tab"}
						data-native-key="lead-followups-30"
						onClick={(event) => ui.activate("lead-followups-30", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-31"
						>
							<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="lead-followups-32"></path>
						</svg>
						{ui.text("lead-followups-33", "Leads")}
						<span
							className={ui.className("lead-followups-34", "cnt")}
							data-v6cnt={"leads"}
							data-native-key="lead-followups-34"
							onClick={(event) => ui.activate("lead-followups-34", event)}
						>
							{ui.text("lead-followups-35", "26")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"vendors"}
						data-r={""}
						title={"Opens the Vendors tab"}
						data-native-key="lead-followups-36"
						onClick={(event) => ui.activate("lead-followups-36", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-37"
						>
							<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="lead-followups-38"></path>
							<circle cx={"7"} cy={"17"} r={"2"} data-native-key="lead-followups-39"></circle>
							<circle cx={"17"} cy={"17"} r={"2"} data-native-key="lead-followups-40"></circle>
						</svg>
						{ui.text("lead-followups-41", "Vendors")}
						<span
							className={ui.className("lead-followups-42", "cnt")}
							data-v6cnt={"vendors"}
							data-native-key="lead-followups-42"
							onClick={(event) => ui.activate("lead-followups-42", event)}
						>
							{ui.text("lead-followups-43", "8")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"inventory"}
						data-r={""}
						title={"Opens the Inventory tab"}
						data-native-key="lead-followups-44"
						onClick={(event) => ui.activate("lead-followups-44", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-45"
						>
							<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="lead-followups-46"></path>
							<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="lead-followups-47"></path>
						</svg>
						{ui.text("lead-followups-48", "Inventory")}
						<span className={ui.className("lead-followups-49", "nw")} data-native-key="lead-followups-49">
							{ui.text("lead-followups-50", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"people"}
						data-r={"people"}
						title={"Opens the People tab"}
						data-native-key="lead-followups-51"
						onClick={(event) => ui.activate("lead-followups-51", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-52"
						>
							<circle cx={"9"} cy={"7"} r={"4"} data-native-key="lead-followups-53"></circle>
							<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="lead-followups-54"></path>
						</svg>
						{ui.text("lead-followups-55", "People")}
						<span className={ui.className("lead-followups-56", "nw")} data-native-key="lead-followups-56">
							{ui.text("lead-followups-57", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leave-appeals"}
						data-r={"leave"}
						title={"Opens the Leave tab"}
						data-native-key="lead-followups-58"
						onClick={(event) => ui.activate("lead-followups-58", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-59"
						>
							<rect
								x={"3"}
								y={"5"}
								width={"18"}
								height={"16"}
								rx={"2"}
								data-native-key="lead-followups-60"
							></rect>
							<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="lead-followups-61"></path>
						</svg>
						{ui.text("lead-followups-62", "Leave")}
						<span className={ui.className("lead-followups-63", "nw")} data-native-key="lead-followups-63">
							{ui.text("lead-followups-64", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"field-activity"}
						data-r={""}
						title={"Opens the Field Activity tab"}
						data-native-key="lead-followups-65"
						onClick={(event) => ui.activate("lead-followups-65", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-66"
						>
							<circle cx={"12"} cy={"10"} r={"3"} data-native-key="lead-followups-67"></circle>
							<path
								d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
								data-native-key="lead-followups-68"
							></path>
						</svg>
						{ui.text("lead-followups-69", "Field Activity")}
					</a>
					<a
						href={"#"}
						data-v4={"announcements"}
						data-r={"ann"}
						title={"Opens the Announcements tab"}
						data-native-key="lead-followups-70"
						onClick={(event) => ui.activate("lead-followups-70", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-71"
						>
							<path
								d={
									"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
								}
								data-native-key="lead-followups-72"
							></path>
						</svg>
						{ui.text("lead-followups-73", "Announcements")}
						<span className={ui.className("lead-followups-74", "nw")} data-native-key="lead-followups-74">
							{ui.text("lead-followups-75", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reports"}
						data-r={""}
						title={"Opens the Reports tab"}
						data-native-key="lead-followups-76"
						onClick={(event) => ui.activate("lead-followups-76", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-77"
						>
							<path d={"M3 3v18h18"} data-native-key="lead-followups-78"></path>
							<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="lead-followups-79"></rect>
							<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="lead-followups-80"></rect>
							<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="lead-followups-81"></rect>
						</svg>
						{ui.text("lead-followups-82", "Reports")}
					</a>
					<h6 data-native-key="lead-followups-83">{ui.text("lead-followups-84", "Admin")}</h6>
					<a
						href={"#"}
						data-v4={"priority"}
						data-r={""}
						title={"Opens the Priority parameters tab"}
						data-native-key="lead-followups-85"
						onClick={(event) => ui.activate("lead-followups-85", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-86"
						>
							<path
								d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
								data-native-key="lead-followups-87"
							></path>
						</svg>
						{ui.text("lead-followups-88", "Priority parameters")}
					</a>
					<a
						href={"#"}
						data-v4={"masters"}
						data-r={""}
						title={"Opens the Masters tab"}
						data-native-key="lead-followups-89"
						onClick={(event) => ui.activate("lead-followups-89", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-90"
						>
							<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="lead-followups-91"></ellipse>
							<path
								d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
								data-native-key="lead-followups-92"
							></path>
						</svg>
						{ui.text("lead-followups-93", "Masters")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:roles"}
						data-r={"settings"}
						title={"Opens the Users & permissions tab"}
						data-native-key="lead-followups-94"
						onClick={(event) => ui.activate("lead-followups-94", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-95"
						>
							<path
								d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
								data-native-key="lead-followups-96"
							></path>
							<path d={"M9 12l2 2 4-4"} data-native-key="lead-followups-97"></path>
						</svg>
						{ui.text("lead-followups-98", "Users & permissions")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:offices"}
						data-r={"settings"}
						title={"Opens the Offices tab"}
						data-native-key="lead-followups-99"
						onClick={(event) => ui.activate("lead-followups-99", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-100"
						>
							<path
								d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
								data-native-key="lead-followups-101"
							></path>
						</svg>
						{ui.text("lead-followups-102", "Offices")}
					</a>
					<a
						href={"#"}
						data-v4={"system-activity"}
						data-r={""}
						title={"Opens the System activity tab"}
						data-native-key="lead-followups-103"
						onClick={(event) => ui.activate("lead-followups-103", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-104"
						>
							<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="lead-followups-105"></path>
						</svg>
						{ui.text("lead-followups-106", "System activity")}
						<span className={ui.className("lead-followups-107", "nw")} data-native-key="lead-followups-107">
							{ui.text("lead-followups-108", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:timings"}
						data-r={"settings"}
						title={"Opens the Reporting timings tab"}
						data-native-key="lead-followups-109"
						onClick={(event) => ui.activate("lead-followups-109", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-110"
						>
							<circle cx={"12"} cy={"13"} r={"8"} data-native-key="lead-followups-111"></circle>
							<path d={"M12 9v4l2 2M10 2h4"} data-native-key="lead-followups-112"></path>
						</svg>
						{ui.text("lead-followups-113", "Reporting timings")}
						<span className={ui.className("lead-followups-114", "nw")} data-native-key="lead-followups-114">
							{ui.text("lead-followups-115", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:general"}
						data-r={"settings"}
						title={"Opens the Settings tab"}
						data-native-key="lead-followups-116"
						onClick={(event) => ui.activate("lead-followups-116", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-117"
						>
							<circle cx={"12"} cy={"12"} r={"3"} data-native-key="lead-followups-118"></circle>
							<path
								d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
								data-native-key="lead-followups-119"
							></path>
						</svg>
						{ui.text("lead-followups-120", "Settings")}
					</a>
					<a
						href={"#"}
						data-v4={"task-filters:trash"}
						data-r={"tasks"}
						title={"Opens the Trash tab"}
						data-native-key="lead-followups-121"
						onClick={(event) => ui.activate("lead-followups-121", event)}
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
							aria-hidden={"true"}
							data-native-key="lead-followups-122"
						>
							<path
								d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
								data-native-key="lead-followups-123"
							></path>
						</svg>
						{ui.text("lead-followups-124", "Trash")}
						<span className={ui.className("lead-followups-125", "nw")} data-native-key="lead-followups-125">
							{ui.text("lead-followups-126", "new")}
						</span>
					</a>
				</nav>
				{ui.text("lead-followups-127", "\n  ")}
				<div
					className={ui.className("lead-followups-128", "side-foot")}
					id={"sfoot"}
					role={"button"}
					tabIndex={"0"}
					title={"Account · profile, help, sign out"}
					data-native-key="lead-followups-128"
					onClick={(event) => ui.account(event)}
				>
					<div
						className={ui.className("lead-followups-129", "av")}
						style={{
							background: "#C8183A",
							color: "#fff",
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							fontWeight: "700",
						}}
						data-native-key="lead-followups-129"
					>
						{ui.identity("initials")}
					</div>
					<div data-native-key="lead-followups-131">
						<div
							className={ui.className("lead-followups-132", "ws-name")}
							data-native-key="lead-followups-132"
						>
							{ui.identity("name")}
						</div>
						<div
							className={ui.className("lead-followups-134", "ws-meta")}
							data-native-key="lead-followups-134"
						>
							{ui.identity("meta")}
						</div>
					</div>
				</div>
				{ui.text("lead-followups-136", "\n")}
			</aside>
			{ui.text("lead-followups-137", "\n")}
			<div className={ui.className("lead-followups-138", "main")} data-native-key="lead-followups-138">
				{ui.text("lead-followups-139", "\n  ")}
				<header className={ui.className("lead-followups-140", "top")} data-native-key="lead-followups-140">
					{ui.text("lead-followups-141", "\n    ")}
					<div
						className={ui.className("lead-followups-142", "crumb")}
						id={"crumb"}
						data-native-key="lead-followups-142"
					>
						{ui.text("lead-followups-143", "Workspace › ")}
						<b data-native-key="lead-followups-144">{ui.text("lead-followups-145", "Leads")}</b>
					</div>
					{ui.text("lead-followups-146", "\n    ")}
					<div
						className={ui.className("lead-followups-147", "gsearch")}
						role={"button"}
						tabIndex={"0"}
						title={"Search · ⌘K"}
						data-native-key="lead-followups-147"
						onClick={(event) => ui.activate("lead-followups-147", event)}
					>
						<svg
							width={"14"}
							height={"14"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"currentColor"}
							strokeWidth={"2"}
							data-native-key="lead-followups-148"
						>
							<circle cx={"11"} cy={"11"} r={"7"} data-native-key="lead-followups-149"></circle>
							<path d={"m20 20-3.5-3.5"} data-native-key="lead-followups-150"></path>
						</svg>
						{ui.text("lead-followups-151", "Search tasks, leads, people…")}
					</div>
					{ui.text("lead-followups-152", "\n    ")}
					{ui.text("lead-followups-153", "\n    ")}
					<div
						className={ui.className("lead-followups-154", "me")}
						id={"me"}
						role={"button"}
						tabIndex={"0"}
						title={"Account · profile, help, sign out"}
						data-native-key="lead-followups-154"
						onClick={(event) => ui.account(event)}
					>
						<svg
							width={"18"}
							height={"18"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"#B5472B"}
							strokeWidth={"1.8"}
							strokeLinecap={"round"}
							strokeLinejoin={"round"}
							data-native-key="lead-followups-155"
						>
							<path
								d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
								data-native-key="lead-followups-156"
							></path>
						</svg>
						<span
							className={ui.className("lead-followups-157", "avt")}
							title={"Rajender Reddy"}
							style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
							data-native-key="lead-followups-157"
						>
							{ui.identity("initials")}
						</span>
						<div data-native-key="lead-followups-159">
							<b data-native-key="lead-followups-160">{ui.identity("name")}</b>
							<small data-native-key="lead-followups-162">{ui.identity("role")}</small>
						</div>
					</div>
					{ui.text("lead-followups-164", "\n  ")}
				</header>
				{ui.text("lead-followups-165", "\n  ")}
				<div
					className={ui.className("lead-followups-166", "wrap")}
					id={"view"}
					data-native-key="lead-followups-166"
				>
					<div className={ui.className("lead-followups-167", "hd")} data-native-key="lead-followups-167">
						<div data-native-key="lead-followups-168">
							<h1 data-native-key="lead-followups-169">
								{ui.heading("lead-followups-170", "Leads ")}
								<em data-native-key="lead-followups-171">{ui.text("lead-followups-172", "follow-ups.")}</em>
							</h1>
							<div className={ui.className("lead-followups-173", "sub")} data-native-key="lead-followups-173">
								{ui.text(
									"lead-followups-174",
									"Send a reminder for any lead and discuss it in the comment thread. Admins and managers can remind any owner.",
								)}
							</div>
						</div>
						<div className={ui.className("lead-followups-175", "r")} data-native-key="lead-followups-175">
							<button
								className={ui.className("lead-followups-176", "btn")}
								id={"lnew"}
								type={"button"}
								data-native-key="lead-followups-176"
								onClick={(event) => ui.activate("lead-followups-176", event)}
							>
								<svg
									width={"14"}
									height={"14"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									strokeLinecap={"round"}
									strokeLinejoin={"round"}
									data-native-key="lead-followups-177"
								>
									<path d={"M12 5v14M5 12h14"} data-native-key="lead-followups-178"></path>
								</svg>
								{ui.text("lead-followups-179", "New lead")}
							</button>
						</div>
					</div>
					<div className={ui.className("lead-followups-180", "kpis dk")} data-native-key="lead-followups-180">
						<div className={ui.className("lead-followups-181", "kpi")} data-native-key="lead-followups-181">
							<div className={ui.className("lead-followups-182", "l")} data-native-key="lead-followups-182">
								{ui.text("lead-followups-183", "Leads")}
							</div>
							<div className={ui.className("lead-followups-184", "v")} data-native-key="lead-followups-184">
								{ui.text("lead-followups-185", "42")}
							</div>
							<div className={ui.className("lead-followups-186", "s")} data-native-key="lead-followups-186">
								{ui.text("lead-followups-187", "in this view")}
							</div>
						</div>
						<div className={ui.className("lead-followups-188", "kpi")} data-native-key="lead-followups-188">
							<div className={ui.className("lead-followups-189", "l")} data-native-key="lead-followups-189">
								{ui.text("lead-followups-190", "Follow-up overdue")}
							</div>
							<div
								className={ui.className("lead-followups-191", "v")}
								style={{ color: "var(--red)" }}
								data-native-key="lead-followups-191"
							>
								{ui.text("lead-followups-192", "7")}
							</div>
							<div className={ui.className("lead-followups-193", "s")} data-native-key="lead-followups-193">
								{ui.text("lead-followups-194", "need a reminder")}
							</div>
						</div>
						<div className={ui.className("lead-followups-195", "kpi")} data-native-key="lead-followups-195">
							<div className={ui.className("lead-followups-196", "l")} data-native-key="lead-followups-196">
								{ui.text("lead-followups-197", "Due today")}
							</div>
							<div className={ui.className("lead-followups-198", "v")} data-native-key="lead-followups-198">
								{ui.text("lead-followups-199", "4")}
							</div>
							<div className={ui.className("lead-followups-200", "s")} data-native-key="lead-followups-200">
								{ui.text("lead-followups-201", "follow-ups")}
							</div>
						</div>
						<div className={ui.className("lead-followups-202", "kpi")} data-native-key="lead-followups-202">
							<div className={ui.className("lead-followups-203", "l")} data-native-key="lead-followups-203">
								{ui.text("lead-followups-204", "Reminders running")}
							</div>
							<div className={ui.className("lead-followups-205", "v")} data-native-key="lead-followups-205">
								{ui.text("lead-followups-206", "2")}
							</div>
							<div className={ui.className("lead-followups-207", "s")} data-native-key="lead-followups-207">
								{ui.text("lead-followups-208", "sent or scheduled")}
							</div>
						</div>
					</div>
					<div className={ui.className("lead-followups-209", "fbar")} data-native-key="lead-followups-209">
						<div className={ui.className("lead-followups-210", "fl")} data-native-key="lead-followups-210">
							<label data-native-key="lead-followups-211">{ui.text("lead-followups-212", "Search")}</label>
							<label
								className={ui.className("lead-followups-213", "pill")}
								style={{ padding: "6px 12px" }}
								data-native-key="lead-followups-213"
							>
								<svg
									width={"13"}
									height={"13"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									strokeLinecap={"round"}
									strokeLinejoin={"round"}
									data-native-key="lead-followups-214"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="lead-followups-215"></circle>
									<path d={"m20 20-3.5-3.5"} data-native-key="lead-followups-216"></path>
								</svg>
								<input
									id={"lq"}
									placeholder={"Lead or area"}
									style={{ width: "150px" }}
									data-native-key="lead-followups-217"
									value={ui.value("lead-followups-217", "")}
									onChange={(event) => ui.change("lead-followups-217", event.target.value, event)}
								/>
							</label>
						</div>
						<div className={ui.className("lead-followups-218", "fl")} data-native-key="lead-followups-218">
							<label data-native-key="lead-followups-219">{ui.text("lead-followups-220", "Owner")}</label>
							<select
								className={ui.className("lead-followups-221", "sel")}
								id={"lown"}
								data-native-key="lead-followups-221"
								value={ui.value("lead-followups-221", "All owners")}
								onChange={(event) => ui.change("lead-followups-221", event.target.value, event)}
							>
								<option data-native-key="lead-followups-222">
									{ui.text("lead-followups-223", "All owners")}
								</option>
								{ui.followUpOwners().map((owner) => <option key={owner} value={owner}>{owner}</option>)}
							</select>
						</div>
						<div className={ui.className("lead-followups-243", "fl")} data-native-key="lead-followups-243">
							<label data-native-key="lead-followups-244">{ui.text("lead-followups-245", "Stage")}</label>
							<select
								className={ui.className("lead-followups-246", "sel")}
								id={"lst"}
								data-native-key="lead-followups-246"
								value={ui.value("lead-followups-246", "All stages")}
								onChange={(event) => ui.change("lead-followups-246", event.target.value, event)}
							>
								<option data-native-key="lead-followups-247">
									{ui.text("lead-followups-248", "All stages")}
								</option>
								{ui.followUpStages().map((stage) => <option key={stage} value={stage}>{stage}</option>)}
							</select>
						</div>
						<div className={ui.className("lead-followups-267", "fl")} data-native-key="lead-followups-267">
							<label data-native-key="lead-followups-268">
								{ui.text("lead-followups-269", "Next follow-up")}
							</label>
							<div className={ui.className("lead-followups-270", "grp")} data-native-key="lead-followups-270">
								{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
							</div>
						</div>
					</div>
					<div className={ui.className("lead-followups-279", "tw")} data-native-key="lead-followups-279">
						<table className={ui.className("lead-followups-280", "at")} data-native-key="lead-followups-280">
							<tbody data-native-key="lead-followups-281">
								{ui.rows(
									"lead-followups-281",
									<>
										<tr
											data-native-key="lead-followups-282"
											onClick={(event) => ui.activate("lead-followups-282", event)}
										>
											<th
												className={ui.className("lead-followups-283", "sno")}
												data-native-key="lead-followups-283"
												onClick={(event) => ui.activate("lead-followups-283", event)}
											>
												{ui.text("lead-followups-284", "S.No")}
											</th>
											{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
											<th
												data-native-key="lead-followups-303"
												onClick={(event) => ui.activate("lead-followups-303", event)}
											></th>
										</tr>
										{ui.visible("lead-followups-304") && (
											<tr
												className={ui.className("lead-followups-304", "rw")}
												data-l={"L-0458"}
												data-native-key="lead-followups-304"
												onClick={(event) => ui.activate("lead-followups-304", event)}
											>
												<td
													className={ui.className("lead-followups-305", "sno")}
													data-native-key="lead-followups-305"
												>
													{ui.text("lead-followups-306", "1")}
												</td>
												<td data-native-key="lead-followups-307">
													<b data-native-key="lead-followups-308">
														{ui.text("lead-followups-309", "Dwarka Tiffins")}
													</b>
													<small data-native-key="lead-followups-310">
														{ui.text("lead-followups-311", "L-0458 · Lakdi-ka-pul")}
													</small>
												</td>
												<td data-native-key="lead-followups-312">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-313"
													>
														<span
															className={ui.className("lead-followups-314", "avt")}
															title={"Sneha Verma"}
															style={{
																background: "#3B82F6",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-314"
														>
															{ui.text("lead-followups-315", "SV")}
														</span>
														{ui.text("lead-followups-316", "Sneha Verma")}
													</span>
												</td>
												<td data-native-key="lead-followups-317">
													{ui.text("lead-followups-318", "Negotiation")}
												</td>
												<td data-native-key="lead-followups-319">
													{ui.text("lead-followups-320", "LPG cylinders")}
													<small data-native-key="lead-followups-321">
														{ui.text("lead-followups-322", "19 kg HP × 12 a month")}
													</small>
												</td>
												<td data-native-key="lead-followups-323">
													<span
														className={ui.className("lead-followups-324", "due over")}
														data-native-key="lead-followups-324"
													>
														{ui.text("lead-followups-325", "28 Nov 2026 · 5 d overdue")}
													</span>
												</td>
												<td data-native-key="lead-followups-326">
													{ui.text("lead-followups-327", "24 Nov")}
												</td>
												<td data-native-key="lead-followups-328">{ui.text("lead-followups-329", "1")}</td>
												<td data-native-key="lead-followups-330"></td>
												<td data-native-key="lead-followups-331">
													<button
														className={ui.className("lead-followups-332", "btn sm")}
														data-lrem={"L-0458"}
														type={"button"}
														data-native-key="lead-followups-332"
														onClick={(event) => ui.activate("lead-followups-332", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-333"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-334"
															></path>
														</svg>
														{ui.text("lead-followups-335", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{ui.visible("lead-followups-336") && (
											<tr
												className={ui.className("lead-followups-336", "rw")}
												data-l={"L-0203"}
												data-native-key="lead-followups-336"
												onClick={(event) => ui.activate("lead-followups-336", event)}
											>
												<td
													className={ui.className("lead-followups-337", "sno")}
													data-native-key="lead-followups-337"
												>
													{ui.text("lead-followups-338", "2")}
												</td>
												<td data-native-key="lead-followups-339">
													<b data-native-key="lead-followups-340">
														{ui.text("lead-followups-341", "Hyderabad Forgings")}
													</b>
													<small data-native-key="lead-followups-342">
														{ui.text("lead-followups-343", "L-0203 · Balanagar")}
													</small>
												</td>
												<td data-native-key="lead-followups-344">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-345"
													>
														<span
															className={ui.className("lead-followups-346", "avt")}
															title={"Akshay"}
															style={{
																background: "#A855F7",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-346"
														>
															{ui.text("lead-followups-347", "A")}
														</span>
														{ui.text("lead-followups-348", "Akshay")}
													</span>
												</td>
												<td data-native-key="lead-followups-349">
													{ui.text("lead-followups-350", "Contacted")}
												</td>
												<td data-native-key="lead-followups-351">
													{ui.text("lead-followups-352", "Furnace oil (FO)")}
													<small data-native-key="lead-followups-353">
														{ui.text("lead-followups-354", "30,000 L/month")}
													</small>
												</td>
												<td data-native-key="lead-followups-355">
													<span
														className={ui.className("lead-followups-356", "due over")}
														data-native-key="lead-followups-356"
													>
														{ui.text("lead-followups-357", "29 Nov 2026 · 4 d overdue")}
													</span>
												</td>
												<td data-native-key="lead-followups-358">
													{ui.text("lead-followups-359", "25 Nov")}
												</td>
												<td data-native-key="lead-followups-360"></td>
												<td data-native-key="lead-followups-361">{ui.text("lead-followups-362", "1")}</td>
												<td data-native-key="lead-followups-363">
													<button
														className={ui.className("lead-followups-364", "btn sm")}
														data-lrem={"L-0203"}
														type={"button"}
														data-native-key="lead-followups-364"
														onClick={(event) => ui.activate("lead-followups-364", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-365"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-366"
															></path>
														</svg>
														{ui.text("lead-followups-367", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{ui.visible("lead-followups-368") && (
											<tr
												className={ui.className("lead-followups-368", "rw")}
												data-l={"L-0512"}
												data-native-key="lead-followups-368"
												onClick={(event) => ui.activate("lead-followups-368", event)}
											>
												<td
													className={ui.className("lead-followups-369", "sno")}
													data-native-key="lead-followups-369"
												>
													{ui.text("lead-followups-370", "3")}
												</td>
												<td data-native-key="lead-followups-371">
													<b data-native-key="lead-followups-372">
														{ui.text("lead-followups-373", "Cuttack Agro Oils Ltd")}
													</b>
													<small data-native-key="lead-followups-374">
														{ui.text("lead-followups-375", "L-0512 · Cuttack")}
													</small>
												</td>
												<td data-native-key="lead-followups-376">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-377"
													>
														<span
															className={ui.className("lead-followups-378", "avt")}
															title={"Bijay Nayak"}
															style={{
																background: "#0E7490",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-378"
														>
															{ui.text("lead-followups-379", "BN")}
														</span>
														{ui.text("lead-followups-380", "Bijay Nayak")}
													</span>
												</td>
												<td data-native-key="lead-followups-381">
													{ui.text("lead-followups-382", "Proposal Sent")}
												</td>
												<td data-native-key="lead-followups-383">
													{ui.text("lead-followups-384", "Furnace oil (FO)")}
													<small data-native-key="lead-followups-385">
														{ui.text("lead-followups-386", "84,000 L/month")}
													</small>
												</td>
												<td data-native-key="lead-followups-387">
													<span
														className={ui.className("lead-followups-388", "due over")}
														data-native-key="lead-followups-388"
													>
														{ui.text("lead-followups-389", "01 Dec 2026 · 2 d overdue")}
													</span>
												</td>
												<td data-native-key="lead-followups-390">
													{ui.text("lead-followups-391", "28 Nov")}
												</td>
												<td data-native-key="lead-followups-392">{ui.text("lead-followups-393", "1")}</td>
												<td data-native-key="lead-followups-394"></td>
												<td data-native-key="lead-followups-395">
													<button
														className={ui.className("lead-followups-396", "btn sm")}
														data-lrem={"L-0512"}
														type={"button"}
														data-native-key="lead-followups-396"
														onClick={(event) => ui.activate("lead-followups-396", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-397"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-398"
															></path>
														</svg>
														{ui.text("lead-followups-399", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{ui.visible("lead-followups-400") && (
											<tr
												className={ui.className("lead-followups-400", "rw")}
												data-l={"L-0176"}
												data-native-key="lead-followups-400"
												onClick={(event) => ui.activate("lead-followups-400", event)}
											>
												<td
													className={ui.className("lead-followups-401", "sno")}
													data-native-key="lead-followups-401"
												>
													{ui.text("lead-followups-402", "4")}
												</td>
												<td data-native-key="lead-followups-403">
													<b data-native-key="lead-followups-404">
														{ui.text("lead-followups-405", "Bharat Polymers")}
													</b>
													<small data-native-key="lead-followups-406">
														{ui.text("lead-followups-407", "L-0176 · Jeedimetla")}
													</small>
												</td>
												<td data-native-key="lead-followups-408">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-409"
													>
														<span
															className={ui.className("lead-followups-410", "avt")}
															title={"Ravi Kumar"}
															style={{
																background: "#0F766E",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-410"
														>
															{ui.text("lead-followups-411", "RK")}
														</span>
														{ui.text("lead-followups-412", "Ravi Kumar")}
													</span>
												</td>
												<td data-native-key="lead-followups-413">
													{ui.text("lead-followups-414", "Contacted")}
												</td>
												<td data-native-key="lead-followups-415">
													{ui.text("lead-followups-416", "HSD / diesel")}
													<small data-native-key="lead-followups-417">
														{ui.text("lead-followups-418", "6,000 L/month")}
													</small>
												</td>
												<td data-native-key="lead-followups-419">
													<span
														className={ui.className("lead-followups-420", "due over")}
														data-native-key="lead-followups-420"
													>
														{ui.text("lead-followups-421", "01 Dec 2026 · 2 d overdue")}
													</span>
												</td>
												<td data-native-key="lead-followups-422">
													{ui.text("lead-followups-423", "03 Dec")}
												</td>
												<td data-native-key="lead-followups-424">{ui.text("lead-followups-425", "1")}</td>
												<td data-native-key="lead-followups-426">{ui.text("lead-followups-427", "1")}</td>
												<td data-native-key="lead-followups-428">
													<button
														className={ui.className("lead-followups-429", "btn sm")}
														data-lrem={"L-0176"}
														type={"button"}
														data-native-key="lead-followups-429"
														onClick={(event) => ui.activate("lead-followups-429", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-430"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-431"
															></path>
														</svg>
														{ui.text("lead-followups-432", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
										{ui.visible("lead-followups-1166") && (
											<tr
												className={ui.className("lead-followups-1166", "rw")}
												data-l={"L-0434"}
												data-native-key="lead-followups-1166"
												onClick={(event) => ui.activate("lead-followups-1166", event)}
											>
												<td
													className={ui.className("lead-followups-1167", "sno")}
													data-native-key="lead-followups-1167"
												>
													{ui.text("lead-followups-1168", "28")}
												</td>
												<td data-native-key="lead-followups-1169">
													<b data-native-key="lead-followups-1170">
														{ui.text("lead-followups-1171", "Vintage Coffee and Beverages Ltd")}
													</b>
													<small data-native-key="lead-followups-1172">
														{ui.text("lead-followups-1173", "L-0434 · Mahabubnagar")}
													</small>
												</td>
												<td data-native-key="lead-followups-1174">
													<span
														style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
														data-native-key="lead-followups-1175"
													>
														<span
															className={ui.className("lead-followups-1176", "avt")}
															style={{
																background: "#B8BDB9",
																width: "22px",
																height: "22px",
																fontSize: "8px",
															}}
															data-native-key="lead-followups-1176"
														>
															{ui.text("lead-followups-1177", "?")}
														</span>
														{ui.text("lead-followups-1178", "Unassigned")}
													</span>
												</td>
												<td data-native-key="lead-followups-1179">
													{ui.text("lead-followups-1180", "Contacted")}
												</td>
												<td data-native-key="lead-followups-1181">
													{ui.text("lead-followups-1182", "Furnace oil (FO)")}
													<small data-native-key="lead-followups-1183">
														{ui.text("lead-followups-1184", "to confirm")}
													</small>
												</td>
												<td data-native-key="lead-followups-1185">
													<span
														className={ui.className("lead-followups-1186", "due")}
														data-native-key="lead-followups-1186"
													>
														{ui.text("lead-followups-1187", "06 Dec 2026")}
													</span>
												</td>
												<td data-native-key="lead-followups-1188">
													{ui.text("lead-followups-1189", "03 Dec")}
												</td>
												<td data-native-key="lead-followups-1190">{ui.text("lead-followups-1191", "1")}</td>
												<td data-native-key="lead-followups-1192"></td>
												<td data-native-key="lead-followups-1193">
													<button
														className={ui.className("lead-followups-1194", "btn sm")}
														data-lrem={"L-0434"}
														type={"button"}
														data-native-key="lead-followups-1194"
														onClick={(event) => ui.activate("lead-followups-1194", event)}
													>
														<svg
															width={"12"}
															height={"12"}
															viewBox={"0 0 24 24"}
															fill={"none"}
															stroke={"currentColor"}
															strokeWidth={"1.8"}
															strokeLinecap={"round"}
															strokeLinejoin={"round"}
															data-native-key="lead-followups-1195"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="lead-followups-1196"
															></path>
														</svg>
														{ui.text("lead-followups-1197", "Remind")}
													</button>
												</td>
											</tr>
										)}
										{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
									</>,
								)}
							</tbody>
						</table>
					</div>
				</div>
				{ui.text("lead-followups-1644", "\n")}
			</div>
			{ui.text("lead-followups-1645", "\n")}
			<div
				className={ui.className("lead-followups-1646", "toast")}
				id={"toast"}
				data-native-key="lead-followups-1646"
			></div>
			{ui.text("lead-followups-1647", "\n\n\n\n")}
		</div>
	);
}
