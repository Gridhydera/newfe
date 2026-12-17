
const __tpl0 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"leads-teaas-" + __r[1]}></rect>)
]
const __rows0 = [
[0,21,"3","3"],
[0,22,"14","3"],
[0,23,"3","14"],
[0,24,"14","14"]
]
const __tpl1 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows1 = [
[0,494,"High"],
[0,496,"Medium"],
[0,498,"Low"],
[0,500,"Won"]
]
const __tpl2 = [
(ui, __r) => (<th key={__r[1]}
												className={ui.className("leads-teaas-" + __r[1], __r[2])}
												tabIndex={"0"}
												title={__r[3]}
												aria-sort={"none"}
												data-native-key={"leads-teaas-" + __r[1]}
												onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
											>
												{ui.text("leads-teaas-" + (__r[1] + 1), __r[4])}
												<span
													className={ui.className("leads-teaas-" + (__r[1] + 2), "v12a")}
													aria-hidden={"true"}
													data-native-key={"leads-teaas-" + (__r[1] + 2)}
												>
													{ui.text("leads-teaas-" + (__r[1] + 3), "▾")}
												</span>
											</th>),
(ui, __r) => (<th key={__r[1]}
												className={ui.className("leads-teaas-" + __r[1], __r[2])}
												tabIndex={"0"}
												title={__r[3]}
												aria-sort={__r[4]}
												data-native-key={"leads-teaas-" + __r[1]}
												onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
											>
												{ui.text("leads-teaas-" + (__r[1] + 1), __r[5])}
												<span
													className={ui.className("leads-teaas-" + (__r[1] + 2), "v12a")}
													aria-hidden={"true"}
													data-native-key={"leads-teaas-" + (__r[1] + 2)}
												>
													{ui.text("leads-teaas-" + (__r[1] + 3), "▾")}
												</span>
												<span
													className={ui.className("leads-teaas-" + (__r[1] + 4), "mk")}
													data-native-key={"leads-teaas-" + (__r[1] + 4)}
												>
													{ui.text("leads-teaas-" + (__r[1] + 5), __r[6])}
												</span>
											</th>)
]
const __rows2 = [
[0,559,"v12s","Sort by Company","Company"],
[0,563,"v12s","Sort by City","City"],
[0,567,"v12s","Sort by Plant type","Plant type"],
[0,571,"v12s","Sort by Contact","Contact"],
[0,575,"v12s","Sort by Fuel","Fuel"],
[1,579,"r v12s","Sort by Monthly L","none","Monthly L","4"],
[0,585,"r v12s","Sort by Hrs/day","Hrs/day"],
[1,589,"r v12s","Sort by LPG kg/mo","none","LPG kg/mo","5"],
[0,595,"r v12s","Sort by Saving ₹/mo","Saving ₹/mo"],
[1,599,"r sorted v12s","Sort by Score","descending","Score","6"],
[0,605,"v12s","Sort by Stage","Stage"],
[1,609,"v12s","Sort by Follow-up","none","Follow-up","8"],
[0,615,"v12s","Sort by Owner","Owner"]
]
const __tpl3 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 2)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows3 = [
[0,650,"nowrap","Light diesel oil (LDO)"],
[1,652,"2,70,000","900 L/hr"],
[0,656,"r num","10"],
[1,658,"1,83,600","612 kg/hr"],
[1,662,"₹80,31,204","₹26,771/hr · 26.5%"]
]
const __tpl4 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 2)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows4 = [
[0,716,"nowrap","Light diesel oil (LDO)"],
[1,718,"2,10,000","700 L/hr"],
[0,722,"r num","10"],
[1,724,"1,42,800","476 kg/hr"],
[1,728,"₹62,46,492","₹20,822/hr · 26.5%"]
]
const __tpl5 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 2)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows5 = [
[0,810,"nowrap","Light diesel oil (LDO)"],
[1,812,"1,80,000","600 L/hr"],
[0,816,"r num","10"],
[1,818,"1,22,400","408 kg/hr"],
[1,822,"₹53,54,136","₹17,847/hr · 26.5%"]
]
const __tpl6 = [
(ui, __r) => (ui.visible("leads-teaas-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("leads-teaas-" + __r[1], " ")}
														data-lid={__r[2]}
														data-state={"Odisha"}
														data-owner={"Bijay Nayak"}
														data-stage={__r[3]}
														data-fuel={__r[4]}
														data-plant={__r[5]}
														data-prio={__r[6]}
														data-open={"1"}
														data-due={"1"}
														data-over={__r[7]}
														data-today={__r[8]}
														data-kg={__r[9]}
														data-sav={__r[10]}
														data-won={"0"}
														data-text={
															__r[11]
														}
														data-lead-id={__r[12]}
														data-native-key={"leads-teaas-" + __r[1]}
														onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
													>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 1), "sno")}
															aria-label={"S.No"}
															data-native-key={"leads-teaas-" + (__r[1] + 1)}
														></td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 2)}>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 3), "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key={"leads-teaas-" + (__r[1] + 3)}
																onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 3), event)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 4), __r[13])}
															</span>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 5), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 5)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 6), __r[14])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 7), "mono")}
																	data-native-key={"leads-teaas-" + (__r[1] + 7)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 8), __r[15])}
																</span>
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 9)}>
															{ui.text("leads-teaas-" + (__r[1] + 10), __r[16])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 11), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 11)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 12), "Odisha")}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 13)}>
															{ui.text("leads-teaas-" + (__r[1] + 14), __r[17])}
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 15)}>
															{ui.text("leads-teaas-" + (__r[1] + 16), __r[18])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 17), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 17)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 18), __r[19])}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key={"leads-teaas-" + (__r[1] + 19)}>
																<a
																	className={ui.className("leads-teaas-" + (__r[1] + 20), "ico")}
																	href={__r[20]}
																	title={__r[21]}
																	data-native-key={"leads-teaas-" + (__r[1] + 20)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 20), event)}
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
																		data-native-key={"leads-teaas-" + (__r[1] + 21)}
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key={"leads-teaas-" + (__r[1] + 22)}
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-" + (__r[1] + 23), "ico wa")}
																	href={
																		__r[22]
																	}
																	title={__r[23]}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key={"leads-teaas-" + (__r[1] + 23)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 23), event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key={"leads-teaas-" + (__r[1] + 24)}
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key={"leads-teaas-" + (__r[1] + 25)}
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 26), "nowrap")}
															data-native-key={"leads-teaas-" + (__r[1] + 26)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 27), __r[24])}
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 28), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 28)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 29), __r[25])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 30), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 30)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 31), __r[26])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 32), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 32)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 33), __r[27])}
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 34), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 34)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 35), __r[28])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 36), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 36)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 37), __r[29])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 38), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 38)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 39), __r[30])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 40), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 40)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 41), __r[31])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 42), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 42)}
														>
															<b data-native-key={"leads-teaas-" + (__r[1] + 43)}>{ui.text("leads-teaas-" + (__r[1] + 44), __r[32])}</b>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 45), "scorebar")}
																data-native-key={"leads-teaas-" + (__r[1] + 45)}
															>
																<i style={{ width: __r[33] }} data-native-key={"leads-teaas-" + (__r[1] + 46)}></i>
															</span>
															<br data-native-key={"leads-teaas-" + (__r[1] + 47)} />
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 48), __r[34])}
																data-native-key={"leads-teaas-" + (__r[1] + 48)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 49), __r[35])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 50), "nowrap")}
															data-native-key={"leads-teaas-" + (__r[1] + 50)}
														>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 51), "pill stage")}
																data-native-key={"leads-teaas-" + (__r[1] + 51)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 52), __r[36])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 53), __r[37])}
															data-native-key={"leads-teaas-" + (__r[1] + 53)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 54), __r[38])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 55), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 55)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 56), __r[39])}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 57)}>
															{ui.text("leads-teaas-" + (__r[1] + 58), "Bijay Nayak")}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 59), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 59)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 60), "Odisha")}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 61)}>
															<div
																className={ui.className("leads-teaas-" + (__r[1] + 62), "menu")}
																data-native-key={"leads-teaas-" + (__r[1] + 62)}
															>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 63), "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key={"leads-teaas-" + (__r[1] + 63)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 63), event)}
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
																		data-native-key={"leads-teaas-" + (__r[1] + 64)}
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 65)}
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 66)}
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 67)}
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("leads-teaas-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("leads-teaas-" + __r[1], " ")}
														data-lid={__r[2]}
														data-state={__r[3]}
														data-owner={__r[4]}
														data-stage={__r[5]}
														data-fuel={__r[6]}
														data-plant={__r[7]}
														data-prio={__r[8]}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={__r[9]}
														data-sav={__r[10]}
														data-won={"0"}
														data-text={
															__r[11]
														}
														data-lead-id={__r[12]}
														data-native-key={"leads-teaas-" + __r[1]}
														onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
													>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 1), "sno")}
															aria-label={"S.No"}
															data-native-key={"leads-teaas-" + (__r[1] + 1)}
														></td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 2)}>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 3), "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key={"leads-teaas-" + (__r[1] + 3)}
																onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 3), event)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 4), __r[13])}
															</span>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 5), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 5)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 6), __r[14])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 7), "mono")}
																	data-native-key={"leads-teaas-" + (__r[1] + 7)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 8), __r[15])}
																</span>
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 9)}>
															{ui.text("leads-teaas-" + (__r[1] + 10), __r[16])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 11), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 11)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 12), __r[17])}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 13)}>
															{ui.text("leads-teaas-" + (__r[1] + 14), __r[18])}
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 15)}>
															{ui.text("leads-teaas-" + (__r[1] + 16), __r[19])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 17), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 17)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 18), __r[20])}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key={"leads-teaas-" + (__r[1] + 19)}>
																<a
																	className={ui.className("leads-teaas-" + (__r[1] + 20), "ico")}
																	href={__r[21]}
																	title={__r[22]}
																	data-native-key={"leads-teaas-" + (__r[1] + 20)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 20), event)}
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
																		data-native-key={"leads-teaas-" + (__r[1] + 21)}
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key={"leads-teaas-" + (__r[1] + 22)}
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-" + (__r[1] + 23), "ico wa")}
																	href={
																		__r[23]
																	}
																	title={__r[24]}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key={"leads-teaas-" + (__r[1] + 23)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 23), event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key={"leads-teaas-" + (__r[1] + 24)}
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key={"leads-teaas-" + (__r[1] + 25)}
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 26), "nowrap")}
															data-native-key={"leads-teaas-" + (__r[1] + 26)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 27), __r[25])}
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 28), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 28)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 29), __r[26])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 30), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 30)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 31), __r[27])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 32), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 32)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 33), __r[28])}
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 34), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 34)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 35), __r[29])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 36), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 36)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 37), __r[30])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 38), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 38)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 39), __r[31])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 40), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 40)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 41), __r[32])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 42), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 42)}
														>
															<b data-native-key={"leads-teaas-" + (__r[1] + 43)}>{ui.text("leads-teaas-" + (__r[1] + 44), __r[33])}</b>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 45), "scorebar")}
																data-native-key={"leads-teaas-" + (__r[1] + 45)}
															>
																<i style={{ width: __r[34] }} data-native-key={"leads-teaas-" + (__r[1] + 46)}></i>
															</span>
															<br data-native-key={"leads-teaas-" + (__r[1] + 47)} />
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 48), __r[35])}
																data-native-key={"leads-teaas-" + (__r[1] + 48)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 49), __r[36])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 50), "nowrap")}
															data-native-key={"leads-teaas-" + (__r[1] + 50)}
														>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 51), "pill stage")}
																data-native-key={"leads-teaas-" + (__r[1] + 51)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 52), __r[37])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 53), "nowrap ")}
															data-native-key={"leads-teaas-" + (__r[1] + 53)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 54), __r[38])}
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 55)}>
															{ui.text("leads-teaas-" + (__r[1] + 56), __r[39])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 57), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 57)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 58), __r[40])}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 59)}>
															<div
																className={ui.className("leads-teaas-" + (__r[1] + 60), "menu")}
																data-native-key={"leads-teaas-" + (__r[1] + 60)}
															>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 61), "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key={"leads-teaas-" + (__r[1] + 61)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 61), event)}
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
																		data-native-key={"leads-teaas-" + (__r[1] + 62)}
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 63)}
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 64)}
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 65)}
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("leads-teaas-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("leads-teaas-" + __r[1], " ")}
														data-lid={__r[2]}
														data-state={"Telangana"}
														data-owner={__r[3]}
														data-stage={__r[4]}
														data-fuel={__r[5]}
														data-plant={__r[6]}
														data-prio={__r[7]}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={__r[8]}
														data-sav={__r[9]}
														data-won={"0"}
														data-text={
															__r[10]
														}
														data-lead-id={__r[11]}
														data-native-key={"leads-teaas-" + __r[1]}
														onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
													>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 1), "sno")}
															aria-label={"S.No"}
															data-native-key={"leads-teaas-" + (__r[1] + 1)}
														></td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 2)}>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 3), "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key={"leads-teaas-" + (__r[1] + 3)}
																onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 3), event)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 4), __r[12])}
															</span>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 5), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 5)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 6), __r[13])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 7), "mono")}
																	data-native-key={"leads-teaas-" + (__r[1] + 7)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 8), __r[14])}
																</span>
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 9)}>
															{ui.text("leads-teaas-" + (__r[1] + 10), __r[15])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 11), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 11)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 12), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 13)}>
															{ui.text("leads-teaas-" + (__r[1] + 14), __r[16])}
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 15)}>
															{ui.text("leads-teaas-" + (__r[1] + 16), __r[17])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 17), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 17)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 18), __r[18])}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key={"leads-teaas-" + (__r[1] + 19)}>
																<a
																	className={ui.className("leads-teaas-" + (__r[1] + 20), "ico")}
																	href={__r[19]}
																	title={__r[20]}
																	data-native-key={"leads-teaas-" + (__r[1] + 20)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 20), event)}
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
																		data-native-key={"leads-teaas-" + (__r[1] + 21)}
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key={"leads-teaas-" + (__r[1] + 22)}
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-" + (__r[1] + 23), "ico wa")}
																	href={
																		__r[21]
																	}
																	title={__r[22]}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key={"leads-teaas-" + (__r[1] + 23)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 23), event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key={"leads-teaas-" + (__r[1] + 24)}
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key={"leads-teaas-" + (__r[1] + 25)}
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 26), "nowrap")}
															data-native-key={"leads-teaas-" + (__r[1] + 26)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 27), __r[23])}
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 28), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 28)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 29), __r[24])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 30), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 30)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 31), __r[25])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 32), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 32)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 33), __r[26])}
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 34), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 34)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 35), __r[27])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 36), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 36)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 37), __r[28])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 38), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 38)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 39), __r[29])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 40), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 40)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 41), __r[30])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 42), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 42)}
														>
															<b data-native-key={"leads-teaas-" + (__r[1] + 43)}>{ui.text("leads-teaas-" + (__r[1] + 44), __r[31])}</b>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 45), "scorebar")}
																data-native-key={"leads-teaas-" + (__r[1] + 45)}
															>
																<i style={{ width: __r[32] }} data-native-key={"leads-teaas-" + (__r[1] + 46)}></i>
															</span>
															<br data-native-key={"leads-teaas-" + (__r[1] + 47)} />
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 48), __r[33])}
																data-native-key={"leads-teaas-" + (__r[1] + 48)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 49), __r[34])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 50), "nowrap")}
															data-native-key={"leads-teaas-" + (__r[1] + 50)}
														>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 51), "pill stage")}
																data-native-key={"leads-teaas-" + (__r[1] + 51)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 52), __r[35])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 53), "nowrap ")}
															data-native-key={"leads-teaas-" + (__r[1] + 53)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 54), __r[36])}
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 55)}>
															{ui.text("leads-teaas-" + (__r[1] + 56), __r[37])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 57), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 57)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 58), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 59)}>
															<div
																className={ui.className("leads-teaas-" + (__r[1] + 60), "menu")}
																data-native-key={"leads-teaas-" + (__r[1] + 60)}
															>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 61), "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key={"leads-teaas-" + (__r[1] + 61)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 61), event)}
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
																		data-native-key={"leads-teaas-" + (__r[1] + 62)}
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 63)}
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 64)}
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 65)}
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-teaas-" + (__r[1] + 66), "dropdown")}
																	hidden={true}
																	data-native-key={"leads-teaas-" + (__r[1] + 66)}
																>
																	<div data-native-key={"leads-teaas-" + (__r[1] + 67)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-teaas-" + (__r[1] + 68)}
																		>
																			<path
																				d={"M4 20h4l10-10-4-4L4 16z"}
																				data-native-key={"leads-teaas-" + (__r[1] + 69)}
																			></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 70), " Edit lead")}
																	</div>
																	<div data-native-key={"leads-teaas-" + (__r[1] + 71)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-teaas-" + (__r[1] + 72)}
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key={"leads-teaas-" + (__r[1] + 73)}
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key={"leads-teaas-" + (__r[1] + 74)}></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 75), " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-teaas-" + (__r[1] + 76), "pb-gen")}
																		data-native-key={"leads-teaas-" + (__r[1] + 76)}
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
																			data-native-key={"leads-teaas-" + (__r[1] + 77)}
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-teaas-" + (__r[1] + 78)}></path>
																			<path
																				d={"M14 2v6h6M9 13h6M9 17h6"}
																				data-native-key={"leads-teaas-" + (__r[1] + 79)}
																			></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 80), " Generate proposal")}
																	</div>
																	<div data-native-key={"leads-teaas-" + (__r[1] + 81)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-teaas-" + (__r[1] + 82)}
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key={"leads-teaas-" + (__r[1] + 83)}
																			></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 84), " Download estimate")}
																	</div>
																	<hr data-native-key={"leads-teaas-" + (__r[1] + 85)} />
																	<div
																		className={ui.className("leads-teaas-" + (__r[1] + 86), "danger")}
																		data-native-key={"leads-teaas-" + (__r[1] + 86)}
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
																			data-native-key={"leads-teaas-" + (__r[1] + 87)}
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key={"leads-teaas-" + (__r[1] + 88)}
																			></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 89), " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 90), "mk")}
																	data-native-key={"leads-teaas-" + (__r[1] + 90)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 91), "10")}
																</span>
															</div>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("leads-teaas-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("leads-teaas-" + __r[1], " ")}
														data-lid={__r[2]}
														data-state={"Telangana"}
														data-owner={__r[3]}
														data-stage={__r[4]}
														data-fuel={__r[5]}
														data-plant={__r[6]}
														data-prio={__r[7]}
														data-open={"1"}
														data-due={"1"}
														data-over={__r[8]}
														data-today={__r[9]}
														data-kg={__r[10]}
														data-sav={__r[11]}
														data-won={"0"}
														data-text={
															__r[12]
														}
														data-lead-id={__r[13]}
														data-native-key={"leads-teaas-" + __r[1]}
														onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
													>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 1), "sno")}
															aria-label={"S.No"}
															data-native-key={"leads-teaas-" + (__r[1] + 1)}
														></td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 2)}>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 3), "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key={"leads-teaas-" + (__r[1] + 3)}
																onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 3), event)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 4), __r[14])}
															</span>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 5), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 5)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 6), __r[15])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 7), "mono")}
																	data-native-key={"leads-teaas-" + (__r[1] + 7)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 8), __r[16])}
																</span>
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 9)}>
															{ui.text("leads-teaas-" + (__r[1] + 10), __r[17])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 11), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 11)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 12), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 13)}>
															{ui.text("leads-teaas-" + (__r[1] + 14), __r[18])}
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 15)}>
															{ui.text("leads-teaas-" + (__r[1] + 16), __r[19])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 17), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 17)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 18), __r[20])}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key={"leads-teaas-" + (__r[1] + 19)}>
																<a
																	className={ui.className("leads-teaas-" + (__r[1] + 20), "ico")}
																	href={__r[21]}
																	title={__r[22]}
																	data-native-key={"leads-teaas-" + (__r[1] + 20)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 20), event)}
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
																		data-native-key={"leads-teaas-" + (__r[1] + 21)}
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key={"leads-teaas-" + (__r[1] + 22)}
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-" + (__r[1] + 23), "ico wa")}
																	href={
																		__r[23]
																	}
																	title={__r[24]}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key={"leads-teaas-" + (__r[1] + 23)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 23), event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key={"leads-teaas-" + (__r[1] + 24)}
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key={"leads-teaas-" + (__r[1] + 25)}
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 26), "nowrap")}
															data-native-key={"leads-teaas-" + (__r[1] + 26)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 27), __r[25])}
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 28), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 28)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 29), __r[26])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 30), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 30)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 31), __r[27])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 32), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 32)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 33), __r[28])}
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 34), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 34)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 35), __r[29])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 36), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 36)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 37), __r[30])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 38), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 38)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 39), __r[31])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 40), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 40)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 41), __r[32])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 42), "r num")}
															data-native-key={"leads-teaas-" + (__r[1] + 42)}
														>
															<b data-native-key={"leads-teaas-" + (__r[1] + 43)}>{ui.text("leads-teaas-" + (__r[1] + 44), __r[33])}</b>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 45), "scorebar")}
																data-native-key={"leads-teaas-" + (__r[1] + 45)}
															>
																<i style={{ width: __r[34] }} data-native-key={"leads-teaas-" + (__r[1] + 46)}></i>
															</span>
															<br data-native-key={"leads-teaas-" + (__r[1] + 47)} />
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 48), __r[35])}
																data-native-key={"leads-teaas-" + (__r[1] + 48)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 49), __r[36])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 50), "nowrap")}
															data-native-key={"leads-teaas-" + (__r[1] + 50)}
														>
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 51), "pill stage")}
																data-native-key={"leads-teaas-" + (__r[1] + 51)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 52), __r[37])}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-" + (__r[1] + 53), __r[38])}
															data-native-key={"leads-teaas-" + (__r[1] + 53)}
														>
															{ui.text("leads-teaas-" + (__r[1] + 54), __r[39])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 55), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 55)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 56), __r[40])}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 57)}>
															{ui.text("leads-teaas-" + (__r[1] + 58), __r[41])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 59), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 59)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 60), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-teaas-" + (__r[1] + 61)}>
															<div
																className={ui.className("leads-teaas-" + (__r[1] + 62), "menu")}
																data-native-key={"leads-teaas-" + (__r[1] + 62)}
															>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 63), "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key={"leads-teaas-" + (__r[1] + 63)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 63), event)}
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
																		data-native-key={"leads-teaas-" + (__r[1] + 64)}
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 65)}
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 66)}
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-teaas-" + (__r[1] + 67)}
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-teaas-" + (__r[1] + 68), "dropdown")}
																	hidden={true}
																	data-native-key={"leads-teaas-" + (__r[1] + 68)}
																>
																	<div data-native-key={"leads-teaas-" + (__r[1] + 69)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-teaas-" + (__r[1] + 70)}
																		>
																			<path
																				d={"M4 20h4l10-10-4-4L4 16z"}
																				data-native-key={"leads-teaas-" + (__r[1] + 71)}
																			></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 72), " Edit lead")}
																	</div>
																	<div data-native-key={"leads-teaas-" + (__r[1] + 73)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-teaas-" + (__r[1] + 74)}
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key={"leads-teaas-" + (__r[1] + 75)}
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key={"leads-teaas-" + (__r[1] + 76)}></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 77), " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-teaas-" + (__r[1] + 78), "pb-gen")}
																		data-native-key={"leads-teaas-" + (__r[1] + 78)}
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
																			data-native-key={"leads-teaas-" + (__r[1] + 79)}
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-teaas-" + (__r[1] + 80)}></path>
																			<path
																				d={"M14 2v6h6M9 13h6M9 17h6"}
																				data-native-key={"leads-teaas-" + (__r[1] + 81)}
																			></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 82), " Generate proposal")}
																	</div>
																	<div data-native-key={"leads-teaas-" + (__r[1] + 83)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-teaas-" + (__r[1] + 84)}
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key={"leads-teaas-" + (__r[1] + 85)}
																			></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 86), " Download estimate")}
																	</div>
																	<hr data-native-key={"leads-teaas-" + (__r[1] + 87)} />
																	<div
																		className={ui.className("leads-teaas-" + (__r[1] + 88), "danger")}
																		data-native-key={"leads-teaas-" + (__r[1] + 88)}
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
																			data-native-key={"leads-teaas-" + (__r[1] + 89)}
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key={"leads-teaas-" + (__r[1] + 90)}
																			></path>
																		</svg>
																		{ui.text("leads-teaas-" + (__r[1] + 91), " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 92), "mk")}
																	data-native-key={"leads-teaas-" + (__r[1] + 92)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 93), "10")}
																</span>
															</div>
														</td>
													</tr>
												))
]
const __rows6 = [
[0,920,"L-0512","Proposal Sent","Furnace oil (FO)","Edible oil refinery / solvent extraction","High","1","0","50400","456842","cuttack agro oils ltd cuttack odisha p. das 98xxx xxxxx proposal sent 24-nov; md wants the cost of the gas bank explained. l-0512 bijay nayak edible oil refinery / solvent extraction","L-0512","Cuttack Agro Oils Ltd","Thermic fluid heater · 6 lakh kcal/hr · ","L-0512","Cuttack","Edible oil refinery / solvent extraction","P. Das","Plant Head","tel:+919000020512","Call +91 90000 20512","https://wa.me/919000020512?text=Hello%20P.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Cuttack%20Agro%20Oils%20Ltd.","WhatsApp +91 90000 20512","Furnace oil (FO)","84,000","117 L/hr","24","50,400","70 kg/hr","₹4,56,842","₹635/hr · 6.9%","81","81%","pill hot","High","Proposal Sent","nowrap due-over","01-Dec-2026","overdue · task open"],
[1,988,"L-0507","Odisha","Bijay Nayak","Site Survey","Light diesel oil (LDO)","Aluminium & non-ferrous","High","66640","2915030","jharsuguda alu products pvt ltd jharsuguda odisha r. panda 98xxx xxxxx survey booked for saturday; gas-bank space near the melt shop. l-0507 bijay nayak aluminium & non-ferrous","L-0507","Jharsuguda Alu Products Pvt Ltd","Melting / holding furnace · 12 t melting · ","L-0507","Jharsuguda","Odisha","Aluminium & non-ferrous","R. Panda","GM Operations","tel:+919000020507","Call +91 90000 20507","https://wa.me/919000020507?text=Hello%20R.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Jharsuguda%20Alu%20Products%20Pvt%20Ltd.","WhatsApp +91 90000 20507","Light diesel oil (LDO)","98,000","194 L/hr","18","66,640","132 kg/hr","₹29,15,030","₹5,784/hr · 26.5%","81","81%","pill hot","High","Site Survey","05-Dec-2026","Bijay Nayak","Odisha"],
[1,1054,"L-0533","Karnataka","Ravi Teja","Negotiation","Light diesel oil (LDO)","Forging & heat treatment","High","31824","1392075","peenya forge works bengaluru karnataka t. gowda 98xxx xxxxx site survey done; pricing under negotiation. l-0533 ravi teja forging & heat treatment","L-0533","Peenya Forge Works","Forging furnace · 1 t/hr billets · ","L-0533","Bengaluru","Karnataka","Forging & heat treatment","T. Gowda","Managing Director","tel:+919000020533","Call +91 90000 20533","https://wa.me/919000020533?text=Hello%20T.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Peenya%20Forge%20Works.","WhatsApp +91 90000 20533","Light diesel oil (LDO)","46,800","113 L/hr","16","31,824","77 kg/hr","₹13,92,075","₹3,346/hr · 26.5%","80","80%","pill hot","High","Negotiation","05-Dec-2026","Ravi Teja","Karnataka"],
[1,1120,"L-0501","Odisha","Bijay Nayak","Qualified","Furnace oil (FO)","Steel re-rolling mills","High","93600","848422","rourkela steel re-rolling mills ltd rourkela odisha s. k. mohanty 98xxx xxxxx two reheating furnaces on fo; wants a trial on one furnace first. l-0501 bijay nayak steel re-rolling mills","L-0501","Rourkela Steel Re-Rolling Mills Ltd","Reheating furnace · 40 TPH · ","L-0501","Rourkela","Odisha","Steel re-rolling mills","S. K. Mohanty","Works Manager","tel:+919000020501","Call +91 90000 20501","https://wa.me/919000020501?text=Hello%20S.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Rourkela%20Steel%20Re-Rolling%20Mills%20Ltd.","WhatsApp +91 90000 20501","Furnace oil (FO)","1,56,000","300 L/hr","20","93,600","180 kg/hr","₹8,48,422","₹1,632/hr · 6.9%","80","80%","pill hot","High","Qualified","07-Dec-2026","Bijay Nayak","Odisha"],
[1,1186,"L-0536","Karnataka","Ravi Teja","Site Survey","Furnace oil (FO)","Textiles, dyeing & processing","High","50400","456842","hubli textile processors hubballi karnataka v. kulkarni 98xxx xxxxx survey booked for next week. l-0536 ravi teja textiles, dyeing & processing","L-0536","Hubli Textile Processors","Thermic fluid heater · 10 lakh kcal/hr · ","L-0536","Hubballi","Karnataka","Textiles, dyeing & processing","V. Kulkarni","GM","tel:+919000020536","Call +91 90000 20536","https://wa.me/919000020536?text=Hello%20V.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Hubli%20Textile%20Processors.","WhatsApp +91 90000 20536","Furnace oil (FO)","84,000","150 L/hr","20","50,400","90 kg/hr","₹4,56,842","₹816/hr · 6.9%","78","78%","pill hot","High","Site Survey","09-Dec-2026","Ravi Teja","Karnataka"],
[2,1252,"L-0161","Sneha Verma","Negotiation","Light diesel oil (LDO)","Foundry","High","6120","267707","mrk castings balanagar telangana mahesh 98xxx xxxxx revised quote with 3% discount on the burner package; 30% advance with the po. l-0161 sneha verma foundry","L-0161","MRK Castings","Ladle pre-heater · core oven · ","L-0161","Balanagar","Foundry","Mahesh","Purchase Manager","tel:+919000020161","Call +91 90000 20161","https://wa.me/919000020161?text=Hello%20Mahesh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20MRK%20Castings.","WhatsApp +91 90000 20161","Light diesel oil (LDO)","9,000","19 L/hr","16","6,120","13 kg/hr","₹2,67,707","₹558/hr · 26.5%","78","78%","pill hot","High","Negotiation","04-Dec-2026","Sneha Verma"],
[2,1344,"L-0447","Sneha Verma","Negotiation","Furnace oil (FO)","Aluminium & non-ferrous","High","9600","87018","deccan alloys pvt ltd cherlapally telangana k. srinivas rao 98xxx xxxxx two furnaces on furnace oil; lpg for furnace 1 first. board approval needed above ₹30 l. l-0447 sneha verma aluminium & non-ferrous","L-0447","Deccan Alloys Pvt Ltd","Melting furnace × 2 · 4 t/hr · ","L-0447","Cherlapally","Aluminium & non-ferrous","K. Srinivas Rao","Plant Head","tel:+919000020447","Call +91 90000 20447","https://wa.me/919000020447?text=Hello%20K.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Deccan%20Alloys%20Pvt%20Ltd.","WhatsApp +91 90000 20447","Furnace oil (FO)","16,000","27 L/hr","20","9,600","16 kg/hr","₹87,018","₹145/hr · 6.9%","74","74%","pill hot","High","Negotiation","05-Dec-2026","Sneha Verma"],
[2,1436,"L-0207","Akshay","Site Survey","Light diesel oil (LDO)","Plastics & PVC","High","7480","327197","venus polymers cherlapally telangana imran 98xxx xxxxx energy audit data collected 30-nov. l-0207 akshay plastics & pvc","L-0207","Venus Polymers","Thermic fluid heater · ","L-0207","Cherlapally","Plastics & PVC","Imran","Plant Manager","tel:+919000020207","Call +91 90000 20207","https://wa.me/919000020207?text=Hello%20Imran%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Venus%20Polymers.","WhatsApp +91 90000 20207","Light diesel oil (LDO)","11,000","18 L/hr","20","7,480","12 kg/hr","₹3,27,197","₹545/hr · 26.5%","73","73%","pill hot","High","Site Survey","08-Dec-2026","Akshay"],
[3,1528,"L-0198","Ravi Kumar","Proposal Sent","HSD / diesel","Food processing","High","0","1","5850","179375","kakatiya foods nacharam telangana suresh 98xxx xxxxx quote sent; gst certificate needed before the supply agreement. l-0198 ravi kumar food processing","L-0198","Kakatiya Foods","Fryer · steam boiler · ","L-0198","Nacharam","Food processing","Suresh","Owner","tel:+919000020198","Call +91 90000 20198","https://wa.me/919000020198?text=Hello%20Suresh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Kakatiya%20Foods.","WhatsApp +91 90000 20198","HSD / diesel","9,000","25 L/hr","12","5,850","16 kg/hr","₹1,79,375","₹498/hr · 20.1%","71","71%","pill hot","High","Proposal Sent","nowrap due-today","03-Dec-2026","today","Ravi Kumar"],
[2,1622,"L-0214","Anil","Site Survey","Furnace oil (FO)","Chemicals, dyes & paints","Medium","13200","119649","sri venkateswara industries pashamylaram telangana venkat 98xxx xxxxx site photos shared with design; heater room needs a second exit. l-0214 anil chemicals, dyes & paints","L-0214","Sri Venkateswara Industries","Thermic fluid heater · 8 lakh kcal/hr · ","L-0214","Pashamylaram","Chemicals, dyes & paints","Venkat","Director","tel:+919000020214","Call +91 90000 20214","https://wa.me/919000020214?text=Hello%20Venkat%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Sri%20Venkateswara%20Industries.","WhatsApp +91 90000 20214","Furnace oil (FO)","22,000","31 L/hr","24","13,200","18 kg/hr","₹1,19,649","₹166/hr · 6.9%","68","68%","pill warm","Medium","Site Survey","06-Dec-2026","Anil"],
[0,1714,"L-0519","Contacted","Light diesel oil (LDO)","Chemicals, dyes & paints","Medium","0","1","41888","1832304","paradip agro chemicals pvt ltd paradip odisha a. behera 98xxx xxxxx call done; wants a written comparison against ldo before a visit. l-0519 bijay nayak chemicals, dyes & paints","L-0519","Paradip Agro Chemicals Pvt Ltd","Thermic fluid heater · 8 lakh kcal/hr · ","L-0519","Paradip","Chemicals, dyes & paints","A. Behera","Director","tel:+919000020519","Call +91 90000 20519","https://wa.me/919000020519?text=Hello%20A.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Paradip%20Agro%20Chemicals%20Pvt%20Ltd.","WhatsApp +91 90000 20519","Light diesel oil (LDO)","61,600","110 L/hr","20","41,888","75 kg/hr","₹18,32,304","₹3,272/hr · 26.5%","67","67%","pill warm","Medium","Contacted","nowrap due-today","03-Dec-2026","today"],
[3,1782,"L-0203","Akshay","Contacted","Furnace oil (FO)","Forging & heat treatment","Medium","1","0","18000","163158","hyderabad forgings balanagar telangana rakesh 98xxx xxxxx maintenance head interested; plant head not yet met. l-0203 akshay forging & heat treatment","L-0203","Hyderabad Forgings","Forging furnace · 2 hammers · ","L-0203","Balanagar","Forging & heat treatment","Rakesh","Maintenance Head","tel:+919000020203","Call +91 90000 20203","https://wa.me/919000020203?text=Hello%20Rakesh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Hyderabad%20Forgings.","WhatsApp +91 90000 20203","Furnace oil (FO)","30,000","50 L/hr","20","18,000","30 kg/hr","₹1,63,158","₹272/hr · 6.9%","66","66%","pill warm","Medium","Contacted","nowrap due-over","29-Nov-2026","overdue · task open","Akshay"],
[1,1876,"L-0540","Maharashtra","Amit Patil","Contacted","HSD / diesel","Pharma & bulk drugs","Medium","39000","1195836","nashik bio pharma ltd nashik maharashtra n. deshmukh 98xxx xxxxx two boilers on hsd; environment head is the decision-maker. l-0540 amit patil pharma & bulk drugs","L-0540","Nashik Bio Pharma Ltd","Steam boiler · 6 TPH · ","L-0540","Nashik","Maharashtra","Pharma & bulk drugs","N. Deshmukh","Plant Head","tel:+919000020540","Call +91 90000 20540","https://wa.me/919000020540?text=Hello%20N.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Nashik%20Bio%20Pharma%20Ltd.","WhatsApp +91 90000 20540","HSD / diesel","60,000","83 L/hr","24","39,000","54 kg/hr","₹11,95,836","₹1,661/hr · 20.1%","65","65%","pill warm","Medium","Contacted","07-Dec-2026","Amit Patil","Maharashtra"]
]
const __tpl7 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), "40 t")}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 2)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 3), "coal / month")}
															</span>
														</td>)
]
const __rows7 = [
[0,1968,"nowrap","Indian coal (G-grade)"],
[1,1970],
[0,1974,"r num","16"],
[0,1976,"r num","—"],
[0,1978,"r num","—"]
]
const __tpl8 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 2)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows8 = [
[0,2058,"nowrap","Furnace oil (FO)"],
[1,2060,"39,000","125 L/hr"],
[0,2064,"r num","12"],
[1,2066,"23,400","75 kg/hr"],
[1,2070,"₹2,12,105","₹680/hr · 6.9%"]
]
const __tpl9 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 2)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows9 = [
[0,2124,"nowrap","HSD / diesel"],
[1,2126,"6,000","12 L/hr"],
[0,2130,"r num","16"],
[1,2132,"3,900","8 kg/hr"],
[1,2136,"₹1,19,584","₹249/hr · 20.1%"]
]
const __tpl10 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 2)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows10 = [
[0,2218,"nowrap","HSD / diesel"],
[1,2220,"12,000","25 L/hr"],
[0,2224,"r num","16"],
[1,2226,"7,800","16 kg/hr"],
[1,2230,"₹2,39,167","₹498/hr · 20.1%"]
]
const __tpl11 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 2)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows11 = [
[0,2303,"nowrap","HSD / diesel"],
[1,2305,"31,200","100 L/hr"],
[0,2309,"r num","12"],
[1,2311,"20,280","65 kg/hr"],
[1,2315,"₹6,21,835","₹1,993/hr · 20.1%"]
]
const __tpl12 = [
(ui, __r) => (<td key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>
															{ui.text("leads-teaas-" + (__r[1] + 1), "Plant head (name to confirm)")}
															<span
																className={ui.className("leads-teaas-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-teaas-" + (__r[1] + 2)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 3), "Plant Head")}
															</span>
														</td>),
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>)
]
const __rows12 = [
[0,2360],
[1,2364,"nowrap","Furnace oil (FO)"],
[1,2366,"r num","—"],
[1,2368,"r num","—"],
[1,2370,"r num","—"],
[1,2372,"r num","—"]
]
const __tpl13 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], __r[2])}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), __r[3])}
														</td>)
]
const __rows13 = [
[0,2616,"nowrap","Indian coal (G-grade)"],
[0,2618,"r num","—"],
[0,2620,"r num","—"],
[0,2622,"r num","—"],
[0,2624,"r num","—"]
]
const __tpl14 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), "—")}
														</td>)
]
const __rows14 = [
[0,2673],
[0,2675],
[0,2677],
[0,2679]
]
const __tpl15 = [
(ui, __r) => (<td key={__r[1]}
															className={ui.className("leads-teaas-" + __r[1], "r num")}
															data-native-key={"leads-teaas-" + __r[1]}
														>
															{ui.text("leads-teaas-" + (__r[1] + 1), "—")}
														</td>)
]
const __rows15 = [
[0,2728],
[0,2730],
[0,2732],
[0,2734]
]
const __tpl16 = [
(ui, __r) => (<div key={__r[1]} className={ui.className("leads-teaas-" + __r[1], "kpi")} data-native-key={"leads-teaas-" + __r[1]}>
										<div className={ui.className("leads-teaas-" + (__r[1] + 1), "v")} data-native-key={"leads-teaas-" + (__r[1] + 1)}>
											{ui.text("leads-teaas-" + (__r[1] + 2), __r[2])}
										</div>
										<div className={ui.className("leads-teaas-" + (__r[1] + 3), "l")} data-native-key={"leads-teaas-" + (__r[1] + 3)}>
											{ui.text("leads-teaas-" + (__r[1] + 4), __r[3])}
										</div>
										<div className={ui.className("leads-teaas-" + (__r[1] + 5), "s")} data-native-key={"leads-teaas-" + (__r[1] + 5)}>
											{ui.text("leads-teaas-" + (__r[1] + 6), __r[4])}
										</div>
									</div>),
(ui, __r) => (<div key={__r[1]}
										className={ui.className("leads-teaas-" + __r[1], __r[2])}
										data-native-key={"leads-teaas-" + __r[1]}
									>
										<div className={ui.className("leads-teaas-" + (__r[1] + 1), "v")} data-native-key={"leads-teaas-" + (__r[1] + 1)}>
											{ui.text("leads-teaas-" + (__r[1] + 2), __r[3])}
										</div>
										<div className={ui.className("leads-teaas-" + (__r[1] + 3), "l")} data-native-key={"leads-teaas-" + (__r[1] + 3)}>
											{ui.text("leads-teaas-" + (__r[1] + 4), __r[4])}
										</div>
										<div className={ui.className("leads-teaas-" + (__r[1] + 5), "s")} data-native-key={"leads-teaas-" + (__r[1] + 5)}>
											{ui.text("leads-teaas-" + (__r[1] + 6), __r[5])}
										</div>
									</div>)
]
const __rows16 = [
[0,2775,"10","Open retail leads","18 total · 8 supplying"],
[1,2782,"kpi good","1","High priority","score ≥ 70 · 1 medium · 8 low"],
[1,2789,"kpi alert","1","Follow-ups due","1 overdue · 0 today"],
[0,2796,"3,642","Pipeline · cylinders / month","deal value ₹13.91 Cr / year"],
[1,2803,"kpi good","₹1.16 Cr","Pipeline · deal value / month","at our price list"],
[0,2810,"238","Supplying · cylinders / month","deal value ₹5.32 L / month"]
]
const __tpl17 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>
											{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
										</option>),
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows17 = [
[0,2821,"All stages"],
[1,2823,"New"],
[0,2825,"Contacted"],
[0,2827,"Qualified"],
[0,2829,"Site Survey"],
[0,2831,"Proposal Sent"],
[0,2833,"Negotiation"],
[0,2835,"On Hold"],
[1,2837,"Won"],
[1,2839,"Lost"]
]
const __tpl18 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>
											{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
										</option>),
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows18 = [
[0,2842,"All priorities"],
[1,2844,"High"],
[0,2846,"Medium"],
[1,2848,"Low"]
]
const __tpl19 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>
											{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
										</option>)
]
const __rows19 = [
[0,2859,"Bijay Nayak"],
[0,2861,"Dhiraj"],
[0,2863,"Naveen Kumar S"],
[0,2865,"Ravi Kumar"],
[0,2867,"Ravi Teja"],
[0,2869,"Sneha Verma"]
]
const __tpl20 = [
(ui, __r) => (<th key={__r[1]}
													className={ui.className("leads-teaas-" + __r[1], __r[2])}
													tabIndex={"0"}
													data-c={__r[3]}
													title={__r[4]}
													aria-sort={__r[5]}
													data-native-key={"leads-teaas-" + __r[1]}
													onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
												>
													{ui.text("leads-teaas-" + (__r[1] + 1), __r[6])}
													<span
														className={ui.className("leads-teaas-" + (__r[1] + 2), "v12a")}
														aria-hidden={"true"}
														data-native-key={"leads-teaas-" + (__r[1] + 2)}
													>
														{ui.text("leads-teaas-" + (__r[1] + 3), "▾")}
													</span>
												</th>)
]
const __rows20 = [
[0,2891,"v12s","0","Sort by Customer","none","Customer"],
[0,2895,"v12s","1","Sort by Area","none","Area"],
[0,2899,"v12s","2","Sort by Business","none","Business"],
[0,2903,"v12s r","3","Sort by Cylinders / month","none","Cylinders / month"],
[0,2907,"v12s","4","Sort by Existing brand · vendor","none","Existing brand · vendor"],
[0,2911,"v12s r","5","Sort by Deal value ₹/yr","none","Deal value ₹/yr"],
[0,2915,"v12s r sorted","6","Sort by Score","descending","Score"],
[0,2919,"v12s","7","Sort by Stage","none","Stage"],
[0,2923,"v12s","8","Sort by Follow-up","none","Follow-up"],
[0,2927,"v12s","9","Sort by Owner","none","Owner"]
]
const __tpl21 = [
(ui, __r) => (ui.visible("leads-teaas-" + __r[1]) && (
														<tr key={__r[1]}
															data-lid={__r[2]}
															data-native-key={"leads-teaas-" + __r[1]}
															onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
														>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 1), "sno")}
																data-native-key={"leads-teaas-" + (__r[1] + 1)}
															></td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 2)}>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 3), "co")}
																	data-id={__r[3]}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key={"leads-teaas-" + (__r[1] + 3)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 3), event)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 4), __r[4])}
																</span>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 5), "sub mono")}
																	data-native-key={"leads-teaas-" + (__r[1] + 5)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 6), __r[5])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 7)}>
																{ui.text("leads-teaas-" + (__r[1] + 8), __r[6])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 9), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 9)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 10), "Telangana")}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 11)}>
																{ui.text("leads-teaas-" + (__r[1] + 12), __r[7])}
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 13), "r")}
																data-native-key={"leads-teaas-" + (__r[1] + 13)}
															>
																<b
																	className={ui.className("leads-teaas-" + (__r[1] + 14), "num")}
																	data-native-key={"leads-teaas-" + (__r[1] + 14)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 15), __r[8])}
																</b>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 16), "lines sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 16)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 17), __r[9])}
																	<br data-native-key={"leads-teaas-" + (__r[1] + 18)} />
																	{ui.text("leads-teaas-" + (__r[1] + 19), __r[10])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 20)}>
																{ui.text("leads-teaas-" + (__r[1] + 21), __r[11])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 22), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 22)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 23), __r[12])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 24), "r num")}
																data-native-key={"leads-teaas-" + (__r[1] + 24)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 25), __r[13])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 26), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 26)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 27), __r[14])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 28), "r num")}
																data-native-key={"leads-teaas-" + (__r[1] + 28)}
															>
																<b data-native-key={"leads-teaas-" + (__r[1] + 29)}>{ui.text("leads-teaas-" + (__r[1] + 30), __r[15])}</b>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 31), "scoreb")}
																	data-native-key={"leads-teaas-" + (__r[1] + 31)}
																>
																	<i style={{ width: __r[16] }} data-native-key={"leads-teaas-" + (__r[1] + 32)}></i>
																</span>
																<br data-native-key={"leads-teaas-" + (__r[1] + 33)} />
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 34), __r[17])}
																	data-native-key={"leads-teaas-" + (__r[1] + 34)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 35), __r[18])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 36), "nowrap")}
																data-native-key={"leads-teaas-" + (__r[1] + 36)}
															>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 37), "pill stage")}
																	data-native-key={"leads-teaas-" + (__r[1] + 37)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 38), __r[19])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 39), "nowrap")}
																data-native-key={"leads-teaas-" + (__r[1] + 39)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 40), __r[20])}
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 41)}>
																{ui.text("leads-teaas-" + (__r[1] + 42), __r[21])}
															</td>
														</tr>
													)),
