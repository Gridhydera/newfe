
const __tpl0 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"leads-" + __r[1]}></rect>)
]
const __rows0 = [
[0,21,"3","3"],
[0,22,"14","3"],
[0,23,"3","14"],
[0,24,"14","14"]
]
const __tpl1 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-" + __r[1]}>{ui.text("leads-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows1 = [
[0,492,"All priorities"],
[0,494,"High"],
[0,496,"Medium"],
[0,498,"Low"],
[0,500,"Won"]
]
const __tpl2 = [
(ui, __r) => (<th key={__r[1]}
												className={ui.className("leads-" + __r[1], __r[2])}
												tabIndex={"0"}
												title={__r[3]}
												aria-sort={"none"}
												data-native-key={"leads-" + __r[1]}
												onClick={(event) => ui.activate("leads-" + __r[1], event)}
											>
												{ui.text("leads-" + (__r[1] + 1), __r[4])}
												<span
													className={ui.className("leads-" + (__r[1] + 2), "v12a")}
													aria-hidden={"true"}
													data-native-key={"leads-" + (__r[1] + 2)}
												>
													{ui.text("leads-" + (__r[1] + 3), "▾")}
												</span>
											</th>),
(ui, __r) => (<th key={__r[1]}
												className={ui.className("leads-" + __r[1], __r[2])}
												tabIndex={"0"}
												title={__r[3]}
												aria-sort={__r[4]}
												data-native-key={"leads-" + __r[1]}
												onClick={(event) => ui.activate("leads-" + __r[1], event)}
											>
												{ui.text("leads-" + (__r[1] + 1), __r[5])}
												<span
													className={ui.className("leads-" + (__r[1] + 2), "v12a")}
													aria-hidden={"true"}
													data-native-key={"leads-" + (__r[1] + 2)}
												>
													{ui.text("leads-" + (__r[1] + 3), "▾")}
												</span>
												<span className={ui.className("leads-" + (__r[1] + 4), "mk")} data-native-key={"leads-" + (__r[1] + 4)}>
													{ui.text("leads-" + (__r[1] + 5), __r[6])}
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
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span className={ui.className("leads-" + (__r[1] + 2), "sub")} data-native-key={"leads-" + (__r[1] + 2)}>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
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
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span className={ui.className("leads-" + (__r[1] + 2), "sub")} data-native-key={"leads-" + (__r[1] + 2)}>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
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
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span className={ui.className("leads-" + (__r[1] + 2), "sub")} data-native-key={"leads-" + (__r[1] + 2)}>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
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
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span className={ui.className("leads-" + (__r[1] + 2), "sub")} data-native-key={"leads-" + (__r[1] + 2)}>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows6 = [
[0,946,"nowrap","Furnace oil (FO)"],
[1,948,"84,000","117 L/hr"],
[0,952,"r num","24"],
[1,954,"50,400","70 kg/hr"],
[1,958,"₹4,56,842","₹635/hr · 6.9%"]
]
const __tpl7 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-" + (__r[1] + 2)}
															>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows7 = [
[0,1014,"nowrap","Light diesel oil (LDO)"],
[1,1016,"98,000","194 L/hr"],
[0,1020,"r num","18"],
[1,1022,"66,640","132 kg/hr"],
[1,1026,"₹29,15,030","₹5,784/hr · 26.5%"]
]
const __tpl8 = [
(ui, __r) => (ui.visible("leads-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("leads-" + __r[1], " ")}
														data-lid={__r[2]}
														data-state={__r[3]}
														data-owner={__r[4]}
														data-stage={__r[5]}
														data-fuel={__r[6]}
														data-plant={__r[7]}
														data-prio={"High"}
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
														data-native-key={"leads-" + __r[1]}
														onClick={(event) => ui.activate("leads-" + __r[1], event)}
													>
														<td
															className={ui.className("leads-" + (__r[1] + 1), "sno")}
															aria-label={"S.No"}
															data-native-key={"leads-" + (__r[1] + 1)}
														></td>
														<td data-native-key={"leads-" + (__r[1] + 2)}>
															<span
																className={ui.className("leads-" + (__r[1] + 3), "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key={"leads-" + (__r[1] + 3)}
																onClick={(event) => ui.activate("leads-" + (__r[1] + 3), event)}
															>
																{ui.text("leads-" + (__r[1] + 4), __r[12])}
															</span>
															<span
																className={ui.className("leads-" + (__r[1] + 5), "sub")}
																data-native-key={"leads-" + (__r[1] + 5)}
															>
																{ui.text("leads-" + (__r[1] + 6), __r[13])}
																<span
																	className={ui.className("leads-" + (__r[1] + 7), "mono")}
																	data-native-key={"leads-" + (__r[1] + 7)}
																>
																	{ui.text("leads-" + (__r[1] + 8), __r[14])}
																</span>
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 9)}>
															{ui.text("leads-" + (__r[1] + 10), __r[15])}
															<span
																className={ui.className("leads-" + (__r[1] + 11), "sub")}
																data-native-key={"leads-" + (__r[1] + 11)}
															>
																{ui.text("leads-" + (__r[1] + 12), __r[16])}
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 13)}>
															{ui.text("leads-" + (__r[1] + 14), __r[17])}
														</td>
														<td data-native-key={"leads-" + (__r[1] + 15)}>
															{ui.text("leads-" + (__r[1] + 16), __r[18])}
															<span
																className={ui.className("leads-" + (__r[1] + 17), "sub")}
																data-native-key={"leads-" + (__r[1] + 17)}
															>
																{ui.text("leads-" + (__r[1] + 18), __r[19])}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key={"leads-" + (__r[1] + 19)}>
																<a
																	className={ui.className("leads-" + (__r[1] + 20), "ico")}
																	href={__r[20]}
																	title={__r[21]}
																	data-native-key={"leads-" + (__r[1] + 20)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 20), event)}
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
																		data-native-key={"leads-" + (__r[1] + 21)}
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key={"leads-" + (__r[1] + 22)}
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-" + (__r[1] + 23), "ico wa")}
																	href={
																		__r[22]
																	}
																	title={__r[23]}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key={"leads-" + (__r[1] + 23)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 23), event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key={"leads-" + (__r[1] + 24)}
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key={"leads-" + (__r[1] + 25)}
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 26), "nowrap")} data-native-key={"leads-" + (__r[1] + 26)}>
															{ui.text("leads-" + (__r[1] + 27), __r[24])}
														</td>
														<td className={ui.className("leads-" + (__r[1] + 28), "r num")} data-native-key={"leads-" + (__r[1] + 28)}>
															{ui.text("leads-" + (__r[1] + 29), __r[25])}
															<span
																className={ui.className("leads-" + (__r[1] + 30), "sub")}
																data-native-key={"leads-" + (__r[1] + 30)}
															>
																{ui.text("leads-" + (__r[1] + 31), __r[26])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 32), "r num")} data-native-key={"leads-" + (__r[1] + 32)}>
															{ui.text("leads-" + (__r[1] + 33), __r[27])}
														</td>
														<td className={ui.className("leads-" + (__r[1] + 34), "r num")} data-native-key={"leads-" + (__r[1] + 34)}>
															{ui.text("leads-" + (__r[1] + 35), __r[28])}
															<span
																className={ui.className("leads-" + (__r[1] + 36), "sub")}
																data-native-key={"leads-" + (__r[1] + 36)}
															>
																{ui.text("leads-" + (__r[1] + 37), __r[29])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 38), "r num")} data-native-key={"leads-" + (__r[1] + 38)}>
															{ui.text("leads-" + (__r[1] + 39), __r[30])}
															<span
																className={ui.className("leads-" + (__r[1] + 40), "sub")}
																data-native-key={"leads-" + (__r[1] + 40)}
															>
																{ui.text("leads-" + (__r[1] + 41), __r[31])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 42), "r num")} data-native-key={"leads-" + (__r[1] + 42)}>
															<b data-native-key={"leads-" + (__r[1] + 43)}>{ui.text("leads-" + (__r[1] + 44), __r[32])}</b>
															<span
																className={ui.className("leads-" + (__r[1] + 45), "scorebar")}
																data-native-key={"leads-" + (__r[1] + 45)}
															>
																<i style={{ width: __r[33] }} data-native-key={"leads-" + (__r[1] + 46)}></i>
															</span>
															<br data-native-key={"leads-" + (__r[1] + 47)} />
															<span
																className={ui.className("leads-" + (__r[1] + 48), "pill hot")}
																data-native-key={"leads-" + (__r[1] + 48)}
															>
																{ui.text("leads-" + (__r[1] + 49), "High")}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 50), "nowrap")} data-native-key={"leads-" + (__r[1] + 50)}>
															<span
																className={ui.className("leads-" + (__r[1] + 51), "pill stage")}
																data-native-key={"leads-" + (__r[1] + 51)}
															>
																{ui.text("leads-" + (__r[1] + 52), __r[34])}
															</span>
														</td>
														<td
															className={ui.className("leads-" + (__r[1] + 53), "nowrap ")}
															data-native-key={"leads-" + (__r[1] + 53)}
														>
															{ui.text("leads-" + (__r[1] + 54), __r[35])}
														</td>
														<td data-native-key={"leads-" + (__r[1] + 55)}>
															{ui.text("leads-" + (__r[1] + 56), __r[36])}
															<span
																className={ui.className("leads-" + (__r[1] + 57), "sub")}
																data-native-key={"leads-" + (__r[1] + 57)}
															>
																{ui.text("leads-" + (__r[1] + 58), __r[37])}
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 59)}>
															<div
																className={ui.className("leads-" + (__r[1] + 60), "menu")}
																data-native-key={"leads-" + (__r[1] + 60)}
															>
																<span
																	className={ui.className("leads-" + (__r[1] + 61), "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key={"leads-" + (__r[1] + 61)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 61), event)}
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
																		data-native-key={"leads-" + (__r[1] + 62)}
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 63)}
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 64)}
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 65)}
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("leads-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("leads-" + __r[1], " ")}
														data-lid={__r[2]}
														data-state={"Telangana"}
														data-owner={__r[3]}
														data-stage={__r[4]}
														data-fuel={"Light diesel oil (LDO)"}
														data-plant={__r[5]}
														data-prio={"High"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={__r[6]}
														data-sav={__r[7]}
														data-won={"0"}
														data-text={
															__r[8]
														}
														data-lead-id={__r[9]}
														data-native-key={"leads-" + __r[1]}
														onClick={(event) => ui.activate("leads-" + __r[1], event)}
													>
														<td
															className={ui.className("leads-" + (__r[1] + 1), "sno")}
															aria-label={"S.No"}
															data-native-key={"leads-" + (__r[1] + 1)}
														></td>
														<td data-native-key={"leads-" + (__r[1] + 2)}>
															<span
																className={ui.className("leads-" + (__r[1] + 3), "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key={"leads-" + (__r[1] + 3)}
																onClick={(event) => ui.activate("leads-" + (__r[1] + 3), event)}
															>
																{ui.text("leads-" + (__r[1] + 4), __r[10])}
															</span>
															<span
																className={ui.className("leads-" + (__r[1] + 5), "sub")}
																data-native-key={"leads-" + (__r[1] + 5)}
															>
																{ui.text("leads-" + (__r[1] + 6), __r[11])}
																<span
																	className={ui.className("leads-" + (__r[1] + 7), "mono")}
																	data-native-key={"leads-" + (__r[1] + 7)}
																>
																	{ui.text("leads-" + (__r[1] + 8), __r[12])}
																</span>
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 9)}>
															{ui.text("leads-" + (__r[1] + 10), __r[13])}
															<span
																className={ui.className("leads-" + (__r[1] + 11), "sub")}
																data-native-key={"leads-" + (__r[1] + 11)}
															>
																{ui.text("leads-" + (__r[1] + 12), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 13)}>{ui.text("leads-" + (__r[1] + 14), __r[14])}</td>
														<td data-native-key={"leads-" + (__r[1] + 15)}>
															{ui.text("leads-" + (__r[1] + 16), __r[15])}
															<span
																className={ui.className("leads-" + (__r[1] + 17), "sub")}
																data-native-key={"leads-" + (__r[1] + 17)}
															>
																{ui.text("leads-" + (__r[1] + 18), __r[16])}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key={"leads-" + (__r[1] + 19)}>
																<a
																	className={ui.className("leads-" + (__r[1] + 20), "ico")}
																	href={__r[17]}
																	title={__r[18]}
																	data-native-key={"leads-" + (__r[1] + 20)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 20), event)}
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
																		data-native-key={"leads-" + (__r[1] + 21)}
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key={"leads-" + (__r[1] + 22)}
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-" + (__r[1] + 23), "ico wa")}
																	href={
																		__r[19]
																	}
																	title={__r[20]}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key={"leads-" + (__r[1] + 23)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 23), event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key={"leads-" + (__r[1] + 24)}
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key={"leads-" + (__r[1] + 25)}
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 26), "nowrap")} data-native-key={"leads-" + (__r[1] + 26)}>
															{ui.text("leads-" + (__r[1] + 27), "Light diesel oil (LDO)")}
														</td>
														<td className={ui.className("leads-" + (__r[1] + 28), "r num")} data-native-key={"leads-" + (__r[1] + 28)}>
															{ui.text("leads-" + (__r[1] + 29), __r[21])}
															<span
																className={ui.className("leads-" + (__r[1] + 30), "sub")}
																data-native-key={"leads-" + (__r[1] + 30)}
															>
																{ui.text("leads-" + (__r[1] + 31), __r[22])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 32), "r num")} data-native-key={"leads-" + (__r[1] + 32)}>
															{ui.text("leads-" + (__r[1] + 33), __r[23])}
														</td>
														<td className={ui.className("leads-" + (__r[1] + 34), "r num")} data-native-key={"leads-" + (__r[1] + 34)}>
															{ui.text("leads-" + (__r[1] + 35), __r[24])}
															<span
																className={ui.className("leads-" + (__r[1] + 36), "sub")}
																data-native-key={"leads-" + (__r[1] + 36)}
															>
																{ui.text("leads-" + (__r[1] + 37), __r[25])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 38), "r num")} data-native-key={"leads-" + (__r[1] + 38)}>
															{ui.text("leads-" + (__r[1] + 39), __r[26])}
															<span
																className={ui.className("leads-" + (__r[1] + 40), "sub")}
																data-native-key={"leads-" + (__r[1] + 40)}
															>
																{ui.text("leads-" + (__r[1] + 41), __r[27])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 42), "r num")} data-native-key={"leads-" + (__r[1] + 42)}>
															<b data-native-key={"leads-" + (__r[1] + 43)}>{ui.text("leads-" + (__r[1] + 44), __r[28])}</b>
															<span
																className={ui.className("leads-" + (__r[1] + 45), "scorebar")}
																data-native-key={"leads-" + (__r[1] + 45)}
															>
																<i style={{ width: __r[29] }} data-native-key={"leads-" + (__r[1] + 46)}></i>
															</span>
															<br data-native-key={"leads-" + (__r[1] + 47)} />
															<span
																className={ui.className("leads-" + (__r[1] + 48), "pill hot")}
																data-native-key={"leads-" + (__r[1] + 48)}
															>
																{ui.text("leads-" + (__r[1] + 49), "High")}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 50), "nowrap")} data-native-key={"leads-" + (__r[1] + 50)}>
															<span
																className={ui.className("leads-" + (__r[1] + 51), "pill stage")}
																data-native-key={"leads-" + (__r[1] + 51)}
															>
																{ui.text("leads-" + (__r[1] + 52), __r[30])}
															</span>
														</td>
														<td
															className={ui.className("leads-" + (__r[1] + 53), "nowrap ")}
															data-native-key={"leads-" + (__r[1] + 53)}
														>
															{ui.text("leads-" + (__r[1] + 54), __r[31])}
														</td>
														<td data-native-key={"leads-" + (__r[1] + 55)}>
															{ui.text("leads-" + (__r[1] + 56), __r[32])}
															<span
																className={ui.className("leads-" + (__r[1] + 57), "sub")}
																data-native-key={"leads-" + (__r[1] + 57)}
															>
																{ui.text("leads-" + (__r[1] + 58), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 59)}>
															<div
																className={ui.className("leads-" + (__r[1] + 60), "menu")}
																data-native-key={"leads-" + (__r[1] + 60)}
															>
																<span
																	className={ui.className("leads-" + (__r[1] + 61), "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key={"leads-" + (__r[1] + 61)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 61), event)}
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
																		data-native-key={"leads-" + (__r[1] + 62)}
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 63)}
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 64)}
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 65)}
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-" + (__r[1] + 66), "dropdown")}
																	hidden={true}
																	data-native-key={"leads-" + (__r[1] + 66)}
																>
																	<div data-native-key={"leads-" + (__r[1] + 67)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-" + (__r[1] + 68)}
																		>
																			<path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key={"leads-" + (__r[1] + 69)}></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 70), " Edit lead")}
																	</div>
																	<div data-native-key={"leads-" + (__r[1] + 71)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-" + (__r[1] + 72)}
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key={"leads-" + (__r[1] + 73)}
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key={"leads-" + (__r[1] + 74)}></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 75), " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-" + (__r[1] + 76), "pb-gen")}
																		data-native-key={"leads-" + (__r[1] + 76)}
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
																			data-native-key={"leads-" + (__r[1] + 77)}
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-" + (__r[1] + 78)}></path>
																			<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key={"leads-" + (__r[1] + 79)}></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 80), " Generate proposal")}
																	</div>
																	<div data-native-key={"leads-" + (__r[1] + 81)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-" + (__r[1] + 82)}
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key={"leads-" + (__r[1] + 83)}
																			></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 84), " Download estimate")}
																	</div>
																	<hr data-native-key={"leads-" + (__r[1] + 85)} />
																	<div
																		className={ui.className("leads-" + (__r[1] + 86), "danger")}
																		data-native-key={"leads-" + (__r[1] + 86)}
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
																			data-native-key={"leads-" + (__r[1] + 87)}
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key={"leads-" + (__r[1] + 88)}
																			></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 89), " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-" + (__r[1] + 90), "mk")}
																	data-native-key={"leads-" + (__r[1] + 90)}
																>
																	{ui.text("leads-" + (__r[1] + 91), "10")}
																</span>
															</div>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("leads-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("leads-" + __r[1], " ")}
														data-lid={__r[2]}
														data-state={"Telangana"}
														data-owner={__r[3]}
														data-stage={__r[4]}
														data-fuel={"Furnace oil (FO)"}
														data-plant={__r[5]}
														data-prio={__r[6]}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={__r[7]}
														data-sav={__r[8]}
														data-won={"0"}
														data-text={
															__r[9]
														}
														data-lead-id={__r[10]}
														data-native-key={"leads-" + __r[1]}
														onClick={(event) => ui.activate("leads-" + __r[1], event)}
													>
														<td
															className={ui.className("leads-" + (__r[1] + 1), "sno")}
															aria-label={"S.No"}
															data-native-key={"leads-" + (__r[1] + 1)}
														></td>
														<td data-native-key={"leads-" + (__r[1] + 2)}>
															<span
																className={ui.className("leads-" + (__r[1] + 3), "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key={"leads-" + (__r[1] + 3)}
																onClick={(event) => ui.activate("leads-" + (__r[1] + 3), event)}
															>
																{ui.text("leads-" + (__r[1] + 4), __r[11])}
															</span>
															<span
																className={ui.className("leads-" + (__r[1] + 5), "sub")}
																data-native-key={"leads-" + (__r[1] + 5)}
															>
																{ui.text("leads-" + (__r[1] + 6), __r[12])}
																<span
																	className={ui.className("leads-" + (__r[1] + 7), "mono")}
																	data-native-key={"leads-" + (__r[1] + 7)}
																>
																	{ui.text("leads-" + (__r[1] + 8), __r[13])}
																</span>
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 9)}>
															{ui.text("leads-" + (__r[1] + 10), __r[14])}
															<span
																className={ui.className("leads-" + (__r[1] + 11), "sub")}
																data-native-key={"leads-" + (__r[1] + 11)}
															>
																{ui.text("leads-" + (__r[1] + 12), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 13)}>
															{ui.text("leads-" + (__r[1] + 14), __r[15])}
														</td>
														<td data-native-key={"leads-" + (__r[1] + 15)}>
															{ui.text("leads-" + (__r[1] + 16), __r[16])}
															<span
																className={ui.className("leads-" + (__r[1] + 17), "sub")}
																data-native-key={"leads-" + (__r[1] + 17)}
															>
																{ui.text("leads-" + (__r[1] + 18), __r[17])}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key={"leads-" + (__r[1] + 19)}>
																<a
																	className={ui.className("leads-" + (__r[1] + 20), "ico")}
																	href={__r[18]}
																	title={__r[19]}
																	data-native-key={"leads-" + (__r[1] + 20)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 20), event)}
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
																		data-native-key={"leads-" + (__r[1] + 21)}
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key={"leads-" + (__r[1] + 22)}
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-" + (__r[1] + 23), "ico wa")}
																	href={
																		__r[20]
																	}
																	title={__r[21]}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key={"leads-" + (__r[1] + 23)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 23), event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key={"leads-" + (__r[1] + 24)}
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key={"leads-" + (__r[1] + 25)}
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 26), "nowrap")} data-native-key={"leads-" + (__r[1] + 26)}>
															{ui.text("leads-" + (__r[1] + 27), "Furnace oil (FO)")}
														</td>
														<td className={ui.className("leads-" + (__r[1] + 28), "r num")} data-native-key={"leads-" + (__r[1] + 28)}>
															{ui.text("leads-" + (__r[1] + 29), __r[22])}
															<span
																className={ui.className("leads-" + (__r[1] + 30), "sub")}
																data-native-key={"leads-" + (__r[1] + 30)}
															>
																{ui.text("leads-" + (__r[1] + 31), __r[23])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 32), "r num")} data-native-key={"leads-" + (__r[1] + 32)}>
															{ui.text("leads-" + (__r[1] + 33), __r[24])}
														</td>
														<td className={ui.className("leads-" + (__r[1] + 34), "r num")} data-native-key={"leads-" + (__r[1] + 34)}>
															{ui.text("leads-" + (__r[1] + 35), __r[25])}
															<span
																className={ui.className("leads-" + (__r[1] + 36), "sub")}
																data-native-key={"leads-" + (__r[1] + 36)}
															>
																{ui.text("leads-" + (__r[1] + 37), __r[26])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 38), "r num")} data-native-key={"leads-" + (__r[1] + 38)}>
															{ui.text("leads-" + (__r[1] + 39), __r[27])}
															<span
																className={ui.className("leads-" + (__r[1] + 40), "sub")}
																data-native-key={"leads-" + (__r[1] + 40)}
															>
																{ui.text("leads-" + (__r[1] + 41), __r[28])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 42), "r num")} data-native-key={"leads-" + (__r[1] + 42)}>
															<b data-native-key={"leads-" + (__r[1] + 43)}>{ui.text("leads-" + (__r[1] + 44), __r[29])}</b>
															<span
																className={ui.className("leads-" + (__r[1] + 45), "scorebar")}
																data-native-key={"leads-" + (__r[1] + 45)}
															>
																<i style={{ width: __r[30] }} data-native-key={"leads-" + (__r[1] + 46)}></i>
															</span>
															<br data-native-key={"leads-" + (__r[1] + 47)} />
															<span
																className={ui.className("leads-" + (__r[1] + 48), __r[31])}
																data-native-key={"leads-" + (__r[1] + 48)}
															>
																{ui.text("leads-" + (__r[1] + 49), __r[32])}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 50), "nowrap")} data-native-key={"leads-" + (__r[1] + 50)}>
															<span
																className={ui.className("leads-" + (__r[1] + 51), "pill stage")}
																data-native-key={"leads-" + (__r[1] + 51)}
															>
																{ui.text("leads-" + (__r[1] + 52), __r[33])}
															</span>
														</td>
														<td
															className={ui.className("leads-" + (__r[1] + 53), "nowrap ")}
															data-native-key={"leads-" + (__r[1] + 53)}
														>
															{ui.text("leads-" + (__r[1] + 54), __r[34])}
														</td>
														<td data-native-key={"leads-" + (__r[1] + 55)}>
															{ui.text("leads-" + (__r[1] + 56), __r[35])}
															<span
																className={ui.className("leads-" + (__r[1] + 57), "sub")}
																data-native-key={"leads-" + (__r[1] + 57)}
															>
																{ui.text("leads-" + (__r[1] + 58), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 59)}>
															<div
																className={ui.className("leads-" + (__r[1] + 60), "menu")}
																data-native-key={"leads-" + (__r[1] + 60)}
															>
																<span
																	className={ui.className("leads-" + (__r[1] + 61), "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key={"leads-" + (__r[1] + 61)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 61), event)}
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
																		data-native-key={"leads-" + (__r[1] + 62)}
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 63)}
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 64)}
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 65)}
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-" + (__r[1] + 66), "dropdown")}
																	hidden={true}
																	data-native-key={"leads-" + (__r[1] + 66)}
																>
																	<div data-native-key={"leads-" + (__r[1] + 67)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-" + (__r[1] + 68)}
																		>
																			<path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key={"leads-" + (__r[1] + 69)}></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 70), " Edit lead")}
																	</div>
																	<div data-native-key={"leads-" + (__r[1] + 71)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-" + (__r[1] + 72)}
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key={"leads-" + (__r[1] + 73)}
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key={"leads-" + (__r[1] + 74)}></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 75), " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-" + (__r[1] + 76), "pb-gen")}
																		data-native-key={"leads-" + (__r[1] + 76)}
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
																			data-native-key={"leads-" + (__r[1] + 77)}
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-" + (__r[1] + 78)}></path>
																			<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key={"leads-" + (__r[1] + 79)}></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 80), " Generate proposal")}
																	</div>
																	<div data-native-key={"leads-" + (__r[1] + 81)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-" + (__r[1] + 82)}
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key={"leads-" + (__r[1] + 83)}
																			></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 84), " Download estimate")}
																	</div>
																	<hr data-native-key={"leads-" + (__r[1] + 85)} />
																	<div
																		className={ui.className("leads-" + (__r[1] + 86), "danger")}
																		data-native-key={"leads-" + (__r[1] + 86)}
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
																			data-native-key={"leads-" + (__r[1] + 87)}
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key={"leads-" + (__r[1] + 88)}
																			></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 89), " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-" + (__r[1] + 90), "mk")}
																	data-native-key={"leads-" + (__r[1] + 90)}
																>
																	{ui.text("leads-" + (__r[1] + 91), "10")}
																</span>
															</div>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("leads-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("leads-" + __r[1], " ")}
														data-lid={"L-0198"}
														data-state={"Telangana"}
														data-owner={"Ravi Kumar"}
														data-stage={"Proposal Sent"}
														data-fuel={"HSD / diesel"}
														data-plant={"Food processing"}
														data-prio={"High"}
														data-open={"1"}
														data-due={"1"}
														data-over={"0"}
														data-today={"1"}
														data-kg={"5850"}
														data-sav={"179375"}
														data-won={"0"}
														data-text={
															"kakatiya foods nacharam telangana suresh 98xxx xxxxx quote sent; gst certificate needed before the supply agreement. l-0198 ravi kumar food processing"
														}
														data-lead-id={"L-0198"}
														data-native-key={"leads-" + __r[1]}
														onClick={(event) => ui.activate("leads-" + __r[1], event)}
													>
														<td
															className={ui.className("leads-" + (__r[1] + 1), "sno")}
															aria-label={"S.No"}
															data-native-key={"leads-" + (__r[1] + 1)}
														></td>
														<td data-native-key={"leads-" + (__r[1] + 2)}>
															<span
																className={ui.className("leads-" + (__r[1] + 3), "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key={"leads-" + (__r[1] + 3)}
																onClick={(event) => ui.activate("leads-" + (__r[1] + 3), event)}
															>
																{ui.text("leads-" + (__r[1] + 4), "Kakatiya Foods")}
															</span>
															<span
																className={ui.className("leads-" + (__r[1] + 5), "sub")}
																data-native-key={"leads-" + (__r[1] + 5)}
															>
																{ui.text("leads-" + (__r[1] + 6), "Fryer · steam boiler · ")}
																<span
																	className={ui.className("leads-" + (__r[1] + 7), "mono")}
																	data-native-key={"leads-" + (__r[1] + 7)}
																>
																	{ui.text("leads-" + (__r[1] + 8), "L-0198")}
																</span>
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 9)}>
															{ui.text("leads-" + (__r[1] + 10), "Nacharam")}
															<span
																className={ui.className("leads-" + (__r[1] + 11), "sub")}
																data-native-key={"leads-" + (__r[1] + 11)}
															>
																{ui.text("leads-" + (__r[1] + 12), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 13)}>{ui.text("leads-" + (__r[1] + 14), "Food processing")}</td>
														<td data-native-key={"leads-" + (__r[1] + 15)}>
															{ui.text("leads-" + (__r[1] + 16), "Suresh")}
															<span
																className={ui.className("leads-" + (__r[1] + 17), "sub")}
																data-native-key={"leads-" + (__r[1] + 17)}
															>
																{ui.text("leads-" + (__r[1] + 18), "Owner")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key={"leads-" + (__r[1] + 19)}>
																<a
																	className={ui.className("leads-" + (__r[1] + 20), "ico")}
																	href={"tel:+919000020198"}
																	title={"Call +91 90000 20198"}
																	data-native-key={"leads-" + (__r[1] + 20)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 20), event)}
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
																		data-native-key={"leads-" + (__r[1] + 21)}
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key={"leads-" + (__r[1] + 22)}
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-" + (__r[1] + 23), "ico wa")}
																	href={
																		"https://wa.me/919000020198?text=Hello%20Suresh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Kakatiya%20Foods."
																	}
																	title={"WhatsApp +91 90000 20198"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key={"leads-" + (__r[1] + 23)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 23), event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key={"leads-" + (__r[1] + 24)}
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key={"leads-" + (__r[1] + 25)}
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 26), "nowrap")} data-native-key={"leads-" + (__r[1] + 26)}>
															{ui.text("leads-" + (__r[1] + 27), "HSD / diesel")}
														</td>
														<td className={ui.className("leads-" + (__r[1] + 28), "r num")} data-native-key={"leads-" + (__r[1] + 28)}>
															{ui.text("leads-" + (__r[1] + 29), "9,000")}
															<span
																className={ui.className("leads-" + (__r[1] + 30), "sub")}
																data-native-key={"leads-" + (__r[1] + 30)}
															>
																{ui.text("leads-" + (__r[1] + 31), "25 L/hr")}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 32), "r num")} data-native-key={"leads-" + (__r[1] + 32)}>
															{ui.text("leads-" + (__r[1] + 33), "12")}
														</td>
														<td className={ui.className("leads-" + (__r[1] + 34), "r num")} data-native-key={"leads-" + (__r[1] + 34)}>
															{ui.text("leads-" + (__r[1] + 35), "5,850")}
															<span
																className={ui.className("leads-" + (__r[1] + 36), "sub")}
																data-native-key={"leads-" + (__r[1] + 36)}
															>
																{ui.text("leads-" + (__r[1] + 37), "16 kg/hr")}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 38), "r num")} data-native-key={"leads-" + (__r[1] + 38)}>
															{ui.text("leads-" + (__r[1] + 39), "₹1,79,375")}
															<span
																className={ui.className("leads-" + (__r[1] + 40), "sub")}
																data-native-key={"leads-" + (__r[1] + 40)}
															>
																{ui.text("leads-" + (__r[1] + 41), "₹498/hr · 20.1%")}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 42), "r num")} data-native-key={"leads-" + (__r[1] + 42)}>
															<b data-native-key={"leads-" + (__r[1] + 43)}>{ui.text("leads-" + (__r[1] + 44), "71")}</b>
															<span
																className={ui.className("leads-" + (__r[1] + 45), "scorebar")}
																data-native-key={"leads-" + (__r[1] + 45)}
															>
																<i style={{ width: "71%" }} data-native-key={"leads-" + (__r[1] + 46)}></i>
															</span>
															<br data-native-key={"leads-" + (__r[1] + 47)} />
															<span
																className={ui.className("leads-" + (__r[1] + 48), "pill hot")}
																data-native-key={"leads-" + (__r[1] + 48)}
															>
																{ui.text("leads-" + (__r[1] + 49), "High")}
															</span>
														</td>
														<td className={ui.className("leads-" + (__r[1] + 50), "nowrap")} data-native-key={"leads-" + (__r[1] + 50)}>
															<span
																className={ui.className("leads-" + (__r[1] + 51), "pill stage")}
																data-native-key={"leads-" + (__r[1] + 51)}
															>
																{ui.text("leads-" + (__r[1] + 52), "Proposal Sent")}
															</span>
														</td>
														<td
															className={ui.className("leads-" + (__r[1] + 53), "nowrap due-today")}
															data-native-key={"leads-" + (__r[1] + 53)}
														>
															{ui.text("leads-" + (__r[1] + 54), "03-Dec-2026")}
															<span
																className={ui.className("leads-" + (__r[1] + 55), "sub")}
																data-native-key={"leads-" + (__r[1] + 55)}
															>
																{ui.text("leads-" + (__r[1] + 56), "today")}
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 57)}>
															{ui.text("leads-" + (__r[1] + 58), "Ravi Kumar")}
															<span
																className={ui.className("leads-" + (__r[1] + 59), "sub")}
																data-native-key={"leads-" + (__r[1] + 59)}
															>
																{ui.text("leads-" + (__r[1] + 60), "Telangana")}
															</span>
														</td>
														<td data-native-key={"leads-" + (__r[1] + 61)}>
															<div
																className={ui.className("leads-" + (__r[1] + 62), "menu")}
																data-native-key={"leads-" + (__r[1] + 62)}
															>
																<span
																	className={ui.className("leads-" + (__r[1] + 63), "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key={"leads-" + (__r[1] + 63)}
																	onClick={(event) => ui.activate("leads-" + (__r[1] + 63), event)}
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
																		data-native-key={"leads-" + (__r[1] + 64)}
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 65)}
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 66)}
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key={"leads-" + (__r[1] + 67)}
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-" + (__r[1] + 68), "dropdown")}
																	hidden={true}
																	data-native-key={"leads-" + (__r[1] + 68)}
																>
																	<div data-native-key={"leads-" + (__r[1] + 69)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-" + (__r[1] + 70)}
																		>
																			<path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key={"leads-" + (__r[1] + 71)}></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 72), " Edit lead")}
																	</div>
																	<div data-native-key={"leads-" + (__r[1] + 73)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-" + (__r[1] + 74)}
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key={"leads-" + (__r[1] + 75)}
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key={"leads-" + (__r[1] + 76)}></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 77), " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-" + (__r[1] + 78), "pb-gen")}
																		data-native-key={"leads-" + (__r[1] + 78)}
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
																			data-native-key={"leads-" + (__r[1] + 79)}
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-" + (__r[1] + 80)}></path>
																			<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key={"leads-" + (__r[1] + 81)}></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 82), " Generate proposal")}
																	</div>
																	<div data-native-key={"leads-" + (__r[1] + 83)}>
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key={"leads-" + (__r[1] + 84)}
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key={"leads-" + (__r[1] + 85)}
																			></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 86), " Download estimate")}
																	</div>
																	<hr data-native-key={"leads-" + (__r[1] + 87)} />
																	<div
																		className={ui.className("leads-" + (__r[1] + 88), "danger")}
																		data-native-key={"leads-" + (__r[1] + 88)}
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
																			data-native-key={"leads-" + (__r[1] + 89)}
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key={"leads-" + (__r[1] + 90)}
																			></path>
																		</svg>
																		{ui.text("leads-" + (__r[1] + 91), " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-" + (__r[1] + 92), "mk")}
																	data-native-key={"leads-" + (__r[1] + 92)}
																>
																	{ui.text("leads-" + (__r[1] + 93), "10")}
																</span>
															</div>
														</td>
													</tr>
												))
]
const __rows8 = [
[0,1054,"L-0533","Karnataka","Ravi Teja","Negotiation","Light diesel oil (LDO)","Forging & heat treatment","31824","1392075","peenya forge works bengaluru karnataka t. gowda 98xxx xxxxx site survey done; pricing under negotiation. l-0533 ravi teja forging & heat treatment","L-0533","Peenya Forge Works","Forging furnace · 1 t/hr billets · ","L-0533","Bengaluru","Karnataka","Forging & heat treatment","T. Gowda","Managing Director","tel:+919000020533","Call +91 90000 20533","https://wa.me/919000020533?text=Hello%20T.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Peenya%20Forge%20Works.","WhatsApp +91 90000 20533","Light diesel oil (LDO)","46,800","113 L/hr","16","31,824","77 kg/hr","₹13,92,075","₹3,346/hr · 26.5%","80","80%","Negotiation","05-Dec-2026","Ravi Teja","Karnataka"],
[0,1120,"L-0501","Odisha","Bijay Nayak","Qualified","Furnace oil (FO)","Steel re-rolling mills","93600","848422","rourkela steel re-rolling mills ltd rourkela odisha s. k. mohanty 98xxx xxxxx two reheating furnaces on fo; wants a trial on one furnace first. l-0501 bijay nayak steel re-rolling mills","L-0501","Rourkela Steel Re-Rolling Mills Ltd","Reheating furnace · 40 TPH · ","L-0501","Rourkela","Odisha","Steel re-rolling mills","S. K. Mohanty","Works Manager","tel:+919000020501","Call +91 90000 20501","https://wa.me/919000020501?text=Hello%20S.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Rourkela%20Steel%20Re-Rolling%20Mills%20Ltd.","WhatsApp +91 90000 20501","Furnace oil (FO)","1,56,000","300 L/hr","20","93,600","180 kg/hr","₹8,48,422","₹1,632/hr · 6.9%","80","80%","Qualified","07-Dec-2026","Bijay Nayak","Odisha"],
[0,1186,"L-0536","Karnataka","Ravi Teja","Site Survey","Furnace oil (FO)","Textiles, dyeing & processing","50400","456842","hubli textile processors hubballi karnataka v. kulkarni 98xxx xxxxx survey booked for next week. l-0536 ravi teja textiles, dyeing & processing","L-0536","Hubli Textile Processors","Thermic fluid heater · 10 lakh kcal/hr · ","L-0536","Hubballi","Karnataka","Textiles, dyeing & processing","V. Kulkarni","GM","tel:+919000020536","Call +91 90000 20536","https://wa.me/919000020536?text=Hello%20V.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Hubli%20Textile%20Processors.","WhatsApp +91 90000 20536","Furnace oil (FO)","84,000","150 L/hr","20","50,400","90 kg/hr","₹4,56,842","₹816/hr · 6.9%","78","78%","Site Survey","09-Dec-2026","Ravi Teja","Karnataka"],
[1,1252,"L-0161","Sneha Verma","Negotiation","Foundry","6120","267707","mrk castings balanagar telangana mahesh 98xxx xxxxx revised quote with 3% discount on the burner package; 30% advance with the po. l-0161 sneha verma foundry","L-0161","MRK Castings","Ladle pre-heater · core oven · ","L-0161","Balanagar","Foundry","Mahesh","Purchase Manager","tel:+919000020161","Call +91 90000 20161","https://wa.me/919000020161?text=Hello%20Mahesh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20MRK%20Castings.","WhatsApp +91 90000 20161","9,000","19 L/hr","16","6,120","13 kg/hr","₹2,67,707","₹558/hr · 26.5%","78","78%","Negotiation","04-Dec-2026","Sneha Verma"],
[2,1344,"L-0447","Sneha Verma","Negotiation","Aluminium & non-ferrous","High","9600","87018","deccan alloys pvt ltd cherlapally telangana k. srinivas rao 98xxx xxxxx two furnaces on furnace oil; lpg for furnace 1 first. board approval needed above ₹30 l. l-0447 sneha verma aluminium & non-ferrous","L-0447","Deccan Alloys Pvt Ltd","Melting furnace × 2 · 4 t/hr · ","L-0447","Cherlapally","Aluminium & non-ferrous","K. Srinivas Rao","Plant Head","tel:+919000020447","Call +91 90000 20447","https://wa.me/919000020447?text=Hello%20K.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Deccan%20Alloys%20Pvt%20Ltd.","WhatsApp +91 90000 20447","16,000","27 L/hr","20","9,600","16 kg/hr","₹87,018","₹145/hr · 6.9%","74","74%","pill hot","High","Negotiation","05-Dec-2026","Sneha Verma"],
[1,1436,"L-0207","Akshay","Site Survey","Plastics & PVC","7480","327197","venus polymers cherlapally telangana imran 98xxx xxxxx energy audit data collected 30-nov. l-0207 akshay plastics & pvc","L-0207","Venus Polymers","Thermic fluid heater · ","L-0207","Cherlapally","Plastics & PVC","Imran","Plant Manager","tel:+919000020207","Call +91 90000 20207","https://wa.me/919000020207?text=Hello%20Imran%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Venus%20Polymers.","WhatsApp +91 90000 20207","11,000","18 L/hr","20","7,480","12 kg/hr","₹3,27,197","₹545/hr · 26.5%","73","73%","Site Survey","08-Dec-2026","Akshay"],
[3,1528],
[2,1622,"L-0214","Anil","Site Survey","Chemicals, dyes & paints","Medium","13200","119649","sri venkateswara industries pashamylaram telangana venkat 98xxx xxxxx site photos shared with design; heater room needs a second exit. l-0214 anil chemicals, dyes & paints","L-0214","Sri Venkateswara Industries","Thermic fluid heater · 8 lakh kcal/hr · ","L-0214","Pashamylaram","Chemicals, dyes & paints","Venkat","Director","tel:+919000020214","Call +91 90000 20214","https://wa.me/919000020214?text=Hello%20Venkat%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Sri%20Venkateswara%20Industries.","WhatsApp +91 90000 20214","22,000","31 L/hr","24","13,200","18 kg/hr","₹1,19,649","₹166/hr · 6.9%","68","68%","pill warm","Medium","Site Survey","06-Dec-2026","Anil"]
]
const __tpl9 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-" + (__r[1] + 2)}
															>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows9 = [
[0,1740,"nowrap","Light diesel oil (LDO)"],
[1,1742,"61,600","110 L/hr"],
[0,1746,"r num","20"],
[1,1748,"41,888","75 kg/hr"],
[1,1752,"₹18,32,304","₹3,272/hr · 26.5%"]
]
const __tpl10 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-" + (__r[1] + 2)}
															>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows10 = [
[0,1808,"nowrap","Furnace oil (FO)"],
[1,1810,"30,000","50 L/hr"],
[0,1814,"r num","20"],
[1,1816,"18,000","30 kg/hr"],
[1,1820,"₹1,63,158","₹272/hr · 6.9%"]
]
const __tpl11 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-" + (__r[1] + 2)}
															>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows11 = [
[0,1902,"nowrap","HSD / diesel"],
[1,1904,"60,000","83 L/hr"],
[0,1908,"r num","24"],
[1,1910,"39,000","54 kg/hr"],
[1,1914,"₹11,95,836","₹1,661/hr · 20.1%"]
]
const __tpl12 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-" + (__r[1] + 2)}
															>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows12 = [
[0,2058,"nowrap","Furnace oil (FO)"],
[1,2060,"39,000","125 L/hr"],
[0,2064,"r num","12"],
[1,2066,"23,400","75 kg/hr"],
[1,2070,"₹2,12,105","₹680/hr · 6.9%"]
]
const __tpl13 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-" + (__r[1] + 2)}
															>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows13 = [
[0,2124,"nowrap","HSD / diesel"],
[1,2126,"6,000","12 L/hr"],
[0,2130,"r num","16"],
[1,2132,"3,900","8 kg/hr"],
[1,2136,"₹1,19,584","₹249/hr · 20.1%"]
]
const __tpl14 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-" + (__r[1] + 2)}
															>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows14 = [
[0,2218,"nowrap","HSD / diesel"],
[1,2220,"12,000","25 L/hr"],
[0,2224,"r num","16"],
[1,2226,"7,800","16 kg/hr"],
[1,2230,"₹2,39,167","₹498/hr · 20.1%"]
]
const __tpl15 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[2])}
															<span
																className={ui.className("leads-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-" + (__r[1] + 2)}
															>
																{ui.text("leads-" + (__r[1] + 3), __r[3])}
															</span>
														</td>)
]
const __rows15 = [
[0,2303,"nowrap","HSD / diesel"],
[1,2305,"31,200","100 L/hr"],
[0,2309,"r num","12"],
[1,2311,"20,280","65 kg/hr"],
[1,2315,"₹6,21,835","₹1,993/hr · 20.1%"]
]
const __tpl16 = [
(ui, __r) => (<td key={__r[1]} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), "Plant head (name to confirm)")}
															<span
																className={ui.className("leads-" + (__r[1] + 2), "sub")}
																data-native-key={"leads-" + (__r[1] + 2)}
															>
																{ui.text("leads-" + (__r[1] + 3), "Plant Head")}
															</span>
														</td>),
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>)
]
const __rows16 = [
[0,2360],
[1,2364,"nowrap","Furnace oil (FO)"],
[1,2366,"r num","—"],
[1,2368,"r num","—"],
[1,2370,"r num","—"],
[1,2372,"r num","—"]
]
const __tpl17 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], __r[2])} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), __r[3])}
														</td>)
]
const __rows17 = [
[0,2616,"nowrap","Indian coal (G-grade)"],
[0,2618,"r num","—"],
[0,2620,"r num","—"],
[0,2622,"r num","—"],
[0,2624,"r num","—"]
]
const __tpl18 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), "—")}
														</td>)
]
const __rows18 = [
[0,2673],
[0,2675],
[0,2677],
[0,2679]
]
const __tpl19 = [
(ui, __r) => (<td key={__r[1]} className={ui.className("leads-" + __r[1], "r num")} data-native-key={"leads-" + __r[1]}>
															{ui.text("leads-" + (__r[1] + 1), "—")}
														</td>)
]
const __rows19 = [
[0,2728],
[0,2730],
[0,2732],
[0,2734]
]
const __tpl20 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-" + __r[1]}>{ui.text("leads-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows20 = [
[0,2779,"All stages"],
[0,2781,"New"],
[0,2783,"Contacted"],
[0,2785,"Qualified"],
[0,2787,"Site Survey"],
[0,2789,"Proposal Sent"],
[0,2791,"Negotiation"],
[0,2793,"On Hold"],
[0,2795,"Won"],
[0,2797,"Lost"]
]
const __tpl21 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-" + __r[1]}>{ui.text("leads-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows21 = [
[0,2800,"All priorities"],
[0,2802,"High"],
[0,2804,"Medium"],
[0,2806,"Low"]
]
const __tpl22 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-" + __r[1]}>{ui.text("leads-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows22 = [
[0,2811,"Akshay"],
[0,2813,"Amit Patil"],
[0,2815,"Anil"],
[0,2817,"Bijay Nayak"],
[0,2819,"Dhiraj"],
[0,2821,"Naveen Kumar S"],
[0,2823,"Ravi Kumar"],
[0,2825,"Ravi Teja"],
[0,2827,"Sneha Verma"]
]
const __tpl23 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-" + __r[1]}>{ui.text("leads-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows23 = [
[0,2851,"All stages"],
[0,2853,"New"],
[0,2855,"Contacted"],
[0,2857,"Qualified"],
[0,2859,"Site Survey"],
[0,2861,"Proposal Sent"],
[0,2863,"Negotiation"],
[0,2865,"On Hold"],
[0,2867,"Won"],
[0,2869,"Lost"]
]
const __tpl24 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-" + __r[1]}>{ui.text("leads-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows24 = [
[0,2872,"All priorities"],
[0,2874,"High"],
[0,2876,"Medium"],
[0,2878,"Low"]
]
const __tpl25 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"leads-" + __r[1]}>{ui.text("leads-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows25 = [
[0,2883,"Akshay"],
[0,2885,"Amit Patil"],
[0,2887,"Anil"],
[0,2889,"Bijay Nayak"],
[0,2891,"Dhiraj"],
[0,2893,"Naveen Kumar S"],
[0,2895,"Ravi Kumar"],
[0,2897,"Ravi Teja"],
[0,2899,"Sneha Verma"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadsScreen({ ui, shell = false }) {
	if (shell) return <LeadsContent ui={ui} />
	return (
		<div className="native-document native-outer" data-native-screen="leads">
			<section
				className={ui.className("leads-1", "mockup-section active")}
				id={"leads"}
				data-native-key="leads-1"
			>
				{ui.text("leads-2", "\n  \n  ")}
				<div className={ui.className("leads-3", "app-shell")} data-native-key="leads-3">
					<aside className={ui.className("leads-4", "app-side")} data-native-key="leads-4">
						{ui.text("leads-5", "\n  ")}
						<a
							className={ui.className("leads-6", "brand")}
							href={"#overview"}
							title={"Back to the overview"}
							data-native-key="leads-6"
							onClick={(event) => ui.activate("leads-6", event)}
						>
							<span
								className={ui.className("leads-7", "brand-logo")}
								role={"img"}
								aria-label={"Clear Energy"}
								data-native-key="leads-7"
								onClick={(event) => ui.activate("leads-7", event)}
							></span>
						</a>
						{ui.text("leads-8", "\n  ")}
						<nav className={ui.className("leads-9", "app-nav")} data-native-key="leads-9">
							{ui.text("leads-10", "\n    ")}
							<div className={ui.className("leads-11", "nav-group")} data-native-key="leads-11">
								<a
									className={ui.className("leads-12", "nav-item")}
									href={"#today"}
									data-v4tab={"today"}
									title={"Opens web tab 21 · Today"}
									data-native-key="leads-12"
									onClick={(event) => ui.activate("leads-12", event)}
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
										data-native-key="leads-13"
									>
										<circle cx={"12"} cy={"12"} r={"10"} data-native-key="leads-14"></circle>
										<path d={"M12 6v6l4 2"} data-native-key="leads-15"></path>
									</svg>
									{ui.text("leads-16", "Today ")}
									<span
										className={ui.className("leads-17", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-17"
									>
										{ui.text("leads-18", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-19", "nav-item")}
									href={"#dashboard"}
									data-v4tab={"dashboard"}
									title={"Opens web tab 22 · Dashboard"}
									data-native-key="leads-19"
									onClick={(event) => ui.activate("leads-19", event)}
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
										data-native-key="leads-20"
									>
										{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
									</svg>
									{ui.text("leads-25", "Dashboard ")}
									<span
										className={ui.className("leads-26", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-26"
									>
										{ui.text("leads-27", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-28", "nav-item")}
									href={"#task-filters"}
									data-v4tab={"task-filters"}
									title={"Opens web tab 15 · Task filters"}
									data-native-key="leads-28"
									onClick={(event) => ui.activate("leads-28", event)}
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
										data-native-key="leads-29"
									>
										<rect
											x={"3"}
											y={"3"}
											width={"18"}
											height={"18"}
											rx={"2"}
											data-native-key="leads-30"
										></rect>
										<path d={"M9 11l2 2 4-4"} data-native-key="leads-31"></path>
									</svg>
									{ui.text("leads-32", "Tasks")}
									<span
										className={ui.className("leads-33", "cnt")}
										data-v6cnt={"task-filters"}
										data-native-key="leads-33"
										onClick={(event) => ui.activate("leads-33", event)}
									>
										{ui.text("leads-34", "11")}
									</span>
								</a>
								<a
									className={ui.className("leads-35", "nav-item active")}
									href={"#leads"}
									data-v4tab={"leads"}
									title={"Opens web tab 1 · Leads grid"}
									data-native-key="leads-35"
									onClick={(event) => ui.activate("leads-35", event)}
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
										data-native-key="leads-36"
									>
										<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="leads-37"></path>
									</svg>
									{ui.text("leads-38", "Leads")}
									<span
										className={ui.className("leads-39", "cnt")}
										data-v6cnt={"leads"}
										data-native-key="leads-39"
										onClick={(event) => ui.activate("leads-39", event)}
									>
										{ui.text("leads-40", "26")}
									</span>
								</a>
								<a
									className={ui.className("leads-41", "nav-item")}
									href={"#vendors"}
									data-v4tab={"vendors"}
									title={"Opens web tab 4 · Vendors"}
									data-native-key="leads-41"
									onClick={(event) => ui.activate("leads-41", event)}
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
										data-native-key="leads-42"
									>
										<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="leads-43"></path>
										<circle cx={"7"} cy={"17"} r={"2"} data-native-key="leads-44"></circle>
										<circle cx={"17"} cy={"17"} r={"2"} data-native-key="leads-45"></circle>
									</svg>
									{ui.text("leads-46", "Vendors")}
									<span
										className={ui.className("leads-47", "cnt")}
										data-v6cnt={"vendors"}
										data-native-key="leads-47"
										onClick={(event) => ui.activate("leads-47", event)}
									>
										{ui.text("leads-48", "11")}
									</span>
								</a>
								<a
									className={ui.className("leads-49", "nav-item")}
									href={"#inventory"}
									data-v4tab={"inventory"}
									title={"Opens web tab 24 · Inventory"}
									data-native-key="leads-49"
									onClick={(event) => ui.activate("leads-49", event)}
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
										data-native-key="leads-50"
									>
										<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="leads-51"></path>
										<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="leads-52"></path>
									</svg>
									{ui.text("leads-53", "Inventory ")}
									<span
										className={ui.className("leads-54", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-54"
									>
										{ui.text("leads-55", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-56", "nav-item")}
									href={"#people"}
									data-v4tab={"people"}
									title={"Opens web tab 23 · People"}
									data-native-key="leads-56"
									onClick={(event) => ui.activate("leads-56", event)}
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
										data-native-key="leads-57"
									>
										<circle cx={"9"} cy={"7"} r={"4"} data-native-key="leads-58"></circle>
										<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="leads-59"></path>
									</svg>
									{ui.text("leads-60", "People ")}
									<span
										className={ui.className("leads-61", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-61"
									>
										{ui.text("leads-62", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-63", "nav-item")}
									href={"#leave-appeals"}
									data-v4tab={"leave-appeals"}
									title={"Opens web tab 18 · Leave appeals"}
									data-native-key="leads-63"
									onClick={(event) => ui.activate("leads-63", event)}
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
										data-native-key="leads-64"
									>
										<rect
											x={"3"}
											y={"5"}
											width={"18"}
											height={"16"}
											rx={"2"}
											data-native-key="leads-65"
										></rect>
										<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="leads-66"></path>
									</svg>
									{ui.text("leads-67", "Leave ")}
									<span
										className={ui.className("leads-68", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-68"
									>
										{ui.text("leads-69", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-70", "nav-item")}
									href={"#field-activity"}
									data-v4tab={"field-activity"}
									title={"Opens tab 13 · Field Activity"}
									data-native-key="leads-70"
									onClick={(event) => ui.activate("leads-70", event)}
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
										data-native-key="leads-71"
									>
										<circle cx={"12"} cy={"10"} r={"3"} data-native-key="leads-72"></circle>
										<path
											d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
											data-native-key="leads-73"
										></path>
									</svg>
									{ui.text("leads-74", "Field Activity")}
								</a>
								<a
									className={ui.className("leads-75", "nav-item")}
									href={"#announcements"}
									data-v4tab={"announcements"}
									title={"Opens web tab 19 · Announcements"}
									data-native-key="leads-75"
									onClick={(event) => ui.activate("leads-75", event)}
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
										data-native-key="leads-76"
									>
										<path
											d={
												"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
											}
											data-native-key="leads-77"
										></path>
									</svg>
									{ui.text("leads-78", "Announcements ")}
									<span
										className={ui.className("leads-79", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-79"
									>
										{ui.text("leads-80", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-81", "nav-item")}
									href={"#reports"}
									data-v4tab={"reports"}
									title={"Opens web tab 10 · Reports & analytics"}
									data-native-key="leads-81"
									onClick={(event) => ui.activate("leads-81", event)}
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
										data-native-key="leads-82"
									>
										<path d={"M3 3v18h18"} data-native-key="leads-83"></path>
										<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="leads-84"></rect>
										<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="leads-85"></rect>
										<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="leads-86"></rect>
									</svg>
									{ui.text("leads-87", "Reports")}
								</a>
							</div>
							{ui.text("leads-88", "\n    ")}
							<div className={ui.className("leads-89", "nav-group")} data-native-key="leads-89">
								<h6 data-native-key="leads-90">{ui.text("leads-91", "Admin")}</h6>
								<a
									className={ui.className("leads-92", "nav-item")}
									href={"#priority"}
									data-v4tab={"priority"}
									title={"Opens web tab 9 · Priority parameters"}
									data-native-key="leads-92"
									onClick={(event) => ui.activate("leads-92", event)}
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
										data-native-key="leads-93"
									>
										<path
											d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
											data-native-key="leads-94"
										></path>
									</svg>
									{ui.text("leads-95", "Priority parameters")}
								</a>
								<a
									className={ui.className("leads-96", "nav-item")}
									href={"#masters"}
									data-v4tab={"masters"}
									title={"Opens web tab 11 · Masters"}
									data-native-key="leads-96"
									onClick={(event) => ui.activate("leads-96", event)}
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
										data-native-key="leads-97"
									>
										<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="leads-98"></ellipse>
										<path
											d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
											data-native-key="leads-99"
										></path>
									</svg>
									{ui.text("leads-100", "Masters")}
									<span
										className={ui.className("leads-101", "cnt v10cnt")}
										title={"2 new items waiting for approval"}
										data-native-key="leads-101"
									>
										{ui.text("leads-102", "2")}
									</span>
								</a>
								<a
									className={ui.className("leads-103", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:roles"}
									title={"Opens web tab 20 · Settings › Roles & permissions"}
									data-native-key="leads-103"
									onClick={(event) => ui.activate("leads-103", event)}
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
										data-native-key="leads-104"
									>
										<path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="leads-105"></path>
										<path d={"M9 12l2 2 4-4"} data-native-key="leads-106"></path>
									</svg>
									{ui.text("leads-107", "Users & permissions")}
								</a>
								<a
									className={ui.className("leads-108", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:offices"}
									title={"Opens web tab 20 · Settings › Offices"}
									data-native-key="leads-108"
									onClick={(event) => ui.activate("leads-108", event)}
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
										data-native-key="leads-109"
									>
										<path
											d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
											data-native-key="leads-110"
										></path>
									</svg>
									{ui.text("leads-111", "Offices")}
								</a>
								<a
									className={ui.className("leads-112", "nav-item")}
									href={"#system-activity"}
									data-v4tab={"system-activity"}
									title={"Opens web tab 14 · System Activity"}
									data-native-key="leads-112"
									onClick={(event) => ui.activate("leads-112", event)}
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
										data-native-key="leads-113"
									>
										<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="leads-114"></path>
									</svg>
									{ui.text("leads-115", "System activity ")}
									<span
										className={ui.className("leads-116", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-116"
									>
										{ui.text("leads-117", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-118", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:timings"}
									title={"Opens web tab 20 · Settings › Reporting timings"}
									data-native-key="leads-118"
									onClick={(event) => ui.activate("leads-118", event)}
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
										data-native-key="leads-119"
									>
										<circle cx={"12"} cy={"13"} r={"8"} data-native-key="leads-120"></circle>
										<path d={"M12 9v4l2 2M10 2h4"} data-native-key="leads-121"></path>
									</svg>
									{ui.text("leads-122", "Reporting timings ")}
									<span
										className={ui.className("leads-123", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-123"
									>
										{ui.text("leads-124", "new")}
									</span>
								</a>
								<a
									className={ui.className("leads-125", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:general"}
									title={"Opens web tab 20 · Settings › General"}
									data-native-key="leads-125"
									onClick={(event) => ui.activate("leads-125", event)}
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
										data-native-key="leads-126"
									>
										<circle cx={"12"} cy={"12"} r={"3"} data-native-key="leads-127"></circle>
										<path
											d={
												"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
											}
											data-native-key="leads-128"
										></path>
									</svg>
									{ui.text("leads-129", "Settings")}
								</a>
								<a
									className={ui.className("leads-130", "nav-item")}
									href={"#task-filters"}
									data-v4tab={"task-filters:trash"}
									title={"Opens web tab 15 · Admin › Trash"}
									data-native-key="leads-130"
									onClick={(event) => ui.activate("leads-130", event)}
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
										data-native-key="leads-131"
									>
										<path
											d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
											data-native-key="leads-132"
										></path>
									</svg>
									{ui.text("leads-133", "Trash ")}
									<span
										className={ui.className("leads-134", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="leads-134"
									>
										{ui.text("leads-135", "new")}
									</span>
								</a>
							</div>
							{ui.text("leads-136", "\n  ")}
						</nav>
						{ui.text("leads-137", "\n  ")}
						<div
							className={ui.className("leads-138", "side-foot v5me")}
							role={"button"}
							tabIndex={"0"}
							aria-haspopup={"menu"}
							title={"Account · profile, help, sign out"}
							data-native-key="leads-138"
							onClick={(event) => ui.account(event)}
						>
							<div className={ui.className("leads-139", "avatar")} data-native-key="leads-139">
								{ui.identity("initials")}
							</div>
							<div data-native-key="leads-141">
								<div className={ui.className("leads-142", "ws-name")} data-native-key="leads-142">
									{ui.identity("name")}
								</div>
								<div className={ui.className("leads-144", "ws-meta")} data-native-key="leads-144">
									{ui.identity("meta")}
								</div>
							</div>
						</div>
						{ui.text("leads-146", "\n")}
					</aside>
					<LeadsContent ui={ui} />
				</div>
				{ui.text("leads-2912", "\n  \n\n")}
				{ui.text("leads-2914", "\n\n  \n")}
			</section>
		</div>
	);
}
function LeadsContent({ ui }) {
	return (
<div className="native-outer native-leads-content">
<div className={ui.className("leads-147", "app-main")} data-native-key="leads-147">
						<div className={ui.className("leads-148", "topbar")} data-native-key="leads-148">
							<div data-native-key="leads-149">
								<div className={ui.className("leads-150", "crumb")} data-native-key="leads-150">
									<a
										href={"#today"}
										className={ui.className("leads-151", "v7cl")}
										data-native-key="leads-151"
										onClick={(event) => ui.activate("leads-151", event)}
									>
										{ui.text("leads-152", "Workspace")}
									</a>
									{ui.text("leads-153", " ")}
									<i className={ui.className("leads-154", "v7cs")} data-native-key="leads-154">
										{ui.text("leads-155", "›")}
									</i>
									{ui.text("leads-156", " ")}
									<a
										href={"#leads"}
										className={ui.className("leads-157", "v7cl")}
										data-native-key="leads-157"
										onClick={(event) => ui.activate("leads-157", event)}
									>
										{ui.text("leads-158", "Leads")}
									</a>
									{ui.text("leads-159", " ")}
									<i className={ui.className("leads-160", "v7cs")} data-native-key="leads-160">
										{ui.text("leads-161", "›")}
									</i>
									{ui.text("leads-162", " ")}
									<b data-native-key="leads-163">{ui.text("leads-164", "Industrial")}</b>
								</div>
								<h1 data-native-key="leads-165">{ui.heading("leads-166", "Leads")}</h1>
							</div>
							<div
								className={ui.className("leads-167", "seg v12tabs")}
								style={{ marginLeft: "14px" }}
								data-native-key="leads-167"
							>
								<button
									type={"button"}
									data-seg={"ind"}
									className={ui.className("leads-168", "on")}
									data-native-key="leads-168"
									onClick={(event) => ui.activate("leads-168", event)}
								>
									{ui.text("leads-169", "Industrial")}
								</button>
								<button
									type={"button"}
									data-seg={"retail"}
									data-native-key="leads-170"
									onClick={(event) => ui.activate("leads-170", event)}
								>
									{ui.text("leads-171", "Retail Business")}
								</button>
								<button
									type={"button"}
									data-seg={"teaas"}
									data-native-key="leads-172"
									onClick={(event) => ui.activate("leads-172", event)}
								>
									{ui.text("leads-173", "SAAS / TEaaS")}
								</button>
							</div>
							<span className={ui.className("leads-174", "mk")} data-native-key="leads-174">
								{ui.text("leads-175", "1")}
							</span>
							<div
								className={ui.className("leads-176", "cmdk")}
								role={"button"}
								tabIndex={"0"}
								title={"Search · ⌘K"}
								data-native-key="leads-176"
								onClick={(event) => ui.activate("leads-176", event)}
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
									data-native-key="leads-177"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="leads-178"></circle>
									<path d={"M20 20l-3.5-3.5"} data-native-key="leads-179"></path>
								</svg>
								{ui.text("leads-180", " Search leads, tasks, vendors… ")}
								<kbd data-native-key="leads-181">{ui.text("leads-182", "⌘K")}</kbd>
							</div>
						</div>
						{ui.text("leads-183", "\n")}
						<div className={ui.className("leads-184", "content")} data-native-key="leads-184">
							{ui.text("leads-185", "\n  ")}
							<div className={ui.className("leads-186", "kpis")} data-native-key="leads-186">
								{ui.text("leads-187", "\n    ")}
								<div className={ui.className("leads-188", "kpi")} data-native-key="leads-188">
									<div className={ui.className("leads-189", "v")} id={"kOpen"} data-native-key="leads-189">
										{ui.text("leads-190", "26")}
									</div>
									<div className={ui.className("leads-191", "l")} data-native-key="leads-191">
										{ui.text("leads-192", "Open leads")}
									</div>
									<div className={ui.className("leads-193", "s")} data-native-key="leads-193">
										<span id={"kOpenS"} data-native-key="leads-194">
											{ui.text("leads-195", "29 total · 3 won")}
										</span>
									</div>
								</div>
								{ui.text("leads-198", "\n    ")}
								<div className={ui.className("leads-199", "kpi good")} data-native-key="leads-199">
									<div className={ui.className("leads-200", "v")} id={"kHigh"} data-native-key="leads-200">
										{ui.text("leads-201", "13")}
									</div>
									<div className={ui.className("leads-202", "l")} data-native-key="leads-202">
										{ui.text("leads-203", "High priority")}
									</div>
									<div className={ui.className("leads-204", "s")} id={"kHighS"} data-native-key="leads-204">
										{ui.text("leads-205", "score ≥ 70 · 8 medium · 5 low")}
									</div>
								</div>
								{ui.text("leads-206", "\n    ")}
								<div
									className={ui.className("leads-207", "kpi alert v4-card")}
									data-v4tab={"lead-followups"}
									title={"Opens web tab 17 · Lead follow-ups"}
									data-native-key="leads-207"
									onClick={(event) => ui.activate("leads-207", event)}
								>
									<div className={ui.className("leads-208", "v")} id={"kDue"} data-native-key="leads-208">
										{ui.text("leads-209", "9")}
									</div>
									<div className={ui.className("leads-210", "l")} data-native-key="leads-210">
										{ui.text("leads-211", "Follow-ups due")}
									</div>
									<div className={ui.className("leads-212", "s")} id={"kDueS"} data-native-key="leads-212">
										{ui.text("leads-213", "6 overdue · 3 today")}
									</div>
									<span className={ui.className("leads-214", "v4-kl")} data-native-key="leads-214">
										{ui.text("leads-215", "Follow-up reminders →")}
									</span>
								</div>
								{ui.text("leads-216", "\n    ")}
								<div className={ui.className("leads-217", "kpi")} data-native-key="leads-217">
									<div className={ui.className("leads-218", "v")} id={"kKg"} data-native-key="leads-218">
										{ui.text("leads-219", "1,013 t")}
									</div>
									<div className={ui.className("leads-220", "l")} data-native-key="leads-220">
										{ui.text("leads-221", "Pipeline · LPG / month")}
									</div>
									<div className={ui.className("leads-222", "s")} id={"kKgS"} data-native-key="leads-222">
										{ui.text("leads-223", "≈ 79 × 425 kg cylinders a day")}
									</div>
								</div>
								{ui.text("leads-224", "\n    ")}
								<div className={ui.className("leads-225", "kpi good")} data-native-key="leads-225">
									<div className={ui.className("leads-226", "v")} id={"kSav"} data-native-key="leads-226">
										{ui.text("leads-227", "₹3.14 Cr")}
									</div>
									<div className={ui.className("leads-228", "l")} data-native-key="leads-228">
										{ui.text("leads-229", "Customer savings / month")}
									</div>
									<div className={ui.className("leads-230", "s")} data-native-key="leads-230">
										{ui.text("leads-231", "open leads at Dec-2026 prices")}
									</div>
								</div>
								{ui.text("leads-232", "\n    ")}
								<div className={ui.className("leads-233", "kpi")} data-native-key="leads-233">
									<div className={ui.className("leads-234", "v")} id={"kWon"} data-native-key="leads-234">
										{ui.text("leads-235", "290 t")}
									</div>
									<div className={ui.className("leads-236", "l")} data-native-key="leads-236">
										{ui.text("leads-237", "Won · LPG / month")}
									</div>
									<div className={ui.className("leads-238", "s")} id={"kWonS"} data-native-key="leads-238">
										{ui.text("leads-239", "3 plants supplied")}
									</div>
								</div>
								{ui.text("leads-240", "\n  ")}
							</div>
							{ui.text("leads-241", "\n  ")}
							<div
								className={ui.className("leads-242", "toolbar")}
								style={{ flexWrap: "wrap", rowGap: "8px" }}
								data-native-key="leads-242"
							>
								{ui.text("leads-243", "\n    ")}
								<div className={ui.className("leads-244", "grow")} data-native-key="leads-244">
									<input
										className={ui.className("leads-245", "input")}
										id={"ldQ"}
										placeholder={"Search company, city, state, contact, phone, notes…"}
										data-native-key="leads-245"
										value={ui.value("leads-245", "")}
										onChange={(event) => ui.change("leads-245", event.target.value, event)}
									/>
								</div>
								{ui.text("leads-246", "\n    ")}
								<select
									className={ui.className("leads-247", "select")}
									id={"ldState"}
									style={{ width: "150px" }}
									data-native-key="leads-247"
									value={ui.value("leads-247", "")}
									onChange={(event) => ui.change("leads-247", event.target.value, event)}
								>
									{ui.leadOptions("states", "All states")}
								</select>
								{ui.text("leads-260", "\n    ")}
								<select
									className={ui.className("leads-261", "select")}
									id={"ldOwner"}
									style={{ width: "210px" }}
									data-native-key="leads-261"
									value={ui.value("leads-261", "")}
									onChange={(event) => ui.change("leads-261", event.target.value, event)}
								>
									{ui.leadOptions("employees", "All employees")}
								</select>
								<span className={ui.className("leads-284", "mk")} data-native-key="leads-284">
									{ui.text("leads-285", "3")}
								</span>
								{ui.text("leads-286", "\n    ")}
								<select
									className={ui.className("leads-287", "select")}
									id={"ldStage"}
									style={{ width: "140px" }}
									data-native-key="leads-287"
									value={ui.value("leads-287", "")}
									onChange={(event) => ui.change("leads-287", event.target.value, event)}
								>
									{ui.leadOptions("lead-stages", "All stages")}
								</select>
								{ui.text("leads-308", "\n    ")}
								<select
									className={ui.className("leads-309", "select")}
									id={"ldFuel"}
									style={{ width: "130px" }}
									data-native-key="leads-309"
									value={ui.value("leads-309", "")}
									onChange={(event) => ui.change("leads-309", event.target.value, event)}
								>
									{ui.leadOptions("fuels", "All fuels")}
								</select>
								{ui.text("leads-366", "\n    ")}
								<select
									className={ui.className("leads-367", "select")}
									id={"ldPlant"}
									style={{ width: "150px" }}
									data-native-key="leads-367"
									value={ui.value("leads-367", "")}
									onChange={(event) => ui.change("leads-367", event.target.value, event)}
								>
									{ui.leadOptions("plant-types", "All plant types")}
								</select>
								{ui.text("leads-490", "\n    ")}
								<select
									className={ui.className("leads-491", "select")}
									id={"ldPrio"}
									style={{ width: "130px" }}
									data-native-key="leads-491"
									value={ui.value("leads-491", "")}
									onChange={(event) => ui.change("leads-491", event.target.value, event)}
								>
									{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
								</select>
								{ui.text("leads-502", "\n  ")}
							</div>
							{ui.text("leads-503", "\n  ")}
							<div
								className={ui.className("leads-504", "toolbar")}
								style={{ marginTop: "-4px" }}
								data-native-key="leads-504"
							>
								{ui.text("leads-505", "\n    ")}
								<span
									className={ui.className("leads-506", `chip${ui.leadScopeActive("mine") ? " on" : ""}`)}
									id={"ldMineChip"}
									style={{ cursor: "pointer" }}
									data-native-key="leads-506"
									onClick={(event) => { event.preventDefault(); ui.toggleLeadScope("mine") }}
								>
									{ui.text("leads-507", "My leads")}
								</span>
								{ui.text("leads-508", "\n    ")}
								<span
									className={ui.className("leads-509", `chip${ui.leadScopeActive("due") ? " on" : ""}`)}
									id={"ldDueChip"}
									style={{ cursor: "pointer" }}
									data-native-key="leads-509"
									onClick={(event) => { event.preventDefault(); ui.toggleLeadScope("due") }}
								>
									{ui.text("leads-510", "Follow-ups due ")}
									<span className={ui.className("leads-511", "cnt")} data-native-key="leads-511">
										{ui.text("leads-512", "9")}
									</span>
								</span>
								{ui.text("leads-513", "\n    ")}
								<span
									className={ui.className("leads-514", `chip${ui.leadScopeActive("open") ? " on" : ""}`)}
									id={"ldOpenChip"}
									style={{ cursor: "pointer" }}
									data-native-key="leads-514"
									onClick={(event) => { event.preventDefault(); ui.toggleLeadScope("open") }}
								>
									{ui.text("leads-515", "Open only")}
								</span>
								{ui.text("leads-516", "\n    ")}
								<a
									href={"#"}
									id={"ldClear"}
									hidden={true}
									style={{ fontSize: "12px", fontWeight: "600", color: "var(--primary)" }}
									data-native-key="leads-517"
									onClick={(event) => ui.activate("leads-517", event)}
								>
									{ui.text("leads-518", "Clear filters")}
								</a>
								{ui.text("leads-519", "\n    ")}
								<span
									id={"ldScope"}
									style={{ fontSize: "12px", color: "var(--muted)" }}
									data-native-key="leads-520"
								></span>
								{ui.text("leads-521", "\n    ")}
								<span style={{ flex: "1" }} data-native-key="leads-522"></span>
								{ui.text("leads-523", "\n    ")}
								<span
									className={ui.className("leads-524", "count")}
									id={"ldCount"}
									data-native-key="leads-524"
								>
									{ui.text("leads-525", "29 of 29")}
								</span>
								{ui.text("leads-526", "\n    ")}
								<button
									className={ui.className("leads-527", "btn")}
									type={"button"}
									data-native-key="leads-527"
									onClick={(event) => ui.activate("leads-527", event)}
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
										data-native-key="leads-528"
									>
										<path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="leads-529"></path>
									</svg>
									{ui.text("leads-530", " Import")}
								</button>
								{ui.text("leads-531", "\n    ")}
								<button
									className={ui.className("leads-532", "btn")}
									type={"button"}
									data-native-key="leads-532"
									onClick={(event) => ui.activate("leads-532", event)}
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
										data-native-key="leads-533"
									>
										<path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="leads-534"></path>
									</svg>
									{ui.text("leads-535", " Download ")}
									<span className={ui.className("leads-536", "muted")} data-native-key="leads-536">
										{ui.text("leads-537", "CSV · Excel")}
									</span>
								</button>
								<span className={ui.className("leads-538", "mk")} data-native-key="leads-538">
									{ui.text("leads-539", "9")}
								</span>
								{ui.text("leads-540", "\n    ")}
								<button
									className={ui.className("leads-541", "btn primary")}
									type={"button"}
									data-native-key="leads-541"
									onClick={(event) => ui.activate("leads-541", event)}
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
										data-native-key="leads-542"
									>
										<path d={"M12 5v14M5 12h14"} data-native-key="leads-543"></path>
									</svg>
									{ui.text("leads-544", " New lead")}
								</button>
								{ui.text("leads-545", "\n  ")}
							</div>
							{ui.text("leads-546", "\n  ")}
							<div className={ui.className("leads-547", "v12note")} data-native-key="leads-547">
								{ui.text("leads-548", "Sorted by ")}
								<b data-native-key="leads-549">{ui.text("leads-550", "Score")}</b>
								{ui.text(
									"leads-551",
									", high to low. Click any column heading to sort; click again to reverse.",
								)}
							</div>
							<div className={ui.className("leads-552", "tablewrap")} data-native-key="leads-552">
								<table data-native-key="leads-553">
									<thead data-native-key="leads-555">
										<tr data-native-key="leads-556" onClick={(event) => ui.activate("leads-556", event)}>
											<th
												className={ui.className("leads-557", "sno")}
												data-native-key="leads-557"
												onClick={(event) => ui.activate("leads-557", event)}
											>
												{ui.text("leads-558", "S.No")}
											</th>
											{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
											<th
												aria-sort={"none"}
												data-native-key="leads-619"
												onClick={(event) => ui.activate("leads-619", event)}
											></th>
										</tr>
									</thead>
									<tbody id={"ldBody"} data-native-key="leads-621">
										{ui.rows(
											"leads-621",
											<>
												{ui.visible("leads-622") && (
													<tr
														className={ui.className("leads-622", " ")}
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
														data-native-key="leads-622"
														onClick={(event) => ui.activate("leads-622", event)}
													>
														<td
															className={ui.className("leads-623", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-623"
														></td>
														<td data-native-key="leads-624">
															<span
																className={ui.className("leads-625", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-625"
																onClick={(event) => ui.activate("leads-625", event)}
															>
																{ui.text("leads-626", "K2 Infragen Ltd")}
															</span>
															<span className={ui.className("leads-627", "sub")} data-native-key="leads-627">
																{ui.text("leads-628", "Dryer drum burner · 160 TPH batch mix (Ammann) · ")}
																<span
																	className={ui.className("leads-629", "mono")}
																	data-native-key="leads-629"
																>
																	{ui.text("leads-630", "L-0412")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-631">
															{ui.text("leads-632", "Bhongir")}
															<span className={ui.className("leads-633", "sub")} data-native-key="leads-633">
																{ui.text("leads-634", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-635">
															{ui.text("leads-636", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-637">
															{ui.text("leads-638", "D K Raju")}
															<span className={ui.className("leads-639", "sub")} data-native-key="leads-639">
																{ui.text("leads-640", "Senior Vice President")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-641">
																<a
																	className={ui.className("leads-642", "ico")}
																	href={"tel:+919000020412"}
																	title={"Call +91 90000 20412"}
																	data-native-key="leads-642"
																	onClick={(event) => ui.activate("leads-642", event)}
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
																		data-native-key="leads-643"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-644"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-645", "ico wa")}
																	href={
																		"https://wa.me/919000020412?text=Hello%20D%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20K2%20Infragen%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20412"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-645"
																	onClick={(event) => ui.activate("leads-645", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-646"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-647"
																		></path>
																	</svg>
																</a>
																<span className={ui.className("leads-648", "mk")} data-native-key="leads-648">
																	{ui.text("leads-649", "7")}
																</span>
															</div>
														</td>
														{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
														<td className={ui.className("leads-666", "r num")} data-native-key="leads-666">
															<b data-native-key="leads-667">{ui.text("leads-668", "95")}</b>
															<span
																className={ui.className("leads-669", "scorebar")}
																data-native-key="leads-669"
															>
																<i style={{ width: "95%" }} data-native-key="leads-670"></i>
															</span>
															<br data-native-key="leads-671" />
															<span
																className={ui.className("leads-672", "pill hot")}
																data-native-key="leads-672"
															>
																{ui.text("leads-673", "High")}
															</span>
														</td>
														<td className={ui.className("leads-674", "nowrap")} data-native-key="leads-674">
															<span
																className={ui.className("leads-675", "pill stage")}
																data-native-key="leads-675"
															>
																{ui.text("leads-676", "Negotiation")}
															</span>
														</td>
														<td className={ui.className("leads-677", "nowrap ")} data-native-key="leads-677">
															{ui.text("leads-678", "04-Dec-2026")}
														</td>
														<td data-native-key="leads-679">
															{ui.text("leads-680", "Sneha Verma")}
															<span className={ui.className("leads-681", "sub")} data-native-key="leads-681">
																{ui.text("leads-682", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-683">
															<div className={ui.className("leads-684", "menu")} data-native-key="leads-684">
																<span
																	className={ui.className("leads-685", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-685"
																	onClick={(event) => ui.activate("leads-685", event)}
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
																		data-native-key="leads-686"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-687"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-688"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-689"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-690") && (
													<tr
														className={ui.className("leads-690", " ")}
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
														data-native-key="leads-690"
														onClick={(event) => ui.activate("leads-690", event)}
													>
														<td
															className={ui.className("leads-691", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-691"
														></td>
														<td data-native-key="leads-692">
															<span
																className={ui.className("leads-693", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-693"
																onClick={(event) => ui.activate("leads-693", event)}
															>
																{ui.text("leads-694", "KNR Constructions Ltd")}
															</span>
															<span className={ui.className("leads-695", "sub")} data-native-key="leads-695">
																{ui.text("leads-696", "Dryer drum burner · 160 TPH batch mix (Ammann) · ")}
																<span
																	className={ui.className("leads-697", "mono")}
																	data-native-key="leads-697"
																>
																	{ui.text("leads-698", "L-0398")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-699">
															{ui.text("leads-700", "Hyderabad")}
															<span className={ui.className("leads-701", "sub")} data-native-key="leads-701">
																{ui.text("leads-702", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-703">
															{ui.text("leads-704", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-705">
															{ui.text("leads-706", "A. Sridhar Reddy")}
															<span className={ui.className("leads-707", "sub")} data-native-key="leads-707">
																{ui.text("leads-708", "DGM – Mechanical")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-709">
																<a
																	className={ui.className("leads-710", "ico")}
																	href={"tel:+919000020398"}
																	title={"Call +91 90000 20398"}
																	data-native-key="leads-710"
																	onClick={(event) => ui.activate("leads-710", event)}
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
																		data-native-key="leads-711"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-712"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-713", "ico wa")}
																	href={
																		"https://wa.me/919000020398?text=Hello%20A.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20KNR%20Constructions%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20398"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-713"
																	onClick={(event) => ui.activate("leads-713", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-714"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-715"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
														<td className={ui.className("leads-732", "r num")} data-native-key="leads-732">
															<b data-native-key="leads-733">{ui.text("leads-734", "86")}</b>
															<span
																className={ui.className("leads-735", "scorebar")}
																data-native-key="leads-735"
															>
																<i style={{ width: "86%" }} data-native-key="leads-736"></i>
															</span>
															<br data-native-key="leads-737" />
															<span
																className={ui.className("leads-738", "pill hot")}
																data-native-key="leads-738"
															>
																{ui.text("leads-739", "High")}
															</span>
														</td>
														<td className={ui.className("leads-740", "nowrap")} data-native-key="leads-740">
															<span
																className={ui.className("leads-741", "pill stage")}
																data-native-key="leads-741"
															>
																{ui.text("leads-742", "Proposal Sent")}
															</span>
														</td>
														<td
															className={ui.className("leads-743", "nowrap due-over")}
															data-native-key="leads-743"
														>
															{ui.text("leads-744", "02-Dec-2026")}
															<span className={ui.className("leads-745", "sub")} data-native-key="leads-745">
																{ui.text("leads-746", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-747">
															{ui.text("leads-748", "Sneha Verma")}
															<span className={ui.className("leads-749", "sub")} data-native-key="leads-749">
																{ui.text("leads-750", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-751">
															<div className={ui.className("leads-752", "menu")} data-native-key="leads-752">
																<span
																	className={ui.className("leads-753", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-753"
																	onClick={(event) => ui.activate("leads-753", event)}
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
																		data-native-key="leads-754"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-755"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-756"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-757"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-758", "dropdown")}
																	hidden={true}
																	data-native-key="leads-758"
																>
																	<div data-native-key="leads-759">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-760"
																		>
																			<path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key="leads-761"></path>
																		</svg>
																		{ui.text("leads-762", " Edit lead")}
																	</div>
																	<div data-native-key="leads-763">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-764"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-765"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-766"></path>
																		</svg>
																		{ui.text("leads-767", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-768", "pb-gen")}
																		data-native-key="leads-768"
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
																			data-native-key="leads-769"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-770"></path>
																			<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="leads-771"></path>
																		</svg>
																		{ui.text("leads-772", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-773">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-774"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-775"
																			></path>
																		</svg>
																		{ui.text("leads-776", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-777" />
																	<div
																		className={ui.className("leads-778", "danger")}
																		data-native-key="leads-778"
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
																			data-native-key="leads-779"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-780"
																			></path>
																		</svg>
																		{ui.text("leads-781", " Move to trash")}
																	</div>
																</div>
																<span className={ui.className("leads-782", "mk")} data-native-key="leads-782">
																	{ui.text("leads-783", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-784") && (
													<tr
														className={ui.className("leads-784", " ")}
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
														data-native-key="leads-784"
														onClick={(event) => ui.activate("leads-784", event)}
													>
														<td
															className={ui.className("leads-785", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-785"
														></td>
														<td data-native-key="leads-786">
															<span
																className={ui.className("leads-787", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-787"
																onClick={(event) => ui.activate("leads-787", event)}
															>
																{ui.text("leads-788", "Vizag Hot Mix Infra Pvt Ltd")}
															</span>
															<span className={ui.className("leads-789", "sub")} data-native-key="leads-789">
																{ui.text("leads-790", "Dryer drum burner · 120 TPH drum mix · ")}
																<span
																	className={ui.className("leads-791", "mono")}
																	data-native-key="leads-791"
																>
																	{ui.text("leads-792", "L-0522")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-793">
															{ui.text("leads-794", "Visakhapatnam")}
															<span className={ui.className("leads-795", "sub")} data-native-key="leads-795">
																{ui.text("leads-796", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-797">
															{ui.text("leads-798", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-799">
															{ui.text("leads-800", "K. Ramana")}
															<span className={ui.className("leads-801", "sub")} data-native-key="leads-801">
																{ui.text("leads-802", "Plant Manager")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-803">
																<a
																	className={ui.className("leads-804", "ico")}
																	href={"tel:+919000020522"}
																	title={"Call +91 90000 20522"}
																	data-native-key="leads-804"
																	onClick={(event) => ui.activate("leads-804", event)}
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
																		data-native-key="leads-805"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-806"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-807", "ico wa")}
																	href={
																		"https://wa.me/919000020522?text=Hello%20K.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Vizag%20Hot%20Mix%20Infra%20Pvt%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20522"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-807"
																	onClick={(event) => ui.activate("leads-807", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-808"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-809"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
														<td className={ui.className("leads-826", "r num")} data-native-key="leads-826">
															<b data-native-key="leads-827">{ui.text("leads-828", "86")}</b>
															<span
																className={ui.className("leads-829", "scorebar")}
																data-native-key="leads-829"
															>
																<i style={{ width: "86%" }} data-native-key="leads-830"></i>
															</span>
															<br data-native-key="leads-831" />
															<span
																className={ui.className("leads-832", "pill hot")}
																data-native-key="leads-832"
															>
																{ui.text("leads-833", "High")}
															</span>
														</td>
														<td className={ui.className("leads-834", "nowrap")} data-native-key="leads-834">
															<span
																className={ui.className("leads-835", "pill stage")}
																data-native-key="leads-835"
															>
																{ui.text("leads-836", "Proposal Sent")}
															</span>
														</td>
														<td className={ui.className("leads-837", "nowrap ")} data-native-key="leads-837">
															{ui.text("leads-838", "06-Dec-2026")}
														</td>
														<td data-native-key="leads-839">
															{ui.text("leads-840", "Naveen Kumar S")}
															<span className={ui.className("leads-841", "sub")} data-native-key="leads-841">
																{ui.text("leads-842", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-843">
															<div className={ui.className("leads-844", "menu")} data-native-key="leads-844">
																<span
																	className={ui.className("leads-845", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-845"
																	onClick={(event) => ui.activate("leads-845", event)}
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
																		data-native-key="leads-846"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-847"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-848"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-849"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-850") && (
													<tr
														className={ui.className("leads-850", " ")}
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
														data-native-key="leads-850"
														onClick={(event) => ui.activate("leads-850", event)}
													>
														<td
															className={ui.className("leads-851", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-851"
														></td>
														<td data-native-key="leads-852">
															<span
																className={ui.className("leads-853", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-853"
																onClick={(event) => ui.activate("leads-853", event)}
															>
																{ui.text("leads-854", "SLMI Infra Projects Pvt Ltd")}
															</span>
															<span className={ui.className("leads-855", "sub")} data-native-key="leads-855">
																{ui.text("leads-856", "Dryer drum burner · 160 TPH batch mix · ")}
																<span
																	className={ui.className("leads-857", "mono")}
																	data-native-key="leads-857"
																>
																	{ui.text("leads-858", "L-0421")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-859">
															{ui.text("leads-860", "Nalgonda")}
															<span className={ui.className("leads-861", "sub")} data-native-key="leads-861">
																{ui.text("leads-862", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-863">
															{ui.text("leads-864", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-865">
															{ui.text("leads-866", "Venu Komuravelli")}
															<span className={ui.className("leads-867", "sub")} data-native-key="leads-867">
																{ui.text("leads-868", "Project Coordinator")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-869">
																<a
																	className={ui.className("leads-870", "ico")}
																	href={"tel:+919000020421"}
																	title={"Call +91 90000 20421"}
																	data-native-key="leads-870"
																	onClick={(event) => ui.activate("leads-870", event)}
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
																		data-native-key="leads-871"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-872"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-873", "ico wa")}
																	href={
																		"https://wa.me/919000020421?text=Hello%20Venu%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20SLMI%20Infra%20Projects%20Pvt%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20421"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-873"
																	onClick={(event) => ui.activate("leads-873", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-874"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-875"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td className={ui.className("leads-876", "nowrap")} data-native-key="leads-876">
															{ui.text("leads-877", "Tyre pyrolysis oil (sold as LDO)")}
															<span className={ui.className("leads-878", "sub")} data-native-key="leads-878">
																{ui.text("leads-879", "₹58/L own price")}
															</span>
														</td>
														<td className={ui.className("leads-880", "r num")} data-native-key="leads-880">
															{ui.text("leads-881", "1,50,000")}
															<span className={ui.className("leads-882", "sub")} data-native-key="leads-882">
																{ui.text("leads-883", "625 L/hr")}
															</span>
														</td>
														<td className={ui.className("leads-884", "r num")} data-native-key="leads-884">
															{ui.text("leads-885", "8")}
														</td>
														<td className={ui.className("leads-886", "r num")} data-native-key="leads-886">
															{ui.text("leads-887", "75,000")}
															<span className={ui.className("leads-888", "sub")} data-native-key="leads-888">
																{ui.text("leads-889", "313 kg/hr")}
															</span>
														</td>
														<td className={ui.className("leads-890", "r num")} data-native-key="leads-890">
															{ui.text("leads-891", "₹3,22,290")}
															<span className={ui.className("leads-892", "sub")} data-native-key="leads-892">
																{ui.text("leads-893", "₹1,343/hr · 3.4%")}
															</span>
														</td>
														<td className={ui.className("leads-894", "r num")} data-native-key="leads-894">
															<b data-native-key="leads-895">{ui.text("leads-896", "85")}</b>
															<span
																className={ui.className("leads-897", "scorebar")}
																data-native-key="leads-897"
															>
																<i style={{ width: "85%" }} data-native-key="leads-898"></i>
															</span>
															<br data-native-key="leads-899" />
															<span
																className={ui.className("leads-900", "pill hot")}
																data-native-key="leads-900"
															>
																{ui.text("leads-901", "High")}
															</span>
														</td>
														<td className={ui.className("leads-902", "nowrap")} data-native-key="leads-902">
															<span
																className={ui.className("leads-903", "pill stage")}
																data-native-key="leads-903"
															>
																{ui.text("leads-904", "Proposal Sent")}
															</span>
														</td>
														<td
															className={ui.className("leads-905", "nowrap due-today")}
															data-native-key="leads-905"
														>
															{ui.text("leads-906", "03-Dec-2026")}
															<span className={ui.className("leads-907", "sub")} data-native-key="leads-907">
																{ui.text("leads-908", "today")}
															</span>
														</td>
														<td data-native-key="leads-909">
															{ui.text("leads-910", "Sneha Verma")}
															<span className={ui.className("leads-911", "sub")} data-native-key="leads-911">
																{ui.text("leads-912", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-913">
															<div className={ui.className("leads-914", "menu")} data-native-key="leads-914">
																<span
																	className={ui.className("leads-915", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-915"
																	onClick={(event) => ui.activate("leads-915", event)}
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
																		data-native-key="leads-916"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-917"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-918"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-919"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-920") && (
													<tr
														className={ui.className("leads-920", " ")}
														data-lid={"L-0512"}
														data-state={"Odisha"}
														data-owner={"Bijay Nayak"}
														data-stage={"Proposal Sent"}
														data-fuel={"Furnace oil (FO)"}
														data-plant={"Edible oil refinery / solvent extraction"}
														data-prio={"High"}
														data-open={"1"}
														data-due={"1"}
														data-over={"1"}
														data-today={"0"}
														data-kg={"50400"}
														data-sav={"456842"}
														data-won={"0"}
														data-text={
															"cuttack agro oils ltd cuttack odisha p. das 98xxx xxxxx proposal sent 24-nov; md wants the cost of the gas bank explained. l-0512 bijay nayak edible oil refinery / solvent extraction"
														}
														data-lead-id={"L-0512"}
														data-native-key="leads-920"
														onClick={(event) => ui.activate("leads-920", event)}
													>
														<td
															className={ui.className("leads-921", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-921"
														></td>
														<td data-native-key="leads-922">
															<span
																className={ui.className("leads-923", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-923"
																onClick={(event) => ui.activate("leads-923", event)}
															>
																{ui.text("leads-924", "Cuttack Agro Oils Ltd")}
															</span>
															<span className={ui.className("leads-925", "sub")} data-native-key="leads-925">
																{ui.text("leads-926", "Thermic fluid heater · 6 lakh kcal/hr · ")}
																<span
																	className={ui.className("leads-927", "mono")}
																	data-native-key="leads-927"
																>
																	{ui.text("leads-928", "L-0512")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-929">
															{ui.text("leads-930", "Cuttack")}
															<span className={ui.className("leads-931", "sub")} data-native-key="leads-931">
																{ui.text("leads-932", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-933">
															{ui.text("leads-934", "Edible oil refinery / solvent extraction")}
														</td>
														<td data-native-key="leads-935">
															{ui.text("leads-936", "P. Das")}
															<span className={ui.className("leads-937", "sub")} data-native-key="leads-937">
																{ui.text("leads-938", "Plant Head")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-939">
																<a
																	className={ui.className("leads-940", "ico")}
																	href={"tel:+919000020512"}
																	title={"Call +91 90000 20512"}
																	data-native-key="leads-940"
																	onClick={(event) => ui.activate("leads-940", event)}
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
																		data-native-key="leads-941"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-942"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-943", "ico wa")}
																	href={
																		"https://wa.me/919000020512?text=Hello%20P.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Cuttack%20Agro%20Oils%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20512"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-943"
																	onClick={(event) => ui.activate("leads-943", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-944"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-945"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
														<td className={ui.className("leads-962", "r num")} data-native-key="leads-962">
															<b data-native-key="leads-963">{ui.text("leads-964", "81")}</b>
															<span
																className={ui.className("leads-965", "scorebar")}
																data-native-key="leads-965"
															>
																<i style={{ width: "81%" }} data-native-key="leads-966"></i>
															</span>
															<br data-native-key="leads-967" />
															<span
																className={ui.className("leads-968", "pill hot")}
																data-native-key="leads-968"
															>
																{ui.text("leads-969", "High")}
															</span>
														</td>
														<td className={ui.className("leads-970", "nowrap")} data-native-key="leads-970">
															<span
																className={ui.className("leads-971", "pill stage")}
																data-native-key="leads-971"
															>
																{ui.text("leads-972", "Proposal Sent")}
															</span>
														</td>
														<td
															className={ui.className("leads-973", "nowrap due-over")}
															data-native-key="leads-973"
														>
															{ui.text("leads-974", "01-Dec-2026")}
															<span className={ui.className("leads-975", "sub")} data-native-key="leads-975">
																{ui.text("leads-976", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-977">
															{ui.text("leads-978", "Bijay Nayak")}
															<span className={ui.className("leads-979", "sub")} data-native-key="leads-979">
																{ui.text("leads-980", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-981">
															<div className={ui.className("leads-982", "menu")} data-native-key="leads-982">
																<span
																	className={ui.className("leads-983", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-983"
																	onClick={(event) => ui.activate("leads-983", event)}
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
																		data-native-key="leads-984"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-985"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-986"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-987"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-988") && (
													<tr
														className={ui.className("leads-988", " ")}
														data-lid={"L-0507"}
														data-state={"Odisha"}
														data-owner={"Bijay Nayak"}
														data-stage={"Site Survey"}
														data-fuel={"Light diesel oil (LDO)"}
														data-plant={"Aluminium & non-ferrous"}
														data-prio={"High"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"66640"}
														data-sav={"2915030"}
														data-won={"0"}
														data-text={
															"jharsuguda alu products pvt ltd jharsuguda odisha r. panda 98xxx xxxxx survey booked for saturday; gas-bank space near the melt shop. l-0507 bijay nayak aluminium & non-ferrous"
														}
														data-lead-id={"L-0507"}
														data-native-key="leads-988"
														onClick={(event) => ui.activate("leads-988", event)}
													>
														<td
															className={ui.className("leads-989", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-989"
														></td>
														<td data-native-key="leads-990">
															<span
																className={ui.className("leads-991", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-991"
																onClick={(event) => ui.activate("leads-991", event)}
															>
																{ui.text("leads-992", "Jharsuguda Alu Products Pvt Ltd")}
															</span>
															<span className={ui.className("leads-993", "sub")} data-native-key="leads-993">
																{ui.text("leads-994", "Melting / holding furnace · 12 t melting · ")}
																<span
																	className={ui.className("leads-995", "mono")}
																	data-native-key="leads-995"
																>
																	{ui.text("leads-996", "L-0507")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-997">
															{ui.text("leads-998", "Jharsuguda")}
															<span className={ui.className("leads-999", "sub")} data-native-key="leads-999">
																{ui.text("leads-1000", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-1001">
															{ui.text("leads-1002", "Aluminium & non-ferrous")}
														</td>
														<td data-native-key="leads-1003">
															{ui.text("leads-1004", "R. Panda")}
															<span
																className={ui.className("leads-1005", "sub")}
																data-native-key="leads-1005"
															>
																{ui.text("leads-1006", "GM Operations")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-1007">
																<a
																	className={ui.className("leads-1008", "ico")}
																	href={"tel:+919000020507"}
																	title={"Call +91 90000 20507"}
																	data-native-key="leads-1008"
																	onClick={(event) => ui.activate("leads-1008", event)}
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
																		data-native-key="leads-1009"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-1010"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-1011", "ico wa")}
																	href={
																		"https://wa.me/919000020507?text=Hello%20R.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Jharsuguda%20Alu%20Products%20Pvt%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20507"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-1011"
																	onClick={(event) => ui.activate("leads-1011", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-1012"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-1013"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
														<td className={ui.className("leads-1030", "r num")} data-native-key="leads-1030">
															<b data-native-key="leads-1031">{ui.text("leads-1032", "81")}</b>
															<span
																className={ui.className("leads-1033", "scorebar")}
																data-native-key="leads-1033"
															>
																<i style={{ width: "81%" }} data-native-key="leads-1034"></i>
															</span>
															<br data-native-key="leads-1035" />
															<span
																className={ui.className("leads-1036", "pill hot")}
																data-native-key="leads-1036"
															>
																{ui.text("leads-1037", "High")}
															</span>
														</td>
														<td className={ui.className("leads-1038", "nowrap")} data-native-key="leads-1038">
															<span
																className={ui.className("leads-1039", "pill stage")}
																data-native-key="leads-1039"
															>
																{ui.text("leads-1040", "Site Survey")}
															</span>
														</td>
														<td
															className={ui.className("leads-1041", "nowrap ")}
															data-native-key="leads-1041"
														>
															{ui.text("leads-1042", "05-Dec-2026")}
														</td>
														<td data-native-key="leads-1043">
															{ui.text("leads-1044", "Bijay Nayak")}
															<span
																className={ui.className("leads-1045", "sub")}
																data-native-key="leads-1045"
															>
																{ui.text("leads-1046", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-1047">
															<div
																className={ui.className("leads-1048", "menu")}
																data-native-key="leads-1048"
															>
																<span
																	className={ui.className("leads-1049", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-1049"
																	onClick={(event) => ui.activate("leads-1049", event)}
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
																		data-native-key="leads-1050"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1051"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1052"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1053"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
												{ui.visible("leads-1714") && (
													<tr
														className={ui.className("leads-1714", " ")}
														data-lid={"L-0519"}
														data-state={"Odisha"}
														data-owner={"Bijay Nayak"}
														data-stage={"Contacted"}
														data-fuel={"Light diesel oil (LDO)"}
														data-plant={"Chemicals, dyes & paints"}
														data-prio={"Medium"}
														data-open={"1"}
														data-due={"1"}
														data-over={"0"}
														data-today={"1"}
														data-kg={"41888"}
														data-sav={"1832304"}
														data-won={"0"}
														data-text={
															"paradip agro chemicals pvt ltd paradip odisha a. behera 98xxx xxxxx call done; wants a written comparison against ldo before a visit. l-0519 bijay nayak chemicals, dyes & paints"
														}
														data-lead-id={"L-0519"}
														data-native-key="leads-1714"
														onClick={(event) => ui.activate("leads-1714", event)}
													>
														<td
															className={ui.className("leads-1715", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-1715"
														></td>
														<td data-native-key="leads-1716">
															<span
																className={ui.className("leads-1717", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-1717"
																onClick={(event) => ui.activate("leads-1717", event)}
															>
																{ui.text("leads-1718", "Paradip Agro Chemicals Pvt Ltd")}
															</span>
															<span
																className={ui.className("leads-1719", "sub")}
																data-native-key="leads-1719"
															>
																{ui.text("leads-1720", "Thermic fluid heater · 8 lakh kcal/hr · ")}
																<span
																	className={ui.className("leads-1721", "mono")}
																	data-native-key="leads-1721"
																>
																	{ui.text("leads-1722", "L-0519")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-1723">
															{ui.text("leads-1724", "Paradip")}
															<span
																className={ui.className("leads-1725", "sub")}
																data-native-key="leads-1725"
															>
																{ui.text("leads-1726", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-1727">
															{ui.text("leads-1728", "Chemicals, dyes & paints")}
														</td>
														<td data-native-key="leads-1729">
															{ui.text("leads-1730", "A. Behera")}
															<span
																className={ui.className("leads-1731", "sub")}
																data-native-key="leads-1731"
															>
																{ui.text("leads-1732", "Director")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-1733">
																<a
																	className={ui.className("leads-1734", "ico")}
																	href={"tel:+919000020519"}
																	title={"Call +91 90000 20519"}
																	data-native-key="leads-1734"
																	onClick={(event) => ui.activate("leads-1734", event)}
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
																		data-native-key="leads-1735"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-1736"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-1737", "ico wa")}
																	href={
																		"https://wa.me/919000020519?text=Hello%20A.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Paradip%20Agro%20Chemicals%20Pvt%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20519"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-1737"
																	onClick={(event) => ui.activate("leads-1737", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-1738"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-1739"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows9.map((__r) => __tpl9[__r[0]](ui, __r))}
														<td className={ui.className("leads-1756", "r num")} data-native-key="leads-1756">
															<b data-native-key="leads-1757">{ui.text("leads-1758", "67")}</b>
															<span
																className={ui.className("leads-1759", "scorebar")}
																data-native-key="leads-1759"
															>
																<i style={{ width: "67%" }} data-native-key="leads-1760"></i>
															</span>
															<br data-native-key="leads-1761" />
															<span
																className={ui.className("leads-1762", "pill warm")}
																data-native-key="leads-1762"
															>
																{ui.text("leads-1763", "Medium")}
															</span>
														</td>
														<td className={ui.className("leads-1764", "nowrap")} data-native-key="leads-1764">
															<span
																className={ui.className("leads-1765", "pill stage")}
																data-native-key="leads-1765"
															>
																{ui.text("leads-1766", "Contacted")}
															</span>
														</td>
														<td
															className={ui.className("leads-1767", "nowrap due-today")}
															data-native-key="leads-1767"
														>
															{ui.text("leads-1768", "03-Dec-2026")}
															<span
																className={ui.className("leads-1769", "sub")}
																data-native-key="leads-1769"
															>
																{ui.text("leads-1770", "today")}
															</span>
														</td>
														<td data-native-key="leads-1771">
															{ui.text("leads-1772", "Bijay Nayak")}
															<span
																className={ui.className("leads-1773", "sub")}
																data-native-key="leads-1773"
															>
																{ui.text("leads-1774", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-1775">
															<div
																className={ui.className("leads-1776", "menu")}
																data-native-key="leads-1776"
															>
																<span
																	className={ui.className("leads-1777", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-1777"
																	onClick={(event) => ui.activate("leads-1777", event)}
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
																		data-native-key="leads-1778"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1779"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1780"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1781"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-1782") && (
													<tr
														className={ui.className("leads-1782", " ")}
														data-lid={"L-0203"}
														data-state={"Telangana"}
														data-owner={"Akshay"}
														data-stage={"Contacted"}
														data-fuel={"Furnace oil (FO)"}
														data-plant={"Forging & heat treatment"}
														data-prio={"Medium"}
														data-open={"1"}
														data-due={"1"}
														data-over={"1"}
														data-today={"0"}
														data-kg={"18000"}
														data-sav={"163158"}
														data-won={"0"}
														data-text={
															"hyderabad forgings balanagar telangana rakesh 98xxx xxxxx maintenance head interested; plant head not yet met. l-0203 akshay forging & heat treatment"
														}
														data-lead-id={"L-0203"}
														data-native-key="leads-1782"
														onClick={(event) => ui.activate("leads-1782", event)}
													>
														<td
															className={ui.className("leads-1783", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-1783"
														></td>
														<td data-native-key="leads-1784">
															<span
																className={ui.className("leads-1785", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-1785"
																onClick={(event) => ui.activate("leads-1785", event)}
															>
																{ui.text("leads-1786", "Hyderabad Forgings")}
															</span>
															<span
																className={ui.className("leads-1787", "sub")}
																data-native-key="leads-1787"
															>
																{ui.text("leads-1788", "Forging furnace · 2 hammers · ")}
																<span
																	className={ui.className("leads-1789", "mono")}
																	data-native-key="leads-1789"
																>
																	{ui.text("leads-1790", "L-0203")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-1791">
															{ui.text("leads-1792", "Balanagar")}
															<span
																className={ui.className("leads-1793", "sub")}
																data-native-key="leads-1793"
															>
																{ui.text("leads-1794", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-1795">
															{ui.text("leads-1796", "Forging & heat treatment")}
														</td>
														<td data-native-key="leads-1797">
															{ui.text("leads-1798", "Rakesh")}
															<span
																className={ui.className("leads-1799", "sub")}
																data-native-key="leads-1799"
															>
																{ui.text("leads-1800", "Maintenance Head")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-1801">
																<a
																	className={ui.className("leads-1802", "ico")}
																	href={"tel:+919000020203"}
																	title={"Call +91 90000 20203"}
																	data-native-key="leads-1802"
																	onClick={(event) => ui.activate("leads-1802", event)}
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
																		data-native-key="leads-1803"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-1804"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-1805", "ico wa")}
																	href={
																		"https://wa.me/919000020203?text=Hello%20Rakesh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Hyderabad%20Forgings."
																	}
																	title={"WhatsApp +91 90000 20203"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-1805"
																	onClick={(event) => ui.activate("leads-1805", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-1806"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-1807"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows10.map((__r) => __tpl10[__r[0]](ui, __r))}
														<td className={ui.className("leads-1824", "r num")} data-native-key="leads-1824">
															<b data-native-key="leads-1825">{ui.text("leads-1826", "66")}</b>
															<span
																className={ui.className("leads-1827", "scorebar")}
																data-native-key="leads-1827"
															>
																<i style={{ width: "66%" }} data-native-key="leads-1828"></i>
															</span>
															<br data-native-key="leads-1829" />
															<span
																className={ui.className("leads-1830", "pill warm")}
																data-native-key="leads-1830"
															>
																{ui.text("leads-1831", "Medium")}
															</span>
														</td>
														<td className={ui.className("leads-1832", "nowrap")} data-native-key="leads-1832">
															<span
																className={ui.className("leads-1833", "pill stage")}
																data-native-key="leads-1833"
															>
																{ui.text("leads-1834", "Contacted")}
															</span>
														</td>
														<td
															className={ui.className("leads-1835", "nowrap due-over")}
															data-native-key="leads-1835"
														>
															{ui.text("leads-1836", "29-Nov-2026")}
															<span
																className={ui.className("leads-1837", "sub")}
																data-native-key="leads-1837"
															>
																{ui.text("leads-1838", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-1839">
															{ui.text("leads-1840", "Akshay")}
															<span
																className={ui.className("leads-1841", "sub")}
																data-native-key="leads-1841"
															>
																{ui.text("leads-1842", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-1843">
															<div
																className={ui.className("leads-1844", "menu")}
																data-native-key="leads-1844"
															>
																<span
																	className={ui.className("leads-1845", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-1845"
																	onClick={(event) => ui.activate("leads-1845", event)}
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
																		data-native-key="leads-1846"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1847"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1848"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1849"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-1850", "dropdown")}
																	hidden={true}
																	data-native-key="leads-1850"
																>
																	<div data-native-key="leads-1851">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-1852"
																		>
																			<path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key="leads-1853"></path>
																		</svg>
																		{ui.text("leads-1854", " Edit lead")}
																	</div>
																	<div data-native-key="leads-1855">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-1856"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-1857"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-1858"></path>
																		</svg>
																		{ui.text("leads-1859", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-1860", "pb-gen")}
																		data-native-key="leads-1860"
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
																			data-native-key="leads-1861"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-1862"></path>
																			<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="leads-1863"></path>
																		</svg>
																		{ui.text("leads-1864", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-1865">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-1866"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-1867"
																			></path>
																		</svg>
																		{ui.text("leads-1868", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-1869" />
																	<div
																		className={ui.className("leads-1870", "danger")}
																		data-native-key="leads-1870"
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
																			data-native-key="leads-1871"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-1872"
																			></path>
																		</svg>
																		{ui.text("leads-1873", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-1874", "mk")}
																	data-native-key="leads-1874"
																>
																	{ui.text("leads-1875", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-1876") && (
													<tr
														className={ui.className("leads-1876", " ")}
														data-lid={"L-0540"}
														data-state={"Maharashtra"}
														data-owner={"Amit Patil"}
														data-stage={"Contacted"}
														data-fuel={"HSD / diesel"}
														data-plant={"Pharma & bulk drugs"}
														data-prio={"Medium"}
														data-open={"1"}
														data-due={"0"}
														data-over={"0"}
														data-today={"0"}
														data-kg={"39000"}
														data-sav={"1195836"}
														data-won={"0"}
														data-text={
															"nashik bio pharma ltd nashik maharashtra n. deshmukh 98xxx xxxxx two boilers on hsd; environment head is the decision-maker. l-0540 amit patil pharma & bulk drugs"
														}
														data-lead-id={"L-0540"}
														data-native-key="leads-1876"
														onClick={(event) => ui.activate("leads-1876", event)}
													>
														<td
															className={ui.className("leads-1877", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-1877"
														></td>
														<td data-native-key="leads-1878">
															<span
																className={ui.className("leads-1879", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-1879"
																onClick={(event) => ui.activate("leads-1879", event)}
															>
																{ui.text("leads-1880", "Nashik Bio Pharma Ltd")}
															</span>
															<span
																className={ui.className("leads-1881", "sub")}
																data-native-key="leads-1881"
															>
																{ui.text("leads-1882", "Steam boiler · 6 TPH · ")}
																<span
																	className={ui.className("leads-1883", "mono")}
																	data-native-key="leads-1883"
																>
																	{ui.text("leads-1884", "L-0540")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-1885">
															{ui.text("leads-1886", "Nashik")}
															<span
																className={ui.className("leads-1887", "sub")}
																data-native-key="leads-1887"
															>
																{ui.text("leads-1888", "Maharashtra")}
															</span>
														</td>
														<td data-native-key="leads-1889">
															{ui.text("leads-1890", "Pharma & bulk drugs")}
														</td>
														<td data-native-key="leads-1891">
															{ui.text("leads-1892", "N. Deshmukh")}
															<span
																className={ui.className("leads-1893", "sub")}
																data-native-key="leads-1893"
															>
																{ui.text("leads-1894", "Plant Head")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-1895">
																<a
																	className={ui.className("leads-1896", "ico")}
																	href={"tel:+919000020540"}
																	title={"Call +91 90000 20540"}
																	data-native-key="leads-1896"
																	onClick={(event) => ui.activate("leads-1896", event)}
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
																		data-native-key="leads-1897"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-1898"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-1899", "ico wa")}
																	href={
																		"https://wa.me/919000020540?text=Hello%20N.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Nashik%20Bio%20Pharma%20Ltd."
																	}
																	title={"WhatsApp +91 90000 20540"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-1899"
																	onClick={(event) => ui.activate("leads-1899", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-1900"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-1901"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows11.map((__r) => __tpl11[__r[0]](ui, __r))}
														<td className={ui.className("leads-1918", "r num")} data-native-key="leads-1918">
															<b data-native-key="leads-1919">{ui.text("leads-1920", "65")}</b>
															<span
																className={ui.className("leads-1921", "scorebar")}
																data-native-key="leads-1921"
															>
																<i style={{ width: "65%" }} data-native-key="leads-1922"></i>
															</span>
															<br data-native-key="leads-1923" />
															<span
																className={ui.className("leads-1924", "pill warm")}
																data-native-key="leads-1924"
															>
																{ui.text("leads-1925", "Medium")}
															</span>
														</td>
														<td className={ui.className("leads-1926", "nowrap")} data-native-key="leads-1926">
															<span
																className={ui.className("leads-1927", "pill stage")}
																data-native-key="leads-1927"
															>
																{ui.text("leads-1928", "Contacted")}
															</span>
														</td>
														<td
															className={ui.className("leads-1929", "nowrap ")}
															data-native-key="leads-1929"
														>
															{ui.text("leads-1930", "07-Dec-2026")}
														</td>
														<td data-native-key="leads-1931">
															{ui.text("leads-1932", "Amit Patil")}
															<span
																className={ui.className("leads-1933", "sub")}
																data-native-key="leads-1933"
															>
																{ui.text("leads-1934", "Maharashtra")}
															</span>
														</td>
														<td data-native-key="leads-1935">
															<div
																className={ui.className("leads-1936", "menu")}
																data-native-key="leads-1936"
															>
																<span
																	className={ui.className("leads-1937", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-1937"
																	onClick={(event) => ui.activate("leads-1937", event)}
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
																		data-native-key="leads-1938"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1939"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1940"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-1941"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-1942") && (
													<tr
														className={ui.className("leads-1942", " ")}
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
														data-native-key="leads-1942"
														onClick={(event) => ui.activate("leads-1942", event)}
													>
														<td
															className={ui.className("leads-1943", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-1943"
														></td>
														<td data-native-key="leads-1944">
															<span
																className={ui.className("leads-1945", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-1945"
																onClick={(event) => ui.activate("leads-1945", event)}
															>
																{ui.text("leads-1946", "Annapurna Rice Mills")}
															</span>
															<span
																className={ui.className("leads-1947", "sub")}
																data-native-key="leads-1947"
															>
																{ui.text("leads-1948", "Paddy dryer · parboiling boiler · ")}
																<span
																	className={ui.className("leads-1949", "mono")}
																	data-native-key="leads-1949"
																>
																	{ui.text("leads-1950", "L-0190")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-1951">
															{ui.text("leads-1952", "Medchal")}
															<span
																className={ui.className("leads-1953", "sub")}
																data-native-key="leads-1953"
															>
																{ui.text("leads-1954", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-1955">
															{ui.text("leads-1956", "Agro processing (rice, spices, tea, seeds)")}
														</td>
														<td data-native-key="leads-1957">
															{ui.text("leads-1958", "Gopal")}
															<span
																className={ui.className("leads-1959", "sub")}
																data-native-key="leads-1959"
															>
																{ui.text("leads-1960", "Owner")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-1961">
																<a
																	className={ui.className("leads-1962", "ico")}
																	href={"tel:+919000020190"}
																	title={"Call +91 90000 20190"}
																	data-native-key="leads-1962"
																	onClick={(event) => ui.activate("leads-1962", event)}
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
																		data-native-key="leads-1963"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-1964"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-1965", "ico wa")}
																	href={
																		"https://wa.me/919000020190?text=Hello%20Gopal%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Annapurna%20Rice%20Mills."
																	}
																	title={"WhatsApp +91 90000 20190"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-1965"
																	onClick={(event) => ui.activate("leads-1965", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-1966"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-1967"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td className={ui.className("leads-1968", "nowrap")} data-native-key="leads-1968">
															{ui.text("leads-1969", "Indian coal (G-grade)")}
														</td>
														<td className={ui.className("leads-1970", "r num")} data-native-key="leads-1970">
															{ui.text("leads-1971", "40 t")}
															<span
																className={ui.className("leads-1972", "sub")}
																data-native-key="leads-1972"
															>
																{ui.text("leads-1973", "coal / month")}
															</span>
														</td>
														<td className={ui.className("leads-1974", "r num")} data-native-key="leads-1974">
															{ui.text("leads-1975", "16")}
														</td>
														<td className={ui.className("leads-1976", "r num")} data-native-key="leads-1976">
															{ui.text("leads-1977", "—")}
														</td>
														<td className={ui.className("leads-1978", "r num")} data-native-key="leads-1978">
															{ui.text("leads-1979", "—")}
														</td>
														<td className={ui.className("leads-1980", "r num")} data-native-key="leads-1980">
															<b data-native-key="leads-1981">{ui.text("leads-1982", "58")}</b>
															<span
																className={ui.className("leads-1983", "scorebar")}
																data-native-key="leads-1983"
															>
																<i style={{ width: "58%" }} data-native-key="leads-1984"></i>
															</span>
															<br data-native-key="leads-1985" />
															<span
																className={ui.className("leads-1986", "pill warm")}
																data-native-key="leads-1986"
															>
																{ui.text("leads-1987", "Medium")}
															</span>
														</td>
														<td className={ui.className("leads-1988", "nowrap")} data-native-key="leads-1988">
															<span
																className={ui.className("leads-1989", "pill stage")}
																data-native-key="leads-1989"
															>
																{ui.text("leads-1990", "Proposal Sent")}
															</span>
														</td>
														<td
															className={ui.className("leads-1991", "nowrap due-over")}
															data-native-key="leads-1991"
														>
															{ui.text("leads-1992", "02-Dec-2026")}
															<span
																className={ui.className("leads-1993", "sub")}
																data-native-key="leads-1993"
															>
																{ui.text("leads-1994", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-1995">
															{ui.text("leads-1996", "Anil")}
															<span
																className={ui.className("leads-1997", "sub")}
																data-native-key="leads-1997"
															>
																{ui.text("leads-1998", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-1999">
															<div
																className={ui.className("leads-2000", "menu")}
																data-native-key="leads-2000"
															>
																<span
																	className={ui.className("leads-2001", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2001"
																	onClick={(event) => ui.activate("leads-2001", event)}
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
																		data-native-key="leads-2002"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2003"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2004"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2005"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-2006", "dropdown")}
																	hidden={true}
																	data-native-key="leads-2006"
																>
																	<div data-native-key="leads-2007">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2008"
																		>
																			<path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key="leads-2009"></path>
																		</svg>
																		{ui.text("leads-2010", " Edit lead")}
																	</div>
																	<div data-native-key="leads-2011">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2012"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-2013"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-2014"></path>
																		</svg>
																		{ui.text("leads-2015", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-2016", "pb-gen")}
																		data-native-key="leads-2016"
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
																			data-native-key="leads-2017"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-2018"></path>
																			<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="leads-2019"></path>
																		</svg>
																		{ui.text("leads-2020", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-2021">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2022"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-2023"
																			></path>
																		</svg>
																		{ui.text("leads-2024", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-2025" />
																	<div
																		className={ui.className("leads-2026", "danger")}
																		data-native-key="leads-2026"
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
																			data-native-key="leads-2027"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-2028"
																			></path>
																		</svg>
																		{ui.text("leads-2029", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-2030", "mk")}
																	data-native-key="leads-2030"
																>
																	{ui.text("leads-2031", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2032") && (
													<tr
														className={ui.className("leads-2032", " ")}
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
														data-native-key="leads-2032"
														onClick={(event) => ui.activate("leads-2032", event)}
													>
														<td
															className={ui.className("leads-2033", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2033"
														></td>
														<td data-native-key="leads-2034">
															<span
																className={ui.className("leads-2035", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2035"
																onClick={(event) => ui.activate("leads-2035", event)}
															>
																{ui.text("leads-2036", "Guntur Spices & Foods")}
															</span>
															<span
																className={ui.className("leads-2037", "sub")}
																data-native-key="leads-2037"
															>
																{ui.text("leads-2038", "Dryer · 3 t/hr · ")}
																<span
																	className={ui.className("leads-2039", "mono")}
																	data-native-key="leads-2039"
																>
																	{ui.text("leads-2040", "L-0526")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2041">
															{ui.text("leads-2042", "Guntur")}
															<span
																className={ui.className("leads-2043", "sub")}
																data-native-key="leads-2043"
															>
																{ui.text("leads-2044", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-2045">
															{ui.text("leads-2046", "Agro processing (rice, spices, tea, seeds)")}
														</td>
														<td data-native-key="leads-2047">
															{ui.text("leads-2048", "M. Srinivas")}
															<span
																className={ui.className("leads-2049", "sub")}
																data-native-key="leads-2049"
															>
																{ui.text("leads-2050", "Owner")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-2051">
																<a
																	className={ui.className("leads-2052", "ico")}
																	href={"tel:+919000020526"}
																	title={"Call +91 90000 20526"}
																	data-native-key="leads-2052"
																	onClick={(event) => ui.activate("leads-2052", event)}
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
																		data-native-key="leads-2053"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-2054"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-2055", "ico wa")}
																	href={
																		"https://wa.me/919000020526?text=Hello%20M.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Guntur%20Spices%20%26%20Foods."
																	}
																	title={"WhatsApp +91 90000 20526"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-2055"
																	onClick={(event) => ui.activate("leads-2055", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-2056"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-2057"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows12.map((__r) => __tpl12[__r[0]](ui, __r))}
														<td className={ui.className("leads-2074", "r num")} data-native-key="leads-2074">
															<b data-native-key="leads-2075">{ui.text("leads-2076", "55")}</b>
															<span
																className={ui.className("leads-2077", "scorebar")}
																data-native-key="leads-2077"
															>
																<i style={{ width: "55%" }} data-native-key="leads-2078"></i>
															</span>
															<br data-native-key="leads-2079" />
															<span
																className={ui.className("leads-2080", "pill warm")}
																data-native-key="leads-2080"
															>
																{ui.text("leads-2081", "Medium")}
															</span>
														</td>
														<td className={ui.className("leads-2082", "nowrap")} data-native-key="leads-2082">
															<span
																className={ui.className("leads-2083", "pill stage")}
																data-native-key="leads-2083"
															>
																{ui.text("leads-2084", "Qualified")}
															</span>
														</td>
														<td
															className={ui.className("leads-2085", "nowrap ")}
															data-native-key="leads-2085"
														>
															{ui.text("leads-2086", "08-Dec-2026")}
														</td>
														<td data-native-key="leads-2087">
															{ui.text("leads-2088", "Naveen Kumar S")}
															<span
																className={ui.className("leads-2089", "sub")}
																data-native-key="leads-2089"
															>
																{ui.text("leads-2090", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-2091">
															<div
																className={ui.className("leads-2092", "menu")}
																data-native-key="leads-2092"
															>
																<span
																	className={ui.className("leads-2093", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2093"
																	onClick={(event) => ui.activate("leads-2093", event)}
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
																		data-native-key="leads-2094"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2095"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2096"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2097"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2098") && (
													<tr
														className={ui.className("leads-2098", " ")}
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
														data-native-key="leads-2098"
														onClick={(event) => ui.activate("leads-2098", event)}
													>
														<td
															className={ui.className("leads-2099", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2099"
														></td>
														<td data-native-key="leads-2100">
															<span
																className={ui.className("leads-2101", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2101"
																onClick={(event) => ui.activate("leads-2101", event)}
															>
																{ui.text("leads-2102", "Bharat Polymers")}
															</span>
															<span
																className={ui.className("leads-2103", "sub")}
																data-native-key="leads-2103"
															>
																{ui.text("leads-2104", "Steam boiler · 2 TPH · ")}
																<span
																	className={ui.className("leads-2105", "mono")}
																	data-native-key="leads-2105"
																>
																	{ui.text("leads-2106", "L-0176")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2107">
															{ui.text("leads-2108", "Jeedimetla")}
															<span
																className={ui.className("leads-2109", "sub")}
																data-native-key="leads-2109"
															>
																{ui.text("leads-2110", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2111">{ui.text("leads-2112", "Plastics & PVC")}</td>
														<td data-native-key="leads-2113">
															{ui.text("leads-2114", "Lakshmi")}
															<span
																className={ui.className("leads-2115", "sub")}
																data-native-key="leads-2115"
															>
																{ui.text("leads-2116", "Admin Head")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-2117">
																<a
																	className={ui.className("leads-2118", "ico")}
																	href={"tel:+919000020176"}
																	title={"Call +91 90000 20176"}
																	data-native-key="leads-2118"
																	onClick={(event) => ui.activate("leads-2118", event)}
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
																		data-native-key="leads-2119"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-2120"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-2121", "ico wa")}
																	href={
																		"https://wa.me/919000020176?text=Hello%20Lakshmi%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Bharat%20Polymers."
																	}
																	title={"WhatsApp +91 90000 20176"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-2121"
																	onClick={(event) => ui.activate("leads-2121", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-2122"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-2123"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows13.map((__r) => __tpl13[__r[0]](ui, __r))}
														<td className={ui.className("leads-2140", "r num")} data-native-key="leads-2140">
															<b data-native-key="leads-2141">{ui.text("leads-2142", "52")}</b>
															<span
																className={ui.className("leads-2143", "scorebar")}
																data-native-key="leads-2143"
															>
																<i style={{ width: "52%" }} data-native-key="leads-2144"></i>
															</span>
															<br data-native-key="leads-2145" />
															<span
																className={ui.className("leads-2146", "pill warm")}
																data-native-key="leads-2146"
															>
																{ui.text("leads-2147", "Medium")}
															</span>
														</td>
														<td className={ui.className("leads-2148", "nowrap")} data-native-key="leads-2148">
															<span
																className={ui.className("leads-2149", "pill stage")}
																data-native-key="leads-2149"
															>
																{ui.text("leads-2150", "Contacted")}
															</span>
														</td>
														<td
															className={ui.className("leads-2151", "nowrap due-over")}
															data-native-key="leads-2151"
														>
															{ui.text("leads-2152", "01-Dec-2026")}
															<span
																className={ui.className("leads-2153", "sub")}
																data-native-key="leads-2153"
															>
																{ui.text("leads-2154", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-2155">
															{ui.text("leads-2156", "Ravi Kumar")}
															<span
																className={ui.className("leads-2157", "sub")}
																data-native-key="leads-2157"
															>
																{ui.text("leads-2158", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2159">
															<div
																className={ui.className("leads-2160", "menu")}
																data-native-key="leads-2160"
															>
																<span
																	className={ui.className("leads-2161", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2161"
																	onClick={(event) => ui.activate("leads-2161", event)}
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
																		data-native-key="leads-2162"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2163"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2164"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2165"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-2166", "dropdown")}
																	hidden={true}
																	data-native-key="leads-2166"
																>
																	<div data-native-key="leads-2167">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2168"
																		>
																			<path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key="leads-2169"></path>
																		</svg>
																		{ui.text("leads-2170", " Edit lead")}
																	</div>
																	<div data-native-key="leads-2171">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2172"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-2173"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-2174"></path>
																		</svg>
																		{ui.text("leads-2175", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-2176", "pb-gen")}
																		data-native-key="leads-2176"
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
																			data-native-key="leads-2177"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-2178"></path>
																			<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="leads-2179"></path>
																		</svg>
																		{ui.text("leads-2180", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-2181">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2182"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-2183"
																			></path>
																		</svg>
																		{ui.text("leads-2184", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-2185" />
																	<div
																		className={ui.className("leads-2186", "danger")}
																		data-native-key="leads-2186"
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
																			data-native-key="leads-2187"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-2188"
																			></path>
																		</svg>
																		{ui.text("leads-2189", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-2190", "mk")}
																	data-native-key="leads-2190"
																>
																	{ui.text("leads-2191", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2192") && (
													<tr
														className={ui.className("leads-2192", " ")}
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
														data-native-key="leads-2192"
														onClick={(event) => ui.activate("leads-2192", event)}
													>
														<td
															className={ui.className("leads-2193", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2193"
														></td>
														<td data-native-key="leads-2194">
															<span
																className={ui.className("leads-2195", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2195"
																onClick={(event) => ui.activate("leads-2195", event)}
															>
																{ui.text("leads-2196", "SAPL Industries")}
															</span>
															<span
																className={ui.className("leads-2197", "sub")}
																data-native-key="leads-2197"
															>
																{ui.text("leads-2198", "Steam boiler · 3 TPH · ")}
																<span
																	className={ui.className("leads-2199", "mono")}
																	data-native-key="leads-2199"
																>
																	{ui.text("leads-2200", "L-0372")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2201">
															{ui.text("leads-2202", "Patancheru")}
															<span
																className={ui.className("leads-2203", "sub")}
																data-native-key="leads-2203"
															>
																{ui.text("leads-2204", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2205">
															{ui.text("leads-2206", "Chemicals, dyes & paints")}
														</td>
														<td data-native-key="leads-2207">
															{ui.text("leads-2208", "S. Agarwal")}
															<span
																className={ui.className("leads-2209", "sub")}
																data-native-key="leads-2209"
															>
																{ui.text("leads-2210", "Director")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-2211">
																<a
																	className={ui.className("leads-2212", "ico")}
																	href={"tel:+919000020372"}
																	title={"Call +91 90000 20372"}
																	data-native-key="leads-2212"
																	onClick={(event) => ui.activate("leads-2212", event)}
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
																		data-native-key="leads-2213"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-2214"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-2215", "ico wa")}
																	href={
																		"https://wa.me/919000020372?text=Hello%20S.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20SAPL%20Industries."
																	}
																	title={"WhatsApp +91 90000 20372"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-2215"
																	onClick={(event) => ui.activate("leads-2215", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-2216"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-2217"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														{__rows14.map((__r) => __tpl14[__r[0]](ui, __r))}
														<td className={ui.className("leads-2234", "r num")} data-native-key="leads-2234">
															<b data-native-key="leads-2235">{ui.text("leads-2236", "48")}</b>
															<span
																className={ui.className("leads-2237", "scorebar")}
																data-native-key="leads-2237"
															>
																<i style={{ width: "48%" }} data-native-key="leads-2238"></i>
															</span>
															<br data-native-key="leads-2239" />
															<span
																className={ui.className("leads-2240", "pill warm")}
																data-native-key="leads-2240"
															>
																{ui.text("leads-2241", "Medium")}
															</span>
														</td>
														<td className={ui.className("leads-2242", "nowrap")} data-native-key="leads-2242">
															<span
																className={ui.className("leads-2243", "pill stage")}
																data-native-key="leads-2243"
															>
																{ui.text("leads-2244", "On Hold")}
															</span>
														</td>
														<td
															className={ui.className("leads-2245", "nowrap ")}
															data-native-key="leads-2245"
														>
															{ui.text("leads-2246", "15-Dec-2026")}
														</td>
														<td data-native-key="leads-2247">
															{ui.text("leads-2248", "Dhiraj")}
															<span
																className={ui.className("leads-2249", "sub")}
																data-native-key="leads-2249"
															>
																{ui.text("leads-2250", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2251">
															<div
																className={ui.className("leads-2252", "menu")}
																data-native-key="leads-2252"
															>
																<span
																	className={ui.className("leads-2253", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2253"
																	onClick={(event) => ui.activate("leads-2253", event)}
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
																		data-native-key="leads-2254"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2255"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2256"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2257"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-2258", "dropdown")}
																	hidden={true}
																	data-native-key="leads-2258"
																>
																	<div data-native-key="leads-2259">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2260"
																		>
																			<path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key="leads-2261"></path>
																		</svg>
																		{ui.text("leads-2262", " Edit lead")}
																	</div>
																	<div data-native-key="leads-2263">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2264"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-2265"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-2266"></path>
																		</svg>
																		{ui.text("leads-2267", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-2268", "pb-gen")}
																		data-native-key="leads-2268"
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
																			data-native-key="leads-2269"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-2270"></path>
																			<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="leads-2271"></path>
																		</svg>
																		{ui.text("leads-2272", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-2273">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2274"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-2275"
																			></path>
																		</svg>
																		{ui.text("leads-2276", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-2277" />
																	<div
																		className={ui.className("leads-2278", "danger")}
																		data-native-key="leads-2278"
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
																			data-native-key="leads-2279"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-2280"
																			></path>
																		</svg>
																		{ui.text("leads-2281", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-2282", "mk")}
																	data-native-key="leads-2282"
																>
																	{ui.text("leads-2283", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2284") && (
													<tr
														className={ui.className("leads-2284", " ")}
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
														data-native-key="leads-2284"
														onClick={(event) => ui.activate("leads-2284", event)}
													>
														<td
															className={ui.className("leads-2285", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2285"
														></td>
														<td data-native-key="leads-2286">
															<span
																className={ui.className("leads-2287", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2287"
																onClick={(event) => ui.activate("leads-2287", event)}
															>
																{ui.text("leads-2288", "Nellore Aqua Feeds Ltd")}
															</span>
															<span
																className={ui.className("leads-2289", "sub")}
																data-native-key="leads-2289"
															>
																{ui.text("leads-2290", "Boiler · ")}
																<span
																	className={ui.className("leads-2291", "mono")}
																	data-native-key="leads-2291"
																>
																	{ui.text("leads-2292", "L-0530")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2293">
															{ui.text("leads-2294", "Nellore")}
															<span
																className={ui.className("leads-2295", "sub")}
																data-native-key="leads-2295"
															>
																{ui.text("leads-2296", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-2297">{ui.text("leads-2298", "Food processing")}</td>
														<td data-native-key="leads-2299">
															<span
																className={ui.className("leads-2300", "muted")}
																data-native-key="leads-2300"
															>
																{ui.text("leads-2301", "—")}
															</span>
															<span
																className={ui.className("leads-2302", "sub")}
																data-native-key="leads-2302"
															></span>
														</td>
														{__rows15.map((__r) => __tpl15[__r[0]](ui, __r))}
														<td className={ui.className("leads-2319", "r num")} data-native-key="leads-2319">
															<b data-native-key="leads-2320">{ui.text("leads-2321", "44")}</b>
															<span
																className={ui.className("leads-2322", "scorebar")}
																data-native-key="leads-2322"
															>
																<i style={{ width: "44%" }} data-native-key="leads-2323"></i>
															</span>
															<br data-native-key="leads-2324" />
															<span
																className={ui.className("leads-2325", "pill cold")}
																data-native-key="leads-2325"
															>
																{ui.text("leads-2326", "Low")}
															</span>
														</td>
														<td className={ui.className("leads-2327", "nowrap")} data-native-key="leads-2327">
															<span
																className={ui.className("leads-2328", "pill stage")}
																data-native-key="leads-2328"
															>
																{ui.text("leads-2329", "New")}
															</span>
														</td>
														<td
															className={ui.className("leads-2330", "nowrap due-over")}
															data-native-key="leads-2330"
														>
															{ui.text("leads-2331", "02-Dec-2026")}
															<span
																className={ui.className("leads-2332", "sub")}
																data-native-key="leads-2332"
															>
																{ui.text("leads-2333", "overdue · task open")}
															</span>
														</td>
														<td data-native-key="leads-2334">
															{ui.text("leads-2335", "Naveen Kumar S")}
															<span
																className={ui.className("leads-2336", "sub")}
																data-native-key="leads-2336"
															>
																{ui.text("leads-2337", "Andhra Pradesh")}
															</span>
														</td>
														<td data-native-key="leads-2338">
															<div
																className={ui.className("leads-2339", "menu")}
																data-native-key="leads-2339"
															>
																<span
																	className={ui.className("leads-2340", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2340"
																	onClick={(event) => ui.activate("leads-2340", event)}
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
																		data-native-key="leads-2341"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2342"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2343"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2344"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2345") && (
													<tr
														className={ui.className("leads-2345", " ")}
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
														data-native-key="leads-2345"
														onClick={(event) => ui.activate("leads-2345", event)}
													>
														<td
															className={ui.className("leads-2346", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2346"
														></td>
														<td data-native-key="leads-2347">
															<span
																className={ui.className("leads-2348", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2348"
																onClick={(event) => ui.activate("leads-2348", event)}
															>
																{ui.text("leads-2349", "Vintage Coffee and Beverages Ltd")}
															</span>
															<span
																className={ui.className("leads-2350", "sub")}
																data-native-key="leads-2350"
															>
																{ui.text("leads-2351", "Dryer · ")}
																<span
																	className={ui.className("leads-2352", "mono")}
																	data-native-key="leads-2352"
																>
																	{ui.text("leads-2353", "L-0434")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2354">
															{ui.text("leads-2355", "Mahabubnagar")}
															<span
																className={ui.className("leads-2356", "sub")}
																data-native-key="leads-2356"
															>
																{ui.text("leads-2357", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2358">
															{ui.text("leads-2359", "Agro processing (rice, spices, tea, seeds)")}
														</td>
														{__rows16.map((__r) => __tpl16[__r[0]](ui, __r))}
														<td className={ui.className("leads-2374", "r num")} data-native-key="leads-2374">
															<b data-native-key="leads-2375">{ui.text("leads-2376", "26")}</b>
															<span
																className={ui.className("leads-2377", "scorebar")}
																data-native-key="leads-2377"
															>
																<i style={{ width: "26%" }} data-native-key="leads-2378"></i>
															</span>
															<br data-native-key="leads-2379" />
															<span
																className={ui.className("leads-2380", "pill cold")}
																data-native-key="leads-2380"
															>
																{ui.text("leads-2381", "Low")}
															</span>
														</td>
														<td className={ui.className("leads-2382", "nowrap")} data-native-key="leads-2382">
															<span
																className={ui.className("leads-2383", "pill stage")}
																data-native-key="leads-2383"
															>
																{ui.text("leads-2384", "Contacted")}
															</span>
														</td>
														<td
															className={ui.className("leads-2385", "nowrap ")}
															data-native-key="leads-2385"
														>
															{ui.text("leads-2386", "06-Dec-2026")}
														</td>
														<td data-native-key="leads-2387">
															<span
																className={ui.className("leads-2388", "pill cold")}
																data-native-key="leads-2388"
															>
																{ui.text("leads-2389", "Unassigned")}
															</span>
															<span
																className={ui.className("leads-2390", "sub")}
																data-native-key="leads-2390"
															></span>
														</td>
														<td data-native-key="leads-2391">
															<div
																className={ui.className("leads-2392", "menu")}
																data-native-key="leads-2392"
															>
																<span
																	className={ui.className("leads-2393", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2393"
																	onClick={(event) => ui.activate("leads-2393", event)}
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
																		data-native-key="leads-2394"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2395"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2396"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2397"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2398") && (
													<tr
														className={ui.className("leads-2398", " ")}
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
														data-native-key="leads-2398"
														onClick={(event) => ui.activate("leads-2398", event)}
													>
														<td
															className={ui.className("leads-2399", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2399"
														></td>
														<td data-native-key="leads-2400">
															<span
																className={ui.className("leads-2401", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2401"
																onClick={(event) => ui.activate("leads-2401", event)}
															>
																{ui.text("leads-2402", "Sheela Foam Limited")}
															</span>
															<span
																className={ui.className("leads-2403", "sub")}
																data-native-key="leads-2403"
															>
																{ui.text("leads-2404", "Foam curing ovens · ")}
																<span
																	className={ui.className("leads-2405", "mono")}
																	data-native-key="leads-2405"
																>
																	{ui.text("leads-2406", "L-0296")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2407">
															{ui.text("leads-2408", "Medchal")}
															<span
																className={ui.className("leads-2409", "sub")}
																data-native-key="leads-2409"
															>
																{ui.text("leads-2410", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2411">
															{ui.text("leads-2412", "Foam, mattress & coir")}
														</td>
														<td data-native-key="leads-2413">
															{ui.text("leads-2414", "R. Sharma")}
															<span
																className={ui.className("leads-2415", "sub")}
																data-native-key="leads-2415"
															>
																{ui.text("leads-2416", "Plant Head")}
															</span>
															<div style={{ marginTop: "4px" }} data-native-key="leads-2417">
																<a
																	className={ui.className("leads-2418", "ico")}
																	href={"tel:+919000020296"}
																	title={"Call +91 90000 20296"}
																	data-native-key="leads-2418"
																	onClick={(event) => ui.activate("leads-2418", event)}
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
																		data-native-key="leads-2419"
																	>
																		<path
																			d={
																				"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
																			}
																			data-native-key="leads-2420"
																		></path>
																	</svg>
																</a>
																<a
																	className={ui.className("leads-2421", "ico wa")}
																	href={
																		"https://wa.me/919000020296?text=Hello%20R.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Sheela%20Foam%20Limited."
																	}
																	title={"WhatsApp +91 90000 20296"}
																	target={"_blank"}
																	rel={"noopener"}
																	data-native-key="leads-2421"
																	onClick={(event) => ui.activate("leads-2421", event)}
																>
																	<svg
																		width={"13"}
																		height={"13"}
																		viewBox={"0 0 24 24"}
																		fill={"currentColor"}
																		data-native-key="leads-2422"
																	>
																		<path
																			d={
																				"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
																			}
																			data-native-key="leads-2423"
																		></path>
																	</svg>
																</a>
															</div>
														</td>
														<td className={ui.className("leads-2424", "nowrap")} data-native-key="leads-2424">
															{ui.text("leads-2425", "LPG (converted)")}
														</td>
														<td className={ui.className("leads-2426", "r num")} data-native-key="leads-2426">
															{ui.text("leads-2427", "—")}
														</td>
														<td className={ui.className("leads-2428", "r num")} data-native-key="leads-2428">
															{ui.text("leads-2429", "—")}
														</td>
														<td className={ui.className("leads-2430", "r num")} data-native-key="leads-2430">
															{ui.text("leads-2431", "60,000")}
															<span
																className={ui.className("leads-2432", "sub")}
																data-native-key="leads-2432"
															>
																{ui.text("leads-2433", "actual offtake")}
															</span>
														</td>
														<td className={ui.className("leads-2434", "r num")} data-native-key="leads-2434">
															<span
																className={ui.className("leads-2435", "muted")}
																data-native-key="leads-2435"
															>
																{ui.text("leads-2436", "converted")}
															</span>
														</td>
														<td className={ui.className("leads-2437", "r num")} data-native-key="leads-2437">
															<b data-native-key="leads-2438">{ui.text("leads-2439", "22")}</b>
															<span
																className={ui.className("leads-2440", "scorebar")}
																data-native-key="leads-2440"
															>
																<i style={{ width: "22%" }} data-native-key="leads-2441"></i>
															</span>
															<br data-native-key="leads-2442" />
															<span
																className={ui.className("leads-2443", "pill won")}
																data-native-key="leads-2443"
															>
																{ui.text("leads-2444", "Won")}
															</span>
														</td>
														<td className={ui.className("leads-2445", "nowrap")} data-native-key="leads-2445">
															<span
																className={ui.className("leads-2446", "pill stage")}
																data-native-key="leads-2446"
															>
																{ui.text("leads-2447", "Won")}
															</span>
														</td>
														<td
															className={ui.className("leads-2448", "nowrap ")}
															data-native-key="leads-2448"
														>
															{ui.text("leads-2449", "—")}
														</td>
														<td data-native-key="leads-2450">
															{ui.text("leads-2451", "Dhiraj")}
															<span
																className={ui.className("leads-2452", "sub")}
																data-native-key="leads-2452"
															>
																{ui.text("leads-2453", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2454">
															<div
																className={ui.className("leads-2455", "menu")}
																data-native-key="leads-2455"
															>
																<span
																	className={ui.className("leads-2456", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2456"
																	onClick={(event) => ui.activate("leads-2456", event)}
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
																		data-native-key="leads-2457"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2458"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2459"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2460"
																		></circle>
																	</svg>
																</span>
																<div
																	className={ui.className("leads-2461", "dropdown")}
																	hidden={true}
																	data-native-key="leads-2461"
																>
																	<div data-native-key="leads-2462">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2463"
																		>
																			<path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key="leads-2464"></path>
																		</svg>
																		{ui.text("leads-2465", " Edit lead")}
																	</div>
																	<div data-native-key="leads-2466">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2467"
																		>
																			<rect
																				x={"3"}
																				y={"3"}
																				width={"18"}
																				height={"18"}
																				rx={"2"}
																				data-native-key="leads-2468"
																			></rect>
																			<path d={"M9 11l2 2 4-4"} data-native-key="leads-2469"></path>
																		</svg>
																		{ui.text("leads-2470", " Create follow-up task")}
																	</div>
																	<div
																		className={ui.className("leads-2471", "pb-gen")}
																		data-native-key="leads-2471"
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
																			data-native-key="leads-2472"
																		>
																			<path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-2473"></path>
																			<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="leads-2474"></path>
																		</svg>
																		{ui.text("leads-2475", " Generate proposal")}
																	</div>
																	<div data-native-key="leads-2476">
																		<svg
																			width={"16"}
																			height={"16"}
																			viewBox={"0 0 24 24"}
																			fill={"none"}
																			stroke={"currentColor"}
																			strokeWidth={"1.8"}
																			strokeLinecap={"round"}
																			strokeLinejoin={"round"}
																			data-native-key="leads-2477"
																		>
																			<path
																				d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
																				data-native-key="leads-2478"
																			></path>
																		</svg>
																		{ui.text("leads-2479", " Download estimate")}
																	</div>
																	<hr data-native-key="leads-2480" />
																	<div
																		className={ui.className("leads-2481", "danger")}
																		data-native-key="leads-2481"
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
																			data-native-key="leads-2482"
																		>
																			<path
																				d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
																				data-native-key="leads-2483"
																			></path>
																		</svg>
																		{ui.text("leads-2484", " Move to trash")}
																	</div>
																</div>
																<span
																	className={ui.className("leads-2485", "mk")}
																	data-native-key="leads-2485"
																>
																	{ui.text("leads-2486", "10")}
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2487") && (
													<tr
														className={ui.className("leads-2487", " ")}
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
														data-native-key="leads-2487"
														onClick={(event) => ui.activate("leads-2487", event)}
													>
														<td
															className={ui.className("leads-2488", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2488"
														></td>
														<td data-native-key="leads-2489">
															<span
																className={ui.className("leads-2490", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2490"
																onClick={(event) => ui.activate("leads-2490", event)}
															>
																{ui.text("leads-2491", "Telangana Foods")}
															</span>
															<span
																className={ui.className("leads-2492", "sub")}
																data-native-key="leads-2492"
															>
																{ui.text("leads-2493", "Boiler · Fryer · Oven · ")}
																<span
																	className={ui.className("leads-2494", "mono")}
																	data-native-key="leads-2494"
																>
																	{ui.text("leads-2495", "L-0301")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2496">
															{ui.text("leads-2497", "Hyderabad")}
															<span
																className={ui.className("leads-2498", "sub")}
																data-native-key="leads-2498"
															>
																{ui.text("leads-2499", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2500">{ui.text("leads-2501", "Food processing")}</td>
														<td data-native-key="leads-2502">
															{ui.text("leads-2503", "—")}
															<span
																className={ui.className("leads-2504", "sub")}
																data-native-key="leads-2504"
															></span>
														</td>
														<td className={ui.className("leads-2505", "nowrap")} data-native-key="leads-2505">
															{ui.text("leads-2506", "LPG (converted)")}
														</td>
														<td className={ui.className("leads-2507", "r num")} data-native-key="leads-2507">
															{ui.text("leads-2508", "—")}
														</td>
														<td className={ui.className("leads-2509", "r num")} data-native-key="leads-2509">
															{ui.text("leads-2510", "—")}
														</td>
														<td className={ui.className("leads-2511", "r num")} data-native-key="leads-2511">
															{ui.text("leads-2512", "1,50,000")}
															<span
																className={ui.className("leads-2513", "sub")}
																data-native-key="leads-2513"
															>
																{ui.text("leads-2514", "actual offtake")}
															</span>
														</td>
														<td className={ui.className("leads-2515", "r num")} data-native-key="leads-2515">
															<span
																className={ui.className("leads-2516", "muted")}
																data-native-key="leads-2516"
															>
																{ui.text("leads-2517", "converted")}
															</span>
														</td>
														<td className={ui.className("leads-2518", "r num")} data-native-key="leads-2518">
															<b data-native-key="leads-2519">{ui.text("leads-2520", "22")}</b>
															<span
																className={ui.className("leads-2521", "scorebar")}
																data-native-key="leads-2521"
															>
																<i style={{ width: "22%" }} data-native-key="leads-2522"></i>
															</span>
															<br data-native-key="leads-2523" />
															<span
																className={ui.className("leads-2524", "pill won")}
																data-native-key="leads-2524"
															>
																{ui.text("leads-2525", "Won")}
															</span>
														</td>
														<td className={ui.className("leads-2526", "nowrap")} data-native-key="leads-2526">
															<span
																className={ui.className("leads-2527", "pill stage")}
																data-native-key="leads-2527"
															>
																{ui.text("leads-2528", "Won")}
															</span>
														</td>
														<td
															className={ui.className("leads-2529", "nowrap ")}
															data-native-key="leads-2529"
														>
															{ui.text("leads-2530", "—")}
														</td>
														<td data-native-key="leads-2531">
															{ui.text("leads-2532", "Sneha Verma")}
															<span
																className={ui.className("leads-2533", "sub")}
																data-native-key="leads-2533"
															>
																{ui.text("leads-2534", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2535">
															<div
																className={ui.className("leads-2536", "menu")}
																data-native-key="leads-2536"
															>
																<span
																	className={ui.className("leads-2537", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2537"
																	onClick={(event) => ui.activate("leads-2537", event)}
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
																		data-native-key="leads-2538"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2539"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2540"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2541"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2542") && (
													<tr
														className={ui.className("leads-2542", " ")}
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
														data-native-key="leads-2542"
														onClick={(event) => ui.activate("leads-2542", event)}
													>
														<td
															className={ui.className("leads-2543", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2543"
														></td>
														<td data-native-key="leads-2544">
															<span
																className={ui.className("leads-2545", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2545"
																onClick={(event) => ui.activate("leads-2545", event)}
															>
																{ui.text("leads-2546", "Unibic Biscuits")}
															</span>
															<span
																className={ui.className("leads-2547", "sub")}
																data-native-key="leads-2547"
															>
																{ui.text("leads-2548", "Tunnel oven · ")}
																<span
																	className={ui.className("leads-2549", "mono")}
																	data-native-key="leads-2549"
																>
																	{ui.text("leads-2550", "L-0288")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2551">
															{ui.text("leads-2552", "Hyderabad")}
															<span
																className={ui.className("leads-2553", "sub")}
																data-native-key="leads-2553"
															>
																{ui.text("leads-2554", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2555">{ui.text("leads-2556", "Bakery & biscuits")}</td>
														<td data-native-key="leads-2557">
															{ui.text("leads-2558", "—")}
															<span
																className={ui.className("leads-2559", "sub")}
																data-native-key="leads-2559"
															></span>
														</td>
														<td className={ui.className("leads-2560", "nowrap")} data-native-key="leads-2560">
															{ui.text("leads-2561", "LPG (converted)")}
														</td>
														<td className={ui.className("leads-2562", "r num")} data-native-key="leads-2562">
															{ui.text("leads-2563", "—")}
														</td>
														<td className={ui.className("leads-2564", "r num")} data-native-key="leads-2564">
															{ui.text("leads-2565", "—")}
														</td>
														<td className={ui.className("leads-2566", "r num")} data-native-key="leads-2566">
															{ui.text("leads-2567", "80,000")}
															<span
																className={ui.className("leads-2568", "sub")}
																data-native-key="leads-2568"
															>
																{ui.text("leads-2569", "actual offtake")}
															</span>
														</td>
														<td className={ui.className("leads-2570", "r num")} data-native-key="leads-2570">
															<span
																className={ui.className("leads-2571", "muted")}
																data-native-key="leads-2571"
															>
																{ui.text("leads-2572", "converted")}
															</span>
														</td>
														<td className={ui.className("leads-2573", "r num")} data-native-key="leads-2573">
															<b data-native-key="leads-2574">{ui.text("leads-2575", "22")}</b>
															<span
																className={ui.className("leads-2576", "scorebar")}
																data-native-key="leads-2576"
															>
																<i style={{ width: "22%" }} data-native-key="leads-2577"></i>
															</span>
															<br data-native-key="leads-2578" />
															<span
																className={ui.className("leads-2579", "pill won")}
																data-native-key="leads-2579"
															>
																{ui.text("leads-2580", "Won")}
															</span>
														</td>
														<td className={ui.className("leads-2581", "nowrap")} data-native-key="leads-2581">
															<span
																className={ui.className("leads-2582", "pill stage")}
																data-native-key="leads-2582"
															>
																{ui.text("leads-2583", "Won")}
															</span>
														</td>
														<td
															className={ui.className("leads-2584", "nowrap ")}
															data-native-key="leads-2584"
														>
															{ui.text("leads-2585", "—")}
														</td>
														<td data-native-key="leads-2586">
															{ui.text("leads-2587", "Sneha Verma")}
															<span
																className={ui.className("leads-2588", "sub")}
																data-native-key="leads-2588"
															>
																{ui.text("leads-2589", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2590">
															<div
																className={ui.className("leads-2591", "menu")}
																data-native-key="leads-2591"
															>
																<span
																	className={ui.className("leads-2592", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2592"
																	onClick={(event) => ui.activate("leads-2592", event)}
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
																		data-native-key="leads-2593"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2594"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2595"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2596"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2597") && (
													<tr
														className={ui.className("leads-2597", " ")}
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
														data-native-key="leads-2597"
														onClick={(event) => ui.activate("leads-2597", event)}
													>
														<td
															className={ui.className("leads-2598", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2598"
														></td>
														<td data-native-key="leads-2599">
															<span
																className={ui.className("leads-2600", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2600"
																onClick={(event) => ui.activate("leads-2600", event)}
															>
																{ui.text("leads-2601", "Utkal Dairy Cooperative")}
															</span>
															<span
																className={ui.className("leads-2602", "sub")}
																data-native-key="leads-2602"
															>
																{ui.text("leads-2603", "Boiler · ")}
																<span
																	className={ui.className("leads-2604", "mono")}
																	data-native-key="leads-2604"
																>
																	{ui.text("leads-2605", "L-0516")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2606">
															{ui.text("leads-2607", "Bhubaneswar")}
															<span
																className={ui.className("leads-2608", "sub")}
																data-native-key="leads-2608"
															>
																{ui.text("leads-2609", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-2610">{ui.text("leads-2611", "Dairy")}</td>
														<td data-native-key="leads-2612">
															<span
																className={ui.className("leads-2613", "muted")}
																data-native-key="leads-2613"
															>
																{ui.text("leads-2614", "—")}
															</span>
															<span
																className={ui.className("leads-2615", "sub")}
																data-native-key="leads-2615"
															></span>
														</td>
														{__rows17.map((__r) => __tpl17[__r[0]](ui, __r))}
														<td className={ui.className("leads-2626", "r num")} data-native-key="leads-2626">
															<b data-native-key="leads-2627">{ui.text("leads-2628", "9")}</b>
															<span
																className={ui.className("leads-2629", "scorebar")}
																data-native-key="leads-2629"
															>
																<i style={{ width: "9%" }} data-native-key="leads-2630"></i>
															</span>
															<br data-native-key="leads-2631" />
															<span
																className={ui.className("leads-2632", "pill cold")}
																data-native-key="leads-2632"
															>
																{ui.text("leads-2633", "Low")}
															</span>
														</td>
														<td className={ui.className("leads-2634", "nowrap")} data-native-key="leads-2634">
															<span
																className={ui.className("leads-2635", "pill stage")}
																data-native-key="leads-2635"
															>
																{ui.text("leads-2636", "New")}
															</span>
														</td>
														<td
															className={ui.className("leads-2637", "nowrap ")}
															data-native-key="leads-2637"
														>
															{ui.text("leads-2638", "10-Dec-2026")}
														</td>
														<td data-native-key="leads-2639">
															{ui.text("leads-2640", "Bijay Nayak")}
															<span
																className={ui.className("leads-2641", "sub")}
																data-native-key="leads-2641"
															>
																{ui.text("leads-2642", "Odisha")}
															</span>
														</td>
														<td data-native-key="leads-2643">
															<div
																className={ui.className("leads-2644", "menu")}
																data-native-key="leads-2644"
															>
																<span
																	className={ui.className("leads-2645", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2645"
																	onClick={(event) => ui.activate("leads-2645", event)}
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
																		data-native-key="leads-2646"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2647"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2648"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2649"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2650") && (
													<tr
														className={ui.className("leads-2650", " ")}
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
														data-native-key="leads-2650"
														onClick={(event) => ui.activate("leads-2650", event)}
													>
														<td
															className={ui.className("leads-2651", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2651"
														></td>
														<td data-native-key="leads-2652">
															<span
																className={ui.className("leads-2653", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2653"
																onClick={(event) => ui.activate("leads-2653", event)}
															>
																{ui.text("leads-2654", "Ciro Pharma Pvt Ltd")}
															</span>
															<span
																className={ui.className("leads-2655", "sub")}
																data-native-key="leads-2655"
															>
																{ui.text("leads-2656", "Steam boiler · TFH · ")}
																<span
																	className={ui.className("leads-2657", "mono")}
																	data-native-key="leads-2657"
																>
																	{ui.text("leads-2658", "L-0435")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2659">
															{ui.text("leads-2660", "Siddipet")}
															<span
																className={ui.className("leads-2661", "sub")}
																data-native-key="leads-2661"
															>
																{ui.text("leads-2662", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2663">
															{ui.text("leads-2664", "Pharma & bulk drugs")}
														</td>
														<td data-native-key="leads-2665">
															<span
																className={ui.className("leads-2666", "muted")}
																data-native-key="leads-2666"
															>
																{ui.text("leads-2667", "—")}
															</span>
															<span
																className={ui.className("leads-2668", "sub")}
																data-native-key="leads-2668"
															></span>
														</td>
														<td className={ui.className("leads-2669", "nowrap")} data-native-key="leads-2669">
															{ui.text("leads-2670", "Other / to confirm")}
															<span
																className={ui.className("leads-2671", "sub muted")}
																data-native-key="leads-2671"
															>
																{ui.text("leads-2672", "ask on first call")}
															</span>
														</td>
														{__rows18.map((__r) => __tpl18[__r[0]](ui, __r))}
														<td className={ui.className("leads-2681", "r num")} data-native-key="leads-2681">
															<b data-native-key="leads-2682">{ui.text("leads-2683", "7")}</b>
															<span
																className={ui.className("leads-2684", "scorebar")}
																data-native-key="leads-2684"
															>
																<i style={{ width: "7%" }} data-native-key="leads-2685"></i>
															</span>
															<br data-native-key="leads-2686" />
															<span
																className={ui.className("leads-2687", "pill cold")}
																data-native-key="leads-2687"
															>
																{ui.text("leads-2688", "Low")}
															</span>
														</td>
														<td className={ui.className("leads-2689", "nowrap")} data-native-key="leads-2689">
															<span
																className={ui.className("leads-2690", "pill stage")}
																data-native-key="leads-2690"
															>
																{ui.text("leads-2691", "New")}
															</span>
														</td>
														<td
															className={ui.className("leads-2692", "nowrap ")}
															data-native-key="leads-2692"
														>
															{ui.text("leads-2693", "08-Dec-2026")}
														</td>
														<td data-native-key="leads-2694">
															<span
																className={ui.className("leads-2695", "pill cold")}
																data-native-key="leads-2695"
															>
																{ui.text("leads-2696", "Unassigned")}
															</span>
															<span
																className={ui.className("leads-2697", "sub")}
																data-native-key="leads-2697"
															></span>
														</td>
														<td data-native-key="leads-2698">
															<div
																className={ui.className("leads-2699", "menu")}
																data-native-key="leads-2699"
															>
																<span
																	className={ui.className("leads-2700", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2700"
																	onClick={(event) => ui.activate("leads-2700", event)}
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
																		data-native-key="leads-2701"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2702"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2703"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2704"
																		></circle>
																	</svg>
																</span>
															</div>
														</td>
													</tr>
												)}
												{ui.visible("leads-2705") && (
													<tr
														className={ui.className("leads-2705", " ")}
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
														data-native-key="leads-2705"
														onClick={(event) => ui.activate("leads-2705", event)}
													>
														<td
															className={ui.className("leads-2706", "sno")}
															aria-label={"S.No"}
															data-native-key="leads-2706"
														></td>
														<td data-native-key="leads-2707">
															<span
																className={ui.className("leads-2708", "co v4lk")}
																role={"link"}
																tabIndex={"0"}
																title={"Open the lead page"}
																data-native-key="leads-2708"
																onClick={(event) => ui.activate("leads-2708", event)}
															>
																{ui.text("leads-2709", "Raghava Constructions (India) Pvt Ltd")}
															</span>
															<span
																className={ui.className("leads-2710", "sub")}
																data-native-key="leads-2710"
															>
																{ui.text("leads-2711", "Dryer drum burner · ")}
																<span
																	className={ui.className("leads-2712", "mono")}
																	data-native-key="leads-2712"
																>
																	{ui.text("leads-2713", "L-0433")}
																</span>
															</span>
														</td>
														<td data-native-key="leads-2714">
															{ui.text("leads-2715", "Valigonda (NH-930P)")}
															<span
																className={ui.className("leads-2716", "sub")}
																data-native-key="leads-2716"
															>
																{ui.text("leads-2717", "Telangana")}
															</span>
														</td>
														<td data-native-key="leads-2718">
															{ui.text("leads-2719", "Asphalt / hot mix plants")}
														</td>
														<td data-native-key="leads-2720">
															<span
																className={ui.className("leads-2721", "muted")}
																data-native-key="leads-2721"
															>
																{ui.text("leads-2722", "—")}
															</span>
															<span
																className={ui.className("leads-2723", "sub")}
																data-native-key="leads-2723"
															></span>
														</td>
														<td className={ui.className("leads-2724", "nowrap")} data-native-key="leads-2724">
															{ui.text("leads-2725", "Other / to confirm")}
															<span
																className={ui.className("leads-2726", "sub muted")}
																data-native-key="leads-2726"
															>
																{ui.text("leads-2727", "ask on first call")}
															</span>
														</td>
														{__rows19.map((__r) => __tpl19[__r[0]](ui, __r))}
														<td className={ui.className("leads-2736", "r num")} data-native-key="leads-2736">
															<b data-native-key="leads-2737">{ui.text("leads-2738", "7")}</b>
															<span
																className={ui.className("leads-2739", "scorebar")}
																data-native-key="leads-2739"
															>
																<i style={{ width: "7%" }} data-native-key="leads-2740"></i>
															</span>
															<br data-native-key="leads-2741" />
															<span
																className={ui.className("leads-2742", "pill cold")}
																data-native-key="leads-2742"
															>
																{ui.text("leads-2743", "Low")}
															</span>
														</td>
														<td className={ui.className("leads-2744", "nowrap")} data-native-key="leads-2744">
															<span
																className={ui.className("leads-2745", "pill stage")}
																data-native-key="leads-2745"
															>
																{ui.text("leads-2746", "New")}
															</span>
														</td>
														<td
															className={ui.className("leads-2747", "nowrap ")}
															data-native-key="leads-2747"
														>
															{ui.text("leads-2748", "05-Dec-2026")}
														</td>
														<td data-native-key="leads-2749">
															<span
																className={ui.className("leads-2750", "pill cold")}
																data-native-key="leads-2750"
															>
																{ui.text("leads-2751", "Unassigned")}
															</span>
															<span
																className={ui.className("leads-2752", "sub")}
																data-native-key="leads-2752"
															></span>
														</td>
														<td data-native-key="leads-2753">
															<div
																className={ui.className("leads-2754", "menu")}
																data-native-key="leads-2754"
															>
																<span
																	className={ui.className("leads-2755", "ico v4menu-b")}
																	role={"button"}
																	tabIndex={"0"}
																	aria-haspopup={"menu"}
																	title={"More actions"}
																	data-native-key="leads-2755"
																	onClick={(event) => ui.activate("leads-2755", event)}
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
																		data-native-key="leads-2756"
																	>
																		<circle
																			cx={"5"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2757"
																		></circle>
																		<circle
																			cx={"12"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2758"
																		></circle>
																		<circle
																			cx={"19"}
																			cy={"12"}
																			r={"1.6"}
																			fill={"currentColor"}
																			data-native-key="leads-2759"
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
									data-native-key="leads-2761"
								>
									{ui.text("leads-2762", "No leads match these filters. ")}
									<b data-native-key="leads-2763">{ui.text("leads-2764", "Clear filters")}</b>
									{ui.text("leads-2765", " to see everything.")}
								</div>
							</div>
							{ui.text("leads-2766", "\n  ")}
							<div className={ui.className("leads-2767", "note")} data-native-key="leads-2767">
								{ui.text("leads-2768", "Estimates use the prices in ")}
								<b data-native-key="leads-2769">{ui.text("leads-2770", "Priority parameters")}</b>
								{ui.text(
									"leads-2771",
									" (HPCL LPG price for the month, transport ₹/L, 1 % maintenance, pre-heating). Savings are per litre of liquid fuel displaced at the plant's own conversion factor. Red edge = follow-up overdue, gold = due today. Trash keeps deleted leads for 30 days.",
								)}
							</div>
							{ui.text("leads-2772", "\n")}
							<div
								className={ui.className("leads-2773", "v12pane")}
								data-seg={"retail"}
								style={{ display: "none" }}
								data-native-key="leads-2773"
								onClick={(event) => ui.activate("leads-2773", event)}
							>
								<div className={ui.className("leads-2774", "kpis")} data-native-key="leads-2774"></div>
								<div className={ui.className("leads-2775", "toolbar")} data-native-key="leads-2775">
									<div className={ui.className("leads-2776", "grow")} data-native-key="leads-2776">
										<input
											className={ui.className("leads-2777", "input")}
											data-f={"q"}
											placeholder={"Search customer, area, brand, vendor, contact…"}
											data-native-key="leads-2777"
											value={ui.value("leads-2777", "")}
											onChange={(event) => ui.change("leads-2777", event.target.value, event)}
										/>
									</div>
									<select
										className={ui.className("leads-2778", "select")}
										data-f={"stage"}
										style={{ width: "150px" }}
										data-native-key="leads-2778"
										value={ui.value("leads-2778", "")}
										onChange={(event) => ui.change("leads-2778", event.target.value, event)}
									>
										{__rows20.map((__r) => __tpl20[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-2799", "select")}
										data-f={"prio"}
										style={{ width: "140px" }}
										data-native-key="leads-2799"
										value={ui.value("leads-2799", "")}
										onChange={(event) => ui.change("leads-2799", event.target.value, event)}
									>
										{__rows21.map((__r) => __tpl21[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-2808", "select")}
										data-f={"owner"}
										style={{ width: "190px" }}
										data-native-key="leads-2808"
										value={ui.value("leads-2808", "")}
										onChange={(event) => ui.change("leads-2808", event.target.value, event)}
									>
										<option data-native-key="leads-2809">
											{ui.text("leads-2810", "All sales engineers")}
										</option>
										{__rows22.map((__r) => __tpl22[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-2829", "select v12role")}
										style={{ width: "200px" }}
										title={"Demo only — margin figures are shown to Admin only"}
										data-native-key="leads-2829"
										value={ui.value("leads-2829", "se")}
										onChange={(event) => ui.change("leads-2829", event.target.value, event)}
									>
										<option data-native-key="leads-2830">
											{ui.text("leads-2831", "Viewing as Sales engineer")}
										</option>
										<option data-native-key="leads-2832">{ui.text("leads-2833", "Viewing as Admin")}</option>
									</select>
									<span
										className={ui.className("leads-2834", "muted v12cnt")}
										style={{ marginLeft: "auto" }}
										data-native-key="leads-2834"
									></span>
									<button
										className={ui.className("leads-2835", "btn primary")}
										data-a={"new"}
										type={"button"}
										data-native-key="leads-2835"
										onClick={(event) => ui.activate("leads-2835", event)}
									>
										{ui.text("leads-2836", "+ New retail lead")}
									</button>
								</div>
								<div
									className={ui.className("leads-2837", "v12note note")}
									style={{ margin: "0 0 8px" }}
									data-native-key="leads-2837"
								></div>
								<div className={ui.className("leads-2838", "tablewrap")} data-native-key="leads-2838">
									<table style={{ minWidth: "1180px" }} data-native-key="leads-2839">
										<thead data-native-key="leads-2840"></thead>
										<tbody data-native-key="leads-2841">{ui.rows("leads-2841", <></>)}</tbody>
									</table>
									<div
										className={ui.className("leads-2842", "v12empty muted")}
										hidden={true}
										style={{ padding: "24px", textAlign: "center" }}
										data-native-key="leads-2842"
									>
										{ui.text("leads-2843", "No leads match these filters.")}
									</div>
								</div>
								<div
									className={ui.className("leads-2844", "note v12foot")}
									style={{ marginTop: "10px" }}
									data-native-key="leads-2844"
								></div>
							</div>
							<div
								className={ui.className("leads-2845", "v12pane")}
								data-seg={"teaas"}
								style={{ display: "none" }}
								data-native-key="leads-2845"
								onClick={(event) => ui.activate("leads-2845", event)}
							>
								<div className={ui.className("leads-2846", "kpis")} data-native-key="leads-2846"></div>
								<div className={ui.className("leads-2847", "toolbar")} data-native-key="leads-2847">
									<div className={ui.className("leads-2848", "grow")} data-native-key="leads-2848">
										<input
											className={ui.className("leads-2849", "input")}
											data-f={"q"}
											placeholder={"Search company, city, industry, equipment, fuel…"}
											data-native-key="leads-2849"
											value={ui.value("leads-2849", "")}
											onChange={(event) => ui.change("leads-2849", event.target.value, event)}
										/>
									</div>
									<select
										className={ui.className("leads-2850", "select")}
										data-f={"stage"}
										style={{ width: "150px" }}
										data-native-key="leads-2850"
										value={ui.value("leads-2850", "")}
										onChange={(event) => ui.change("leads-2850", event.target.value, event)}
									>
										{__rows23.map((__r) => __tpl23[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-2871", "select")}
										data-f={"prio"}
										style={{ width: "140px" }}
										data-native-key="leads-2871"
										value={ui.value("leads-2871", "")}
										onChange={(event) => ui.change("leads-2871", event.target.value, event)}
									>
										{__rows24.map((__r) => __tpl24[__r[0]](ui, __r))}
									</select>
									<select
										className={ui.className("leads-2880", "select")}
										data-f={"owner"}
										style={{ width: "190px" }}
										data-native-key="leads-2880"
										value={ui.value("leads-2880", "")}
										onChange={(event) => ui.change("leads-2880", event.target.value, event)}
									>
										<option data-native-key="leads-2881">
											{ui.text("leads-2882", "All sales engineers")}
										</option>
										{__rows25.map((__r) => __tpl25[__r[0]](ui, __r))}
									</select>
									<span
										className={ui.className("leads-2901", "muted v12cnt")}
										style={{ marginLeft: "auto" }}
										data-native-key="leads-2901"
									></span>
									<button
										className={ui.className("leads-2902", "btn primary")}
										data-a={"new"}
										type={"button"}
										data-native-key="leads-2902"
										onClick={(event) => ui.activate("leads-2902", event)}
									>
										{ui.text("leads-2903", "+ New TEaaS lead")}
									</button>
								</div>
								<div
									className={ui.className("leads-2904", "v12note note")}
									style={{ margin: "0 0 8px" }}
									data-native-key="leads-2904"
								></div>
								<div className={ui.className("leads-2905", "tablewrap")} data-native-key="leads-2905">
									<table style={{ minWidth: "1300px" }} data-native-key="leads-2906">
										<thead data-native-key="leads-2907"></thead>
										<tbody data-native-key="leads-2908">{ui.rows("leads-2908", <></>)}</tbody>
									</table>
									<div
										className={ui.className("leads-2909", "v12empty muted")}
										hidden={true}
										style={{ padding: "24px", textAlign: "center" }}
										data-native-key="leads-2909"
									>
										{ui.text("leads-2910", "No leads match these filters.")}
									</div>
								</div>
								<div
									className={ui.className("leads-2911", "note v12foot")}
									style={{ marginTop: "10px" }}
									data-native-key="leads-2911"
								></div>
							</div>
						</div>
					</div>
	</div>
	)
}