(ui, __r) => (ui.visible("leads-teaas-" + __r[1]) && (
														<tr key={__r[1]}
															data-lid={__r[2]}
															data-native-key={"leads-teaas-" + __r[1]}
															onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
														>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 1), "sno")}
																data-native-key={"leads-teaas-" + (__r[1] + 1)}
															></td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 2)}>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 3), "co")}
																	data-id={__r[3]}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key={"leads-teaas-" + (__r[1] + 3)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 3), event)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 4), __r[4])}
																</span>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 5), "sub mono")}
																	data-native-key={"leads-teaas-" + (__r[1] + 5)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 6), __r[5])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 7)}>
																{ui.text("leads-teaas-" + (__r[1] + 8), __r[6])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 9), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 9)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 10), "Telangana")}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 11)}>
																{ui.text("leads-teaas-" + (__r[1] + 12), __r[7])}
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 13), "r")}
																data-native-key={"leads-teaas-" + (__r[1] + 13)}
															>
																<b
																	className={ui.className("leads-teaas-" + (__r[1] + 14), "num")}
																	data-native-key={"leads-teaas-" + (__r[1] + 14)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 15), __r[8])}
																</b>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 16), "lines sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 16)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 17), __r[9])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 18)}>
																{ui.text("leads-teaas-" + (__r[1] + 19), __r[10])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 20), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 20)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 21), __r[11])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 22), "r num")}
																data-native-key={"leads-teaas-" + (__r[1] + 22)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 23), __r[12])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 24), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 24)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 25), __r[13])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 26), "r num")}
																data-native-key={"leads-teaas-" + (__r[1] + 26)}
															>
																<b data-native-key={"leads-teaas-" + (__r[1] + 27)}>{ui.text("leads-teaas-" + (__r[1] + 28), __r[14])}</b>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 29), "scoreb")}
																	data-native-key={"leads-teaas-" + (__r[1] + 29)}
																>
																	<i style={{ width: __r[15] }} data-native-key={"leads-teaas-" + (__r[1] + 30)}></i>
																</span>
																<br data-native-key={"leads-teaas-" + (__r[1] + 31)} />
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 32), __r[16])}
																	data-native-key={"leads-teaas-" + (__r[1] + 32)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 33), __r[17])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 34), "nowrap")}
																data-native-key={"leads-teaas-" + (__r[1] + 34)}
															>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 35), "pill stage")}
																	data-native-key={"leads-teaas-" + (__r[1] + 35)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 36), __r[18])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 37), "nowrap")}
																data-native-key={"leads-teaas-" + (__r[1] + 37)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 38), __r[19])}
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 39)}>
																{ui.text("leads-teaas-" + (__r[1] + 40), __r[20])}
															</td>
														</tr>
													)),
(ui, __r) => (ui.visible("leads-teaas-" + __r[1]) && (
														<tr key={__r[1]}
															data-lid={__r[2]}
															data-native-key={"leads-teaas-" + __r[1]}
															onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
														>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 1), "sno")}
																data-native-key={"leads-teaas-" + (__r[1] + 1)}
															></td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 2)}>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 3), "co")}
																	data-id={__r[3]}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key={"leads-teaas-" + (__r[1] + 3)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 3), event)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 4), __r[4])}
																</span>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 5), "sub mono")}
																	data-native-key={"leads-teaas-" + (__r[1] + 5)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 6), __r[5])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 7)}>
																{ui.text("leads-teaas-" + (__r[1] + 8), __r[6])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 9), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 9)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 10), "Telangana")}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 11)}>
																{ui.text("leads-teaas-" + (__r[1] + 12), __r[7])}
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 13), "r")}
																data-native-key={"leads-teaas-" + (__r[1] + 13)}
															>
																<b
																	className={ui.className("leads-teaas-" + (__r[1] + 14), "num")}
																	data-native-key={"leads-teaas-" + (__r[1] + 14)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 15), __r[8])}
																</b>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 16), "lines sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 16)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 17), __r[9])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 18)}>
																{ui.text("leads-teaas-" + (__r[1] + 19), __r[10])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 20), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 20)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 21), __r[11])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 22), "r num")}
																data-native-key={"leads-teaas-" + (__r[1] + 22)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 23), __r[12])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 24), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 24)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 25), __r[13])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 26), "r num")}
																data-native-key={"leads-teaas-" + (__r[1] + 26)}
															>
																<b data-native-key={"leads-teaas-" + (__r[1] + 27)}>{ui.text("leads-teaas-" + (__r[1] + 28), "0")}</b>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 29), "scoreb")}
																	data-native-key={"leads-teaas-" + (__r[1] + 29)}
																>
																	<i style={{ width: "0%" }} data-native-key={"leads-teaas-" + (__r[1] + 30)}></i>
																</span>
																<br data-native-key={"leads-teaas-" + (__r[1] + 31)} />
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 32), __r[14])}
																	data-native-key={"leads-teaas-" + (__r[1] + 32)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 33), __r[15])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 34), "nowrap")}
																data-native-key={"leads-teaas-" + (__r[1] + 34)}
															>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 35), "pill stage")}
																	data-native-key={"leads-teaas-" + (__r[1] + 35)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 36), __r[16])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 37), __r[17])}
																data-native-key={"leads-teaas-" + (__r[1] + 37)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 38), __r[18])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 39), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 39)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 40), __r[19])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 41)}>
																{ui.text("leads-teaas-" + (__r[1] + 42), __r[20])}
															</td>
														</tr>
													))
]
const __rows21 = [
[0,2932,"L-0543","L-0543","Sunrise Hospitals – central kitchen","L-0543","Gachibowli","Hospital","1,700","47.5 kg × 1,200","19 kg × 500","Bharat · HP","Vijaya Bharat Gas","₹7.05 Cr","₹58.73 L / month","91","91%","pill hot","High","Negotiation","04-Dec-2026","Akshay"],
[1,2975,"L-0542","L-0542","Annapurna Caterers","L-0542","Begumpet","Caterer","800","47.5 kg × 800","Indane","Lakshmi Indane Services","₹4.02 Cr","₹33.52 L / month","50","50%","pill warm","Medium","Proposal Sent","05-Dec-2026","Sneha Verma"],
[0,3016,"L-0544","L-0544","Hyderabad Food Court Co.","L-0544","Hitec City","Restaurant","1,020","19 kg × 900","47.5 kg × 120","Go Gas · Local refiller","Go Gas point, LB Nagar","₹2.43 Cr","₹20.24 L / month","30","30%","pill cold","Low","Qualified","09-Dec-2026","Naveen Kumar S"],
[0,3059,"L-0452","L-0452","Hotel Minerva Grand","L-0452","Secunderabad","Hotel","46","19 kg × 40","47.5 kg × 6","Indane · HP","Sri Sai Gas Agency","₹11.13 L","₹92,740 / month","0","0%","pill cold","Low","Negotiation","05-Dec-2026","Akshay"],
[2,3102,"L-0458","L-0458","Dwarka Tiffins","L-0458","Lakdi-ka-pul","Tiffin centre","12","19 kg × 12","HP","Lakshmi Indane Services","₹2.43 L","₹20,280 / month","pill cold","Low","Negotiation","nowrap due-over","28-Nov-2026","overdue","Sneha Verma"],
[1,3145,"L-0461","L-0461","Sangam Dhaba","L-0461","Nagole","Dhaba","10","47.5 kg × 10","Bharat","Vijaya Bharat Gas","₹5.03 L","₹41,900 / month","0","0%","pill cold","Low","Contacted","05-Dec-2026","Sneha Verma"],
[1,3186,"L-0463","L-0463","Khadyam Tiffins","L-0463","Uppal","Tiffin centre","8","19 kg × 8","Super Gas","Super Gas depot, Uppal","₹1.62 L","₹13,520 / month","0","0%","pill cold","Low","Qualified","10-Dec-2026","Sneha Verma"],
[1,3227,"L-0449","L-0449","Maryadha Ramana","L-0449","Dilsukhnagar","Restaurant","26","47.5 kg × 26","Go Gas","Go Gas point, LB Nagar","₹13.07 L","₹1.09 L / month","0","0%","pill cold","Low","Site Survey","04-Dec-2026","Naveen Kumar S"],
[1,3268,"L-0466","L-0466","City Care Clinic","L-0466","Nagole","Hospital","8","19 kg × 8","Pure","Pure Gas dealer, Kukatpally","₹1.62 L","₹13,520 / month","0","0%","pill cold","Low","New","05-Dec-2026","Ravi Kumar"],
[1,3309,"L-0459","L-0459","Deccan Pharma canteen","L-0459","Dundigal","Industrial canteen","12","47.5 kg × 12","Total","Total Gas, Balanagar","₹6.03 L","₹50,280 / month","0","0%","pill cold","Low","Proposal Sent","04-Dec-2026","Ravi Kumar"],
[2,3350,"L-0444","L-0444","Sri Balaji Family Dhaba","L-0444","Hayathnagar","Dhaba","24","19 kg × 24","Indane","Sri Sai Gas Agency","₹4.87 L","₹40,560 / month","pill won","Won","Supplying","nowrap","—","refill due 04-Dec-2026","Akshay"],
[2,3393,"L-0431","L-0431","Krupa Tiffin Centre","L-0431","Hayathnagar","Tiffin centre","16","19 kg × 16","HP","Lakshmi Indane Services","₹3.24 L","₹27,040 / month","pill won","Won","Supplying","nowrap","—","refill due 08-Dec-2026","Naveen Kumar S"]
]
const __tpl22 = [
(ui, __r) => (ui.visible("leads-teaas-" + __r[1]) && (
														<tr key={__r[1]}
															data-lid={__r[2]}
															data-native-key={"leads-teaas-" + __r[1]}
															onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
														>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 1), "sno")}
																data-native-key={"leads-teaas-" + (__r[1] + 1)}
															></td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 2)}>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 3), "co")}
																	data-id={__r[3]}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key={"leads-teaas-" + (__r[1] + 3)}
																	onClick={(event) => ui.activate("leads-teaas-" + (__r[1] + 3), event)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 4), __r[4])}
																</span>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 5), "sub mono")}
																	data-native-key={"leads-teaas-" + (__r[1] + 5)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 6), __r[5])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 7)}>
																{ui.text("leads-teaas-" + (__r[1] + 8), __r[6])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 9), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 9)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 10), "Telangana")}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 11)}>
																{ui.text("leads-teaas-" + (__r[1] + 12), __r[7])}
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 13), "r")}
																data-native-key={"leads-teaas-" + (__r[1] + 13)}
															>
																<b
																	className={ui.className("leads-teaas-" + (__r[1] + 14), "num")}
																	data-native-key={"leads-teaas-" + (__r[1] + 14)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 15), __r[8])}
																</b>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 16), "lines sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 16)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 17), __r[9])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 18)}>
																{ui.text("leads-teaas-" + (__r[1] + 19), __r[10])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 20), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 20)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 21), __r[11])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 22), "r num")}
																data-native-key={"leads-teaas-" + (__r[1] + 22)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 23), __r[12])}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 24), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 24)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 25), __r[13])}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 26), "r num")}
																data-native-key={"leads-teaas-" + (__r[1] + 26)}
															>
																<b data-native-key={"leads-teaas-" + (__r[1] + 27)}>{ui.text("leads-teaas-" + (__r[1] + 28), "0")}</b>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 29), "scoreb")}
																	data-native-key={"leads-teaas-" + (__r[1] + 29)}
																>
																	<i style={{ width: "0%" }} data-native-key={"leads-teaas-" + (__r[1] + 30)}></i>
																</span>
																<br data-native-key={"leads-teaas-" + (__r[1] + 31)} />
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 32), "pill won")}
																	data-native-key={"leads-teaas-" + (__r[1] + 32)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 33), "Won")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 34), "nowrap")}
																data-native-key={"leads-teaas-" + (__r[1] + 34)}
															>
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 35), "pill stage")}
																	data-native-key={"leads-teaas-" + (__r[1] + 35)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 36), "Supplying")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-" + (__r[1] + 37), "nowrap")}
																data-native-key={"leads-teaas-" + (__r[1] + 37)}
															>
																{ui.text("leads-teaas-" + (__r[1] + 38), "—")}
																<span
																	className={ui.className("leads-teaas-" + (__r[1] + 39), "sub")}
																	data-native-key={"leads-teaas-" + (__r[1] + 39)}
																>
																	{ui.text("leads-teaas-" + (__r[1] + 40), __r[14])}
																</span>
															</td>
															<td data-native-key={"leads-teaas-" + (__r[1] + 41)}>
																{ui.text("leads-teaas-" + (__r[1] + 42), __r[15])}
															</td>
														</tr>
													))
]
const __rows22 = [
[0,3481,"L-0388","L-0388","Nilachal Bakery","L-0388","Vanasthalipuram","Bakery","20","19 kg × 20","Super Gas","Super Gas depot, Uppal","₹4.06 L","₹33,800 / month","refill due 03-Dec-2026","Dhiraj"],
[0,3524,"L-0395","L-0395","Sagar Biryani House","L-0395","Dilsukhnagar","Restaurant","64","19 kg × 64","Go Gas","Go Gas point, LB Nagar","₹12.98 L","₹1.08 L / month","refill due 05-Dec-2026","Akshay"],
[0,3567,"L-0397","L-0397","Hotel Krishna Residency","L-0397","Saroornagar","Hotel","22","47.5 kg × 22","Pure","Pure Gas dealer, Kukatpally","₹11.06 L","₹92,180 / month","refill due 08-Dec-2026","Akshay"],
[0,3610,"L-0405","L-0405","Vasavi Ladies Hostel","L-0405","Kothapet","Hostel","18","19 kg × 18","Total","Total Gas, Balanagar","₹3.65 L","₹30,420 / month","refill due 03-Dec-2026","Ravi Kumar"],
[0,3653,"L-0411","L-0411","Sri Sai Sweets & Bakery","L-0411","B.N. Reddy Nagar","Bakery","30","19 kg × 30","Indane","Sri Sai Gas Agency","₹6.08 L","₹50,700 / month","refill due 07-Dec-2026","Akshay"]
]
const __tpl23 = [
(ui, __r) => (<div key={__r[1]} className={ui.className("leads-teaas-" + __r[1], "kpi")} data-native-key={"leads-teaas-" + __r[1]}>
										<div className={ui.className("leads-teaas-" + (__r[1] + 1), "v")} data-native-key={"leads-teaas-" + (__r[1] + 1)}>
											{ui.text("leads-teaas-" + (__r[1] + 2), __r[2])}
										</div>
										<div className={ui.className("leads-teaas-" + (__r[1] + 3), "l")} data-native-key={"leads-teaas-" + (__r[1] + 3)}>
											{ui.text("leads-teaas-" + (__r[1] + 4), __r[3])}
										</div>
										<div className={ui.className("leads-teaas-" + (__r[1] + 5), "s")} data-native-key={"leads-teaas-" + (__r[1] + 5)}>
											{ui.text("leads-teaas-" + (__r[1] + 6), __r[4])}
										</div>
									</div>),
(ui, __r) => (<div key={__r[1]}
										className={ui.className("leads-teaas-" + __r[1], __r[2])}
										data-native-key={"leads-teaas-" + __r[1]}
									>
										<div className={ui.className("leads-teaas-" + (__r[1] + 1), "v")} data-native-key={"leads-teaas-" + (__r[1] + 1)}>
											{ui.text("leads-teaas-" + (__r[1] + 2), __r[3])}
										</div>
										<div className={ui.className("leads-teaas-" + (__r[1] + 3), "l")} data-native-key={"leads-teaas-" + (__r[1] + 3)}>
											{ui.text("leads-teaas-" + (__r[1] + 4), __r[4])}
										</div>
										<div className={ui.className("leads-teaas-" + (__r[1] + 5), "s")} data-native-key={"leads-teaas-" + (__r[1] + 5)}>
											{ui.text("leads-teaas-" + (__r[1] + 6), __r[5])}
										</div>
									</div>)
]
const __rows23 = [
[0,3702,"6","Open TEaaS leads","6 total · 0 won"],
[1,3709,"kpi good","3","High priority","score ≥ 70 · 3 medium · 0 low"],
[1,3716,"kpi alert","1","Follow-ups due","0 overdue · 1 today"],
[0,3723,"97 lakh","Pipeline · heat load (kcal/hr)","steam 10.5 TPH"],
[1,3730,"kpi good","₹2.49 Cr","Pipeline · TEaaS billing / month","at the tariffs on each lead"],
[0,3737,"₹1.79 Cr","Customer savings / month","open leads with a saving"]
]
const __tpl24 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>
											{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
										</option>),
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows24 = [
[0,3748,"All stages"],
[1,3750,"New"],
[0,3752,"Contacted"],
[0,3754,"Qualified"],
[0,3756,"Site Survey"],
[0,3758,"Proposal Sent"],
[0,3760,"Negotiation"],
[0,3762,"On Hold"],
[1,3764,"Won"],
[1,3766,"Lost"]
]
const __tpl25 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>
											{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
										</option>),
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows25 = [
[0,3769,"All priorities"],
[1,3771,"High"],
[0,3773,"Medium"],
[1,3775,"Low"]
]
const __tpl26 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-teaas-" + __r[1]}>
											{ui.text("leads-teaas-" + (__r[1] + 1), __r[2])}
										</option>)
]
const __rows26 = [
[0,3786,"Bijay Nayak"],
[0,3788,"Dhiraj"],
[0,3790,"Naveen Kumar S"],
[0,3792,"Ravi Kumar"],
[0,3794,"Ravi Teja"],
[0,3796,"Sneha Verma"]
]
const __tpl27 = [
(ui, __r) => (<th key={__r[1]}
													className={ui.className("leads-teaas-" + __r[1], __r[2])}
													tabIndex={"0"}
													data-c={__r[3]}
													title={__r[4]}
													aria-sort={__r[5]}
													data-native-key={"leads-teaas-" + __r[1]}
													onClick={(event) => ui.activate("leads-teaas-" + __r[1], event)}
												>
													{ui.text("leads-teaas-" + (__r[1] + 1), __r[6])}
													<span
														className={ui.className("leads-teaas-" + (__r[1] + 2), "v12a")}
														aria-hidden={"true"}
														data-native-key={"leads-teaas-" + (__r[1] + 2)}
													>
														{ui.text("leads-teaas-" + (__r[1] + 3), "▾")}
													</span>
												</th>)
]
const __rows27 = [
[0,3813,"v12s","0","Sort by Company","none","Company"],
[0,3817,"v12s","1","Sort by City","none","City"],
[0,3821,"v12s","2","Sort by Industry","none","Industry"],
[0,3825,"v12s","3","Sort by Equipment","none","Equipment"],
[0,3829,"v12s r","4","Sort by Heat load","none","Heat load"],
[0,3833,"v12s","5","Sort by Current fuel","none","Current fuel"],
[0,3837,"v12s","6","Sort by Tariff","none","Tariff"],
[0,3841,"v12s r","7","Sort by Saving ₹/mo","none","Saving ₹/mo"],
[0,3845,"v12s r sorted","8","Sort by Score","descending","Score"],
[0,3849,"v12s","9","Sort by Stage","none","Stage"],
[0,3853,"v12s","10","Sort by Follow-up","none","Follow-up"],
[0,3857,"v12s","11","Sort by Owner","none","Owner"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadsTeaasScreen({ ui, shell = false }) {
	return (
		<div className={`native-document native-outer${shell ? ' native-lead-segment-shell' : ''}`} data-native-screen="leads-teaas">
			<section
				className={ui.className("leads-teaas-1", "mockup-section active")}
				id={"leads"}
				data-native-key="leads-teaas-1"
			>
				{ui.text("leads-teaas-2", "\n  \n  ")}
				<div className={ui.className("leads-teaas-3", "app-shell")} data-native-key="leads-teaas-3">
					<aside className={ui.className("leads-teaas-4", "app-side")} data-native-key="leads-teaas-4">
						{ui.text("leads-teaas-5", "\n  ")}
						<a
							className={ui.className("leads-teaas-6", "brand")}
							href={"#overview"}
							title={"Back to the overview"}
							data-native-key="leads-teaas-6"
							onClick={(event) => ui.activate("leads-teaas-6", event)}
						>
							<span
								className={ui.className("leads-teaas-7", "brand-logo")}
								role={"img"}
								aria-label={"Clear Energy"}
								data-native-key="leads-teaas-7"
								onClick={(event) => ui.activate("leads-teaas-7", event)}
							></span>
						</a>
						{ui.text("leads-teaas-8", "\n  ")}
						<nav className={ui.className("leads-teaas-9", "app-nav")} data-native-key="leads-teaas-9">
							{ui.text("leads-teaas-10", "\n    ")}
							<div className={ui.className("leads-teaas-11", "nav-group")} data-native-key="leads-teaas-11">
								<a
									className={ui.className("leads-teaas-12", "nav-item")}
									href={"#today"}
									data-v4tab={"today"}
									title={"Opens web tab 21 · Today"}
									data-native-key="leads-teaas-12"
									onClick={(event) => ui.activate("leads-teaas-12", event)}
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
										data-native-key="leads-teaas-13"
									>
										<circle cx={"12"} cy={"12"} r={"10"} data-native-key="leads-teaas-14"></circle>
										<path d={"M12 6v6l4 2"} data-native-key="leads-teaas-15"></path>
									</svg>
									{ui.text("leads-teaas-16", "Today ")}
									<span
										className={ui.className("leads-teaas-17", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-teaas-17"
									>
										{ui.text("leads-teaas-18", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-19", "nav-item")}
									href={"#dashboard"}
									data-v4tab={"dashboard"}
									title={"Opens web tab 22 · Dashboard"}
									data-native-key="leads-teaas-19"
									onClick={(event) => ui.activate("leads-teaas-19", event)}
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
										data-native-key="leads-teaas-20"
									>
										{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
									</svg>
									{ui.text("leads-teaas-25", "Dashboard ")}
									<span
										className={ui.className("leads-teaas-26", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-teaas-26"
									>
										{ui.text("leads-teaas-27", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-28", "nav-item")}
									href={"#task-filters"}
									data-v4tab={"task-filters"}
									title={"Opens web tab 15 · Task filters"}
									data-native-key="leads-teaas-28"
									onClick={(event) => ui.activate("leads-teaas-28", event)}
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
										data-native-key="leads-teaas-29"
									>
										<rect
											x={"3"}
											y={"3"}
											width={"18"}
											height={"18"}
											rx={"2"}
											data-native-key="leads-teaas-30"
										></rect>
										<path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-31"></path>
									</svg>
									{ui.text("leads-teaas-32", "Tasks")}
									<span
										className={ui.className("leads-teaas-33", "cnt")}
										data-v6cnt={"task-filters"}
										data-native-key="leads-teaas-33"
										onClick={(event) => ui.activate("leads-teaas-33", event)}
									>
										{ui.text("leads-teaas-34", "11")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-35", "nav-item active")}
									href={"#leads"}
									data-v4tab={"leads"}
									title={"Opens web tab 1 · Leads grid"}
									data-native-key="leads-teaas-35"
									onClick={(event) => ui.activate("leads-teaas-35", event)}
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
										data-native-key="leads-teaas-36"
									>
										<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="leads-teaas-37"></path>
									</svg>
									{ui.text("leads-teaas-38", "Leads")}
									<span
										className={ui.className("leads-teaas-39", "cnt")}
										data-v6cnt={"leads"}
										data-native-key="leads-teaas-39"
										onClick={(event) => ui.activate("leads-teaas-39", event)}
									>
										{ui.text("leads-teaas-40", "26")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-41", "nav-item")}
									href={"#vendors"}
									data-v4tab={"vendors"}
									title={"Opens web tab 4 · Vendors"}
									data-native-key="leads-teaas-41"
									onClick={(event) => ui.activate("leads-teaas-41", event)}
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
										data-native-key="leads-teaas-42"
									>
										<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="leads-teaas-43"></path>
										<circle cx={"7"} cy={"17"} r={"2"} data-native-key="leads-teaas-44"></circle>
										<circle cx={"17"} cy={"17"} r={"2"} data-native-key="leads-teaas-45"></circle>
									</svg>
									{ui.text("leads-teaas-46", "Vendors")}
									<span
										className={ui.className("leads-teaas-47", "cnt")}
										data-v6cnt={"vendors"}
										data-native-key="leads-teaas-47"
										onClick={(event) => ui.activate("leads-teaas-47", event)}
									>
										{ui.text("leads-teaas-48", "11")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-49", "nav-item")}
									href={"#inventory"}
									data-v4tab={"inventory"}
									title={"Opens web tab 24 · Inventory"}
									data-native-key="leads-teaas-49"
									onClick={(event) => ui.activate("leads-teaas-49", event)}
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
										data-native-key="leads-teaas-50"
									>
										<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="leads-teaas-51"></path>
										<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="leads-teaas-52"></path>
									</svg>
									{ui.text("leads-teaas-53", "Inventory ")}
									<span
										className={ui.className("leads-teaas-54", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-teaas-54"
									>
										{ui.text("leads-teaas-55", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-56", "nav-item")}
									href={"#people"}
									data-v4tab={"people"}
									title={"Opens web tab 23 · People"}
									data-native-key="leads-teaas-56"
									onClick={(event) => ui.activate("leads-teaas-56", event)}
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
										data-native-key="leads-teaas-57"
									>
										<circle cx={"9"} cy={"7"} r={"4"} data-native-key="leads-teaas-58"></circle>
										<path
											d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
											data-native-key="leads-teaas-59"
										></path>
									</svg>
									{ui.text("leads-teaas-60", "People ")}
									<span
										className={ui.className("leads-teaas-61", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-teaas-61"
									>
										{ui.text("leads-teaas-62", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-63", "nav-item")}
									href={"#leave-appeals"}
									data-v4tab={"leave-appeals"}
									title={"Opens web tab 18 · Leave appeals"}
									data-native-key="leads-teaas-63"
									onClick={(event) => ui.activate("leads-teaas-63", event)}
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
										data-native-key="leads-teaas-64"
									>
										<rect
											x={"3"}
											y={"5"}
											width={"18"}
											height={"16"}
											rx={"2"}
											data-native-key="leads-teaas-65"
										></rect>
										<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="leads-teaas-66"></path>
									</svg>
									{ui.text("leads-teaas-67", "Leave ")}
									<span
										className={ui.className("leads-teaas-68", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-teaas-68"
									>
										{ui.text("leads-teaas-69", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-70", "nav-item")}
									href={"#field-activity"}
									data-v4tab={"field-activity"}
									title={"Opens tab 13 · Field Activity"}
									data-native-key="leads-teaas-70"
									onClick={(event) => ui.activate("leads-teaas-70", event)}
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
										data-native-key="leads-teaas-71"
									>
										<circle cx={"12"} cy={"10"} r={"3"} data-native-key="leads-teaas-72"></circle>
										<path
											d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
											data-native-key="leads-teaas-73"
										></path>
									</svg>
									{ui.text("leads-teaas-74", "Field Activity")}
								</a>
								<a
									className={ui.className("leads-teaas-75", "nav-item")}
									href={"#announcements"}
									data-v4tab={"announcements"}
									title={"Opens web tab 19 · Announcements"}
									data-native-key="leads-teaas-75"
									onClick={(event) => ui.activate("leads-teaas-75", event)}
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
										data-native-key="leads-teaas-76"
									>
										<path
											d={
												"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
											}
											data-native-key="leads-teaas-77"
										></path>
									</svg>
									{ui.text("leads-teaas-78", "Announcements ")}
									<span
										className={ui.className("leads-teaas-79", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-teaas-79"
									>
										{ui.text("leads-teaas-80", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-81", "nav-item")}
									href={"#reports"}
									data-v4tab={"reports"}
									title={"Opens web tab 10 · Reports & analytics"}
									data-native-key="leads-teaas-81"
									onClick={(event) => ui.activate("leads-teaas-81", event)}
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
										data-native-key="leads-teaas-82"
									>
										<path d={"M3 3v18h18"} data-native-key="leads-teaas-83"></path>
										<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="leads-teaas-84"></rect>
										<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="leads-teaas-85"></rect>
										<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="leads-teaas-86"></rect>
									</svg>
									{ui.text("leads-teaas-87", "Reports")}
								</a>
							</div>
							{ui.text("leads-teaas-88", "\n    ")}
							<div className={ui.className("leads-teaas-89", "nav-group")} data-native-key="leads-teaas-89">
								<h6 data-native-key="leads-teaas-90">{ui.text("leads-teaas-91", "Admin")}</h6>
								<a
									className={ui.className("leads-teaas-92", "nav-item")}
									href={"#priority"}
									data-v4tab={"priority"}
									title={"Opens web tab 9 · Priority parameters"}
									data-native-key="leads-teaas-92"
									onClick={(event) => ui.activate("leads-teaas-92", event)}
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
										data-native-key="leads-teaas-93"
									>
										<path
											d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
											data-native-key="leads-teaas-94"
										></path>
									</svg>
									{ui.text("leads-teaas-95", "Priority parameters")}
								</a>
								<a
									className={ui.className("leads-teaas-96", "nav-item")}
									href={"#masters"}
									data-v4tab={"masters"}
									title={"Opens web tab 11 · Masters"}
									data-native-key="leads-teaas-96"
									onClick={(event) => ui.activate("leads-teaas-96", event)}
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
										data-native-key="leads-teaas-97"
									>
										<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="leads-teaas-98"></ellipse>
										<path
											d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
											data-native-key="leads-teaas-99"
										></path>
									</svg>
									{ui.text("leads-teaas-100", "Masters")}
									<span
										className={ui.className("leads-teaas-101", "cnt v10cnt")}
										title={"2 new items waiting for approval"}
										data-native-key="leads-teaas-101"
									>
										{ui.text("leads-teaas-102", "2")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-103", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:roles"}
									title={"Opens web tab 20 · Settings › Roles & permissions"}
									data-native-key="leads-teaas-103"
									onClick={(event) => ui.activate("leads-teaas-103", event)}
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
										data-native-key="leads-teaas-104"
									>
										<path
											d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
											data-native-key="leads-teaas-105"
										></path>
										<path d={"M9 12l2 2 4-4"} data-native-key="leads-teaas-106"></path>
									</svg>
									{ui.text("leads-teaas-107", "Users & permissions")}
								</a>
								<a
									className={ui.className("leads-teaas-108", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:offices"}
									title={"Opens web tab 20 · Settings › Offices"}
									data-native-key="leads-teaas-108"
									onClick={(event) => ui.activate("leads-teaas-108", event)}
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
										data-native-key="leads-teaas-109"
									>
										<path
											d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
											data-native-key="leads-teaas-110"
										></path>
									</svg>
									{ui.text("leads-teaas-111", "Offices")}
								</a>
								<a
									className={ui.className("leads-teaas-112", "nav-item")}
									href={"#system-activity"}
									data-v4tab={"system-activity"}
									title={"Opens web tab 14 · System Activity"}
									data-native-key="leads-teaas-112"
									onClick={(event) => ui.activate("leads-teaas-112", event)}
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
										data-native-key="leads-teaas-113"
									>
										<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="leads-teaas-114"></path>
									</svg>
									{ui.text("leads-teaas-115", "System activity ")}
									<span
										className={ui.className("leads-teaas-116", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-teaas-116"
									>
										{ui.text("leads-teaas-117", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-118", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:timings"}
									title={"Opens web tab 20 · Settings › Reporting timings"}
									data-native-key="leads-teaas-118"
									onClick={(event) => ui.activate("leads-teaas-118", event)}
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
										data-native-key="leads-teaas-119"
									>
										<circle cx={"12"} cy={"13"} r={"8"} data-native-key="leads-teaas-120"></circle>
										<path d={"M12 9v4l2 2M10 2h4"} data-native-key="leads-teaas-121"></path>
									</svg>
									{ui.text("leads-teaas-122", "Reporting timings ")}
									<span
										className={ui.className("leads-teaas-123", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-teaas-123"
									>
										{ui.text("leads-teaas-124", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-teaas-125", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:general"}
									title={"Opens web tab 20 · Settings › General"}
									data-native-key="leads-teaas-125"
									onClick={(event) => ui.activate("leads-teaas-125", event)}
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
										data-native-key="leads-teaas-126"
									>
										<circle cx={"12"} cy={"12"} r={"3"} data-native-key="leads-teaas-127"></circle>
										<path
											d={
												"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
											}
											data-native-key="leads-teaas-128"
										></path>
									</svg>
									{ui.text("leads-teaas-129", "Settings")}
								</a>
								<a
									className={ui.className("leads-teaas-130", "nav-item")}
									href={"#task-filters"}
									data-v4tab={"task-filters:trash"}
									title={"Opens web tab 15 · Admin › Trash"}
									data-native-key="leads-teaas-130"
									onClick={(event) => ui.activate("leads-teaas-130", event)}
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
										data-native-key="leads-teaas-131"
									>
										<path
											d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
											data-native-key="leads-teaas-132"
										></path>
									</svg>
									{ui.text("leads-teaas-133", "Trash ")}
									<span
										className={ui.className("leads-teaas-134", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-teaas-134"
									>
										{ui.text("leads-teaas-135", "new")}
									</span>
								</a>
							</div>
							{ui.text("leads-teaas-136", "\n  ")}
						</nav>
						{ui.text("leads-teaas-137", "\n  ")}
						<div
							className={ui.className("leads-teaas-138", "side-foot v5me")}
							role={"button"}
							tabIndex={"0"}
							aria-haspopup={"menu"}
							title={"Account · profile, help, sign out"}
							data-native-key="leads-teaas-138"
							onClick={(event) => ui.account(event)}
						>
							<div className={ui.className("leads-teaas-139", "avatar")} data-native-key="leads-teaas-139">
								{ui.identity("initials")}
							</div>
							<div data-native-key="leads-teaas-141">
								<div className={ui.className("leads-teaas-142", "ws-name")} data-native-key="leads-teaas-142">
									{ui.identity("name")}
								</div>
								<div className={ui.className("leads-teaas-144", "ws-meta")} data-native-key="leads-teaas-144">
									{ui.identity("meta")}
								</div>
							</div>
						</div>
						{ui.text("leads-teaas-146", "\n")}
					</aside>
					<div className={ui.className("leads-teaas-147", "app-main")} data-native-key="leads-teaas-147">
						<div className={ui.className("leads-teaas-148", "topbar")} data-native-key="leads-teaas-148">
							<div data-native-key="leads-teaas-149">
								<div className={ui.className("leads-teaas-150", "crumb")} data-native-key="leads-teaas-150">
									<a
										href={"#today"}
										className={ui.className("leads-teaas-151", "v7cl")}
										data-native-key="leads-teaas-151"
										onClick={(event) => ui.activate("leads-teaas-151", event)}
									>
										{ui.text("leads-teaas-152", "Workspace")}
									</a>
									{ui.text("leads-teaas-153", " ")}
									<i className={ui.className("leads-teaas-154", "v7cs")} data-native-key="leads-teaas-154">
										{ui.text("leads-teaas-155", "›")}
									</i>
									{ui.text("leads-teaas-156", " ")}
									<a
										href={"#leads"}
										className={ui.className("leads-teaas-157", "v7cl")}
										data-native-key="leads-teaas-157"
										onClick={(event) => ui.activate("leads-teaas-157", event)}
									>
										{ui.text("leads-teaas-158", "Leads")}
									</a>
									{ui.text("leads-teaas-159", " ")}
									<i className={ui.className("leads-teaas-160", "v7cs")} data-native-key="leads-teaas-160">
										{ui.text("leads-teaas-161", "›")}
									</i>
									{ui.text("leads-teaas-162", " ")}
									<b data-native-key="leads-teaas-163">{ui.text("leads-teaas-164", "SAAS / TEaaS")}</b>
								</div>
								<h1 data-native-key="leads-teaas-165">{ui.heading("leads-teaas-166", "Leads")}</h1>
							</div>
							<div
								className={ui.className("leads-teaas-167", "seg v12tabs")}
								style={{ marginLeft: "14px" }}
								data-native-key="leads-teaas-167"
							>
								<button
									type={"button"}
									data-seg={"ind"}
									className={ui.className("leads-teaas-168", "")}
									aria-pressed={"false"}
									data-native-key="leads-teaas-168"
									onClick={(event) => ui.activate("leads-teaas-168", event)}
								>
									{ui.text("leads-teaas-169", "Industrial")}
								</button>
								<button
									type={"button"}
									data-seg={"retail"}
									className={ui.className("leads-teaas-170", "")}
									aria-pressed={"false"}
									data-native-key="leads-teaas-170"
									onClick={(event) => ui.activate("leads-teaas-170", event)}
								>
									{ui.text("leads-teaas-171", "Retail Business")}
								</button>
								<button
									type={"button"}
									data-seg={"teaas"}
									aria-pressed={"true"}
									className={ui.className("leads-teaas-172", "on")}
									data-native-key="leads-teaas-172"
									onClick={(event) => ui.activate("leads-teaas-172", event)}
								>
									{ui.text("leads-teaas-173", "SAAS / TEaaS")}
								</button>
							</div>
							<span className={ui.className("leads-teaas-174", "mk")} data-native-key="leads-teaas-174">
								{ui.text("leads-teaas-175", "1")}
							</span>
							<div
								className={ui.className("leads-teaas-176", "cmdk")}
								role={"button"}
								tabIndex={"0"}
								title={"Search · ⌘K"}
								data-native-key="leads-teaas-176"
								onClick={(event) => ui.activate("leads-teaas-176", event)}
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
									data-native-key="leads-teaas-177"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="leads-teaas-178"></circle>
									<path d={"M20 20l-3.5-3.5"} data-native-key="leads-teaas-179"></path>
								</svg>
								{ui.text("leads-teaas-180", " Search leads, tasks, vendors… ")}
								<kbd data-native-key="leads-teaas-181">{ui.text("leads-teaas-182", "⌘K")}</kbd>
							</div>
						</div>
						{ui.text("leads-teaas-183", "\n")}
						<div className={ui.className("leads-teaas-184", "content")} data-native-key="leads-teaas-184">
							{ui.text("leads-teaas-185", "\n  ")}
							<div
								className={ui.className("leads-teaas-186", "kpis")}
								style={{ display: "none" }}
								data-native-key="leads-teaas-186"
							>
								{ui.text("leads-teaas-187", "\n    ")}
								<div className={ui.className("leads-teaas-188", "kpi")} data-native-key="leads-teaas-188">
									<div
										className={ui.className("leads-teaas-189", "v")}
										id={"kOpen"}
										data-native-key="leads-teaas-189"
									>
										{ui.text("leads-teaas-190", "26")}
									</div>
									<div className={ui.className("leads-teaas-191", "l")} data-native-key="leads-teaas-191">
										{ui.text("leads-teaas-192", "Open leads")}
									</div>
									<div className={ui.className("leads-teaas-193", "s")} data-native-key="leads-teaas-193">
										<span id={"kOpenS"} data-native-key="leads-teaas-194">
											{ui.text("leads-teaas-195", "29 total · 3 won")}
										</span>
										<span className={ui.className("leads-teaas-196", "mk")} data-native-key="leads-teaas-196">
											{ui.text("leads-teaas-197", "2")}
										</span>
									</div>
								</div>
								{ui.text("leads-teaas-198", "\n    ")}
								<div
									className={ui.className("leads-teaas-199", "kpi good")}
									data-native-key="leads-teaas-199"
								>
									<div
										className={ui.className("leads-teaas-200", "v")}
										id={"kHigh"}
										data-native-key="leads-teaas-200"
									>
										{ui.text("leads-teaas-201", "13")}
									</div>
									<div className={ui.className("leads-teaas-202", "l")} data-native-key="leads-teaas-202">
										{ui.text("leads-teaas-203", "High priority")}
									</div>
									<div
										className={ui.className("leads-teaas-204", "s")}
										id={"kHighS"}
										data-native-key="leads-teaas-204"
									>
										{ui.text("leads-teaas-205", "score ≥ 70 · 8 medium · 5 low")}
									</div>
								</div>
								{ui.text("leads-teaas-206", "\n    ")}
								<div
									className={ui.className("leads-teaas-207", "kpi alert v4-card")}
									data-v4tab={"lead-followups"}
									title={"Opens web tab 17 · Lead follow-ups"}
									data-native-key="leads-teaas-207"
									onClick={(event) => ui.activate("leads-teaas-207", event)}
								>
									<div
										className={ui.className("leads-teaas-208", "v")}
										id={"kDue"}
										data-native-key="leads-teaas-208"
									>
										{ui.text("leads-teaas-209", "9")}
									</div>
									<div className={ui.className("leads-teaas-210", "l")} data-native-key="leads-teaas-210">
										{ui.text("leads-teaas-211", "Follow-ups due")}
									</div>
									<div
										className={ui.className("leads-teaas-212", "s")}
										id={"kDueS"}
										data-native-key="leads-teaas-212"
									>
										{ui.text("leads-teaas-213", "6 overdue · 3 today")}
									</div>
									<span
										className={ui.className("leads-teaas-214", "v4-kl")}
										data-native-key="leads-teaas-214"
									>
										{ui.text("leads-teaas-215", "Follow-up reminders →")}
									</span>
								</div>
								{ui.text("leads-teaas-216", "\n    ")}
								<div className={ui.className("leads-teaas-217", "kpi")} data-native-key="leads-teaas-217">
									<div
										className={ui.className("leads-teaas-218", "v")}
										id={"kKg"}
										data-native-key="leads-teaas-218"
									>
										{ui.text("leads-teaas-219", "1,013 t")}
									</div>
									<div className={ui.className("leads-teaas-220", "l")} data-native-key="leads-teaas-220">
										{ui.text("leads-teaas-221", "Pipeline · LPG / month")}
									</div>
									<div
										className={ui.className("leads-teaas-222", "s")}
										id={"kKgS"}
										data-native-key="leads-teaas-222"
									>
										{ui.text("leads-teaas-223", "≈ 79 × 425 kg cylinders a day")}
									</div>
								</div>
								{ui.text("leads-teaas-224", "\n    ")}
								<div
									className={ui.className("leads-teaas-225", "kpi good")}
									data-native-key="leads-teaas-225"
								>
									<div
										className={ui.className("leads-teaas-226", "v")}
										id={"kSav"}
										data-native-key="leads-teaas-226"
									>
										{ui.text("leads-teaas-227", "₹3.14 Cr")}
									</div>
									<div className={ui.className("leads-teaas-228", "l")} data-native-key="leads-teaas-228">
										{ui.text("leads-teaas-229", "Customer savings / month")}
									</div>
									<div className={ui.className("leads-teaas-230", "s")} data-native-key="leads-teaas-230">
										{ui.text("leads-teaas-231", "open leads at Dec-2026 prices")}
									</div>
								</div>
								{ui.text("leads-teaas-232", "\n    ")}
								<div className={ui.className("leads-teaas-233", "kpi")} data-native-key="leads-teaas-233">
									<div
										className={ui.className("leads-teaas-234", "v")}
										id={"kWon"}
										data-native-key="leads-teaas-234"
									>
										{ui.text("leads-teaas-235", "290 t")}
									</div>
									<div className={ui.className("leads-teaas-236", "l")} data-native-key="leads-teaas-236">
										{ui.text("leads-teaas-237", "Won · LPG / month")}
									</div>
									<div
										className={ui.className("leads-teaas-238", "s")}
										id={"kWonS"}
										data-native-key="leads-teaas-238"
									>
										{ui.text("leads-teaas-239", "3 plants supplied")}
									</div>
								</div>
								{ui.text("leads-teaas-240", "\n  ")}
							</div>
							{ui.text("leads-teaas-241", "\n  ")}
							<div
								className={ui.className("leads-teaas-242", "toolbar")}
								style={{ flexWrap: "wrap", rowGap: "8px", display: "none" }}
								data-native-key="leads-teaas-242"
							>
								{ui.text("leads-teaas-243", "\n    ")}
								<div className={ui.className("leads-teaas-244", "grow")} data-native-key="leads-teaas-244">
									<input
										className={ui.className("leads-teaas-245", "input")}
										id={"ldQ"}
										placeholder={"Search company, city, state, contact, phone, notes…"}
										data-native-key="leads-teaas-245"
										value={ui.value("leads-teaas-245", "")}
										onChange={(event) => ui.change("leads-teaas-245", event.target.value, event)}
									/>
								</div>
								{ui.text("leads-teaas-246", "\n    ")}
								<select
									className={ui.className("leads-teaas-247", "select")}
									id={"ldState"}
									style={{ width: "150px" }}
									data-native-key="leads-teaas-247"
									value={ui.value("leads-teaas-247", "")}
									onChange={(event) => ui.change("leads-teaas-247", event.target.value, event)}
								>
									{ui.leadOptions("states", "All states")}
								</select>
								{ui.text("leads-teaas-260", "\n    ")}
								<select
									className={ui.className("leads-teaas-261", "select")}
									id={"ldOwner"}
									style={{ width: "210px" }}
									data-native-key="leads-teaas-261"
									value={ui.value("leads-teaas-261", "")}
									onChange={(event) => ui.change("leads-teaas-261", event.target.value, event)}
								>
									{ui.leadOptions("employees", "All employees")}
								</select>
								<span className={ui.className("leads-teaas-284", "mk")} data-native-key="leads-teaas-284">
									{ui.text("leads-teaas-285", "3")}
								</span>
								{ui.text("leads-teaas-286", "\n    ")}
								<select
									className={ui.className("leads-teaas-287", "select")}
									id={"ldStage"}
									style={{ width: "140px" }}
									data-native-key="leads-teaas-287"
									value={ui.value("leads-teaas-287", "")}
									onChange={(event) => ui.change("leads-teaas-287", event.target.value, event)}
								>
									{ui.leadOptions("lead-stages", "All stages")}
								</select>
								{ui.text("leads-teaas-308", "\n    ")}
								<select
									className={ui.className("leads-teaas-309", "select")}
									id={"ldFuel"}
									style={{ width: "130px" }}
									data-native-key="leads-teaas-309"
									value={ui.value("leads-teaas-309", "")}
									onChange={(event) => ui.change("leads-teaas-309", event.target.value, event)}
								>
									{ui.leadOptions("fuels", "All fuels")}
								</select>
								{ui.text("leads-teaas-366", "\n    ")}
								<select
									className={ui.className("leads-teaas-367", "select")}
									id={"ldPlant"}
									style={{ width: "150px" }}
									data-native-key="leads-teaas-367"
									value={ui.value("leads-teaas-367", "")}
									onChange={(event) => ui.change("leads-teaas-367", event.target.value, event)}
								>
									{ui.leadOptions("plant-types", "All plant types")}
								</select>
								{ui.text("leads-teaas-490", "\n    ")}
								<select
									className={ui.className("leads-teaas-491", "select")}
									id={"ldPrio"}
									style={{ width: "130px" }}
									data-native-key="leads-teaas-491"
									value={ui.value("leads-teaas-491", "")}
									onChange={(event) => ui.change("leads-teaas-491", event.target.value, event)}
								>
									<option data-native-key="leads-teaas-492">
										{ui.text("leads-teaas-493", "All priorities")}
									</option>
									{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
								</select>
								{ui.text("leads-teaas-502", "\n  ")}
							</div>
							{ui.text("leads-teaas-503", "\n  ")}
							<div
								className={ui.className("leads-teaas-504", "toolbar")}
								style={{ marginTop: "-4px", display: "none" }}
								data-native-key="leads-teaas-504"
							>
								{ui.text("leads-teaas-505", "\n    ")}
								<span
									className={ui.className("leads-teaas-506", `chip${ui.leadScopeActive("mine") ? " on" : ""}`)}
									id={"ldMineChip"}
									style={{ cursor: "pointer" }}
									data-native-key="leads-teaas-506"
									onClick={(event) => { event.preventDefault(); ui.toggleLeadScope("mine") }}
								>
									{ui.text("leads-teaas-507", "My leads")}
								</span>
								{ui.text("leads-teaas-508", "\n    ")}
								<span
									className={ui.className("leads-teaas-509", `chip${ui.leadScopeActive("due") ? " on" : ""}`)}
									id={"ldDueChip"}
									style={{ cursor: "pointer" }}
									data-native-key="leads-teaas-509"
									onClick={(event) => { event.preventDefault(); ui.toggleLeadScope("due") }}
								>
									{ui.text("leads-teaas-510", "Follow-ups due ")}
									<span className={ui.className("leads-teaas-511", "cnt")} data-native-key="leads-teaas-511">
										{ui.text("leads-teaas-512", "9")}
									</span>
								</span>
								{ui.text("leads-teaas-513", "\n    ")}
								<span
									className={ui.className("leads-teaas-514", `chip${ui.leadScopeActive("open") ? " on" : ""}`)}
									id={"ldOpenChip"}
									style={{ cursor: "pointer" }}
									data-native-key="leads-teaas-514"
									onClick={(event) => { event.preventDefault(); ui.toggleLeadScope("open") }}
								>
									{ui.text("leads-teaas-515", "Open only")}
								</span>
								{ui.text("leads-teaas-516", "\n    ")}
								<a
									href={"#"}
									id={"ldClear"}
									hidden={true}
									style={{ fontSize: "12px", fontWeight: "600", color: "var(--primary)" }}
									data-native-key="leads-teaas-517"
									onClick={(event) => ui.activate("leads-teaas-517", event)}
								>
									{ui.text("leads-teaas-518", "Clear filters")}
								</a>
								{ui.text("leads-teaas-519", "\n    ")}
								<span
									id={"ldScope"}
									style={{ fontSize: "12px", color: "var(--muted)" }}
									data-native-key="leads-teaas-520"
								></span>
								{ui.text("leads-teaas-521", "\n    ")}
								<span style={{ flex: "1" }} data-native-key="leads-teaas-522"></span>
								{ui.text("leads-teaas-523", "\n    ")}
								<span
									className={ui.className("leads-teaas-524", "count")}
									id={"ldCount"}
									data-native-key="leads-teaas-524"
								>
									{ui.text("leads-teaas-525", "29 of 29")}
								</span>
								{ui.text("leads-teaas-526", "\n    ")}
								<button
									className={ui.className("leads-teaas-527", "btn")}
									type={"button"}
									data-native-key="leads-teaas-527"
									onClick={(event) => ui.activate("leads-teaas-527", event)}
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
										data-native-key="leads-teaas-528"
									>
										<path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="leads-teaas-529"></path>
									</svg>
									{ui.text("leads-teaas-530", " Import")}
								</button>
								{ui.text("leads-teaas-531", "\n    ")}
								<button
									className={ui.className("leads-teaas-532", "btn")}
									type={"button"}
									data-native-key="leads-teaas-532"
									onClick={(event) => ui.activate("leads-teaas-532", event)}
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
										data-native-key="leads-teaas-533"
									>
										<path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="leads-teaas-534"></path>
									</svg>
									{ui.text("leads-teaas-535", " Download ")}
									<span
										className={ui.className("leads-teaas-536", "muted")}
										data-native-key="leads-teaas-536"
									>
										{ui.text("leads-teaas-537", "CSV · Excel")}
									</span>
								</button>
								<span className={ui.className("leads-teaas-538", "mk")} data-native-key="leads-teaas-538">
									{ui.text("leads-teaas-539", "9")}
								</span>
								{ui.text("leads-teaas-540", "\n    ")}
								<button
									className={ui.className("leads-teaas-541", "btn primary")}
									type={"button"}
									data-native-key="leads-teaas-541"
									onClick={(event) => ui.activate("leads-teaas-541", event)}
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
										data-native-key="leads-teaas-542"
									>
										<path d={"M12 5v14M5 12h14"} data-native-key="leads-teaas-543"></path>
									</svg>
									{ui.text("leads-teaas-544", " New lead")}
								</button>
								{ui.text("leads-teaas-545", "\n  ")}
							</div>
							{ui.text("leads-teaas-546", "\n  ")}
							<div
								className={ui.className("leads-teaas-547", "v12note")}
								style={{ display: "none" }}
								data-native-key="leads-teaas-547"
							>
								{ui.text("leads-teaas-548", "Sorted by ")}
								<b data-native-key="leads-teaas-549">{ui.text("leads-teaas-550", "Score")}</b>
								{ui.text(
									"leads-teaas-551",
									", high to low. Click any column heading to sort; click again to reverse.",
								)}
							</div>
							<div
								className={ui.className("leads-teaas-552", "tablewrap")}
								style={{ display: "none" }}
								data-native-key="leads-teaas-552"
							>
								<table data-native-key="leads-teaas-553">
									<thead data-native-key="leads-teaas-555">
										<tr
											data-native-key="leads-teaas-556"
											onClick={(event) => ui.activate("leads-teaas-556", event)}
										>
											<th
												className={ui.className("leads-teaas-557", "sno")}
												data-native-key="leads-teaas-557"
												onClick={(event) => ui.activate("leads-teaas-557", event)}
											>
												{ui.text("leads-teaas-558", "S.No")}
											</th>
											{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
											<th
												aria-sort={"none"}
												data-native-key="leads-teaas-619"
												onClick={(event) => ui.activate("leads-teaas-619", event)}
											></th>
										</tr>
									</thead>
									<tbody id={"ldBody"} data-native-key="leads-teaas-621">
										{ui.rows(
											"leads-teaas-621",
											<>
												{ui.visible("leads-teaas-622") && (
													<tr
														className={ui.className("leads-teaas-622", " ")}
														data-lid={"L-0412"}
														data-state={"Telangana"}
														data-owner={"Sneha Verma"}
														data-stage={"Negotiation"}
														data-fuel={"Light diesel oil (LDO)"}
														data-plant={"Asphalt / hot mix plants"}
														data-prio={"High"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"183600"}
														data-sav={"8031204"}
														data-won={"0"}
														data-text={
															"k2 infragen ltd bhongir telangana d k raju 98xxx xxxxx site survey done; gas-bank layout confirmed; ldo-only burner to be replaced. 7-year tesa pending. l-0412 sneha verma asphalt / hot mix plants"
														}
														data-lead-id={"L-0412"}
														data-native-key="leads-teaas-622"
														onClick={(event) => ui.activate("leads-teaas-622", event)}
													>
														<td
															className={ui.className("leads-teaas-623", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-623"
														></td>
														<td data-native-key="leads-teaas-624">
															<span
																className={ui.className("leads-teaas-625", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-625"
																onClick={(event) => ui.activate("leads-teaas-625", event)}
															>
																{ui.text("leads-teaas-626", "K2 Infragen Ltd")}
															</span>
															<span
																className={ui.className("leads-teaas-627", "sub")}
																data-native-key="leads-teaas-627"
															>
																{ui.text(
																	"leads-teaas-628",
																	"Dryer drum burner · 160 TPH batch mix (Ammann) · ",
																)}
																<span
																	className={ui.className("leads-teaas-629", "mono")}
																	data-native-key="leads-teaas-629"
																>
																	{ui.text("leads-teaas-630", "L-0412")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-631">
															{ui.text("leads-teaas-632", "Bhongir")}
															<span
																className={ui.className("leads-teaas-633", "sub")}
																data-native-key="leads-teaas-633"
															>
																{ui.text("leads-teaas-634", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-635">
															{ui.text("leads-teaas-636", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-teaas-637">
															{ui.text("leads-teaas-638", "D K Raju")}
															<span
																className={ui.className("leads-teaas-639", "sub")}
																data-native-key="leads-teaas-639"
															>
																{ui.text("leads-teaas-640", "Senior Vice President")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-teaas-641">
																<a
																	className={ui.className("leads-teaas-642", "ico")}
																	href={"tel:+919000020412"}
																	title={"Call +91 90000 20412"}
																	data-native-key="leads-teaas-642"
																	onClick={(event) => ui.activate("leads-teaas-642", event)}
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
																		data-native-key="leads-teaas-643"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-teaas-644"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-645", "ico wa")}
																	href={
																		"https://wa.me/919000020412?text=Hello%20D%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20K2%20Infragen%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20412"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-teaas-645"
																	onClick={(event) => ui.activate("leads-teaas-645", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-teaas-646"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-teaas-647"
																		></path>
																	</svg>
																</a>
																<span
																	className={ui.className("leads-teaas-648", "mk")}
																	data-native-key="leads-teaas-648"
																>
																	{ui.text("leads-teaas-649", "7")}
																</span>
															</div>
														</td>
														{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-666", "r num")}
															data-native-key="leads-teaas-666"
														>
															<b data-native-key="leads-teaas-667">{ui.text("leads-teaas-668", "95")}</b>
															<span
																className={ui.className("leads-teaas-669", "scorebar")}
																data-native-key="leads-teaas-669"
															>
																<i style={{ width: "95%" }} data-native-key="leads-teaas-670"></i>
															</span>
															<br data-native-key="leads-teaas-671" />
															<span
																className={ui.className("leads-teaas-672", "pill hot")}
																data-native-key="leads-teaas-672"
															>
																{ui.text("leads-teaas-673", "High")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-674", "nowrap")}
															data-native-key="leads-teaas-674"
														>
															<span
																className={ui.className("leads-teaas-675", "pill stage")}
																data-native-key="leads-teaas-675"
															>
																{ui.text("leads-teaas-676", "Negotiation")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-677", "nowrap ")}
															data-native-key="leads-teaas-677"
														>
															{ui.text("leads-teaas-678", "04-Dec-2026")}
														</td>
														<td data-native-key="leads-teaas-679">
															{ui.text("leads-teaas-680", "Sneha Verma")}
															<span
																className={ui.className("leads-teaas-681", "sub")}
																data-native-key="leads-teaas-681"
															>
																{ui.text("leads-teaas-682", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-683">
															<div
																className={ui.className("leads-teaas-684", "menu")}
																data-native-key="leads-teaas-684"
															>
																<span
																	className={ui.className("leads-teaas-685", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-685"
																	onClick={(event) => ui.activate("leads-teaas-685", event)}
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
																		data-native-key="leads-teaas-686"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-687"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-688"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-689"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-690") && (
													<tr
														className={ui.className("leads-teaas-690", " ")}
														data-lid={"L-0398"}
														data-state={"Telangana"}
														data-owner={"Sneha Verma"}
														data-stage={"Proposal Sent"}
														data-fuel={"Light diesel oil (LDO)"}
														data-plant={"Asphalt / hot mix plants"}
														data-prio={"High"}
														data-open={"1"}
														data-due={"1"}
														data-over={"1"}
														data-today={"0"}
														data-kg={"142800"}
														data-sav={"6246492"}
														data-won={"0"}
														data-text={
															"knr constructions ltd hyderabad telangana a. sridhar reddy 98xxx xxxxx proposal ce/knr/lpg/2026-02 sent 22-nov. l-0398 sneha verma asphalt / hot mix plants"
														}
														data-lead-id={"L-0398"}
														data-native-key="leads-teaas-690"
														onClick={(event) => ui.activate("leads-teaas-690", event)}
													>
														<td
															className={ui.className("leads-teaas-691", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-691"
														></td>
														<td data-native-key="leads-teaas-692">
															<span
																className={ui.className("leads-teaas-693", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-693"
																onClick={(event) => ui.activate("leads-teaas-693", event)}
															>
																{ui.text("leads-teaas-694", "KNR Constructions Ltd")}
															</span>
															<span
																className={ui.className("leads-teaas-695", "sub")}
																data-native-key="leads-teaas-695"
															>
																{ui.text(
																	"leads-teaas-696",
																	"Dryer drum burner · 160 TPH batch mix (Ammann) · ",
																)}
																<span
																	className={ui.className("leads-teaas-697", "mono")}
																	data-native-key="leads-teaas-697"
																>
																	{ui.text("leads-teaas-698", "L-0398")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-699">
															{ui.text("leads-teaas-700", "Hyderabad")}
															<span
																className={ui.className("leads-teaas-701", "sub")}
																data-native-key="leads-teaas-701"
															>
																{ui.text("leads-teaas-702", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-703">
															{ui.text("leads-teaas-704", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-teaas-705">
															{ui.text("leads-teaas-706", "A. Sridhar Reddy")}
															<span
																className={ui.className("leads-teaas-707", "sub")}
																data-native-key="leads-teaas-707"
															>
																{ui.text("leads-teaas-708", "DGM – Mechanical")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-teaas-709">
																<a
																	className={ui.className("leads-teaas-710", "ico")}
																	href={"tel:+919000020398"}
																	title={"Call +91 90000 20398"}
																	data-native-key="leads-teaas-710"
																	onClick={(event) => ui.activate("leads-teaas-710", event)}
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
																		data-native-key="leads-teaas-711"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-teaas-712"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-713", "ico wa")}
																	href={
																		"https://wa.me/919000020398?text=Hello%20A.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20KNR%20Constructions%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20398"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-teaas-713"
																	onClick={(event) => ui.activate("leads-teaas-713", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-teaas-714"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-teaas-715"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-732", "r num")}
															data-native-key="leads-teaas-732"
														>
															<b data-native-key="leads-teaas-733">{ui.text("leads-teaas-734", "86")}</b>
															<span
																className={ui.className("leads-teaas-735", "scorebar")}
																data-native-key="leads-teaas-735"
															>
																<i style={{ width: "86%" }} data-native-key="leads-teaas-736"></i>
															</span>
															<br data-native-key="leads-teaas-737" />
															<span
																className={ui.className("leads-teaas-738", "pill hot")}
																data-native-key="leads-teaas-738"
															>
																{ui.text("leads-teaas-739", "High")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-740", "nowrap")}
															data-native-key="leads-teaas-740"
														>
															<span
																className={ui.className("leads-teaas-741", "pill stage")}
																data-native-key="leads-teaas-741"
															>
																{ui.text("leads-teaas-742", "Proposal Sent")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-743", "nowrap due-over")}
															data-native-key="leads-teaas-743"
														>
															{ui.text("leads-teaas-744", "02-Dec-2026")}
															<span
																className={ui.className("leads-teaas-745", "sub")}
																data-native-key="leads-teaas-745"
															>
																{ui.text("leads-teaas-746", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-teaas-747">
															{ui.text("leads-teaas-748", "Sneha Verma")}
															<span
																className={ui.className("leads-teaas-749", "sub")}
																data-native-key="leads-teaas-749"
															>
																{ui.text("leads-teaas-750", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-751">
															<div
																className={ui.className("leads-teaas-752", "menu")}
																data-native-key="leads-teaas-752"
															>
																<span
																	className={ui.className("leads-teaas-753", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-753"
																	onClick={(event) => ui.activate("leads-teaas-753", event)}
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
																		data-native-key="leads-teaas-754"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-755"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-756"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-757"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-teaas-758", "dropdown")}
																	hidden={true}
																	data-native-key="leads-teaas-758"
																>
																	<div data-native-key="leads-teaas-759">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-760"
																		>
																			<path
																				d={"M4 20h4l10-10-4-4L4 16z"}
																				data-native-key="leads-teaas-761"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-762", " Edit lead")}
																	</div>
																	<div data-native-key="leads-teaas-763">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-764"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-teaas-765"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-766"></path>
																		</svg>
																		{ui.text("leads-teaas-767", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-teaas-768", "pb-gen")}
																		data-native-key="leads-teaas-768"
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
																			data-native-key="leads-teaas-769"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-770"></path>
																			<path
																				d={"M14 2v6h6M9 13h6M9 17h6"}
																				data-native-key="leads-teaas-771"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-772", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-teaas-773">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-774"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-teaas-775"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-776", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-teaas-777" />
																	<div
																		className={ui.className("leads-teaas-778", "danger")}
																		data-native-key="leads-teaas-778"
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
																			data-native-key="leads-teaas-779"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-teaas-780"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-781", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-teaas-782", "mk")}
																	data-native-key="leads-teaas-782"
																>
																	{ui.text("leads-teaas-783", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-784") && (
													<tr
														className={ui.className("leads-teaas-784", " ")}
														data-lid={"L-0522"}
														data-state={"Andhra Pradesh"}
														data-owner={"Naveen Kumar S"}
														data-stage={"Proposal Sent"}
														data-fuel={"Light diesel oil (LDO)"}
														data-plant={"Asphalt / hot mix plants"}
														data-prio={"High"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"122400"}
														data-sav={"5354136"}
														data-won={"0"}
														data-text={
															"vizag hot mix infra pvt ltd visakhapatnam andhra pradesh k. ramana 98xxx xxxxx proposal ce/vzg/lpg/2026-03 sent 29-nov. l-0522 naveen kumar s asphalt / hot mix plants"
														}
														data-lead-id={"L-0522"}
														data-native-key="leads-teaas-784"
														onClick={(event) => ui.activate("leads-teaas-784", event)}
													>
														<td
															className={ui.className("leads-teaas-785", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-785"
														></td>
														<td data-native-key="leads-teaas-786">
															<span
																className={ui.className("leads-teaas-787", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-787"
																onClick={(event) => ui.activate("leads-teaas-787", event)}
															>
																{ui.text("leads-teaas-788", "Vizag Hot Mix Infra Pvt Ltd")}
															</span>
															<span
																className={ui.className("leads-teaas-789", "sub")}
																data-native-key="leads-teaas-789"
															>
																{ui.text("leads-teaas-790", "Dryer drum burner · 120 TPH drum mix · ")}
																<span
																	className={ui.className("leads-teaas-791", "mono")}
																	data-native-key="leads-teaas-791"
																>
																	{ui.text("leads-teaas-792", "L-0522")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-793">
															{ui.text("leads-teaas-794", "Visakhapatnam")}
															<span
																className={ui.className("leads-teaas-795", "sub")}
																data-native-key="leads-teaas-795"
															>
																{ui.text("leads-teaas-796", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-teaas-797">
															{ui.text("leads-teaas-798", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-teaas-799">
															{ui.text("leads-teaas-800", "K. Ramana")}
															<span
																className={ui.className("leads-teaas-801", "sub")}
																data-native-key="leads-teaas-801"
															>
																{ui.text("leads-teaas-802", "Plant Manager")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-teaas-803">
																<a
																	className={ui.className("leads-teaas-804", "ico")}
																	href={"tel:+919000020522"}
																	title={"Call +91 90000 20522"}
																	data-native-key="leads-teaas-804"
																	onClick={(event) => ui.activate("leads-teaas-804", event)}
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
																		data-native-key="leads-teaas-805"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-teaas-806"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-807", "ico wa")}
																	href={
																		"https://wa.me/919000020522?text=Hello%20K.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Vizag%20Hot%20Mix%20Infra%20Pvt%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20522"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-teaas-807"
																	onClick={(event) => ui.activate("leads-teaas-807", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-teaas-808"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-teaas-809"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-826", "r num")}
															data-native-key="leads-teaas-826"
														>
															<b data-native-key="leads-teaas-827">{ui.text("leads-teaas-828", "86")}</b>
															<span
																className={ui.className("leads-teaas-829", "scorebar")}
																data-native-key="leads-teaas-829"
															>
																<i style={{ width: "86%" }} data-native-key="leads-teaas-830"></i>
															</span>
															<br data-native-key="leads-teaas-831" />
															<span
																className={ui.className("leads-teaas-832", "pill hot")}
																data-native-key="leads-teaas-832"
															>
																{ui.text("leads-teaas-833", "High")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-834", "nowrap")}
															data-native-key="leads-teaas-834"
														>
															<span
																className={ui.className("leads-teaas-835", "pill stage")}
																data-native-key="leads-teaas-835"
															>
																{ui.text("leads-teaas-836", "Proposal Sent")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-837", "nowrap ")}
															data-native-key="leads-teaas-837"
														>
															{ui.text("leads-teaas-838", "06-Dec-2026")}
														</td>
														<td data-native-key="leads-teaas-839">
															{ui.text("leads-teaas-840", "Naveen Kumar S")}
															<span
																className={ui.className("leads-teaas-841", "sub")}
																data-native-key="leads-teaas-841"
															>
																{ui.text("leads-teaas-842", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-teaas-843">
															<div
																className={ui.className("leads-teaas-844", "menu")}
																data-native-key="leads-teaas-844"
															>
																<span
																	className={ui.className("leads-teaas-845", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-845"
																	onClick={(event) => ui.activate("leads-teaas-845", event)}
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
																		data-native-key="leads-teaas-846"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-847"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-848"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-849"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-850") && (
													<tr
														className={ui.className("leads-teaas-850", " ")}
														data-lid={"L-0421"}
														data-state={"Telangana"}
														data-owner={"Sneha Verma"}
														data-stage={"Proposal Sent"}
														data-fuel={"Tyre pyrolysis oil (sold as LDO) ₹58/L own price"}
														data-plant={"Asphalt / hot mix plants"}
														data-prio={"High"}
														data-open={"1"}
														data-due={"1"}
														data-over={"0"}
														data-today={"1"}
														data-kg={"75000"}
														data-sav={"322290"}
														data-won={"0"}
														data-text={
															"slmi infra projects pvt ltd nalgonda telangana venu komuravelli 98xxx xxxxx proposal ce/slmi/lpg/2026-01 sent 28-nov; tyre oil at ₹58/l. l-0421 sneha verma asphalt / hot mix plants"
														}
														data-lead-id={"L-0421"}
														data-native-key="leads-teaas-850"
														onClick={(event) => ui.activate("leads-teaas-850", event)}
													>
														<td
															className={ui.className("leads-teaas-851", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-851"
														></td>
														<td data-native-key="leads-teaas-852">
															<span
																className={ui.className("leads-teaas-853", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-853"
																onClick={(event) => ui.activate("leads-teaas-853", event)}
															>
																{ui.text("leads-teaas-854", "SLMI Infra Projects Pvt Ltd")}
															</span>
															<span
																className={ui.className("leads-teaas-855", "sub")}
																data-native-key="leads-teaas-855"
															>
																{ui.text("leads-teaas-856", "Dryer drum burner · 160 TPH batch mix · ")}
																<span
																	className={ui.className("leads-teaas-857", "mono")}
																	data-native-key="leads-teaas-857"
																>
																	{ui.text("leads-teaas-858", "L-0421")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-859">
															{ui.text("leads-teaas-860", "Nalgonda")}
															<span
																className={ui.className("leads-teaas-861", "sub")}
																data-native-key="leads-teaas-861"
															>
																{ui.text("leads-teaas-862", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-863">
															{ui.text("leads-teaas-864", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-teaas-865">
															{ui.text("leads-teaas-866", "Venu Komuravelli")}
															<span
																className={ui.className("leads-teaas-867", "sub")}
																data-native-key="leads-teaas-867"
															>
																{ui.text("leads-teaas-868", "Project Coordinator")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-teaas-869">
																<a
																	className={ui.className("leads-teaas-870", "ico")}
																	href={"tel:+919000020421"}
																	title={"Call +91 90000 20421"}
																	data-native-key="leads-teaas-870"
																	onClick={(event) => ui.activate("leads-teaas-870", event)}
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
																		data-native-key="leads-teaas-871"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-teaas-872"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-873", "ico wa")}
																	href={
																		"https://wa.me/919000020421?text=Hello%20Venu%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20SLMI%20Infra%20Projects%20Pvt%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20421"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-teaas-873"
																	onClick={(event) => ui.activate("leads-teaas-873", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-teaas-874"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-teaas-875"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td
															className={ui.className("leads-teaas-876", "nowrap")}
															data-native-key="leads-teaas-876"
														>
															{ui.text("leads-teaas-877", "Tyre pyrolysis oil (sold as LDO)")}
															<span
																className={ui.className("leads-teaas-878", "sub")}
																data-native-key="leads-teaas-878"
															>
																{ui.text("leads-teaas-879", "₹58/L own price")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-880", "r num")}
															data-native-key="leads-teaas-880"
														>
															{ui.text("leads-teaas-881", "1,50,000")}
															<span
																className={ui.className("leads-teaas-882", "sub")}
																data-native-key="leads-teaas-882"
															>
																{ui.text("leads-teaas-883", "625 L/hr")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-884", "r num")}
															data-native-key="leads-teaas-884"
														>
															{ui.text("leads-teaas-885", "8")}
														</td>
														<td
															className={ui.className("leads-teaas-886", "r num")}
															data-native-key="leads-teaas-886"
														>
															{ui.text("leads-teaas-887", "75,000")}
															<span
																className={ui.className("leads-teaas-888", "sub")}
																data-native-key="leads-teaas-888"
															>
																{ui.text("leads-teaas-889", "313 kg/hr")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-890", "r num")}
															data-native-key="leads-teaas-890"
														>
															{ui.text("leads-teaas-891", "₹3,22,290")}
															<span
																className={ui.className("leads-teaas-892", "sub")}
																data-native-key="leads-teaas-892"
															>
																{ui.text("leads-teaas-893", "₹1,343/hr · 3.4%")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-894", "r num")}
															data-native-key="leads-teaas-894"
														>
															<b data-native-key="leads-teaas-895">{ui.text("leads-teaas-896", "85")}</b>
															<span
																className={ui.className("leads-teaas-897", "scorebar")}
																data-native-key="leads-teaas-897"
															>
																<i style={{ width: "85%" }} data-native-key="leads-teaas-898"></i>
															</span>
															<br data-native-key="leads-teaas-899" />
															<span
																className={ui.className("leads-teaas-900", "pill hot")}
																data-native-key="leads-teaas-900"
															>
																{ui.text("leads-teaas-901", "High")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-902", "nowrap")}
															data-native-key="leads-teaas-902"
														>
															<span
																className={ui.className("leads-teaas-903", "pill stage")}
																data-native-key="leads-teaas-903"
															>
																{ui.text("leads-teaas-904", "Proposal Sent")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-905", "nowrap due-today")}
															data-native-key="leads-teaas-905"
														>
															{ui.text("leads-teaas-906", "03-Dec-2026")}
															<span
																className={ui.className("leads-teaas-907", "sub")}
																data-native-key="leads-teaas-907"
															>
																{ui.text("leads-teaas-908", "today")}
															</span>
														</td>
														<td data-native-key="leads-teaas-909">
															{ui.text("leads-teaas-910", "Sneha Verma")}
															<span
																className={ui.className("leads-teaas-911", "sub")}
																data-native-key="leads-teaas-911"
															>
																{ui.text("leads-teaas-912", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-913">
															<div
																className={ui.className("leads-teaas-914", "menu")}
																data-native-key="leads-teaas-914"
															>
																<span
																	className={ui.className("leads-teaas-915", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-915"
																	onClick={(event) => ui.activate("leads-teaas-915", event)}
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
																		data-native-key="leads-teaas-916"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-917"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-918"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-919"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
												{ui.visible("leads-teaas-1942") && (
													<tr
														className={ui.className("leads-teaas-1942", " ")}
														data-lid={"L-0190"}
														data-state={"Telangana"}
														data-owner={"Anil"}
														data-stage={"Proposal Sent"}
														data-fuel={"Indian coal (G-grade)"}
														data-plant={"Agro processing (rice, spices, tea, seeds)"}
														data-prio={"Medium"}
														data-open={"1"}
														data-due={"1"}
														data-over={"1"}
														data-today={"0"}
														data-kg={"0"}
														data-sav={"0"}
														data-won={"0"}
														data-text={
															"annapurna rice mills medchal telangana gopal 98xxx xxxxx burner trial on dryer 2 done; very price-sensitive owner. l-0190 anil agro processing (rice, spices, tea, seeds)"
														}
														data-lead-id={"L-0190"}
														data-native-key="leads-teaas-1942"
														onClick={(event) => ui.activate("leads-teaas-1942", event)}
													>
														<td
															className={ui.className("leads-teaas-1943", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-1943"
														></td>
														<td data-native-key="leads-teaas-1944">
															<span
																className={ui.className("leads-teaas-1945", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-1945"
																onClick={(event) => ui.activate("leads-teaas-1945", event)}
															>
																{ui.text("leads-teaas-1946", "Annapurna Rice Mills")}
															</span>
															<span
																className={ui.className("leads-teaas-1947", "sub")}
																data-native-key="leads-teaas-1947"
															>
																{ui.text("leads-teaas-1948", "Paddy dryer · parboiling boiler · ")}
																<span
																	className={ui.className("leads-teaas-1949", "mono")}
																	data-native-key="leads-teaas-1949"
																>
																	{ui.text("leads-teaas-1950", "L-0190")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-1951">
															{ui.text("leads-teaas-1952", "Medchal")}
															<span
																className={ui.className("leads-teaas-1953", "sub")}
																data-native-key="leads-teaas-1953"
															>
																{ui.text("leads-teaas-1954", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-1955">
															{ui.text("leads-teaas-1956", "Agro processing (rice, spices, tea, seeds)")}
														</td>
														<td data-native-key="leads-teaas-1957">
															{ui.text("leads-teaas-1958", "Gopal")}
															<span
																className={ui.className("leads-teaas-1959", "sub")}
																data-native-key="leads-teaas-1959"
															>
																{ui.text("leads-teaas-1960", "Owner")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1961">
																<a
																	className={ui.className("leads-teaas-1962", "ico")}
																	href={"tel:+919000020190"}
																	title={"Call +91 90000 20190"}
																	data-native-key="leads-teaas-1962"
																	onClick={(event) => ui.activate("leads-teaas-1962", event)}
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
																		data-native-key="leads-teaas-1963"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-teaas-1964"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-1965", "ico wa")}
																	href={
																		"https://wa.me/919000020190?text=Hello%20Gopal%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Annapurna%20Rice%20Mills."
																	}
																	title={"WhatsApp +91 90000 20190"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-teaas-1965"
																	onClick={(event) => ui.activate("leads-teaas-1965", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-teaas-1966"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-teaas-1967"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-1980", "r num")}
															data-native-key="leads-teaas-1980"
														>
															<b data-native-key="leads-teaas-1981">{ui.text("leads-teaas-1982", "58")}</b>
															<span
																className={ui.className("leads-teaas-1983", "scorebar")}
																data-native-key="leads-teaas-1983"
															>
																<i style={{ width: "58%" }} data-native-key="leads-teaas-1984"></i>
															</span>
															<br data-native-key="leads-teaas-1985" />
															<span
																className={ui.className("leads-teaas-1986", "pill warm")}
																data-native-key="leads-teaas-1986"
															>
																{ui.text("leads-teaas-1987", "Medium")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-1988", "nowrap")}
															data-native-key="leads-teaas-1988"
														>
															<span
																className={ui.className("leads-teaas-1989", "pill stage")}
																data-native-key="leads-teaas-1989"
															>
																{ui.text("leads-teaas-1990", "Proposal Sent")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-1991", "nowrap due-over")}
															data-native-key="leads-teaas-1991"
														>
															{ui.text("leads-teaas-1992", "02-Dec-2026")}
															<span
																className={ui.className("leads-teaas-1993", "sub")}
																data-native-key="leads-teaas-1993"
															>
																{ui.text("leads-teaas-1994", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-teaas-1995">
															{ui.text("leads-teaas-1996", "Anil")}
															<span
																className={ui.className("leads-teaas-1997", "sub")}
																data-native-key="leads-teaas-1997"
															>
																{ui.text("leads-teaas-1998", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-1999">
															<div
																className={ui.className("leads-teaas-2000", "menu")}
																data-native-key="leads-teaas-2000"
															>
																<span
																	className={ui.className("leads-teaas-2001", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2001"
																	onClick={(event) => ui.activate("leads-teaas-2001", event)}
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
																		data-native-key="leads-teaas-2002"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2003"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2004"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2005"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-teaas-2006", "dropdown")}
																	hidden={true}
																	data-native-key="leads-teaas-2006"
																>
																	<div data-native-key="leads-teaas-2007">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2008"
																		>
																			<path
																				d={"M4 20h4l10-10-4-4L4 16z"}
																				data-native-key="leads-teaas-2009"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2010", " Edit lead")}
																	</div>
																	<div data-native-key="leads-teaas-2011">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2012"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-teaas-2013"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-2014"></path>
																		</svg>
																		{ui.text("leads-teaas-2015", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-teaas-2016", "pb-gen")}
																		data-native-key="leads-teaas-2016"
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
																			data-native-key="leads-teaas-2017"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-2018"></path>
																			<path
																				d={"M14 2v6h6M9 13h6M9 17h6"}
																				data-native-key="leads-teaas-2019"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2020", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-teaas-2021">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2022"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-teaas-2023"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2024", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-teaas-2025" />
																	<div
																		className={ui.className("leads-teaas-2026", "danger")}
																		data-native-key="leads-teaas-2026"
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
																			data-native-key="leads-teaas-2027"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-teaas-2028"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2029", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-teaas-2030", "mk")}
																	data-native-key="leads-teaas-2030"
																>
																	{ui.text("leads-teaas-2031", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2032") && (
													<tr
														className={ui.className("leads-teaas-2032", " ")}
														data-lid={"L-0526"}
														data-state={"Andhra Pradesh"}
														data-owner={"Naveen Kumar S"}
														data-stage={"Qualified"}
														data-fuel={"Furnace oil (FO)"}
														data-plant={"Agro processing (rice, spices, tea, seeds)"}
														data-prio={"Medium"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"23400"}
														data-sav={"212105"}
														data-won={"0"}
														data-text={
															"guntur spices & foods guntur andhra pradesh m. srinivas 98xxx xxxxx chilli dryer season runs november to march. l-0526 naveen kumar s agro processing (rice, spices, tea, seeds)"
														}
														data-lead-id={"L-0526"}
														data-native-key="leads-teaas-2032"
														onClick={(event) => ui.activate("leads-teaas-2032", event)}
													>
														<td
															className={ui.className("leads-teaas-2033", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2033"
														></td>
														<td data-native-key="leads-teaas-2034">
															<span
																className={ui.className("leads-teaas-2035", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2035"
																onClick={(event) => ui.activate("leads-teaas-2035", event)}
															>
																{ui.text("leads-teaas-2036", "Guntur Spices & Foods")}
															</span>
															<span
																className={ui.className("leads-teaas-2037", "sub")}
																data-native-key="leads-teaas-2037"
															>
																{ui.text("leads-teaas-2038", "Dryer · 3 t/hr · ")}
																<span
																	className={ui.className("leads-teaas-2039", "mono")}
																	data-native-key="leads-teaas-2039"
																>
																	{ui.text("leads-teaas-2040", "L-0526")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2041">
															{ui.text("leads-teaas-2042", "Guntur")}
															<span
																className={ui.className("leads-teaas-2043", "sub")}
																data-native-key="leads-teaas-2043"
															>
																{ui.text("leads-teaas-2044", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2045">
															{ui.text("leads-teaas-2046", "Agro processing (rice, spices, tea, seeds)")}
														</td>
														<td data-native-key="leads-teaas-2047">
															{ui.text("leads-teaas-2048", "M. Srinivas")}
															<span
																className={ui.className("leads-teaas-2049", "sub")}
																data-native-key="leads-teaas-2049"
															>
																{ui.text("leads-teaas-2050", "Owner")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-teaas-2051">
																<a
																	className={ui.className("leads-teaas-2052", "ico")}
																	href={"tel:+919000020526"}
																	title={"Call +91 90000 20526"}
																	data-native-key="leads-teaas-2052"
																	onClick={(event) => ui.activate("leads-teaas-2052", event)}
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
																		data-native-key="leads-teaas-2053"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-teaas-2054"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-2055", "ico wa")}
																	href={
																		"https://wa.me/919000020526?text=Hello%20M.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Guntur%20Spices%20%26%20Foods."
																	}
																	title={"WhatsApp +91 90000 20526"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-teaas-2055"
																	onClick={(event) => ui.activate("leads-teaas-2055", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-teaas-2056"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-teaas-2057"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-2074", "r num")}
															data-native-key="leads-teaas-2074"
														>
															<b data-native-key="leads-teaas-2075">{ui.text("leads-teaas-2076", "55")}</b>
															<span
																className={ui.className("leads-teaas-2077", "scorebar")}
																data-native-key="leads-teaas-2077"
															>
																<i style={{ width: "55%" }} data-native-key="leads-teaas-2078"></i>
															</span>
															<br data-native-key="leads-teaas-2079" />
															<span
																className={ui.className("leads-teaas-2080", "pill warm")}
																data-native-key="leads-teaas-2080"
															>
																{ui.text("leads-teaas-2081", "Medium")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2082", "nowrap")}
															data-native-key="leads-teaas-2082"
														>
															<span
																className={ui.className("leads-teaas-2083", "pill stage")}
																data-native-key="leads-teaas-2083"
															>
																{ui.text("leads-teaas-2084", "Qualified")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2085", "nowrap ")}
															data-native-key="leads-teaas-2085"
														>
															{ui.text("leads-teaas-2086", "08-Dec-2026")}
														</td>
														<td data-native-key="leads-teaas-2087">
															{ui.text("leads-teaas-2088", "Naveen Kumar S")}
															<span
																className={ui.className("leads-teaas-2089", "sub")}
																data-native-key="leads-teaas-2089"
															>
																{ui.text("leads-teaas-2090", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2091">
															<div
																className={ui.className("leads-teaas-2092", "menu")}
																data-native-key="leads-teaas-2092"
															>
																<span
																	className={ui.className("leads-teaas-2093", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2093"
																	onClick={(event) => ui.activate("leads-teaas-2093", event)}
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
																		data-native-key="leads-teaas-2094"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2095"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2096"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2097"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2098") && (
													<tr
														className={ui.className("leads-teaas-2098", " ")}
														data-lid={"L-0176"}
														data-state={"Telangana"}
														data-owner={"Ravi Kumar"}
														data-stage={"Contacted"}
														data-fuel={"HSD / diesel"}
														data-plant={"Plastics & PVC"}
														data-prio={"Medium"}
														data-open={"1"}
														data-due={"1"}
														data-over={"1"}
														data-today={"0"}
														data-kg={"3900"}
														data-sav={"119584"}
														data-won={"0"}
														data-text={
															"bharat polymers jeedimetla telangana lakshmi 98xxx xxxxx diesel boiler; confirm monthly use before the quote. l-0176 ravi kumar plastics & pvc"
														}
														data-lead-id={"L-0176"}
														data-native-key="leads-teaas-2098"
														onClick={(event) => ui.activate("leads-teaas-2098", event)}
													>
														<td
															className={ui.className("leads-teaas-2099", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2099"
														></td>
														<td data-native-key="leads-teaas-2100">
															<span
																className={ui.className("leads-teaas-2101", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2101"
																onClick={(event) => ui.activate("leads-teaas-2101", event)}
															>
																{ui.text("leads-teaas-2102", "Bharat Polymers")}
															</span>
															<span
																className={ui.className("leads-teaas-2103", "sub")}
																data-native-key="leads-teaas-2103"
															>
																{ui.text("leads-teaas-2104", "Steam boiler · 2 TPH · ")}
																<span
																	className={ui.className("leads-teaas-2105", "mono")}
																	data-native-key="leads-teaas-2105"
																>
																	{ui.text("leads-teaas-2106", "L-0176")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2107">
															{ui.text("leads-teaas-2108", "Jeedimetla")}
															<span
																className={ui.className("leads-teaas-2109", "sub")}
																data-native-key="leads-teaas-2109"
															>
																{ui.text("leads-teaas-2110", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2111">
															{ui.text("leads-teaas-2112", "Plastics & PVC")}
														</td>
														<td data-native-key="leads-teaas-2113">
															{ui.text("leads-teaas-2114", "Lakshmi")}
															<span
																className={ui.className("leads-teaas-2115", "sub")}
																data-native-key="leads-teaas-2115"
															>
																{ui.text("leads-teaas-2116", "Admin Head")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-teaas-2117">
																<a
																	className={ui.className("leads-teaas-2118", "ico")}
																	href={"tel:+919000020176"}
																	title={"Call +91 90000 20176"}
																	data-native-key="leads-teaas-2118"
																	onClick={(event) => ui.activate("leads-teaas-2118", event)}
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
																		data-native-key="leads-teaas-2119"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-teaas-2120"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-2121", "ico wa")}
																	href={
																		"https://wa.me/919000020176?text=Hello%20Lakshmi%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Bharat%20Polymers."
																	}
																	title={"WhatsApp +91 90000 20176"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-teaas-2121"
																	onClick={(event) => ui.activate("leads-teaas-2121", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-teaas-2122"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-teaas-2123"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows9.map((__r) => __tpl9[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-2140", "r num")}
															data-native-key="leads-teaas-2140"
														>
															<b data-native-key="leads-teaas-2141">{ui.text("leads-teaas-2142", "52")}</b>
															<span
																className={ui.className("leads-teaas-2143", "scorebar")}
																data-native-key="leads-teaas-2143"
															>
																<i style={{ width: "52%" }} data-native-key="leads-teaas-2144"></i>
															</span>
															<br data-native-key="leads-teaas-2145" />
															<span
																className={ui.className("leads-teaas-2146", "pill warm")}
																data-native-key="leads-teaas-2146"
															>
																{ui.text("leads-teaas-2147", "Medium")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2148", "nowrap")}
															data-native-key="leads-teaas-2148"
														>
															<span
																className={ui.className("leads-teaas-2149", "pill stage")}
																data-native-key="leads-teaas-2149"
															>
																{ui.text("leads-teaas-2150", "Contacted")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2151", "nowrap due-over")}
															data-native-key="leads-teaas-2151"
														>
															{ui.text("leads-teaas-2152", "01-Dec-2026")}
															<span
																className={ui.className("leads-teaas-2153", "sub")}
																data-native-key="leads-teaas-2153"
															>
																{ui.text("leads-teaas-2154", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2155">
															{ui.text("leads-teaas-2156", "Ravi Kumar")}
															<span
																className={ui.className("leads-teaas-2157", "sub")}
																data-native-key="leads-teaas-2157"
															>
																{ui.text("leads-teaas-2158", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2159">
															<div
																className={ui.className("leads-teaas-2160", "menu")}
																data-native-key="leads-teaas-2160"
															>
																<span
																	className={ui.className("leads-teaas-2161", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2161"
																	onClick={(event) => ui.activate("leads-teaas-2161", event)}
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
																		data-native-key="leads-teaas-2162"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2163"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2164"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2165"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-teaas-2166", "dropdown")}
																	hidden={true}
																	data-native-key="leads-teaas-2166"
																>
																	<div data-native-key="leads-teaas-2167">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2168"
																		>
																			<path
																				d={"M4 20h4l10-10-4-4L4 16z"}
																				data-native-key="leads-teaas-2169"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2170", " Edit lead")}
																	</div>
																	<div data-native-key="leads-teaas-2171">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2172"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-teaas-2173"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-2174"></path>
																		</svg>
																		{ui.text("leads-teaas-2175", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-teaas-2176", "pb-gen")}
																		data-native-key="leads-teaas-2176"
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
																			data-native-key="leads-teaas-2177"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-2178"></path>
																			<path
																				d={"M14 2v6h6M9 13h6M9 17h6"}
																				data-native-key="leads-teaas-2179"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2180", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-teaas-2181">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2182"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-teaas-2183"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2184", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-teaas-2185" />
																	<div
																		className={ui.className("leads-teaas-2186", "danger")}
																		data-native-key="leads-teaas-2186"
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
																			data-native-key="leads-teaas-2187"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-teaas-2188"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2189", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-teaas-2190", "mk")}
																	data-native-key="leads-teaas-2190"
																>
																	{ui.text("leads-teaas-2191", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2192") && (
													<tr
														className={ui.className("leads-teaas-2192", " ")}
														data-lid={"L-0372"}
														data-state={"Telangana"}
														data-owner={"Dhiraj"}
														data-stage={"On Hold"}
														data-fuel={"HSD / diesel"}
														data-plant={"Chemicals, dyes & paints"}
														data-prio={"Medium"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"7800"}
														data-sav={"239167"}
														data-won={"0"}
														data-text={
															"sapl industries patancheru telangana s. agarwal 98xxx xxxxx on hold until their new boiler house is approved; call back mid-december. l-0372 dhiraj chemicals, dyes & paints"
														}
														data-lead-id={"L-0372"}
														data-native-key="leads-teaas-2192"
														onClick={(event) => ui.activate("leads-teaas-2192", event)}
													>
														<td
															className={ui.className("leads-teaas-2193", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2193"
														></td>
														<td data-native-key="leads-teaas-2194">
															<span
																className={ui.className("leads-teaas-2195", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2195"
																onClick={(event) => ui.activate("leads-teaas-2195", event)}
															>
																{ui.text("leads-teaas-2196", "SAPL Industries")}
															</span>
															<span
																className={ui.className("leads-teaas-2197", "sub")}
																data-native-key="leads-teaas-2197"
															>
																{ui.text("leads-teaas-2198", "Steam boiler · 3 TPH · ")}
																<span
																	className={ui.className("leads-teaas-2199", "mono")}
																	data-native-key="leads-teaas-2199"
																>
																	{ui.text("leads-teaas-2200", "L-0372")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2201">
															{ui.text("leads-teaas-2202", "Patancheru")}
															<span
																className={ui.className("leads-teaas-2203", "sub")}
																data-native-key="leads-teaas-2203"
															>
																{ui.text("leads-teaas-2204", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2205">
															{ui.text("leads-teaas-2206", "Chemicals, dyes & paints")}
														</td>
														<td data-native-key="leads-teaas-2207">
															{ui.text("leads-teaas-2208", "S. Agarwal")}
															<span
																className={ui.className("leads-teaas-2209", "sub")}
																data-native-key="leads-teaas-2209"
															>
																{ui.text("leads-teaas-2210", "Director")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-teaas-2211">
																<a
																	className={ui.className("leads-teaas-2212", "ico")}
																	href={"tel:+919000020372"}
																	title={"Call +91 90000 20372"}
																	data-native-key="leads-teaas-2212"
																	onClick={(event) => ui.activate("leads-teaas-2212", event)}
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
																		data-native-key="leads-teaas-2213"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-teaas-2214"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-2215", "ico wa")}
																	href={
																		"https://wa.me/919000020372?text=Hello%20S.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20SAPL%20Industries."
																	}
																	title={"WhatsApp +91 90000 20372"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-teaas-2215"
																	onClick={(event) => ui.activate("leads-teaas-2215", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-teaas-2216"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-teaas-2217"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows10.map((__r) => __tpl10[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-2234", "r num")}
															data-native-key="leads-teaas-2234"
														>
															<b data-native-key="leads-teaas-2235">{ui.text("leads-teaas-2236", "48")}</b>
															<span
																className={ui.className("leads-teaas-2237", "scorebar")}
																data-native-key="leads-teaas-2237"
															>
																<i style={{ width: "48%" }} data-native-key="leads-teaas-2238"></i>
															</span>
															<br data-native-key="leads-teaas-2239" />
															<span
																className={ui.className("leads-teaas-2240", "pill warm")}
																data-native-key="leads-teaas-2240"
															>
																{ui.text("leads-teaas-2241", "Medium")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2242", "nowrap")}
															data-native-key="leads-teaas-2242"
														>
															<span
																className={ui.className("leads-teaas-2243", "pill stage")}
																data-native-key="leads-teaas-2243"
															>
																{ui.text("leads-teaas-2244", "On Hold")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2245", "nowrap ")}
															data-native-key="leads-teaas-2245"
														>
															{ui.text("leads-teaas-2246", "15-Dec-2026")}
														</td>
														<td data-native-key="leads-teaas-2247">
															{ui.text("leads-teaas-2248", "Dhiraj")}
															<span
																className={ui.className("leads-teaas-2249", "sub")}
																data-native-key="leads-teaas-2249"
															>
																{ui.text("leads-teaas-2250", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2251">
															<div
																className={ui.className("leads-teaas-2252", "menu")}
																data-native-key="leads-teaas-2252"
															>
																<span
																	className={ui.className("leads-teaas-2253", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2253"
																	onClick={(event) => ui.activate("leads-teaas-2253", event)}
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
																		data-native-key="leads-teaas-2254"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2255"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2256"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2257"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-teaas-2258", "dropdown")}
																	hidden={true}
																	data-native-key="leads-teaas-2258"
																>
																	<div data-native-key="leads-teaas-2259">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2260"
																		>
																			<path
																				d={"M4 20h4l10-10-4-4L4 16z"}
																				data-native-key="leads-teaas-2261"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2262", " Edit lead")}
																	</div>
																	<div data-native-key="leads-teaas-2263">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2264"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-teaas-2265"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-2266"></path>
																		</svg>
																		{ui.text("leads-teaas-2267", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-teaas-2268", "pb-gen")}
																		data-native-key="leads-teaas-2268"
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
																			data-native-key="leads-teaas-2269"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-2270"></path>
																			<path
																				d={"M14 2v6h6M9 13h6M9 17h6"}
																				data-native-key="leads-teaas-2271"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2272", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-teaas-2273">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2274"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-teaas-2275"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2276", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-teaas-2277" />
																	<div
																		className={ui.className("leads-teaas-2278", "danger")}
																		data-native-key="leads-teaas-2278"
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
																			data-native-key="leads-teaas-2279"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-teaas-2280"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2281", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-teaas-2282", "mk")}
																	data-native-key="leads-teaas-2282"
																>
																	{ui.text("leads-teaas-2283", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2284") && (
													<tr
														className={ui.className("leads-teaas-2284", " ")}
														data-lid={"L-0530"}
														data-state={"Andhra Pradesh"}
														data-owner={"Naveen Kumar S"}
														data-stage={"New"}
														data-fuel={"HSD / diesel"}
														data-plant={"Food processing"}
														data-prio={"Low"}
														data-open={"1"}
														data-due={"1"}
														data-over={"1"}
														data-today={"0"}
														data-kg={"20280"}
														data-sav={"621835"}
														data-won={"0"}
														data-text={
															"nellore aqua feeds ltd nellore andhra pradesh  98xxx xxxxx steam boiler on hsd; contact not yet reached. l-0530 naveen kumar s food processing"
														}
														data-lead-id={"L-0530"}
														data-native-key="leads-teaas-2284"
														onClick={(event) => ui.activate("leads-teaas-2284", event)}
													>
														<td
															className={ui.className("leads-teaas-2285", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2285"
														></td>
														<td data-native-key="leads-teaas-2286">
															<span
																className={ui.className("leads-teaas-2287", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2287"
																onClick={(event) => ui.activate("leads-teaas-2287", event)}
															>
																{ui.text("leads-teaas-2288", "Nellore Aqua Feeds Ltd")}
															</span>
															<span
																className={ui.className("leads-teaas-2289", "sub")}
																data-native-key="leads-teaas-2289"
															>
																{ui.text("leads-teaas-2290", "Boiler · ")}
																<span
																	className={ui.className("leads-teaas-2291", "mono")}
																	data-native-key="leads-teaas-2291"
																>
																	{ui.text("leads-teaas-2292", "L-0530")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2293">
															{ui.text("leads-teaas-2294", "Nellore")}
															<span
																className={ui.className("leads-teaas-2295", "sub")}
																data-native-key="leads-teaas-2295"
															>
																{ui.text("leads-teaas-2296", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2297">
															{ui.text("leads-teaas-2298", "Food processing")}
														</td>
														<td data-native-key="leads-teaas-2299">
															<span
																className={ui.className("leads-teaas-2300", "muted")}
																data-native-key="leads-teaas-2300"
															>
																{ui.text("leads-teaas-2301", "—")}
															</span>
															<span
																className={ui.className("leads-teaas-2302", "sub")}
																data-native-key="leads-teaas-2302"
															></span>
														</td>
														{__rows11.map((__r) => __tpl11[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-2319", "r num")}
															data-native-key="leads-teaas-2319"
														>
															<b data-native-key="leads-teaas-2320">{ui.text("leads-teaas-2321", "44")}</b>
															<span
																className={ui.className("leads-teaas-2322", "scorebar")}
																data-native-key="leads-teaas-2322"
															>
																<i style={{ width: "44%" }} data-native-key="leads-teaas-2323"></i>
															</span>
															<br data-native-key="leads-teaas-2324" />
															<span
																className={ui.className("leads-teaas-2325", "pill cold")}
																data-native-key="leads-teaas-2325"
															>
																{ui.text("leads-teaas-2326", "Low")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2327", "nowrap")}
															data-native-key="leads-teaas-2327"
														>
															<span
																className={ui.className("leads-teaas-2328", "pill stage")}
																data-native-key="leads-teaas-2328"
															>
																{ui.text("leads-teaas-2329", "New")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2330", "nowrap due-over")}
															data-native-key="leads-teaas-2330"
														>
															{ui.text("leads-teaas-2331", "02-Dec-2026")}
															<span
																className={ui.className("leads-teaas-2332", "sub")}
																data-native-key="leads-teaas-2332"
															>
																{ui.text("leads-teaas-2333", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2334">
															{ui.text("leads-teaas-2335", "Naveen Kumar S")}
															<span
																className={ui.className("leads-teaas-2336", "sub")}
																data-native-key="leads-teaas-2336"
															>
																{ui.text("leads-teaas-2337", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2338">
															<div
																className={ui.className("leads-teaas-2339", "menu")}
																data-native-key="leads-teaas-2339"
															>
																<span
																	className={ui.className("leads-teaas-2340", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2340"
																	onClick={(event) => ui.activate("leads-teaas-2340", event)}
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
																		data-native-key="leads-teaas-2341"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2342"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2343"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2344"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2345") && (
													<tr
														className={ui.className("leads-teaas-2345", " ")}
														data-lid={"L-0434"}
														data-state={"Telangana"}
														data-owner={""}
														data-stage={"Contacted"}
														data-fuel={"Furnace oil (FO)"}
														data-plant={"Agro processing (rice, spices, tea, seeds)"}
														data-prio={"Low"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"0"}
														data-sav={"0"}
														data-won={"0"}
														data-text={
															"vintage coffee and beverages ltd mahabubnagar telangana plant head (name to confirm) 98xxx xxxxx coffee drying; new freeze-dried unit under mou. fuel unconfirmed — consumption to be collected on visit. l-0434  agro processing (rice, spices, tea, seeds)"
														}
														data-lead-id={"L-0434"}
														data-native-key="leads-teaas-2345"
														onClick={(event) => ui.activate("leads-teaas-2345", event)}
													>
														<td
															className={ui.className("leads-teaas-2346", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2346"
														></td>
														<td data-native-key="leads-teaas-2347">
															<span
																className={ui.className("leads-teaas-2348", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2348"
																onClick={(event) => ui.activate("leads-teaas-2348", event)}
															>
																{ui.text("leads-teaas-2349", "Vintage Coffee and Beverages Ltd")}
															</span>
															<span
																className={ui.className("leads-teaas-2350", "sub")}
																data-native-key="leads-teaas-2350"
															>
																{ui.text("leads-teaas-2351", "Dryer · ")}
																<span
																	className={ui.className("leads-teaas-2352", "mono")}
																	data-native-key="leads-teaas-2352"
																>
																	{ui.text("leads-teaas-2353", "L-0434")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2354">
															{ui.text("leads-teaas-2355", "Mahabubnagar")}
															<span
																className={ui.className("leads-teaas-2356", "sub")}
																data-native-key="leads-teaas-2356"
															>
																{ui.text("leads-teaas-2357", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2358">
															{ui.text("leads-teaas-2359", "Agro processing (rice, spices, tea, seeds)")}
														</td>
														{__rows12.map((__r) => __tpl12[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-2374", "r num")}
															data-native-key="leads-teaas-2374"
														>
															<b data-native-key="leads-teaas-2375">{ui.text("leads-teaas-2376", "26")}</b>
															<span
																className={ui.className("leads-teaas-2377", "scorebar")}
																data-native-key="leads-teaas-2377"
															>
																<i style={{ width: "26%" }} data-native-key="leads-teaas-2378"></i>
															</span>
															<br data-native-key="leads-teaas-2379" />
															<span
																className={ui.className("leads-teaas-2380", "pill cold")}
																data-native-key="leads-teaas-2380"
															>
																{ui.text("leads-teaas-2381", "Low")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2382", "nowrap")}
															data-native-key="leads-teaas-2382"
														>
															<span
																className={ui.className("leads-teaas-2383", "pill stage")}
																data-native-key="leads-teaas-2383"
															>
																{ui.text("leads-teaas-2384", "Contacted")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2385", "nowrap ")}
															data-native-key="leads-teaas-2385"
														>
															{ui.text("leads-teaas-2386", "06-Dec-2026")}
														</td>
														<td data-native-key="leads-teaas-2387">
															<span
																className={ui.className("leads-teaas-2388", "pill cold")}
																data-native-key="leads-teaas-2388"
															>
																{ui.text("leads-teaas-2389", "Unassigned")}
															</span>
															<span
																className={ui.className("leads-teaas-2390", "sub")}
																data-native-key="leads-teaas-2390"
															></span>
														</td>
														<td data-native-key="leads-teaas-2391">
															<div
																className={ui.className("leads-teaas-2392", "menu")}
																data-native-key="leads-teaas-2392"
															>
																<span
																	className={ui.className("leads-teaas-2393", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2393"
																	onClick={(event) => ui.activate("leads-teaas-2393", event)}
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
																		data-native-key="leads-teaas-2394"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2395"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2396"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2397"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2398") && (
													<tr
														className={ui.className("leads-teaas-2398", " ")}
														data-lid={"L-0296"}
														data-state={"Telangana"}
														data-owner={"Dhiraj"}
														data-stage={"Won"}
														data-fuel={"LPG (converted)"}
														data-plant={"Foam, mattress & coir"}
														data-prio={"Won"}
														data-open={"0"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"0"}
														data-sav={"0"}
														data-won={"60"}
														data-text={
															"sheela foam limited medchal telangana r. sharma 98xxx xxxxx supplying since may-2026; lpg 60 mt/month. l-0296 dhiraj foam, mattress & coir"
														}
														data-lead-id={"L-0296"}
														data-native-key="leads-teaas-2398"
														onClick={(event) => ui.activate("leads-teaas-2398", event)}
													>
														<td
															className={ui.className("leads-teaas-2399", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2399"
														></td>
														<td data-native-key="leads-teaas-2400">
															<span
																className={ui.className("leads-teaas-2401", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2401"
																onClick={(event) => ui.activate("leads-teaas-2401", event)}
															>
																{ui.text("leads-teaas-2402", "Sheela Foam Limited")}
															</span>
															<span
																className={ui.className("leads-teaas-2403", "sub")}
																data-native-key="leads-teaas-2403"
															>
																{ui.text("leads-teaas-2404", "Foam curing ovens · ")}
																<span
																	className={ui.className("leads-teaas-2405", "mono")}
																	data-native-key="leads-teaas-2405"
																>
																	{ui.text("leads-teaas-2406", "L-0296")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2407">
															{ui.text("leads-teaas-2408", "Medchal")}
															<span
																className={ui.className("leads-teaas-2409", "sub")}
																data-native-key="leads-teaas-2409"
															>
																{ui.text("leads-teaas-2410", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2411">
															{ui.text("leads-teaas-2412", "Foam, mattress & coir")}
														</td>
														<td data-native-key="leads-teaas-2413">
															{ui.text("leads-teaas-2414", "R. Sharma")}
															<span
																className={ui.className("leads-teaas-2415", "sub")}
																data-native-key="leads-teaas-2415"
															>
																{ui.text("leads-teaas-2416", "Plant Head")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-teaas-2417">
																<a
																	className={ui.className("leads-teaas-2418", "ico")}
																	href={"tel:+919000020296"}
																	title={"Call +91 90000 20296"}
																	data-native-key="leads-teaas-2418"
																	onClick={(event) => ui.activate("leads-teaas-2418", event)}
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
																		data-native-key="leads-teaas-2419"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-teaas-2420"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-teaas-2421", "ico wa")}
																	href={
																		"https://wa.me/919000020296?text=Hello%20R.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Sheela%20Foam%20Limited."
																	}
																	title={"WhatsApp +91 90000 20296"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-teaas-2421"
																	onClick={(event) => ui.activate("leads-teaas-2421", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-teaas-2422"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-teaas-2423"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td
															className={ui.className("leads-teaas-2424", "nowrap")}
															data-native-key="leads-teaas-2424"
														>
															{ui.text("leads-teaas-2425", "LPG (converted)")}
														</td>
														<td
															className={ui.className("leads-teaas-2426", "r num")}
															data-native-key="leads-teaas-2426"
														>
															{ui.text("leads-teaas-2427", "—")}
														</td>
														<td
															className={ui.className("leads-teaas-2428", "r num")}
															data-native-key="leads-teaas-2428"
														>
															{ui.text("leads-teaas-2429", "—")}
														</td>
														<td
															className={ui.className("leads-teaas-2430", "r num")}
															data-native-key="leads-teaas-2430"
														>
															{ui.text("leads-teaas-2431", "60,000")}
															<span
																className={ui.className("leads-teaas-2432", "sub")}
																data-native-key="leads-teaas-2432"
															>
																{ui.text("leads-teaas-2433", "actual offtake")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2434", "r num")}
															data-native-key="leads-teaas-2434"
														>
															<span
																className={ui.className("leads-teaas-2435", "muted")}
																data-native-key="leads-teaas-2435"
															>
																{ui.text("leads-teaas-2436", "converted")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2437", "r num")}
															data-native-key="leads-teaas-2437"
														>
															<b data-native-key="leads-teaas-2438">{ui.text("leads-teaas-2439", "22")}</b>
															<span
																className={ui.className("leads-teaas-2440", "scorebar")}
																data-native-key="leads-teaas-2440"
															>
																<i style={{ width: "22%" }} data-native-key="leads-teaas-2441"></i>
															</span>
															<br data-native-key="leads-teaas-2442" />
															<span
																className={ui.className("leads-teaas-2443", "pill won")}
																data-native-key="leads-teaas-2443"
															>
																{ui.text("leads-teaas-2444", "Won")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2445", "nowrap")}
															data-native-key="leads-teaas-2445"
														>
															<span
																className={ui.className("leads-teaas-2446", "pill stage")}
																data-native-key="leads-teaas-2446"
															>
																{ui.text("leads-teaas-2447", "Won")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2448", "nowrap ")}
															data-native-key="leads-teaas-2448"
														>
															{ui.text("leads-teaas-2449", "—")}
														</td>
														<td data-native-key="leads-teaas-2450">
															{ui.text("leads-teaas-2451", "Dhiraj")}
															<span
																className={ui.className("leads-teaas-2452", "sub")}
																data-native-key="leads-teaas-2452"
															>
																{ui.text("leads-teaas-2453", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2454">
															<div
																className={ui.className("leads-teaas-2455", "menu")}
																data-native-key="leads-teaas-2455"
															>
																<span
																	className={ui.className("leads-teaas-2456", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2456"
																	onClick={(event) => ui.activate("leads-teaas-2456", event)}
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
																		data-native-key="leads-teaas-2457"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2458"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2459"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2460"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-teaas-2461", "dropdown")}
																	hidden={true}
																	data-native-key="leads-teaas-2461"
																>
																	<div data-native-key="leads-teaas-2462">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2463"
																		>
																			<path
																				d={"M4 20h4l10-10-4-4L4 16z"}
																				data-native-key="leads-teaas-2464"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2465", " Edit lead")}
																	</div>
																	<div data-native-key="leads-teaas-2466">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2467"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-teaas-2468"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-2469"></path>
																		</svg>
																		{ui.text("leads-teaas-2470", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-teaas-2471", "pb-gen")}
																		data-native-key="leads-teaas-2471"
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
																			data-native-key="leads-teaas-2472"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-2473"></path>
																			<path
																				d={"M14 2v6h6M9 13h6M9 17h6"}
																				data-native-key="leads-teaas-2474"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2475", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-teaas-2476">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-teaas-2477"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-teaas-2478"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2479", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-teaas-2480" />
																	<div
																		className={ui.className("leads-teaas-2481", "danger")}
																		data-native-key="leads-teaas-2481"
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
																			data-native-key="leads-teaas-2482"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-teaas-2483"
																			></path>
																		</svg>
																		{ui.text("leads-teaas-2484", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-teaas-2485", "mk")}
																	data-native-key="leads-teaas-2485"
																>
																	{ui.text("leads-teaas-2486", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2487") && (
													<tr
														className={ui.className("leads-teaas-2487", " ")}
														data-lid={"L-0301"}
														data-state={"Telangana"}
														data-owner={"Sneha Verma"}
														data-stage={"Won"}
														data-fuel={"LPG (converted)"}
														data-plant={"Food processing"}
														data-prio={"Won"}
														data-open={"0"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"0"}
														data-sav={"0"}
														data-won={"150"}
														data-text={
															"telangana foods hyderabad telangana — 98xxx xxxxx lpg 150 mt/month. installed and maintained by clear energy. l-0301 sneha verma food processing"
														}
														data-lead-id={"L-0301"}
														data-native-key="leads-teaas-2487"
														onClick={(event) => ui.activate("leads-teaas-2487", event)}
													>
														<td
															className={ui.className("leads-teaas-2488", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2488"
														></td>
														<td data-native-key="leads-teaas-2489">
															<span
																className={ui.className("leads-teaas-2490", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2490"
																onClick={(event) => ui.activate("leads-teaas-2490", event)}
															>
																{ui.text("leads-teaas-2491", "Telangana Foods")}
															</span>
															<span
																className={ui.className("leads-teaas-2492", "sub")}
																data-native-key="leads-teaas-2492"
															>
																{ui.text("leads-teaas-2493", "Boiler · Fryer · Oven · ")}
																<span
																	className={ui.className("leads-teaas-2494", "mono")}
																	data-native-key="leads-teaas-2494"
																>
																	{ui.text("leads-teaas-2495", "L-0301")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2496">
															{ui.text("leads-teaas-2497", "Hyderabad")}
															<span
																className={ui.className("leads-teaas-2498", "sub")}
																data-native-key="leads-teaas-2498"
															>
																{ui.text("leads-teaas-2499", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2500">
															{ui.text("leads-teaas-2501", "Food processing")}
														</td>
														<td data-native-key="leads-teaas-2502">
															{ui.text("leads-teaas-2503", "—")}
															<span
																className={ui.className("leads-teaas-2504", "sub")}
																data-native-key="leads-teaas-2504"
															></span>
														</td>
														<td
															className={ui.className("leads-teaas-2505", "nowrap")}
															data-native-key="leads-teaas-2505"
														>
															{ui.text("leads-teaas-2506", "LPG (converted)")}
														</td>
														<td
															className={ui.className("leads-teaas-2507", "r num")}
															data-native-key="leads-teaas-2507"
														>
															{ui.text("leads-teaas-2508", "—")}
														</td>
														<td
															className={ui.className("leads-teaas-2509", "r num")}
															data-native-key="leads-teaas-2509"
														>
															{ui.text("leads-teaas-2510", "—")}
														</td>
														<td
															className={ui.className("leads-teaas-2511", "r num")}
															data-native-key="leads-teaas-2511"
														>
															{ui.text("leads-teaas-2512", "1,50,000")}
															<span
																className={ui.className("leads-teaas-2513", "sub")}
																data-native-key="leads-teaas-2513"
															>
																{ui.text("leads-teaas-2514", "actual offtake")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2515", "r num")}
															data-native-key="leads-teaas-2515"
														>
															<span
																className={ui.className("leads-teaas-2516", "muted")}
																data-native-key="leads-teaas-2516"
															>
																{ui.text("leads-teaas-2517", "converted")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2518", "r num")}
															data-native-key="leads-teaas-2518"
														>
															<b data-native-key="leads-teaas-2519">{ui.text("leads-teaas-2520", "22")}</b>
															<span
																className={ui.className("leads-teaas-2521", "scorebar")}
																data-native-key="leads-teaas-2521"
															>
																<i style={{ width: "22%" }} data-native-key="leads-teaas-2522"></i>
															</span>
															<br data-native-key="leads-teaas-2523" />
															<span
																className={ui.className("leads-teaas-2524", "pill won")}
																data-native-key="leads-teaas-2524"
															>
																{ui.text("leads-teaas-2525", "Won")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2526", "nowrap")}
															data-native-key="leads-teaas-2526"
														>
															<span
																className={ui.className("leads-teaas-2527", "pill stage")}
																data-native-key="leads-teaas-2527"
															>
																{ui.text("leads-teaas-2528", "Won")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2529", "nowrap ")}
															data-native-key="leads-teaas-2529"
														>
															{ui.text("leads-teaas-2530", "—")}
														</td>
														<td data-native-key="leads-teaas-2531">
															{ui.text("leads-teaas-2532", "Sneha Verma")}
															<span
																className={ui.className("leads-teaas-2533", "sub")}
																data-native-key="leads-teaas-2533"
															>
																{ui.text("leads-teaas-2534", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2535">
															<div
																className={ui.className("leads-teaas-2536", "menu")}
																data-native-key="leads-teaas-2536"
															>
																<span
																	className={ui.className("leads-teaas-2537", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2537"
																	onClick={(event) => ui.activate("leads-teaas-2537", event)}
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
																		data-native-key="leads-teaas-2538"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2539"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2540"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2541"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2542") && (
													<tr
														className={ui.className("leads-teaas-2542", " ")}
														data-lid={"L-0288"}
														data-state={"Telangana"}
														data-owner={"Sneha Verma"}
														data-stage={"Won"}
														data-fuel={"LPG (converted)"}
														data-plant={"Bakery & biscuits"}
														data-prio={"Won"}
														data-open={"0"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"0"}
														data-sav={"0"}
														data-won={"80"}
														data-text={
															"unibic biscuits hyderabad telangana — 98xxx xxxxx lpg 80 mt/month. l-0288 sneha verma bakery & biscuits"
														}
														data-lead-id={"L-0288"}
														data-native-key="leads-teaas-2542"
														onClick={(event) => ui.activate("leads-teaas-2542", event)}
													>
														<td
															className={ui.className("leads-teaas-2543", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2543"
														></td>
														<td data-native-key="leads-teaas-2544">
															<span
																className={ui.className("leads-teaas-2545", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2545"
																onClick={(event) => ui.activate("leads-teaas-2545", event)}
															>
																{ui.text("leads-teaas-2546", "Unibic Biscuits")}
															</span>
															<span
																className={ui.className("leads-teaas-2547", "sub")}
																data-native-key="leads-teaas-2547"
															>
																{ui.text("leads-teaas-2548", "Tunnel oven · ")}
																<span
																	className={ui.className("leads-teaas-2549", "mono")}
																	data-native-key="leads-teaas-2549"
																>
																	{ui.text("leads-teaas-2550", "L-0288")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2551">
															{ui.text("leads-teaas-2552", "Hyderabad")}
															<span
																className={ui.className("leads-teaas-2553", "sub")}
																data-native-key="leads-teaas-2553"
															>
																{ui.text("leads-teaas-2554", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2555">
															{ui.text("leads-teaas-2556", "Bakery & biscuits")}
														</td>
														<td data-native-key="leads-teaas-2557">
															{ui.text("leads-teaas-2558", "—")}
															<span
																className={ui.className("leads-teaas-2559", "sub")}
																data-native-key="leads-teaas-2559"
															></span>
														</td>
														<td
															className={ui.className("leads-teaas-2560", "nowrap")}
															data-native-key="leads-teaas-2560"
														>
															{ui.text("leads-teaas-2561", "LPG (converted)")}
														</td>
														<td
															className={ui.className("leads-teaas-2562", "r num")}
															data-native-key="leads-teaas-2562"
														>
															{ui.text("leads-teaas-2563", "—")}
														</td>
														<td
															className={ui.className("leads-teaas-2564", "r num")}
															data-native-key="leads-teaas-2564"
														>
															{ui.text("leads-teaas-2565", "—")}
														</td>
														<td
															className={ui.className("leads-teaas-2566", "r num")}
															data-native-key="leads-teaas-2566"
														>
															{ui.text("leads-teaas-2567", "80,000")}
															<span
																className={ui.className("leads-teaas-2568", "sub")}
																data-native-key="leads-teaas-2568"
															>
																{ui.text("leads-teaas-2569", "actual offtake")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2570", "r num")}
															data-native-key="leads-teaas-2570"
														>
															<span
																className={ui.className("leads-teaas-2571", "muted")}
																data-native-key="leads-teaas-2571"
															>
																{ui.text("leads-teaas-2572", "converted")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2573", "r num")}
															data-native-key="leads-teaas-2573"
														>
															<b data-native-key="leads-teaas-2574">{ui.text("leads-teaas-2575", "22")}</b>
															<span
																className={ui.className("leads-teaas-2576", "scorebar")}
																data-native-key="leads-teaas-2576"
															>
																<i style={{ width: "22%" }} data-native-key="leads-teaas-2577"></i>
															</span>
															<br data-native-key="leads-teaas-2578" />
															<span
																className={ui.className("leads-teaas-2579", "pill won")}
																data-native-key="leads-teaas-2579"
															>
																{ui.text("leads-teaas-2580", "Won")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2581", "nowrap")}
															data-native-key="leads-teaas-2581"
														>
															<span
																className={ui.className("leads-teaas-2582", "pill stage")}
																data-native-key="leads-teaas-2582"
															>
																{ui.text("leads-teaas-2583", "Won")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2584", "nowrap ")}
															data-native-key="leads-teaas-2584"
														>
															{ui.text("leads-teaas-2585", "—")}
														</td>
														<td data-native-key="leads-teaas-2586">
															{ui.text("leads-teaas-2587", "Sneha Verma")}
															<span
																className={ui.className("leads-teaas-2588", "sub")}
																data-native-key="leads-teaas-2588"
															>
																{ui.text("leads-teaas-2589", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2590">
															<div
																className={ui.className("leads-teaas-2591", "menu")}
																data-native-key="leads-teaas-2591"
															>
																<span
																	className={ui.className("leads-teaas-2592", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2592"
																	onClick={(event) => ui.activate("leads-teaas-2592", event)}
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
																		data-native-key="leads-teaas-2593"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2594"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2595"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2596"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2597") && (
													<tr
														className={ui.className("leads-teaas-2597", " ")}
														data-lid={"L-0516"}
														data-state={"Odisha"}
														data-owner={"Bijay Nayak"}
														data-stage={"New"}
														data-fuel={"Indian coal (G-grade)"}
														data-plant={"Dairy"}
														data-prio={"Low"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"0"}
														data-sav={"0"}
														data-won={"0"}
														data-text={
															"utkal dairy cooperative bhubaneswar odisha  98xxx xxxxx coal-fired boiler; consumption to be collected on the first visit. l-0516 bijay nayak dairy"
														}
														data-lead-id={"L-0516"}
														data-native-key="leads-teaas-2597"
														onClick={(event) => ui.activate("leads-teaas-2597", event)}
													>
														<td
															className={ui.className("leads-teaas-2598", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2598"
														></td>
														<td data-native-key="leads-teaas-2599">
															<span
																className={ui.className("leads-teaas-2600", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2600"
																onClick={(event) => ui.activate("leads-teaas-2600", event)}
															>
																{ui.text("leads-teaas-2601", "Utkal Dairy Cooperative")}
															</span>
															<span
																className={ui.className("leads-teaas-2602", "sub")}
																data-native-key="leads-teaas-2602"
															>
																{ui.text("leads-teaas-2603", "Boiler · ")}
																<span
																	className={ui.className("leads-teaas-2604", "mono")}
																	data-native-key="leads-teaas-2604"
																>
																	{ui.text("leads-teaas-2605", "L-0516")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2606">
															{ui.text("leads-teaas-2607", "Bhubaneswar")}
															<span
																className={ui.className("leads-teaas-2608", "sub")}
																data-native-key="leads-teaas-2608"
															>
																{ui.text("leads-teaas-2609", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2610">{ui.text("leads-teaas-2611", "Dairy")}</td>
														<td data-native-key="leads-teaas-2612">
															<span
																className={ui.className("leads-teaas-2613", "muted")}
																data-native-key="leads-teaas-2613"
															>
																{ui.text("leads-teaas-2614", "—")}
															</span>
															<span
																className={ui.className("leads-teaas-2615", "sub")}
																data-native-key="leads-teaas-2615"
															></span>
														</td>
														{__rows13.map((__r) => __tpl13[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-2626", "r num")}
															data-native-key="leads-teaas-2626"
														>
															<b data-native-key="leads-teaas-2627">{ui.text("leads-teaas-2628", "9")}</b>
															<span
																className={ui.className("leads-teaas-2629", "scorebar")}
																data-native-key="leads-teaas-2629"
															>
																<i style={{ width: "9%" }} data-native-key="leads-teaas-2630"></i>
															</span>
															<br data-native-key="leads-teaas-2631" />
															<span
																className={ui.className("leads-teaas-2632", "pill cold")}
																data-native-key="leads-teaas-2632"
															>
																{ui.text("leads-teaas-2633", "Low")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2634", "nowrap")}
															data-native-key="leads-teaas-2634"
														>
															<span
																className={ui.className("leads-teaas-2635", "pill stage")}
																data-native-key="leads-teaas-2635"
															>
																{ui.text("leads-teaas-2636", "New")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2637", "nowrap ")}
															data-native-key="leads-teaas-2637"
														>
															{ui.text("leads-teaas-2638", "10-Dec-2026")}
														</td>
														<td data-native-key="leads-teaas-2639">
															{ui.text("leads-teaas-2640", "Bijay Nayak")}
															<span
																className={ui.className("leads-teaas-2641", "sub")}
																data-native-key="leads-teaas-2641"
															>
																{ui.text("leads-teaas-2642", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2643">
															<div
																className={ui.className("leads-teaas-2644", "menu")}
																data-native-key="leads-teaas-2644"
															>
																<span
																	className={ui.className("leads-teaas-2645", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2645"
																	onClick={(event) => ui.activate("leads-teaas-2645", event)}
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
																		data-native-key="leads-teaas-2646"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2647"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2648"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2649"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2650") && (
													<tr
														className={ui.className("leads-teaas-2650", " ")}
														data-lid={"L-0435"}
														data-state={"Telangana"}
														data-owner={""}
														data-stage={"New"}
														data-fuel={"Other / to confirm ask on first call"}
														data-plant={"Pharma & bulk drugs"}
														data-prio={"Low"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"0"}
														data-sav={"0"}
														data-won={"0"}
														data-text={
															"ciro pharma pvt ltd siddipet telangana  98xxx xxxxx oncology api plant inaugurated jul-2026. l-0435  pharma & bulk drugs"
														}
														data-lead-id={"L-0435"}
														data-native-key="leads-teaas-2650"
														onClick={(event) => ui.activate("leads-teaas-2650", event)}
													>
														<td
															className={ui.className("leads-teaas-2651", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2651"
														></td>
														<td data-native-key="leads-teaas-2652">
															<span
																className={ui.className("leads-teaas-2653", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2653"
																onClick={(event) => ui.activate("leads-teaas-2653", event)}
															>
																{ui.text("leads-teaas-2654", "Ciro Pharma Pvt Ltd")}
															</span>
															<span
																className={ui.className("leads-teaas-2655", "sub")}
																data-native-key="leads-teaas-2655"
															>
																{ui.text("leads-teaas-2656", "Steam boiler · TFH · ")}
																<span
																	className={ui.className("leads-teaas-2657", "mono")}
																	data-native-key="leads-teaas-2657"
																>
																	{ui.text("leads-teaas-2658", "L-0435")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2659">
															{ui.text("leads-teaas-2660", "Siddipet")}
															<span
																className={ui.className("leads-teaas-2661", "sub")}
																data-native-key="leads-teaas-2661"
															>
																{ui.text("leads-teaas-2662", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2663">
															{ui.text("leads-teaas-2664", "Pharma & bulk drugs")}
														</td>
														<td data-native-key="leads-teaas-2665">
															<span
																className={ui.className("leads-teaas-2666", "muted")}
																data-native-key="leads-teaas-2666"
															>
																{ui.text("leads-teaas-2667", "—")}
															</span>
															<span
																className={ui.className("leads-teaas-2668", "sub")}
																data-native-key="leads-teaas-2668"
															></span>
														</td>
														<td
															className={ui.className("leads-teaas-2669", "nowrap")}
															data-native-key="leads-teaas-2669"
														>
															{ui.text("leads-teaas-2670", "Other / to confirm")}
															<span
																className={ui.className("leads-teaas-2671", "sub muted")}
																data-native-key="leads-teaas-2671"
															>
																{ui.text("leads-teaas-2672", "ask on first call")}
															</span>
														</td>
														{__rows14.map((__r) => __tpl14[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-2681", "r num")}
															data-native-key="leads-teaas-2681"
														>
															<b data-native-key="leads-teaas-2682">{ui.text("leads-teaas-2683", "7")}</b>
															<span
																className={ui.className("leads-teaas-2684", "scorebar")}
																data-native-key="leads-teaas-2684"
															>
																<i style={{ width: "7%" }} data-native-key="leads-teaas-2685"></i>
															</span>
															<br data-native-key="leads-teaas-2686" />
															<span
																className={ui.className("leads-teaas-2687", "pill cold")}
																data-native-key="leads-teaas-2687"
															>
																{ui.text("leads-teaas-2688", "Low")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2689", "nowrap")}
															data-native-key="leads-teaas-2689"
														>
															<span
																className={ui.className("leads-teaas-2690", "pill stage")}
																data-native-key="leads-teaas-2690"
															>
																{ui.text("leads-teaas-2691", "New")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2692", "nowrap ")}
															data-native-key="leads-teaas-2692"
														>
															{ui.text("leads-teaas-2693", "08-Dec-2026")}
														</td>
														<td data-native-key="leads-teaas-2694">
															<span
																className={ui.className("leads-teaas-2695", "pill cold")}
																data-native-key="leads-teaas-2695"
															>
																{ui.text("leads-teaas-2696", "Unassigned")}
															</span>
															<span
																className={ui.className("leads-teaas-2697", "sub")}
																data-native-key="leads-teaas-2697"
															></span>
														</td>
														<td data-native-key="leads-teaas-2698">
															<div
																className={ui.className("leads-teaas-2699", "menu")}
																data-native-key="leads-teaas-2699"
															>
																<span
																	className={ui.className("leads-teaas-2700", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2700"
																	onClick={(event) => ui.activate("leads-teaas-2700", event)}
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
																		data-native-key="leads-teaas-2701"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2702"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2703"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2704"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-teaas-2705") && (
													<tr
														className={ui.className("leads-teaas-2705", " ")}
														data-lid={"L-0433"}
														data-state={"Telangana"}
														data-owner={""}
														data-stage={"New"}
														data-fuel={"Other / to confirm ask on first call"}
														data-plant={"Asphalt / hot mix plants"}
														data-prio={"Low"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"0"}
														data-sav={"0"}
														data-won={"0"}
														data-text={
															"raghava constructions (india) pvt ltd valigonda (nh-930p) telangana  98xxx xxxxx nh-930p gowrelly–valigonda, ₹278.92 cr morth epc. fuel and plant to confirm. l-0433  asphalt / hot mix plants"
														}
														data-lead-id={"L-0433"}
														data-native-key="leads-teaas-2705"
														onClick={(event) => ui.activate("leads-teaas-2705", event)}
													>
														<td
															className={ui.className("leads-teaas-2706", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-teaas-2706"
														></td>
														<td data-native-key="leads-teaas-2707">
															<span
																className={ui.className("leads-teaas-2708", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-teaas-2708"
																onClick={(event) => ui.activate("leads-teaas-2708", event)}
															>
																{ui.text("leads-teaas-2709", "Raghava Constructions (India) Pvt Ltd")}
															</span>
															<span
																className={ui.className("leads-teaas-2710", "sub")}
																data-native-key="leads-teaas-2710"
															>
																{ui.text("leads-teaas-2711", "Dryer drum burner · ")}
																<span
																	className={ui.className("leads-teaas-2712", "mono")}
																	data-native-key="leads-teaas-2712"
																>
																	{ui.text("leads-teaas-2713", "L-0433")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-teaas-2714">
															{ui.text("leads-teaas-2715", "Valigonda (NH-930P)")}
															<span
																className={ui.className("leads-teaas-2716", "sub")}
																data-native-key="leads-teaas-2716"
															>
																{ui.text("leads-teaas-2717", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-teaas-2718">
															{ui.text("leads-teaas-2719", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-teaas-2720">
															<span
																className={ui.className("leads-teaas-2721", "muted")}
																data-native-key="leads-teaas-2721"
															>
																{ui.text("leads-teaas-2722", "—")}
															</span>
															<span
																className={ui.className("leads-teaas-2723", "sub")}
																data-native-key="leads-teaas-2723"
															></span>
														</td>
														<td
															className={ui.className("leads-teaas-2724", "nowrap")}
															data-native-key="leads-teaas-2724"
														>
															{ui.text("leads-teaas-2725", "Other / to confirm")}
															<span
																className={ui.className("leads-teaas-2726", "sub muted")}
																data-native-key="leads-teaas-2726"
															>
																{ui.text("leads-teaas-2727", "ask on first call")}
															</span>
														</td>
														{__rows15.map((__r) => __tpl15[__r[0]](ui, __r))}
														<td
															className={ui.className("leads-teaas-2736", "r num")}
															data-native-key="leads-teaas-2736"
														>
															<b data-native-key="leads-teaas-2737">{ui.text("leads-teaas-2738", "7")}</b>
															<span
																className={ui.className("leads-teaas-2739", "scorebar")}
																data-native-key="leads-teaas-2739"
															>
																<i style={{ width: "7%" }} data-native-key="leads-teaas-2740"></i>
															</span>
															<br data-native-key="leads-teaas-2741" />
															<span
																className={ui.className("leads-teaas-2742", "pill cold")}
																data-native-key="leads-teaas-2742"
															>
																{ui.text("leads-teaas-2743", "Low")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2744", "nowrap")}
															data-native-key="leads-teaas-2744"
														>
															<span
																className={ui.className("leads-teaas-2745", "pill stage")}
																data-native-key="leads-teaas-2745"
															>
																{ui.text("leads-teaas-2746", "New")}
															</span>
														</td>
														<td
															className={ui.className("leads-teaas-2747", "nowrap ")}
															data-native-key="leads-teaas-2747"
														>
															{ui.text("leads-teaas-2748", "05-Dec-2026")}
														</td>
														<td data-native-key="leads-teaas-2749">
															<span
																className={ui.className("leads-teaas-2750", "pill cold")}
																data-native-key="leads-teaas-2750"
															>
																{ui.text("leads-teaas-2751", "Unassigned")}
															</span>
															<span
																className={ui.className("leads-teaas-2752", "sub")}
																data-native-key="leads-teaas-2752"
															></span>
														</td>
														<td data-native-key="leads-teaas-2753">
															<div
																className={ui.className("leads-teaas-2754", "menu")}
																data-native-key="leads-teaas-2754"
															>
																<span
																	className={ui.className("leads-teaas-2755", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-teaas-2755"
																	onClick={(event) => ui.activate("leads-teaas-2755", event)}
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
																		data-native-key="leads-teaas-2756"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2757"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2758"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-teaas-2759"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
											</>,
										)}
									</tbody>
								</table>
								<div
									id={"ldEmpty"}
									hidden={true}
									style={{ padding: "28px", textAlign: "center", color: "var(--muted)" }}
									data-native-key="leads-teaas-2761"
								>
									{ui.text("leads-teaas-2762", "No leads match these filters. ")}
									<b data-native-key="leads-teaas-2763">{ui.text("leads-teaas-2764", "Clear filters")}</b>
									{ui.text("leads-teaas-2765", " to see everything.")}
								</div>
							</div>
							{ui.text("leads-teaas-2766", "\n  ")}
							<div
								className={ui.className("leads-teaas-2767", "note")}
								style={{ display: "none" }}
								data-native-key="leads-teaas-2767"
							>
								{ui.text("leads-teaas-2768", "Estimates use the prices in ")}
								<b data-native-key="leads-teaas-2769">{ui.text("leads-teaas-2770", "Priority parameters")}</b>
								{ui.text(
									"leads-teaas-2771",
									" (HPCL LPG price for the month, transport ₹/L, 1 % maintenance, pre-heating). Savings are per litre of liquid fuel displaced at the plant's own conversion factor. Red edge = follow-up overdue, gold = due today. Trash keeps deleted leads for 30 days.",
								)}
							</div>
							{ui.text("leads-teaas-2772", "\n")}
							<div
								className={ui.className("leads-teaas-2773", "v12pane")}
								data-seg={"retail"}
								style={{ display: "none" }}
								data-native-key="leads-teaas-2773"
								onClick={(event) => ui.activate("leads-teaas-2773", event)}
							>
								<div className={ui.className("leads-teaas-2774", "kpis")} data-native-key="leads-teaas-2774">
									{__rows16.map((__r) => __tpl16[__r[0]](ui, __r))}
								</div>
								<div
									className={ui.className("leads-teaas-2817", "toolbar")}
									data-native-key="leads-teaas-2817"
								>
									<div
										className={ui.className("leads-teaas-2818", "grow")}
										data-native-key="leads-teaas-2818"
									>
										<input
											className={ui.className("leads-teaas-2819", "input")}
											data-f={"q"}
											placeholder={"Search customer, area, brand, vendor, contact…"}
											data-native-key="leads-teaas-2819"
											value={ui.value("leads-teaas-2819", "")}
											onChange={(event) => ui.change("leads-teaas-2819", event.target.value, event)}
										/>
									</div>
									<select
										className={ui.className("leads-teaas-2820", "select")}
										data-f={"stage"}
										style={{ width: "150px" }}
										data-native-key="leads-teaas-2820"
										value={ui.value("leads-teaas-2820", "")}
										onChange={(event) => ui.change("leads-teaas-2820", event.target.value, event)}
									>
										{__rows17.map((__r) => __tpl17[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-teaas-2841", "select")}
										data-f={"prio"}
										style={{ width: "140px" }}
										data-native-key="leads-teaas-2841"
										value={ui.value("leads-teaas-2841", "")}
										onChange={(event) => ui.change("leads-teaas-2841", event.target.value, event)}
									>
										{__rows18.map((__r) => __tpl18[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-teaas-2850", "select")}
										data-f={"owner"}
										style={{ width: "190px" }}
										data-native-key="leads-teaas-2850"
										value={ui.value("leads-teaas-2850", "")}
										onChange={(event) => ui.change("leads-teaas-2850", event.target.value, event)}
									>
										<option data-native-key="leads-teaas-2851">
											{ui.text("leads-teaas-2852", "All sales engineers")}
										</option>
										<option data-native-key="leads-teaas-2853">
											{ui.text("leads-teaas-2854", "Akshay")}
										</option>
										<option data-native-key="leads-teaas-2855">
											{ui.text("leads-teaas-2856", "Amit Patil")}
										</option>
										<option data-native-key="leads-teaas-2857">{ui.text("leads-teaas-2858", "Anil")}</option>
										{__rows19.map((__r) => __tpl19[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-teaas-2871", "select v12role")}
										style={{ width: "200px" }}
										title={"Demo only — margin figures are shown to Admin only"}
										data-native-key="leads-teaas-2871"
										value={ui.value("leads-teaas-2871", "se")}
										onChange={(event) => ui.change("leads-teaas-2871", event.target.value, event)}
									>
										<option data-native-key="leads-teaas-2872">
											{ui.text("leads-teaas-2873", "Viewing as Sales engineer")}
										</option>
										<option data-native-key="leads-teaas-2874">
											{ui.text("leads-teaas-2875", "Viewing as Admin")}
										</option>
									</select>
									<span
										className={ui.className("leads-teaas-2876", "muted v12cnt")}
										style={{ marginLeft: "auto" }}
										data-native-key="leads-teaas-2876"
									>
										{ui.text("leads-teaas-2877", "18 of 18")}
									</span>
									<button
										className={ui.className("leads-teaas-2878", "btn primary")}
										data-a={"new"}
										type={"button"}
										data-native-key="leads-teaas-2878"
										onClick={(event) => ui.activate("leads-teaas-2878", event)}
									>
										{ui.text("leads-teaas-2879", "+ New retail lead")}
									</button>
								</div>
								<div
									className={ui.className("leads-teaas-2880", "v12note note")}
									style={{ margin: "0 0 8px" }}
									data-native-key="leads-teaas-2880"
								>
									{ui.text("leads-teaas-2881", "Sorted by ")}
									<b data-native-key="leads-teaas-2882">{ui.text("leads-teaas-2883", "Score")}</b>
									{ui.text(
										"leads-teaas-2884",
										", high to low / Z to A. Click any column heading to sort; click again to reverse.",
									)}
								</div>
								<div
									className={ui.className("leads-teaas-2885", "tablewrap")}
									data-native-key="leads-teaas-2885"
								>
									<table style={{ minWidth: "1180px" }} data-native-key="leads-teaas-2886">
										<thead data-native-key="leads-teaas-2887">
											<tr
												data-native-key="leads-teaas-2888"
												onClick={(event) => ui.activate("leads-teaas-2888", event)}
											>
												<th
													className={ui.className("leads-teaas-2889", "sno")}
													data-native-key="leads-teaas-2889"
													onClick={(event) => ui.activate("leads-teaas-2889", event)}
												>
													{ui.text("leads-teaas-2890", "S.No")}
												</th>
												{__rows20.map((__r) => __tpl20[__r[0]](ui, __r))}
											</tr>
										</thead>
										<tbody data-native-key="leads-teaas-2931">
											{ui.rows(
												"leads-teaas-2931",
												<>
													{__rows21.map((__r) => __tpl21[__r[0]](ui, __r))}
													{ui.visible("leads-teaas-3436") && (
														<tr
															data-lid={"L-0402"}
															data-native-key="leads-teaas-3436"
															onClick={(event) => ui.activate("leads-teaas-3436", event)}
														>
															<td
																className={ui.className("leads-teaas-3437", "sno")}
																data-native-key="leads-teaas-3437"
															></td>
															<td data-native-key="leads-teaas-3438">
																<span
																	className={ui.className("leads-teaas-3439", "co")}
																	data-id={"L-0402"}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key="leads-teaas-3439"
																	onClick={(event) => ui.activate("leads-teaas-3439", event)}
																>
																	{ui.text("leads-teaas-3440", "Karachi Bakery")}
																</span>
																<span
																	className={ui.className("leads-teaas-3441", "sub mono")}
																	data-native-key="leads-teaas-3441"
																>
																	{ui.text("leads-teaas-3442", "L-0402")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3443">
																{ui.text("leads-teaas-3444", "Saroornagar")}
																<span
																	className={ui.className("leads-teaas-3445", "sub")}
																	data-native-key="leads-teaas-3445"
																>
																	{ui.text("leads-teaas-3446", "Telangana")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3447">
																{ui.text("leads-teaas-3448", "Bakery")}
															</td>
															<td
																className={ui.className("leads-teaas-3449", "r")}
																data-native-key="leads-teaas-3449"
															>
																<b
																	className={ui.className("leads-teaas-3450", "num")}
																	data-native-key="leads-teaas-3450"
																>
																	{ui.text("leads-teaas-3451", "44")}
																</b>
																<span
																	className={ui.className("leads-teaas-3452", "lines sub")}
																	data-native-key="leads-teaas-3452"
																>
																	{ui.text("leads-teaas-3453", "47.5 kg × 30")}
																	<br data-native-key="leads-teaas-3454" />
																	{ui.text("leads-teaas-3455", "19 kg × 14")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3456">
																{ui.text("leads-teaas-3457", "Bharat · Local refiller")}
																<span
																	className={ui.className("leads-teaas-3458", "sub")}
																	data-native-key="leads-teaas-3458"
																>
																	{ui.text("leads-teaas-3459", "Vijaya Bharat Gas")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3460", "r num")}
																data-native-key="leads-teaas-3460"
															>
																{ui.text("leads-teaas-3461", "₹17.92 L")}
																<span
																	className={ui.className("leads-teaas-3462", "sub")}
																	data-native-key="leads-teaas-3462"
																>
																	{ui.text("leads-teaas-3463", "₹1.49 L / month")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3464", "r num")}
																data-native-key="leads-teaas-3464"
															>
																<b data-native-key="leads-teaas-3465">{ui.text("leads-teaas-3466", "0")}</b>
																<span
																	className={ui.className("leads-teaas-3467", "scoreb")}
																	data-native-key="leads-teaas-3467"
																>
																	<i style={{ width: "0%" }} data-native-key="leads-teaas-3468"></i>
																</span>
																<br data-native-key="leads-teaas-3469" />
																<span
																	className={ui.className("leads-teaas-3470", "pill won")}
																	data-native-key="leads-teaas-3470"
																>
																	{ui.text("leads-teaas-3471", "Won")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3472", "nowrap")}
																data-native-key="leads-teaas-3472"
															>
																<span
																	className={ui.className("leads-teaas-3473", "pill stage")}
																	data-native-key="leads-teaas-3473"
																>
																	{ui.text("leads-teaas-3474", "Supplying")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3475", "nowrap")}
																data-native-key="leads-teaas-3475"
															>
																{ui.text("leads-teaas-3476", "—")}
																<span
																	className={ui.className("leads-teaas-3477", "sub")}
																	data-native-key="leads-teaas-3477"
																>
																	{ui.text("leads-teaas-3478", "refill due 07-Dec-2026")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3479">
																{ui.text("leads-teaas-3480", "Sneha Verma")}
															</td>
														</tr>
													)}
													{__rows22.map((__r) => __tpl22[__r[0]](ui, __r))}
												</>,
											)}
										</tbody>
									</table>
									<div
										className={ui.className("leads-teaas-3696", "v12empty muted")}
										hidden={true}
										style={{ padding: "24px", textAlign: "center" }}
										data-native-key="leads-teaas-3696"
									>
										{ui.text("leads-teaas-3697", "No leads match these filters.")}
									</div>
								</div>
								<div
									className={ui.className("leads-teaas-3698", "note v12foot")}
									style={{ marginTop: "10px" }}
									data-native-key="leads-teaas-3698"
								>
									{ui.text(
										"leads-teaas-3699",
										"Score and priority come from the Admin’s retail rubric. Deal value = cylinders/month × our price × 12, with our price from the Admin price list.",
									)}
								</div>
							</div>
							<div
								className={ui.className("leads-teaas-3700", "v12pane")}
								data-seg={"teaas"}
								style={{}}
								data-native-key="leads-teaas-3700"
								onClick={(event) => ui.activate("leads-teaas-3700", event)}
							>
								<div className={ui.className("leads-teaas-3701", "kpis")} data-native-key="leads-teaas-3701">
									{__rows23.map((__r) => __tpl23[__r[0]](ui, __r))}
								</div>
								<div
									className={ui.className("leads-teaas-3744", "toolbar")}
									data-native-key="leads-teaas-3744"
								>
									<div
										className={ui.className("leads-teaas-3745", "grow")}
										data-native-key="leads-teaas-3745"
									>
										<input
											className={ui.className("leads-teaas-3746", "input")}
											data-f={"q"}
											placeholder={"Search company, city, industry, equipment, fuel…"}
											data-native-key="leads-teaas-3746"
											value={ui.value("leads-teaas-3746", "")}
											onChange={(event) => ui.change("leads-teaas-3746", event.target.value, event)}
										/>
									</div>
									<select
										className={ui.className("leads-teaas-3747", "select")}
										data-f={"stage"}
										style={{ width: "150px" }}
										data-native-key="leads-teaas-3747"
										value={ui.value("leads-teaas-3747", "")}
										onChange={(event) => ui.change("leads-teaas-3747", event.target.value, event)}
									>
										{__rows24.map((__r) => __tpl24[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-teaas-3768", "select")}
										data-f={"prio"}
										style={{ width: "140px" }}
										data-native-key="leads-teaas-3768"
										value={ui.value("leads-teaas-3768", "")}
										onChange={(event) => ui.change("leads-teaas-3768", event.target.value, event)}
									>
										{__rows25.map((__r) => __tpl25[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-teaas-3777", "select")}
										data-f={"owner"}
										style={{ width: "190px" }}
										data-native-key="leads-teaas-3777"
										value={ui.value("leads-teaas-3777", "")}
										onChange={(event) => ui.change("leads-teaas-3777", event.target.value, event)}
									>
										<option data-native-key="leads-teaas-3778">
											{ui.text("leads-teaas-3779", "All sales engineers")}
										</option>
										<option data-native-key="leads-teaas-3780">
											{ui.text("leads-teaas-3781", "Akshay")}
										</option>
										<option data-native-key="leads-teaas-3782">
											{ui.text("leads-teaas-3783", "Amit Patil")}
										</option>
										<option data-native-key="leads-teaas-3784">{ui.text("leads-teaas-3785", "Anil")}</option>
										{__rows26.map((__r) => __tpl26[__r[0]](ui, __r))}
									</select>
									<span
										className={ui.className("leads-teaas-3798", "muted v12cnt")}
										style={{ marginLeft: "auto" }}
										data-native-key="leads-teaas-3798"
									>
										{ui.text("leads-teaas-3799", "6 of 6")}
									</span>
									<button
										className={ui.className("leads-teaas-3800", "btn primary")}
										data-a={"new"}
										type={"button"}
										data-native-key="leads-teaas-3800"
										onClick={(event) => ui.activate("leads-teaas-3800", event)}
									>
										{ui.text("leads-teaas-3801", "+ New TEaaS lead")}
									</button>
								</div>
								<div
									className={ui.className("leads-teaas-3802", "v12note note")}
									style={{ margin: "0 0 8px" }}
									data-native-key="leads-teaas-3802"
								>
									{ui.text("leads-teaas-3803", "Sorted by ")}
									<b data-native-key="leads-teaas-3804">{ui.text("leads-teaas-3805", "Score")}</b>
									{ui.text(
										"leads-teaas-3806",
										", high to low / Z to A. Click any column heading to sort; click again to reverse.",
									)}
								</div>
								<div
									className={ui.className("leads-teaas-3807", "tablewrap")}
									data-native-key="leads-teaas-3807"
								>
									<table style={{ minWidth: "1300px" }} data-native-key="leads-teaas-3808">
										<thead data-native-key="leads-teaas-3809">
											<tr
												data-native-key="leads-teaas-3810"
												onClick={(event) => ui.activate("leads-teaas-3810", event)}
											>
												<th
													className={ui.className("leads-teaas-3811", "sno")}
													data-native-key="leads-teaas-3811"
													onClick={(event) => ui.activate("leads-teaas-3811", event)}
												>
													{ui.text("leads-teaas-3812", "S.No")}
												</th>
												{__rows27.map((__r) => __tpl27[__r[0]](ui, __r))}
											</tr>
										</thead>
										<tbody data-native-key="leads-teaas-3861">
											{ui.rows(
												"leads-teaas-3861",
												<>
													{ui.visible("leads-teaas-3862") && (
														<tr
															data-lid={"L-0545"}
															data-native-key="leads-teaas-3862"
															onClick={(event) => ui.activate("leads-teaas-3862", event)}
														>
															<td
																className={ui.className("leads-teaas-3863", "sno")}
																data-native-key="leads-teaas-3863"
															></td>
															<td data-native-key="leads-teaas-3864">
																<span
																	className={ui.className("leads-teaas-3865", "co")}
																	data-id={"L-0545"}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key="leads-teaas-3865"
																	onClick={(event) => ui.activate("leads-teaas-3865", event)}
																>
																	{ui.text("leads-teaas-3866", "Sri Lakshmi Dairy Products Pvt Ltd")}
																</span>
																<span
																	className={ui.className("leads-teaas-3867", "sub mono")}
																	data-native-key="leads-teaas-3867"
																>
																	{ui.text("leads-teaas-3868", "L-0545")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3869">
																{ui.text("leads-teaas-3870", "Shamshabad")}
																<span
																	className={ui.className("leads-teaas-3871", "sub")}
																	data-native-key="leads-teaas-3871"
																>
																	{ui.text("leads-teaas-3872", "Telangana")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3873">
																{ui.text("leads-teaas-3874", "Dairy")}
															</td>
															<td data-native-key="leads-teaas-3875">
																<div
																	className={ui.className("leads-teaas-3876", "eqs")}
																	data-native-key="leads-teaas-3876"
																>
																	<span data-native-key="leads-teaas-3877">
																		{ui.text("leads-teaas-3878", "Boiler 2 TPH")}
																	</span>
																	<span data-native-key="leads-teaas-3879">
																		{ui.text("leads-teaas-3880", "Hot water generator 3 L kcal/hr")}
																	</span>
																</div>
															</td>
															<td
																className={ui.className("leads-teaas-3881", "r num")}
																data-native-key="leads-teaas-3881"
															>
																{ui.text("leads-teaas-3882", "15 L kcal/hr")}
																<span
																	className={ui.className("leads-teaas-3883", "sub")}
																	data-native-key="leads-teaas-3883"
																>
																	{ui.text("leads-teaas-3884", "steam 2,000 kg/hr")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3885">
																{ui.text("leads-teaas-3886", "Furnace oil (FO)")}
																<span
																	className={ui.className("leads-teaas-3887", "sub")}
																	data-native-key="leads-teaas-3887"
																>
																	{ui.text("leads-teaas-3888", "₹85.10 L / month")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3889", "nowrap")}
																data-native-key="leads-teaas-3889"
															>
																{ui.text("leads-teaas-3890", "₹2,600 / t steam")}
																<span
																	className={ui.className("leads-teaas-3891", "sub")}
																	data-native-key="leads-teaas-3891"
																>
																	{ui.text("leads-teaas-3892", "₹4.4 / 1,000 kcal")}
																</span>
																<span
																	className={ui.className("leads-teaas-3893", "sub")}
																	data-native-key="leads-teaas-3893"
																>
																	{ui.text("leads-teaas-3894", "10-year contract")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3895", "r num")}
																data-native-key="leads-teaas-3895"
															>
																<b data-native-key="leads-teaas-3896">
																	{ui.text("leads-teaas-3897", "₹47.56 L")}
																</b>
															</td>
															<td
																className={ui.className("leads-teaas-3898", "r num")}
																data-native-key="leads-teaas-3898"
															>
																<b data-native-key="leads-teaas-3899">{ui.text("leads-teaas-3900", "85")}</b>
																<span
																	className={ui.className("leads-teaas-3901", "scoreb")}
																	data-native-key="leads-teaas-3901"
																>
																	<i style={{ width: "85%" }} data-native-key="leads-teaas-3902"></i>
																</span>
																<br data-native-key="leads-teaas-3903" />
																<span
																	className={ui.className("leads-teaas-3904", "pill hot")}
																	data-native-key="leads-teaas-3904"
																>
																	{ui.text("leads-teaas-3905", "High")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3906", "nowrap")}
																data-native-key="leads-teaas-3906"
															>
																<span
																	className={ui.className("leads-teaas-3907", "pill stage")}
																	data-native-key="leads-teaas-3907"
																>
																	{ui.text("leads-teaas-3908", "Site Survey")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3909", "nowrap")}
																data-native-key="leads-teaas-3909"
															>
																{ui.text("leads-teaas-3910", "06-Dec-2026")}
															</td>
															<td data-native-key="leads-teaas-3911">
																{ui.text("leads-teaas-3912", "Sneha Verma")}
															</td>
														</tr>
													)}
													{ui.visible("leads-teaas-3913") && (
														<tr
															data-lid={"L-0547"}
															data-native-key="leads-teaas-3913"
															onClick={(event) => ui.activate("leads-teaas-3913", event)}
														>
															<td
																className={ui.className("leads-teaas-3914", "sno")}
																data-native-key="leads-teaas-3914"
															></td>
															<td data-native-key="leads-teaas-3915">
																<span
																	className={ui.className("leads-teaas-3916", "co")}
																	data-id={"L-0547"}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key="leads-teaas-3916"
																	onClick={(event) => ui.activate("leads-teaas-3916", event)}
																>
																	{ui.text("leads-teaas-3917", "Medchal Pharma Labs Pvt Ltd")}
																</span>
																<span
																	className={ui.className("leads-teaas-3918", "sub mono")}
																	data-native-key="leads-teaas-3918"
																>
																	{ui.text("leads-teaas-3919", "L-0547")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3920">
																{ui.text("leads-teaas-3921", "Medchal")}
																<span
																	className={ui.className("leads-teaas-3922", "sub")}
																	data-native-key="leads-teaas-3922"
																>
																	{ui.text("leads-teaas-3923", "Telangana")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3924">
																{ui.text("leads-teaas-3925", "Pharma & bulk drugs")}
															</td>
															<td data-native-key="leads-teaas-3926">
																<div
																	className={ui.className("leads-teaas-3927", "eqs")}
																	data-native-key="leads-teaas-3927"
																>
																	<span data-native-key="leads-teaas-3928">
																		{ui.text("leads-teaas-3929", "Boiler 3 TPH")}
																	</span>
																</div>
															</td>
															<td
																className={ui.className("leads-teaas-3930", "r num")}
																data-native-key="leads-teaas-3930"
															>
																{ui.text("leads-teaas-3931", "18 L kcal/hr")}
																<span
																	className={ui.className("leads-teaas-3932", "sub")}
																	data-native-key="leads-teaas-3932"
																>
																	{ui.text("leads-teaas-3933", "steam 3,000 kg/hr")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3934">
																{ui.text("leads-teaas-3935", "HSD / diesel")}
																<span
																	className={ui.className("leads-teaas-3936", "sub")}
																	data-native-key="leads-teaas-3936"
																>
																	{ui.text("leads-teaas-3937", "₹1.67 Cr / month")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3938", "nowrap")}
																data-native-key="leads-teaas-3938"
															>
																{ui.text("leads-teaas-3939", "₹3,400 / t steam")}
																<span
																	className={ui.className("leads-teaas-3940", "sub")}
																	data-native-key="leads-teaas-3940"
																>
																	{ui.text("leads-teaas-3941", "10-year contract")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3942", "r num")}
																data-native-key="leads-teaas-3942"
															>
																<b data-native-key="leads-teaas-3943">
																	{ui.text("leads-teaas-3944", "₹93.95 L")}
																</b>
															</td>
															<td
																className={ui.className("leads-teaas-3945", "r num")}
																data-native-key="leads-teaas-3945"
															>
																<b data-native-key="leads-teaas-3946">{ui.text("leads-teaas-3947", "85")}</b>
																<span
																	className={ui.className("leads-teaas-3948", "scoreb")}
																	data-native-key="leads-teaas-3948"
																>
																	<i style={{ width: "85%" }} data-native-key="leads-teaas-3949"></i>
																</span>
																<br data-native-key="leads-teaas-3950" />
																<span
																	className={ui.className("leads-teaas-3951", "pill hot")}
																	data-native-key="leads-teaas-3951"
																>
																	{ui.text("leads-teaas-3952", "High")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3953", "nowrap")}
																data-native-key="leads-teaas-3953"
															>
																<span
																	className={ui.className("leads-teaas-3954", "pill stage")}
																	data-native-key="leads-teaas-3954"
																>
																	{ui.text("leads-teaas-3955", "Proposal Sent")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3956", "nowrap")}
																data-native-key="leads-teaas-3956"
															>
																{ui.text("leads-teaas-3957", "04-Dec-2026")}
															</td>
															<td data-native-key="leads-teaas-3958">
																{ui.text("leads-teaas-3959", "Akshay")}
															</td>
														</tr>
													)}
													{ui.visible("leads-teaas-3960") && (
														<tr
															data-lid={"L-0550"}
															data-native-key="leads-teaas-3960"
															onClick={(event) => ui.activate("leads-teaas-3960", event)}
														>
															<td
																className={ui.className("leads-teaas-3961", "sno")}
																data-native-key="leads-teaas-3961"
															></td>
															<td data-native-key="leads-teaas-3962">
																<span
																	className={ui.className("leads-teaas-3963", "co")}
																	data-id={"L-0550"}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key="leads-teaas-3963"
																	onClick={(event) => ui.activate("leads-teaas-3963", event)}
																>
																	{ui.text("leads-teaas-3964", "Nizam Biscuits Pvt Ltd")}
																</span>
																<span
																	className={ui.className("leads-teaas-3965", "sub mono")}
																	data-native-key="leads-teaas-3965"
																>
																	{ui.text("leads-teaas-3966", "L-0550")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3967">
																{ui.text("leads-teaas-3968", "Patancheru")}
																<span
																	className={ui.className("leads-teaas-3969", "sub")}
																	data-native-key="leads-teaas-3969"
																>
																	{ui.text("leads-teaas-3970", "Telangana")}
																</span>
															</td>
															<td data-native-key="leads-teaas-3971">
																{ui.text("leads-teaas-3972", "Bakery & biscuits")}
															</td>
															<td data-native-key="leads-teaas-3973">
																<div
																	className={ui.className("leads-teaas-3974", "eqs")}
																	data-native-key="leads-teaas-3974"
																>
																	<span data-native-key="leads-teaas-3975">
																		{ui.text("leads-teaas-3976", "Thermic fluid heater 6 L kcal/hr")}
																	</span>
																	<span data-native-key="leads-teaas-3977">
																		{ui.text("leads-teaas-3978", "Hot air generator 3 L kcal/hr")}
																	</span>
																</div>
															</td>
															<td
																className={ui.className("leads-teaas-3979", "r num")}
																data-native-key="leads-teaas-3979"
															>
																{ui.text("leads-teaas-3980", "9 L kcal/hr")}
															</td>
															<td data-native-key="leads-teaas-3981">
																{ui.text("leads-teaas-3982", "Furnace oil (FO)")}
																<span
																	className={ui.className("leads-teaas-3983", "sub")}
																	data-native-key="leads-teaas-3983"
																>
																	{ui.text("leads-teaas-3984", "₹46.91 L / month")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3985", "nowrap")}
																data-native-key="leads-teaas-3985"
															>
																{ui.text("leads-teaas-3986", "₹5.6 / 1,000 kcal")}
																<span
																	className={ui.className("leads-teaas-3987", "sub")}
																	data-native-key="leads-teaas-3987"
																>
																	{ui.text("leads-teaas-3988", "10-year contract")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-3989", "r num")}
																data-native-key="leads-teaas-3989"
															>
																<b data-native-key="leads-teaas-3990">
																	{ui.text("leads-teaas-3991", "₹20.70 L")}
																</b>
															</td>
															<td
																className={ui.className("leads-teaas-3992", "r num")}
																data-native-key="leads-teaas-3992"
															>
																<b data-native-key="leads-teaas-3993">{ui.text("leads-teaas-3994", "84")}</b>
																<span
																	className={ui.className("leads-teaas-3995", "scoreb")}
																	data-native-key="leads-teaas-3995"
																>
																	<i style={{ width: "84%" }} data-native-key="leads-teaas-3996"></i>
																</span>
																<br data-native-key="leads-teaas-3997" />
																<span
																	className={ui.className("leads-teaas-3998", "pill hot")}
																	data-native-key="leads-teaas-3998"
																>
																	{ui.text("leads-teaas-3999", "High")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4000", "nowrap")}
																data-native-key="leads-teaas-4000"
															>
																<span
																	className={ui.className("leads-teaas-4001", "pill stage")}
																	data-native-key="leads-teaas-4001"
																>
																	{ui.text("leads-teaas-4002", "Negotiation")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4003", "nowrap")}
																data-native-key="leads-teaas-4003"
															>
																{ui.text("leads-teaas-4004", "05-Dec-2026")}
															</td>
															<td data-native-key="leads-teaas-4005">
																{ui.text("leads-teaas-4006", "Sneha Verma")}
															</td>
														</tr>
													)}
													{ui.visible("leads-teaas-4007") && (
														<tr
															data-lid={"L-0546"}
															data-native-key="leads-teaas-4007"
															onClick={(event) => ui.activate("leads-teaas-4007", event)}
														>
															<td
																className={ui.className("leads-teaas-4008", "sno")}
																data-native-key="leads-teaas-4008"
															></td>
															<td data-native-key="leads-teaas-4009">
																<span
																	className={ui.className("leads-teaas-4010", "co")}
																	data-id={"L-0546"}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key="leads-teaas-4010"
																	onClick={(event) => ui.activate("leads-teaas-4010", event)}
																>
																	{ui.text("leads-teaas-4011", "Mahaveer Textile Processors")}
																</span>
																<span
																	className={ui.className("leads-teaas-4012", "sub mono")}
																	data-native-key="leads-teaas-4012"
																>
																	{ui.text("leads-teaas-4013", "L-0546")}
																</span>
															</td>
															<td data-native-key="leads-teaas-4014">
																{ui.text("leads-teaas-4015", "Ichalkaranji")}
																<span
																	className={ui.className("leads-teaas-4016", "sub")}
																	data-native-key="leads-teaas-4016"
																>
																	{ui.text("leads-teaas-4017", "Maharashtra")}
																</span>
															</td>
															<td data-native-key="leads-teaas-4018">
																{ui.text("leads-teaas-4019", "Textiles, dyeing & processing")}
															</td>
															<td data-native-key="leads-teaas-4020">
																<div
																	className={ui.className("leads-teaas-4021", "eqs")}
																	data-native-key="leads-teaas-4021"
																>
																	<span data-native-key="leads-teaas-4022">
																		{ui.text("leads-teaas-4023", "Boiler 4 TPH")}
																	</span>
																	<span data-native-key="leads-teaas-4024">
																		{ui.text("leads-teaas-4025", "Thermic fluid heater 10 L kcal/hr")}
																	</span>
																</div>
															</td>
															<td
																className={ui.className("leads-teaas-4026", "r num")}
																data-native-key="leads-teaas-4026"
															>
																{ui.text("leads-teaas-4027", "34 L kcal/hr")}
																<span
																	className={ui.className("leads-teaas-4028", "sub")}
																	data-native-key="leads-teaas-4028"
																>
																	{ui.text("leads-teaas-4029", "steam 4,000 kg/hr")}
																</span>
															</td>
															<td data-native-key="leads-teaas-4030">
																{ui.text("leads-teaas-4031", "Indian coal (G-grade)")}
																<span
																	className={ui.className("leads-teaas-4032", "sub")}
																	data-native-key="leads-teaas-4032"
																>
																	{ui.text("leads-teaas-4033", "₹78.20 L / month")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4034", "nowrap")}
																data-native-key="leads-teaas-4034"
															>
																{ui.text("leads-teaas-4035", "₹2,350 / t steam")}
																<span
																	className={ui.className("leads-teaas-4036", "sub")}
																	data-native-key="leads-teaas-4036"
																>
																	{ui.text("leads-teaas-4037", "₹3.9 / 1,000 kcal")}
																</span>
																<span
																	className={ui.className("leads-teaas-4038", "sub")}
																	data-native-key="leads-teaas-4038"
																>
																	{ui.text("leads-teaas-4039", "7-year contract")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4040", "r num")}
																data-native-key="leads-teaas-4040"
															>
																<span
																	style={{ color: "var(--terracotta,#B5462B)" }}
																	data-native-key="leads-teaas-4041"
																>
																	{ui.text("leads-teaas-4042", "−₹3.73 L")}
																</span>
																<span
																	className={ui.className("leads-teaas-4043", "sub")}
																	data-native-key="leads-teaas-4043"
																>
																	{ui.text("leads-teaas-4044", "dearer than today")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4045", "r num")}
																data-native-key="leads-teaas-4045"
															>
																<b data-native-key="leads-teaas-4046">{ui.text("leads-teaas-4047", "55")}</b>
																<span
																	className={ui.className("leads-teaas-4048", "scoreb")}
																	data-native-key="leads-teaas-4048"
																>
																	<i style={{ width: "55%" }} data-native-key="leads-teaas-4049"></i>
																</span>
																<br data-native-key="leads-teaas-4050" />
																<span
																	className={ui.className("leads-teaas-4051", "pill warm")}
																	data-native-key="leads-teaas-4051"
																>
																	{ui.text("leads-teaas-4052", "Medium")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4053", "nowrap")}
																data-native-key="leads-teaas-4053"
															>
																<span
																	className={ui.className("leads-teaas-4054", "pill stage")}
																	data-native-key="leads-teaas-4054"
																>
																	{ui.text("leads-teaas-4055", "Qualified")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4056", "nowrap")}
																data-native-key="leads-teaas-4056"
															>
																{ui.text("leads-teaas-4057", "08-Dec-2026")}
															</td>
															<td data-native-key="leads-teaas-4058">
																{ui.text("leads-teaas-4059", "Amit Patil")}
															</td>
														</tr>
													)}
													{ui.visible("leads-teaas-4060") && (
														<tr
															data-lid={"L-0549"}
															data-native-key="leads-teaas-4060"
															onClick={(event) => ui.activate("leads-teaas-4060", event)}
														>
															<td
																className={ui.className("leads-teaas-4061", "sno")}
																data-native-key="leads-teaas-4061"
															></td>
															<td data-native-key="leads-teaas-4062">
																<span
																	className={ui.className("leads-teaas-4063", "co")}
																	data-id={"L-0549"}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key="leads-teaas-4063"
																	onClick={(event) => ui.activate("leads-teaas-4063", event)}
																>
																	{ui.text("leads-teaas-4064", "Krishna Galvanisers")}
																</span>
																<span
																	className={ui.className("leads-teaas-4065", "sub mono")}
																	data-native-key="leads-teaas-4065"
																>
																	{ui.text("leads-teaas-4066", "L-0549")}
																</span>
															</td>
															<td data-native-key="leads-teaas-4067">
																{ui.text("leads-teaas-4068", "Jharsuguda")}
																<span
																	className={ui.className("leads-teaas-4069", "sub")}
																	data-native-key="leads-teaas-4069"
																>
																	{ui.text("leads-teaas-4070", "Odisha")}
																</span>
															</td>
															<td data-native-key="leads-teaas-4071">
																{ui.text("leads-teaas-4072", "Hot-dip galvanizing")}
															</td>
															<td data-native-key="leads-teaas-4073">
																<div
																	className={ui.className("leads-teaas-4074", "eqs")}
																	data-native-key="leads-teaas-4074"
																>
																	<span data-native-key="leads-teaas-4075">
																		{ui.text("leads-teaas-4076", "Hot water generator 4 L kcal/hr")}
																	</span>
																</div>
															</td>
															<td
																className={ui.className("leads-teaas-4077", "r num")}
																data-native-key="leads-teaas-4077"
															>
																{ui.text("leads-teaas-4078", "4 L kcal/hr")}
															</td>
															<td data-native-key="leads-teaas-4079">
																{ui.text("leads-teaas-4080", "Light diesel oil (LDO)")}
																<span
																	className={ui.className("leads-teaas-4081", "sub")}
																	data-native-key="leads-teaas-4081"
																>
																	{ui.text("leads-teaas-4082", "₹26.75 L / month")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4083", "nowrap")}
																data-native-key="leads-teaas-4083"
															>
																{ui.text("leads-teaas-4084", "₹5.2 / 1,000 kcal")}
																<span
																	className={ui.className("leads-teaas-4085", "sub")}
																	data-native-key="leads-teaas-4085"
																>
																	{ui.text("leads-teaas-4086", "7-year contract")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4087", "r num")}
																data-native-key="leads-teaas-4087"
															>
																<b data-native-key="leads-teaas-4088">
																	{ui.text("leads-teaas-4089", "₹17.02 L")}
																</b>
															</td>
															<td
																className={ui.className("leads-teaas-4090", "r num")}
																data-native-key="leads-teaas-4090"
															>
																<b data-native-key="leads-teaas-4091">{ui.text("leads-teaas-4092", "53")}</b>
																<span
																	className={ui.className("leads-teaas-4093", "scoreb")}
																	data-native-key="leads-teaas-4093"
																>
																	<i style={{ width: "53%" }} data-native-key="leads-teaas-4094"></i>
																</span>
																<br data-native-key="leads-teaas-4095" />
																<span
																	className={ui.className("leads-teaas-4096", "pill warm")}
																	data-native-key="leads-teaas-4096"
																>
																	{ui.text("leads-teaas-4097", "Medium")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4098", "nowrap")}
																data-native-key="leads-teaas-4098"
															>
																<span
																	className={ui.className("leads-teaas-4099", "pill stage")}
																	data-native-key="leads-teaas-4099"
																>
																	{ui.text("leads-teaas-4100", "New")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4101", "nowrap")}
																data-native-key="leads-teaas-4101"
															>
																{ui.text("leads-teaas-4102", "07-Dec-2026")}
															</td>
															<td data-native-key="leads-teaas-4103">
																{ui.text("leads-teaas-4104", "Bijay Nayak")}
															</td>
														</tr>
													)}
													{ui.visible("leads-teaas-4105") && (
														<tr
															data-lid={"L-0548"}
															data-native-key="leads-teaas-4105"
															onClick={(event) => ui.activate("leads-teaas-4105", event)}
														>
															<td
																className={ui.className("leads-teaas-4106", "sno")}
																data-native-key="leads-teaas-4106"
															></td>
															<td data-native-key="leads-teaas-4107">
																<span
																	className={ui.className("leads-teaas-4108", "co")}
																	data-id={"L-0548"}
																	role={"link"}
																	tabIndex={"0"}
																	data-native-key="leads-teaas-4108"
																	onClick={(event) => ui.activate("leads-teaas-4108", event)}
																>
																	{ui.text("leads-teaas-4109", "Godavari Rice Industries")}
																</span>
																<span
																	className={ui.className("leads-teaas-4110", "sub mono")}
																	data-native-key="leads-teaas-4110"
																>
																	{ui.text("leads-teaas-4111", "L-0548")}
																</span>
															</td>
															<td data-native-key="leads-teaas-4112">
																{ui.text("leads-teaas-4113", "Kakinada")}
																<span
																	className={ui.className("leads-teaas-4114", "sub")}
																	data-native-key="leads-teaas-4114"
																>
																	{ui.text("leads-teaas-4115", "Andhra Pradesh")}
																</span>
															</td>
															<td data-native-key="leads-teaas-4116">
																{ui.text("leads-teaas-4117", "Agro processing (rice, spices, tea, seeds)")}
															</td>
															<td data-native-key="leads-teaas-4118">
																<div
																	className={ui.className("leads-teaas-4119", "eqs")}
																	data-native-key="leads-teaas-4119"
																>
																	<span data-native-key="leads-teaas-4120">
																		{ui.text("leads-teaas-4121", "Boiler 1.5 TPH")}
																	</span>
																	<span data-native-key="leads-teaas-4122">
																		{ui.text("leads-teaas-4123", "Hot air generator 8 L kcal/hr")}
																	</span>
																</div>
															</td>
															<td
																className={ui.className("leads-teaas-4124", "r num")}
																data-native-key="leads-teaas-4124"
															>
																{ui.text("leads-teaas-4125", "17 L kcal/hr")}
																<span
																	className={ui.className("leads-teaas-4126", "sub")}
																	data-native-key="leads-teaas-4126"
																>
																	{ui.text("leads-teaas-4127", "steam 1,500 kg/hr")}
																</span>
															</td>
															<td data-native-key="leads-teaas-4128">
																{ui.text("leads-teaas-4129", "Rice husk")}
																<span
																	className={ui.className("leads-teaas-4130", "sub")}
																	data-native-key="leads-teaas-4130"
																>
																	{ui.text("leads-teaas-4131", "₹12.80 L / month")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4132", "nowrap")}
																data-native-key="leads-teaas-4132"
															>
																{ui.text("leads-teaas-4133", "₹1,900 / t steam")}
																<span
																	className={ui.className("leads-teaas-4134", "sub")}
																	data-native-key="leads-teaas-4134"
																>
																	{ui.text("leads-teaas-4135", "₹2.6 / 1,000 kcal")}
																</span>
																<span
																	className={ui.className("leads-teaas-4136", "sub")}
																	data-native-key="leads-teaas-4136"
																>
																	{ui.text("leads-teaas-4137", "5-year contract")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4138", "r num")}
																data-native-key="leads-teaas-4138"
															>
																<span
																	style={{ color: "var(--terracotta,#B5462B)" }}
																	data-native-key="leads-teaas-4139"
																>
																	{ui.text("leads-teaas-4140", "−₹7.71 L")}
																</span>
																<span
																	className={ui.className("leads-teaas-4141", "sub")}
																	data-native-key="leads-teaas-4141"
																>
																	{ui.text("leads-teaas-4142", "dearer than today")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4143", "r num")}
																data-native-key="leads-teaas-4143"
															>
																<b data-native-key="leads-teaas-4144">{ui.text("leads-teaas-4145", "47")}</b>
																<span
																	className={ui.className("leads-teaas-4146", "scoreb")}
																	data-native-key="leads-teaas-4146"
																>
																	<i style={{ width: "47%" }} data-native-key="leads-teaas-4147"></i>
																</span>
																<br data-native-key="leads-teaas-4148" />
																<span
																	className={ui.className("leads-teaas-4149", "pill warm")}
																	data-native-key="leads-teaas-4149"
																>
																	{ui.text("leads-teaas-4150", "Medium")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4151", "nowrap")}
																data-native-key="leads-teaas-4151"
															>
																<span
																	className={ui.className("leads-teaas-4152", "pill stage")}
																	data-native-key="leads-teaas-4152"
																>
																	{ui.text("leads-teaas-4153", "Contacted")}
																</span>
															</td>
															<td
																className={ui.className("leads-teaas-4154", "nowrap due-today")}
																data-native-key="leads-teaas-4154"
															>
																{ui.text("leads-teaas-4155", "03-Dec-2026")}
																<span
																	className={ui.className("leads-teaas-4156", "sub")}
																	data-native-key="leads-teaas-4156"
																>
																	{ui.text("leads-teaas-4157", "today")}
																</span>
															</td>
															<td data-native-key="leads-teaas-4158">
																{ui.text("leads-teaas-4159", "Naveen Kumar S")}
															</td>
														</tr>
													)}
												</>,
											)}
										</tbody>
									</table>
									<div
										className={ui.className("leads-teaas-4160", "v12empty muted")}
										hidden={true}
										style={{ padding: "24px", textAlign: "center" }}
										data-native-key="leads-teaas-4160"
									>
										{ui.text("leads-teaas-4161", "No leads match these filters.")}
									</div>
								</div>
								<div
									className={ui.className("leads-teaas-4162", "note v12foot")}
									style={{ marginTop: "10px" }}
									data-native-key="leads-teaas-4162"
								>
									{ui.text(
										"leads-teaas-4163",
										"Heat load counts a boiler at 600 kcal per kg of steam. Saving = their fuel bill today − the TEaaS bill at the tariffs on the lead. Scored with the Industrial rubric: heat load 30 · saving 20 · current fuel 15 · contact 15 · stage 20. The equipment list follows the industry (Admin › Masters).",
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
				{ui.text("leads-teaas-4164", "\n  \n\n")}
				{ui.text("leads-teaas-4166", "\n\n  \n")}
			</section>
		</div>
	);
}
