
const __tpl0 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"tasks-list-" + __r[1]}></rect>)
]
const __rows0 = [
[0,16,"3","3"],
[0,17,"14","3"],
[0,18,"3","14"],
[0,19,"14","14"]
]
const __tpl1 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"tasks-list-" + __r[1]}>{ui.text("tasks-list-" + (__r[1] + 1), __r[2])}</option>),
(ui, __r) => (<option key={__r[1]} data-native-key={"tasks-list-" + __r[1]}>
										{ui.text("tasks-list-" + (__r[1] + 1), __r[2])}
									</option>)
]
const __rows1 = [
[0,221,"Any time"],
[0,223,"Overdue"],
[0,225,"Due today"],
[1,227,"Due this week"],
[0,229,"Next 7 days"],
[0,231,"This month"],
[1,233,"Custom range"]
]
const __tpl2 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"tasks-list-" + __r[1]}>{ui.text("tasks-list-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows2 = [
[0,239,"Any age"],
[0,241,"0 – 7 days"],
[0,243,"8 – 15 days"],
[0,245,"16 – 30 days"]
]
const __tpl3 = [
(ui, __r) => (<button key={__r[1]}
									className={ui.className("tasks-list-" + __r[1], "pc")}
									data-pri={__r[2]}
									type={"button"}
									data-native-key={"tasks-list-" + __r[1]}
									onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
								>
									<i style={{ background: __r[3] }} data-native-key={"tasks-list-" + (__r[1] + 1)}></i>
									{ui.text("tasks-list-" + (__r[1] + 2), __r[4])}
								</button>)
]
const __rows3 = [
[0,264,"Urgent","#B5472B","Urgent"],
[0,267,"High","#C9A14A","High"],
[0,270,"Medium","#2F5D8A","Medium"],
[0,273,"Low","#9AA19C","Low"]
]
const __tpl4 = [
(ui, __r) => (<th key={__r[1]}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													{ui.text("tasks-list-" + (__r[1] + 1), __r[2])}
												</th>),
(ui, __r) => (<th key={__r[1]}
													className={ui.className("tasks-list-" + __r[1], "s")}
													data-s={__r[2]}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													{ui.text("tasks-list-" + (__r[1] + 1), __r[3])}
												</th>),
(ui, __r) => (<th key={__r[1]}
													title={__r[2]}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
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
														data-native-key={"tasks-list-" + (__r[1] + 1)}
													>
														<path
															d={__r[3]}
															data-native-key={"tasks-list-" + (__r[1] + 2)}
														></path>
													</svg>
												</th>)
]
const __rows4 = [
[0,289,"Task"],
[1,291,"pri","Priority"],
[1,293,"a","Assignee"],
[1,295,"age","Age"],
[1,297,"due","Due ↑"],
[0,299,"Status"],
[2,301,"Comments","M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"],
[2,304,"Reminders","M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"]
]
const __tpl5 = [
(ui, __r) => (<td key={__r[1]} data-native-key={"tasks-list-" + __r[1]}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 1), __r[2])}
															data-native-key={"tasks-list-" + (__r[1] + 1)}
														>
															{ui.text("tasks-list-" + (__r[1] + 2), __r[3])}
														</span>
													</td>),
(ui, __r) => (<td key={__r[1]} data-native-key={"tasks-list-" + __r[1]}>{ui.text("tasks-list-" + (__r[1] + 1), __r[2])}</td>)
]
const __rows5 = [
[0,327,"age old","48 d"],
[0,330,"due over","28 Nov 2026 · 5 d late"],
[1,333,"To-Do"],
[1,335,"1"],
[1,337,"1"]
]
const __tpl6 = [
(ui, __r) => (ui.visible("tasks-list-" + __r[1]) && (
												<tr key={__r[1]}
													className={ui.className("tasks-list-" + __r[1], "rw")}
													data-t={__r[2]}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													<td data-native-key={"tasks-list-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-" + (__r[1] + 2), "rs")}
															data-native-key={"tasks-list-" + (__r[1] + 2)}
															checked={ui.checked("tasks-list-" + (__r[1] + 2), false)}
															onChange={(event) => ui.change("tasks-list-" + (__r[1] + 2), event.target.checked, event)}
														/>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 3)}>
														<b data-native-key={"tasks-list-" + (__r[1] + 4)}>
															{ui.text("tasks-list-" + (__r[1] + 5), __r[3])}
														</b>
														<small data-native-key={"tasks-list-" + (__r[1] + 6)}>
															{ui.text("tasks-list-" + (__r[1] + 7), __r[4])}
														</small>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 8)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 9), __r[5])}
															data-native-key={"tasks-list-" + (__r[1] + 9)}
														>
															{ui.text("tasks-list-" + (__r[1] + 10), __r[6])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 11)}>
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key={"tasks-list-" + (__r[1] + 12)}
														>
															<span
																className={ui.className("tasks-list-" + (__r[1] + 13), "avs")}
																title={__r[7]}
																data-native-key={"tasks-list-" + (__r[1] + 13)}
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key={"tasks-list-" + (__r[1] + 14)}
																>
																	<span
																		className={ui.className("tasks-list-" + (__r[1] + 15), "avt")}
																		title={__r[8]}
																		style={{
																			background: __r[9],
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key={"tasks-list-" + (__r[1] + 15)}
																	>
																		{ui.text("tasks-list-" + (__r[1] + 16), __r[10])}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (__r[1] + 17)}>
																{ui.text("tasks-list-" + (__r[1] + 18), __r[11])}
															</span>
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 19)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 20), __r[12])}
															data-native-key={"tasks-list-" + (__r[1] + 20)}
														>
															{ui.text("tasks-list-" + (__r[1] + 21), __r[13])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 22)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 23), "due over")}
															data-native-key={"tasks-list-" + (__r[1] + 23)}
														>
															{ui.text("tasks-list-" + (__r[1] + 24), __r[14])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 25)}>{ui.text("tasks-list-" + (__r[1] + 26), "To-Do")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 27)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 28)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 29)}>
														<button
															className={ui.className("tasks-list-" + (__r[1] + 30), "btn sm")}
															data-rem={__r[15]}
															type={"button"}
															data-native-key={"tasks-list-" + (__r[1] + 30)}
															onClick={(event) => ui.activate("tasks-list-" + (__r[1] + 30), event)}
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
																data-native-key={"tasks-list-" + (__r[1] + 31)}
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key={"tasks-list-" + (__r[1] + 32)}
																></path>
															</svg>
															{ui.text("tasks-list-" + (__r[1] + 33), "Remind")}
														</button>
													</td>
												</tr>
											)),
(ui, __r) => (ui.visible("tasks-list-" + __r[1]) && (
												<tr key={__r[1]}
													className={ui.className("tasks-list-" + __r[1], "rw")}
													data-t={"TSK-1851"}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													<td data-native-key={"tasks-list-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-" + (__r[1] + 2), "rs")}
															data-native-key={"tasks-list-" + (__r[1] + 2)}
															checked={ui.checked("tasks-list-" + (__r[1] + 2), false)}
															onChange={(event) => ui.change("tasks-list-" + (__r[1] + 2), event.target.checked, event)}
														/>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 3)}>
														<b data-native-key={"tasks-list-" + (__r[1] + 4)}>
															{ui.text("tasks-list-" + (__r[1] + 5), "Annapurna Rice Mills – burner trial report")}
														</b>
														<small data-native-key={"tasks-list-" + (__r[1] + 6)}>
															{ui.text("tasks-list-" + (__r[1] + 7), "TSK-1851 · Annapurna Rice Mills")}
														</small>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 8)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 9), "pr Urgent")}
															data-native-key={"tasks-list-" + (__r[1] + 9)}
														>
															{ui.text("tasks-list-" + (__r[1] + 10), "Urgent")}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 11)}>
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key={"tasks-list-" + (__r[1] + 12)}
														>
															<span
																className={ui.className("tasks-list-" + (__r[1] + 13), "avs")}
																title={"Anil"}
																data-native-key={"tasks-list-" + (__r[1] + 13)}
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key={"tasks-list-" + (__r[1] + 14)}
																>
																	<span
																		className={ui.className("tasks-list-" + (__r[1] + 15), "avt")}
																		title={"Anil"}
																		style={{
																			background: "#C2410C",
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key={"tasks-list-" + (__r[1] + 15)}
																	>
																		{ui.text("tasks-list-" + (__r[1] + 16), "A")}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (__r[1] + 17)}>
																{ui.text("tasks-list-" + (__r[1] + 18), "Anil")}
															</span>
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 19)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 20), "age")}
															data-native-key={"tasks-list-" + (__r[1] + 20)}
														>
															{ui.text("tasks-list-" + (__r[1] + 21), "23 d")}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 22)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 23), "due over")}
															data-native-key={"tasks-list-" + (__r[1] + 23)}
														>
															{ui.text("tasks-list-" + (__r[1] + 24), "02 Dec 2026 · 1 d late")}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 25)}>{ui.text("tasks-list-" + (__r[1] + 26), "In Progress")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 27)}>{ui.text("tasks-list-" + (__r[1] + 28), "3")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 29)}>{ui.text("tasks-list-" + (__r[1] + 30), "1")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 31)}>
														<button
															className={ui.className("tasks-list-" + (__r[1] + 32), "btn sm")}
															data-rem={"TSK-1851"}
															type={"button"}
															data-native-key={"tasks-list-" + (__r[1] + 32)}
															onClick={(event) => ui.activate("tasks-list-" + (__r[1] + 32), event)}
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
																data-native-key={"tasks-list-" + (__r[1] + 33)}
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key={"tasks-list-" + (__r[1] + 34)}
																></path>
															</svg>
															{ui.text("tasks-list-" + (__r[1] + 35), "Remind")}
														</button>
													</td>
												</tr>
											))
]
const __rows6 = [
[0,344,"TSK-1905","Follow up · Hyderabad Forgings","TSK-1905 · Hyderabad Forgings","pr Medium","Medium","Akshay","Akshay","#A855F7","A","Akshay","age","8 d","29 Nov 2026 · 4 d late","TSK-1905"],
[0,378,"TSK-1899","Sri Balaji Family Dhaba – first cylinder delivery","TSK-1899 · Sri Balaji Family Dhaba","pr Medium","Medium","Akshay","Akshay","#A855F7","A","Akshay","age old","49 d","01 Dec 2026 · 2 d late","TSK-1899"],
[0,412,"TSK-1906","Follow up · Bharat Polymers","TSK-1906 · Bharat Polymers","pr Medium","Medium","Ravi Kumar","Ravi Kumar","#0F766E","RK","Ravi Kumar","age","5 d","01 Dec 2026 · 2 d late","TSK-1906"],
[0,446,"TSK-1907","Follow up · Cuttack Agro Oils Ltd","TSK-1907 · Cuttack Agro Oils Ltd","pr High","High","Bijay Nayak","Bijay Nayak","#0E7490","BN","Bijay Nayak","age","5 d","01 Dec 2026 · 2 d late","TSK-1907"],
[1,480],
[0,516,"TSK-1908","Follow up · KNR Constructions Ltd","TSK-1908 · KNR Constructions Ltd","pr High","High","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","age","4 d","02 Dec 2026 · 1 d late","TSK-1908"],
[0,550,"TSK-1909","Follow up · Nellore Aqua Feeds Ltd","TSK-1909 · Nellore Aqua Feeds Ltd","pr Low","Low","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","age","3 d","02 Dec 2026 · 1 d late","TSK-1909"]
]
const __tpl7 = [
(ui, __r) => (<td key={__r[1]} data-native-key={"tasks-list-" + __r[1]}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 1), __r[2])}
															data-native-key={"tasks-list-" + (__r[1] + 1)}
														>
															{ui.text("tasks-list-" + (__r[1] + 2), __r[3])}
														</span>
													</td>),
(ui, __r) => (<td key={__r[1]} data-native-key={"tasks-list-" + __r[1]}>{ui.text("tasks-list-" + (__r[1] + 1), __r[2])}</td>)
]
const __rows7 = [
[0,603,"age","13 d"],
[0,606,"due","03 Dec 2026"],
[1,609,"To-Do"],
[1,611,"1"]
]
const __tpl8 = [
(ui, __r) => (ui.visible("tasks-list-" + __r[1]) && (
												<tr key={__r[1]}
													className={ui.className("tasks-list-" + __r[1], "rw")}
													data-t={__r[2]}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													<td data-native-key={"tasks-list-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-" + (__r[1] + 2), "rs")}
															data-native-key={"tasks-list-" + (__r[1] + 2)}
															checked={ui.checked("tasks-list-" + (__r[1] + 2), false)}
															onChange={(event) => ui.change("tasks-list-" + (__r[1] + 2), event.target.checked, event)}
														/>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 3)}>
														<b data-native-key={"tasks-list-" + (__r[1] + 4)}>
															{ui.text("tasks-list-" + (__r[1] + 5), __r[3])}
														</b>
														<small data-native-key={"tasks-list-" + (__r[1] + 6)}>
															{ui.text("tasks-list-" + (__r[1] + 7), __r[4])}
														</small>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 8)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 9), __r[5])}
															data-native-key={"tasks-list-" + (__r[1] + 9)}
														>
															{ui.text("tasks-list-" + (__r[1] + 10), __r[6])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 11)}>
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key={"tasks-list-" + (__r[1] + 12)}
														>
															<span
																className={ui.className("tasks-list-" + (__r[1] + 13), "avs")}
																title={__r[7]}
																data-native-key={"tasks-list-" + (__r[1] + 13)}
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key={"tasks-list-" + (__r[1] + 14)}
																>
																	<span
																		className={ui.className("tasks-list-" + (__r[1] + 15), "avt")}
																		title={__r[8]}
																		style={{
																			background: __r[9],
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key={"tasks-list-" + (__r[1] + 15)}
																	>
																		{ui.text("tasks-list-" + (__r[1] + 16), __r[10])}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (__r[1] + 17)}>
																{ui.text("tasks-list-" + (__r[1] + 18), __r[11])}
															</span>
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 19)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 20), __r[12])}
															data-native-key={"tasks-list-" + (__r[1] + 20)}
														>
															{ui.text("tasks-list-" + (__r[1] + 21), __r[13])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 22)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 23), "due")}
															data-native-key={"tasks-list-" + (__r[1] + 23)}
														>
															{ui.text("tasks-list-" + (__r[1] + 24), __r[14])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 25)}>{ui.text("tasks-list-" + (__r[1] + 26), __r[15])}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 27)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 28)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 29)}>
														<button
															className={ui.className("tasks-list-" + (__r[1] + 30), "btn sm")}
															data-rem={__r[16]}
															type={"button"}
															data-native-key={"tasks-list-" + (__r[1] + 30)}
															onClick={(event) => ui.activate("tasks-list-" + (__r[1] + 30), event)}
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
																data-native-key={"tasks-list-" + (__r[1] + 31)}
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key={"tasks-list-" + (__r[1] + 32)}
																></path>
															</svg>
															{ui.text("tasks-list-" + (__r[1] + 33), "Remind")}
														</button>
													</td>
												</tr>
											)),
(ui, __r) => (ui.visible("tasks-list-" + __r[1]) && (
												<tr key={__r[1]}
													className={ui.className("tasks-list-" + __r[1], "rw")}
													data-t={__r[2]}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													<td data-native-key={"tasks-list-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-" + (__r[1] + 2), "rs")}
															data-native-key={"tasks-list-" + (__r[1] + 2)}
															checked={ui.checked("tasks-list-" + (__r[1] + 2), false)}
															onChange={(event) => ui.change("tasks-list-" + (__r[1] + 2), event.target.checked, event)}
														/>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 3)}>
														<b data-native-key={"tasks-list-" + (__r[1] + 4)}>
															{ui.text(
																"tasks-list-" + (__r[1] + 5),
																__r[3],
															)}
														</b>
														<small data-native-key={"tasks-list-" + (__r[1] + 6)}>
															{ui.text("tasks-list-" + (__r[1] + 7), __r[4])}
														</small>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 8)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 9), __r[5])}
															data-native-key={"tasks-list-" + (__r[1] + 9)}
														>
															{ui.text("tasks-list-" + (__r[1] + 10), __r[6])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 11)}>
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key={"tasks-list-" + (__r[1] + 12)}
														>
															<span
																className={ui.className("tasks-list-" + (__r[1] + 13), "avs")}
																title={__r[7]}
																data-native-key={"tasks-list-" + (__r[1] + 13)}
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key={"tasks-list-" + (__r[1] + 14)}
																>
																	<span
																		className={ui.className("tasks-list-" + (__r[1] + 15), "avt")}
																		title={__r[8]}
																		style={{
																			background: __r[9],
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key={"tasks-list-" + (__r[1] + 15)}
																	>
																		{ui.text("tasks-list-" + (__r[1] + 16), __r[10])}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (__r[1] + 17)}>
																{ui.text("tasks-list-" + (__r[1] + 18), __r[11])}
															</span>
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 19)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 20), "age")}
															data-native-key={"tasks-list-" + (__r[1] + 20)}
														>
															{ui.text("tasks-list-" + (__r[1] + 21), __r[12])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 22)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 23), "due")}
															data-native-key={"tasks-list-" + (__r[1] + 23)}
														>
															{ui.text("tasks-list-" + (__r[1] + 24), __r[13])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 25)}>{ui.text("tasks-list-" + (__r[1] + 26), __r[14])}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 27)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 28)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 29)}>
														<button
															className={ui.className("tasks-list-" + (__r[1] + 30), "btn sm")}
															data-rem={__r[15]}
															type={"button"}
															data-native-key={"tasks-list-" + (__r[1] + 30)}
															onClick={(event) => ui.activate("tasks-list-" + (__r[1] + 30), event)}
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
																data-native-key={"tasks-list-" + (__r[1] + 31)}
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key={"tasks-list-" + (__r[1] + 32)}
																></path>
															</svg>
															{ui.text("tasks-list-" + (__r[1] + 33), "Remind")}
														</button>
													</td>
												</tr>
											)),
(ui, __r) => (ui.visible("tasks-list-" + __r[1]) && (
												<tr key={__r[1]}
													className={ui.className("tasks-list-" + __r[1], "rw")}
													data-t={"TSK-1873"}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													<td data-native-key={"tasks-list-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-" + (__r[1] + 2), "rs")}
															data-native-key={"tasks-list-" + (__r[1] + 2)}
															checked={ui.checked("tasks-list-" + (__r[1] + 2), false)}
															onChange={(event) => ui.change("tasks-list-" + (__r[1] + 2), event.target.checked, event)}
														/>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 3)}>
														<b data-native-key={"tasks-list-" + (__r[1] + 4)}>
															{ui.text("tasks-list-" + (__r[1] + 5), "Send revised quote to MRK Castings")}
														</b>
														<small data-native-key={"tasks-list-" + (__r[1] + 6)}>
															{ui.text("tasks-list-" + (__r[1] + 7), "TSK-1873 · MRK Castings")}
														</small>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 8)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 9), "pr Urgent")}
															data-native-key={"tasks-list-" + (__r[1] + 9)}
														>
															{ui.text("tasks-list-" + (__r[1] + 10), "Urgent")}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 11)}>
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key={"tasks-list-" + (__r[1] + 12)}
														>
															<span
																className={ui.className("tasks-list-" + (__r[1] + 13), "avs")}
																title={"Sneha Verma"}
																data-native-key={"tasks-list-" + (__r[1] + 13)}
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key={"tasks-list-" + (__r[1] + 14)}
																>
																	<span
																		className={ui.className("tasks-list-" + (__r[1] + 15), "avt")}
																		title={"Sneha Verma"}
																		style={{
																			background: "#3B82F6",
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key={"tasks-list-" + (__r[1] + 15)}
																	>
																		{ui.text("tasks-list-" + (__r[1] + 16), "SV")}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (__r[1] + 17)}>
																{ui.text("tasks-list-" + (__r[1] + 18), "Sneha Verma")}
															</span>
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 19)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 20), "age")}
															data-native-key={"tasks-list-" + (__r[1] + 20)}
														>
															{ui.text("tasks-list-" + (__r[1] + 21), "6 d")}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 22)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 23), "due")}
															data-native-key={"tasks-list-" + (__r[1] + 23)}
														>
															{ui.text("tasks-list-" + (__r[1] + 24), "04 Dec 2026")}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 25)}>{ui.text("tasks-list-" + (__r[1] + 26), "To-Do")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 27)}>{ui.text("tasks-list-" + (__r[1] + 28), "3")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 29)}>{ui.text("tasks-list-" + (__r[1] + 30), "1")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 31)}>
														<button
															className={ui.className("tasks-list-" + (__r[1] + 32), "btn sm")}
															data-rem={"TSK-1873"}
															type={"button"}
															data-native-key={"tasks-list-" + (__r[1] + 32)}
															onClick={(event) => ui.activate("tasks-list-" + (__r[1] + 32), event)}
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
																data-native-key={"tasks-list-" + (__r[1] + 33)}
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key={"tasks-list-" + (__r[1] + 34)}
																></path>
															</svg>
															{ui.text("tasks-list-" + (__r[1] + 35), "Remind")}
														</button>
													</td>
												</tr>
											))
]
const __rows8 = [
[0,619,"TSK-1910","Follow up · Kakatiya Foods","TSK-1910 · Kakatiya Foods","pr High","High","Ravi Kumar","Ravi Kumar","#0F766E","RK","Ravi Kumar","age","0 d","03 Dec 2026","This Week","TSK-1910"],
[0,653,"TSK-1911","Follow up · SLMI Infra Projects Pvt Ltd","TSK-1911 · SLMI Infra Projects Pvt Ltd","pr High","High","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","age","3 d","03 Dec 2026","This Week","TSK-1911"],
[0,687,"TSK-1912","Follow up · Paradip Agro Chemicals Pvt Ltd","TSK-1912 · Paradip Agro Chemicals Pvt Ltd","pr Medium","Medium","Bijay Nayak","Bijay Nayak","#0E7490","BN","Bijay Nayak","age","3 d","03 Dec 2026","This Week","TSK-1912"],
[1,721,"TSK-1937","Godavari Rice Industries – call back after the harvest week","TSK-1937 · Godavari Rice Industries","pr Medium","Medium","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","4 d","03 Dec 2026","To-Do","TSK-1937"],
[2,755],
[0,791,"TSK-1797","Maryadha Ramana – cylinder bank sizing","TSK-1797 · Maryadha Ramana","pr Medium","Medium","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","age old","70 d","04 Dec 2026","This Week","TSK-1797"],
[1,825,"TSK-1887","Sri Venkateswara Industries – share site photos with design","TSK-1887 · Sri Venkateswara Industries","pr Low","Low","Anil","Anil","#C2410C","A","Anil","0 d","04 Dec 2026","In Progress","TSK-1887"],
[0,859,"TSK-1913","Follow up · K2 Infragen Ltd","TSK-1913 · K2 Infragen Ltd","pr High","High","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","age","1 d","04 Dec 2026","This Week","TSK-1913"],
[0,893,"TSK-1914","Follow up · Deccan Pharma canteen","TSK-1914 · Deccan Pharma canteen","pr Medium","Medium","Ravi Kumar","Ravi Kumar","#0F766E","RK","Ravi Kumar","age","2 d","04 Dec 2026","This Week","TSK-1914"],
[1,927,"TSK-1932","Sunrise Hospitals – central kitchen – close the rate contract","TSK-1932 · Sunrise Hospitals – central kitchen","pr High","High","Akshay","Akshay","#A855F7","A","Akshay","2 d","04 Dec 2026","This Week","TSK-1932"],
[1,961,"TSK-1936","Medchal Pharma Labs Pvt Ltd – follow up on the TEaaS proposal","TSK-1936 · Medchal Pharma Labs Pvt Ltd","pr High","High","Akshay","Akshay","#A855F7","A","Akshay","6 d","04 Dec 2026","This Week","TSK-1936"],
[0,995,"TSK-1903","Sangam Dhaba – commercial LPG pitch","TSK-1903 · Sangam Dhaba","pr Medium","Medium","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","age old","48 d","05 Dec 2026","To-Do","TSK-1903"],
[0,1029,"TSK-1884","Prepare LPG conversion proposal – Deccan Alloys","TSK-1884 · Deccan Alloys Pvt Ltd","pr High","High","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","age","0 d","05 Dec 2026","This Week","TSK-1884"],
[1,1063,"TSK-1915","Assign an owner · Raghava Constructions (India) Pvt Ltd","TSK-1915 · Raghava Constructions (India) Pvt Ltd","pr Low","Low","Dhiraj","Dhiraj","#E0574F","D","Dhiraj","0 d","05 Dec 2026","This Week","TSK-1915"],
[0,1097,"TSK-1916","Follow up · Hotel Minerva Grand","TSK-1916 · Hotel Minerva Grand","pr Medium","Medium","Akshay","Akshay","#A855F7","A","Akshay","age","1 d","05 Dec 2026","This Week","TSK-1916"],
[0,1131,"TSK-1917","Follow up · City Care Clinic","TSK-1917 · City Care Clinic","pr Medium","Medium","Ravi Kumar","Ravi Kumar","#0F766E","RK","Ravi Kumar","age","0 d","05 Dec 2026","This Week","TSK-1917"],
[0,1165,"TSK-1918","Follow up · Jharsuguda Alu Products Pvt Ltd","TSK-1918 · Jharsuguda Alu Products Pvt Ltd","pr High","High","Bijay Nayak","Bijay Nayak","#0E7490","BN","Bijay Nayak","age","5 d","05 Dec 2026","This Week","TSK-1918"],
[0,1199,"TSK-1919","Follow up · Peenya Forge Works","TSK-1919 · Peenya Forge Works","pr High","High","Ravi Teja","Ravi Teja","#B45309","RT","Ravi Teja","age","0 d","05 Dec 2026","This Week","TSK-1919"],
[1,1233,"TSK-1931","Annapurna Caterers – send the revised price for 47.5 kg","TSK-1931 · Annapurna Caterers","pr Medium","Medium","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","5 d","05 Dec 2026","This Week","TSK-1931"],
[1,1267,"TSK-1939","Nizam Biscuits Pvt Ltd – agree the ₹/1000 kcal tariff","TSK-1939 · Nizam Biscuits Pvt Ltd","pr High","High","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","1 d","05 Dec 2026","This Week","TSK-1939"],
[0,1301,"TSK-1881","Collect GST certificate from Kakatiya Foods","TSK-1881 · Kakatiya Foods","pr Medium","Medium","Ravi Kumar","Ravi Kumar","#0F766E","RK","Ravi Kumar","age","0 d","06 Dec 2026","To-Do","TSK-1881"],
[0,1335,"TSK-1858","Hotel Minerva – 47.5 kg cylinder trial follow-up","TSK-1858 · Hotel Minerva Grand","pr Medium","Medium","Akshay","Akshay","#A855F7","A","Akshay","age","15 d","06 Dec 2026","This Week","TSK-1858"],
[0,1369,"TSK-1920","Follow up · Sri Venkateswara Industries","TSK-1920 · Sri Venkateswara Industries","pr Medium","Medium","Anil","Anil","#C2410C","A","Anil","age","0 d","06 Dec 2026","This Week","TSK-1920"],
[1,1403,"TSK-1921","Assign an owner · Vintage Coffee and Beverages Ltd","TSK-1921 · Vintage Coffee and Beverages Ltd","pr Low","Low","Dhiraj","Dhiraj","#E0574F","D","Dhiraj","0 d","06 Dec 2026","This Week","TSK-1921"],
[0,1437,"TSK-1922","Follow up · Vizag Hot Mix Infra Pvt Ltd","TSK-1922 · Vizag Hot Mix Infra Pvt Ltd","pr High","High","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","age","0 d","06 Dec 2026","This Week","TSK-1922"],
[1,1471,"TSK-1934","Sri Lakshmi Dairy Products Pvt Ltd – share the site-survey report","TSK-1934 · Sri Lakshmi Dairy Products Pvt Ltd","pr High","High","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","3 d","06 Dec 2026","This Week","TSK-1934"],
[0,1505,"TSK-1923","Follow up · Rourkela Steel Re-Rolling Mills Ltd","TSK-1923 · Rourkela Steel Re-Rolling Mills Ltd","pr High","High","Bijay Nayak","Bijay Nayak","#0E7490","BN","Bijay Nayak","age","3 d","07 Dec 2026","To-Do","TSK-1923"],
[0,1539,"TSK-1924","Follow up · Nashik Bio Pharma Ltd","TSK-1924 · Nashik Bio Pharma Ltd","pr Medium","Medium","Amit Patil","Amit Patil","#9D174D","AP","Amit Patil","age","-1 d","07 Dec 2026","To-Do","TSK-1924"],
[1,1573,"TSK-1938","Krishna Galvanisers – first call with the plant manager","TSK-1938 · Krishna Galvanisers","pr Medium","Medium","Bijay Nayak","Bijay Nayak","#0E7490","BN","Bijay Nayak","1 d","07 Dec 2026","This Week","TSK-1938"]
]
const __tpl9 = [
(ui, __r) => (ui.visible("tasks-list-" + __r[1]) && (
												<tr key={__r[1]}
													className={ui.className("tasks-list-" + __r[1], "rw")}
													data-t={__r[2]}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													<td data-native-key={"tasks-list-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-" + (__r[1] + 2), "rs")}
															data-native-key={"tasks-list-" + (__r[1] + 2)}
															checked={ui.checked("tasks-list-" + (__r[1] + 2), false)}
															onChange={(event) => ui.change("tasks-list-" + (__r[1] + 2), event.target.checked, event)}
														/>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 3)}>
														<b data-native-key={"tasks-list-" + (__r[1] + 4)}>
															{ui.text("tasks-list-" + (__r[1] + 5), __r[3])}
														</b>
														<small data-native-key={"tasks-list-" + (__r[1] + 6)}>
															{ui.text("tasks-list-" + (__r[1] + 7), __r[4])}
														</small>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 8)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 9), __r[5])}
															data-native-key={"tasks-list-" + (__r[1] + 9)}
														>
															{ui.text("tasks-list-" + (__r[1] + 10), __r[6])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 11)}>
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key={"tasks-list-" + (__r[1] + 12)}
														>
															<span
																className={ui.className("tasks-list-" + (__r[1] + 13), "avs")}
																title={__r[7]}
																data-native-key={"tasks-list-" + (__r[1] + 13)}
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key={"tasks-list-" + (__r[1] + 14)}
																>
																	<span
																		className={ui.className("tasks-list-" + (__r[1] + 15), "avt")}
																		title={__r[8]}
																		style={{
																			background: __r[9],
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key={"tasks-list-" + (__r[1] + 15)}
																	>
																		{ui.text("tasks-list-" + (__r[1] + 16), __r[10])}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (__r[1] + 17)}>
																{ui.text("tasks-list-" + (__r[1] + 18), __r[11])}
															</span>
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 19)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 20), __r[12])}
															data-native-key={"tasks-list-" + (__r[1] + 20)}
														>
															{ui.text("tasks-list-" + (__r[1] + 21), __r[13])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 22)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 23), "due")}
															data-native-key={"tasks-list-" + (__r[1] + 23)}
														>
															{ui.text("tasks-list-" + (__r[1] + 24), __r[14])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 25)}>{ui.text("tasks-list-" + (__r[1] + 26), "To-Do")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 27)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 28)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 29)}>
														<button
															className={ui.className("tasks-list-" + (__r[1] + 30), "btn sm")}
															data-rem={__r[15]}
															type={"button"}
															data-native-key={"tasks-list-" + (__r[1] + 30)}
															onClick={(event) => ui.activate("tasks-list-" + (__r[1] + 30), event)}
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
																data-native-key={"tasks-list-" + (__r[1] + 31)}
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key={"tasks-list-" + (__r[1] + 32)}
																></path>
															</svg>
															{ui.text("tasks-list-" + (__r[1] + 33), "Remind")}
														</button>
													</td>
												</tr>
											)),
(ui, __r) => (ui.visible("tasks-list-" + __r[1]) && (
												<tr key={__r[1]}
													className={ui.className("tasks-list-" + __r[1], "rw")}
													data-t={__r[2]}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													<td data-native-key={"tasks-list-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-" + (__r[1] + 2), "rs")}
															data-native-key={"tasks-list-" + (__r[1] + 2)}
															checked={ui.checked("tasks-list-" + (__r[1] + 2), false)}
															onChange={(event) => ui.change("tasks-list-" + (__r[1] + 2), event.target.checked, event)}
														/>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 3)}>
														<b data-native-key={"tasks-list-" + (__r[1] + 4)}>
															{ui.text(
																"tasks-list-" + (__r[1] + 5),
																__r[3],
															)}
														</b>
														<small data-native-key={"tasks-list-" + (__r[1] + 6)}>
															{ui.text("tasks-list-" + (__r[1] + 7), __r[4])}
														</small>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 8)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 9), "pr Medium")}
															data-native-key={"tasks-list-" + (__r[1] + 9)}
														>
															{ui.text("tasks-list-" + (__r[1] + 10), "Medium")}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 11)}>
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key={"tasks-list-" + (__r[1] + 12)}
														>
															<span
																className={ui.className("tasks-list-" + (__r[1] + 13), "avs")}
																title={__r[5]}
																data-native-key={"tasks-list-" + (__r[1] + 13)}
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key={"tasks-list-" + (__r[1] + 14)}
																>
																	<span
																		className={ui.className("tasks-list-" + (__r[1] + 15), "avt")}
																		title={__r[6]}
																		style={{
																			background: __r[7],
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key={"tasks-list-" + (__r[1] + 15)}
																	>
																		{ui.text("tasks-list-" + (__r[1] + 16), __r[8])}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (__r[1] + 17)}>
																{ui.text("tasks-list-" + (__r[1] + 18), __r[9])}
															</span>
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 19)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 20), "age")}
															data-native-key={"tasks-list-" + (__r[1] + 20)}
														>
															{ui.text("tasks-list-" + (__r[1] + 21), __r[10])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 22)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 23), "due")}
															data-native-key={"tasks-list-" + (__r[1] + 23)}
														>
															{ui.text("tasks-list-" + (__r[1] + 24), __r[11])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 25)}>{ui.text("tasks-list-" + (__r[1] + 26), "This Week")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 27)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 28)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 29)}>
														<button
															className={ui.className("tasks-list-" + (__r[1] + 30), "btn sm")}
															data-rem={__r[12]}
															type={"button"}
															data-native-key={"tasks-list-" + (__r[1] + 30)}
															onClick={(event) => ui.activate("tasks-list-" + (__r[1] + 30), event)}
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
																data-native-key={"tasks-list-" + (__r[1] + 31)}
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key={"tasks-list-" + (__r[1] + 32)}
																></path>
															</svg>
															{ui.text("tasks-list-" + (__r[1] + 33), "Remind")}
														</button>
													</td>
												</tr>
											)),
(ui, __r) => (ui.visible("tasks-list-" + __r[1]) && (
												<tr key={__r[1]}
													className={ui.className("tasks-list-" + __r[1], "rw")}
													data-t={__r[2]}
													data-native-key={"tasks-list-" + __r[1]}
													onClick={(event) => ui.activate("tasks-list-" + __r[1], event)}
												>
													<td data-native-key={"tasks-list-" + (__r[1] + 1)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 2)}>
														<b data-native-key={"tasks-list-" + (__r[1] + 3)}>
															{ui.text("tasks-list-" + (__r[1] + 4), __r[3])}
														</b>
														<small data-native-key={"tasks-list-" + (__r[1] + 5)}>
															{ui.text("tasks-list-" + (__r[1] + 6), __r[4])}
														</small>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 7)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 8), __r[5])}
															data-native-key={"tasks-list-" + (__r[1] + 8)}
														>
															{ui.text("tasks-list-" + (__r[1] + 9), __r[6])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 10)}>
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key={"tasks-list-" + (__r[1] + 11)}
														>
															<span
																className={ui.className("tasks-list-" + (__r[1] + 12), "avs")}
																title={__r[7]}
																data-native-key={"tasks-list-" + (__r[1] + 12)}
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key={"tasks-list-" + (__r[1] + 13)}
																>
																	<span
																		className={ui.className("tasks-list-" + (__r[1] + 14), "avt")}
																		title={__r[8]}
																		style={{
																			background: __r[9],
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key={"tasks-list-" + (__r[1] + 14)}
																	>
																		{ui.text("tasks-list-" + (__r[1] + 15), __r[10])}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (__r[1] + 16)}>
																{ui.text("tasks-list-" + (__r[1] + 17), __r[11])}
															</span>
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 18)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 19), "note")}
															data-native-key={"tasks-list-" + (__r[1] + 19)}
														>
															{ui.text("tasks-list-" + (__r[1] + 20), "—")}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 21)}>
														<span
															className={ui.className("tasks-list-" + (__r[1] + 22), "due")}
															data-native-key={"tasks-list-" + (__r[1] + 22)}
														>
															{ui.text("tasks-list-" + (__r[1] + 23), __r[12])}
														</span>
													</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 24)}>{ui.text("tasks-list-" + (__r[1] + 25), "Done")}</td>
													<td data-native-key={"tasks-list-" + (__r[1] + 26)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 27)}></td>
													<td data-native-key={"tasks-list-" + (__r[1] + 28)}></td>
												</tr>
											))
]
const __rows9 = [
[0,1641,"TSK-1925","Follow up · Venus Polymers","TSK-1925 · Venus Polymers","pr High","High","Akshay","Akshay","#A855F7","A","Akshay","age","3 d","08 Dec 2026","TSK-1925"],
[0,1675,"TSK-1926","Assign an owner · Ciro Pharma Pvt Ltd","TSK-1926 · Ciro Pharma Pvt Ltd","pr Low","Low","Dhiraj","Dhiraj","#E0574F","D","Dhiraj","age","-3 d","08 Dec 2026","TSK-1926"],
[0,1709,"TSK-1927","Follow up · Guntur Spices & Foods","TSK-1927 · Guntur Spices & Foods","pr Medium","Medium","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","age","2 d","08 Dec 2026","TSK-1927"],
[1,1743,"TSK-1935","Mahaveer Textile Processors – send TEaaS tariff options","TSK-1935 · Mahaveer Textile Processors","Amit Patil","Amit Patil","#9D174D","AP","Amit Patil","2 d","08 Dec 2026","TSK-1935"],
[0,1777,"TSK-1928","Follow up · Hubli Textile Processors","TSK-1928 · Hubli Textile Processors","pr High","High","Ravi Teja","Ravi Teja","#B45309","RT","Ravi Teja","age","1 d","09 Dec 2026","TSK-1928"],
[1,1811,"TSK-1933","Hyderabad Food Court Co. – site visit at the Hitec City food court","TSK-1933 · Hyderabad Food Court Co.","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","1 d","09 Dec 2026","TSK-1933"],
[0,1845,"TSK-1904","Khadyam Tiffins – collect KYC documents","TSK-1904 · Khadyam Tiffins","pr Low","Low","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","age old","48 d","10 Dec 2026","TSK-1904"],
[0,1879,"TSK-1929","Follow up · Utkal Dairy Cooperative","TSK-1929 · Utkal Dairy Cooperative","pr Low","Low","Bijay Nayak","Bijay Nayak","#0E7490","BN","Bijay Nayak","age","-5 d","10 Dec 2026","TSK-1929"],
[0,1913,"TSK-1879","Vendor KYC – Shree Gas Equipments","TSK-1879","pr Low","Low","Swapnil Rawal","Swapnil Rawal","#2563EB","SR","Swapnil Rawal","age","8 d","12 Dec 2026","TSK-1879"],
[0,1947,"TSK-1840","Renew PESO licence documents","TSK-1840","pr High","High","Swapnil Rawal","Swapnil Rawal","#2563EB","SR","Swapnil Rawal","age old","31 d","15 Dec 2026","TSK-1840"],
[0,1981,"TSK-1930","Follow up · SAPL Industries","TSK-1930 · SAPL Industries","pr Medium","Medium","Dhiraj","Dhiraj","#E0574F","D","Dhiraj","age","18 d","15 Dec 2026","TSK-1930"],
[2,2015,"TSK-1571","Nilachal Bakery","TSK-1571 · Nilachal Bakery","pr Low","Low","Dhiraj","Dhiraj","#E0574F","D","Dhiraj","05 May 2026"],
[2,2044,"TSK-1580","Sheela Foam Limited","TSK-1580 · Sheela Foam Limited","pr Medium","Medium","Dhiraj","Dhiraj","#E0574F","D","Dhiraj","14 May 2026"],
[2,2073,"TSK-1640","Call SAPL Industries on 25 June","TSK-1640 · SAPL Industries","pr Medium","Medium","Dhiraj","Dhiraj","#E0574F","D","Dhiraj","25 Jun 2026"],
[2,2102,"TSK-1755","Karachi Bakery","TSK-1755 · Karachi Bakery","pr Low","Low","Sneha Verma","Sneha Verma","#3B82F6","SV","Sneha Verma","01 Sep 2026"],
[2,2131,"TSK-1849","Venus Polymers – energy audit data","TSK-1849 · Venus Polymers","pr High","High","Akshay","Akshay","#A855F7","A","Akshay","30 Nov 2026"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksListScreen({ ui, shell = false }) {
	if (shell) return <TasksListContent ui={ui} />;
	return (
		<div className="native-document native-shared" data-native-screen="tasks-list">
			<aside className={ui.className("tasks-list-1", "side")} data-native-key="tasks-list-1">
				{ui.text("tasks-list-2", "\n  ")}
				<div className={ui.className("tasks-list-3", "brand")} data-native-key="tasks-list-3">
					<img
						className={ui.className("tasks-list-4", "v11lock")}
						alt={"Clear Energy · Grid"}
						src={"/assets/89cf749235ef1a9bbc.png"}
						data-native-key="tasks-list-4"
					/>
				</div>
				{ui.text("tasks-list-5", "\n  ")}
				<nav
					className={ui.className("tasks-list-6", "nav")}
					id={"nav"}
					aria-label={"Grid menu"}
					data-native-key="tasks-list-6"
				>
					<a
						href={"#"}
						data-v4={"today"}
						data-r={"today"}
						title={"Opens the Today tab"}
						data-native-key="tasks-list-7"
						onClick={(event) => ui.activate("tasks-list-7", event)}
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
							data-native-key="tasks-list-8"
						>
							<circle cx={"12"} cy={"12"} r={"10"} data-native-key="tasks-list-9"></circle>
							<path d={"M12 6v6l4 2"} data-native-key="tasks-list-10"></path>
						</svg>
						{ui.text("tasks-list-11", "Today")}
						<span className={ui.className("tasks-list-12", "nw")} data-native-key="tasks-list-12">
							{ui.text("tasks-list-13", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"dashboard"}
						data-r={"dash"}
						title={"Opens the Dashboard tab"}
						data-native-key="tasks-list-14"
						onClick={(event) => ui.activate("tasks-list-14", event)}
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
							data-native-key="tasks-list-15"
						>
							{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
						</svg>
						{ui.text("tasks-list-20", "Dashboard")}
						<span className={ui.className("tasks-list-21", "nw")} data-native-key="tasks-list-21">
							{ui.text("tasks-list-22", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"task-filters"}
						data-r={"tasks"}
						className={ui.className("tasks-list-23", "on")}
						aria-current={"page"}
						title={"Opens the Tasks tab"}
						data-native-key="tasks-list-23"
						onClick={(event) => ui.activate("tasks-list-23", event)}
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
							data-native-key="tasks-list-24"
						>
							<rect
								x={"3"}
								y={"3"}
								width={"18"}
								height={"18"}
								rx={"2"}
								data-native-key="tasks-list-25"
							></rect>
							<path d={"M9 11l2 2 4-4"} data-native-key="tasks-list-26"></path>
						</svg>
						{ui.text("tasks-list-27", "Tasks")}
						<span
							className={ui.className("tasks-list-28", "cnt")}
							data-v6cnt={"task-filters"}
							data-native-key="tasks-list-28"
							onClick={(event) => ui.activate("tasks-list-28", event)}
						>
							{ui.text("tasks-list-29", "50")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leads"}
						data-r={""}
						title={"Opens the Leads tab"}
						data-native-key="tasks-list-30"
						onClick={(event) => ui.activate("tasks-list-30", event)}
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
							data-native-key="tasks-list-31"
						>
							<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="tasks-list-32"></path>
						</svg>
						{ui.text("tasks-list-33", "Leads")}
						<span
							className={ui.className("tasks-list-34", "cnt")}
							data-v6cnt={"leads"}
							data-native-key="tasks-list-34"
							onClick={(event) => ui.activate("tasks-list-34", event)}
						>
							{ui.text("tasks-list-35", "26")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"vendors"}
						data-r={""}
						title={"Opens the Vendors tab"}
						data-native-key="tasks-list-36"
						onClick={(event) => ui.activate("tasks-list-36", event)}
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
							data-native-key="tasks-list-37"
						>
							<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="tasks-list-38"></path>
							<circle cx={"7"} cy={"17"} r={"2"} data-native-key="tasks-list-39"></circle>
							<circle cx={"17"} cy={"17"} r={"2"} data-native-key="tasks-list-40"></circle>
						</svg>
						{ui.text("tasks-list-41", "Vendors")}
						<span
							className={ui.className("tasks-list-42", "cnt")}
							data-v6cnt={"vendors"}
							data-native-key="tasks-list-42"
							onClick={(event) => ui.activate("tasks-list-42", event)}
						>
							{ui.text("tasks-list-43", "8")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"inventory"}
						data-r={""}
						title={"Opens the Inventory tab"}
						data-native-key="tasks-list-44"
						onClick={(event) => ui.activate("tasks-list-44", event)}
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
							data-native-key="tasks-list-45"
						>
							<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="tasks-list-46"></path>
							<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="tasks-list-47"></path>
						</svg>
						{ui.text("tasks-list-48", "Inventory")}
						<span className={ui.className("tasks-list-49", "nw")} data-native-key="tasks-list-49">
							{ui.text("tasks-list-50", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"people"}
						data-r={"people"}
						title={"Opens the People tab"}
						data-native-key="tasks-list-51"
						onClick={(event) => ui.activate("tasks-list-51", event)}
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
							data-native-key="tasks-list-52"
						>
							<circle cx={"9"} cy={"7"} r={"4"} data-native-key="tasks-list-53"></circle>
							<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="tasks-list-54"></path>
						</svg>
						{ui.text("tasks-list-55", "People")}
						<span className={ui.className("tasks-list-56", "nw")} data-native-key="tasks-list-56">
							{ui.text("tasks-list-57", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leave-appeals"}
						data-r={"leave"}
						title={"Opens the Leave tab"}
						data-native-key="tasks-list-58"
						onClick={(event) => ui.activate("tasks-list-58", event)}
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
							data-native-key="tasks-list-59"
						>
							<rect
								x={"3"}
								y={"5"}
								width={"18"}
								height={"16"}
								rx={"2"}
								data-native-key="tasks-list-60"
							></rect>
							<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="tasks-list-61"></path>
						</svg>
						{ui.text("tasks-list-62", "Leave")}
						<span className={ui.className("tasks-list-63", "nw")} data-native-key="tasks-list-63">
							{ui.text("tasks-list-64", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"field-activity"}
						data-r={""}
						title={"Opens the Field Activity tab"}
						data-native-key="tasks-list-65"
						onClick={(event) => ui.activate("tasks-list-65", event)}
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
							data-native-key="tasks-list-66"
						>
							<circle cx={"12"} cy={"10"} r={"3"} data-native-key="tasks-list-67"></circle>
							<path
								d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
								data-native-key="tasks-list-68"
							></path>
						</svg>
						{ui.text("tasks-list-69", "Field Activity")}
					</a>
					<a
						href={"#"}
						data-v4={"announcements"}
						data-r={"ann"}
						title={"Opens the Announcements tab"}
						data-native-key="tasks-list-70"
						onClick={(event) => ui.activate("tasks-list-70", event)}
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
							data-native-key="tasks-list-71"
						>
							<path
								d={
									"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
								}
								data-native-key="tasks-list-72"
							></path>
						</svg>
						{ui.text("tasks-list-73", "Announcements")}
						<span className={ui.className("tasks-list-74", "nw")} data-native-key="tasks-list-74">
							{ui.text("tasks-list-75", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reports"}
						data-r={""}
						title={"Opens the Reports tab"}
						data-native-key="tasks-list-76"
						onClick={(event) => ui.activate("tasks-list-76", event)}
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
							data-native-key="tasks-list-77"
						>
							<path d={"M3 3v18h18"} data-native-key="tasks-list-78"></path>
							<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="tasks-list-79"></rect>
							<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="tasks-list-80"></rect>
							<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="tasks-list-81"></rect>
						</svg>
						{ui.text("tasks-list-82", "Reports")}
					</a>
					<h6 data-native-key="tasks-list-83">{ui.text("tasks-list-84", "Admin")}</h6>
					<a
						href={"#"}
						data-v4={"priority"}
						data-r={""}
						title={"Opens the Priority parameters tab"}
						data-native-key="tasks-list-85"
						onClick={(event) => ui.activate("tasks-list-85", event)}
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
							data-native-key="tasks-list-86"
						>
							<path
								d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
								data-native-key="tasks-list-87"
							></path>
						</svg>
						{ui.text("tasks-list-88", "Priority parameters")}
					</a>
					<a
						href={"#"}
						data-v4={"masters"}
						data-r={""}
						title={"Opens the Masters tab"}
						data-native-key="tasks-list-89"
						onClick={(event) => ui.activate("tasks-list-89", event)}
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
							data-native-key="tasks-list-90"
						>
							<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="tasks-list-91"></ellipse>
							<path
								d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
								data-native-key="tasks-list-92"
							></path>
						</svg>
						{ui.text("tasks-list-93", "Masters")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:roles"}
						data-r={"settings"}
						title={"Opens the Users & permissions tab"}
						data-native-key="tasks-list-94"
						onClick={(event) => ui.activate("tasks-list-94", event)}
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
							data-native-key="tasks-list-95"
						>
							<path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="tasks-list-96"></path>
							<path d={"M9 12l2 2 4-4"} data-native-key="tasks-list-97"></path>
						</svg>
						{ui.text("tasks-list-98", "Users & permissions")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:offices"}
						data-r={"settings"}
						title={"Opens the Offices tab"}
						data-native-key="tasks-list-99"
						onClick={(event) => ui.activate("tasks-list-99", event)}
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
							data-native-key="tasks-list-100"
						>
							<path
								d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
								data-native-key="tasks-list-101"
							></path>
						</svg>
						{ui.text("tasks-list-102", "Offices")}
					</a>
					<a
						href={"#"}
						data-v4={"system-activity"}
						data-r={""}
						title={"Opens the System activity tab"}
						data-native-key="tasks-list-103"
						onClick={(event) => ui.activate("tasks-list-103", event)}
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
							data-native-key="tasks-list-104"
						>
							<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="tasks-list-105"></path>
						</svg>
						{ui.text("tasks-list-106", "System activity")}
						<span className={ui.className("tasks-list-107", "nw")} data-native-key="tasks-list-107">
							{ui.text("tasks-list-108", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:timings"}
						data-r={"settings"}
						title={"Opens the Reporting timings tab"}
						data-native-key="tasks-list-109"
						onClick={(event) => ui.activate("tasks-list-109", event)}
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
							data-native-key="tasks-list-110"
						>
							<circle cx={"12"} cy={"13"} r={"8"} data-native-key="tasks-list-111"></circle>
							<path d={"M12 9v4l2 2M10 2h4"} data-native-key="tasks-list-112"></path>
						</svg>
						{ui.text("tasks-list-113", "Reporting timings")}
						<span className={ui.className("tasks-list-114", "nw")} data-native-key="tasks-list-114">
							{ui.text("tasks-list-115", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:general"}
						data-r={"settings"}
						title={"Opens the Settings tab"}
						data-native-key="tasks-list-116"
						onClick={(event) => ui.activate("tasks-list-116", event)}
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
							data-native-key="tasks-list-117"
						>
							<circle cx={"12"} cy={"12"} r={"3"} data-native-key="tasks-list-118"></circle>
							<path
								d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
								data-native-key="tasks-list-119"
							></path>
						</svg>
						{ui.text("tasks-list-120", "Settings")}
					</a>
					<a
						href={"#"}
						data-v4={"task-filters:trash"}
						data-r={"tasks"}
						title={"Opens the Trash tab"}
						data-native-key="tasks-list-121"
						onClick={(event) => ui.activate("tasks-list-121", event)}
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
							data-native-key="tasks-list-122"
						>
							<path
								d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
								data-native-key="tasks-list-123"
							></path>
						</svg>
						{ui.text("tasks-list-124", "Trash")}
						<span className={ui.className("tasks-list-125", "nw")} data-native-key="tasks-list-125">
							{ui.text("tasks-list-126", "new")}
						</span>
					</a>
				</nav>
				{ui.text("tasks-list-127", "\n  ")}
				<div
					className={ui.className("tasks-list-128", "side-foot")}
					id={"sfoot"}
					role={"button"}
					tabIndex={"0"}
					title={"Account · profile, help, sign out"}
					data-native-key="tasks-list-128"
					onClick={(event) => ui.account(event)}
				>
					<div
						className={ui.className("tasks-list-129", "av")}
						style={{
							background: "#C8183A",
							color: "#fff",
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							fontWeight: "700",
						}}
						data-native-key="tasks-list-129"
					>
						{ui.identity("initials")}
					</div>
					<div data-native-key="tasks-list-131">
						<div className={ui.className("tasks-list-132", "ws-name")} data-native-key="tasks-list-132">
							{ui.identity("name")}
						</div>
						<div className={ui.className("tasks-list-134", "ws-meta")} data-native-key="tasks-list-134">
							{ui.identity("meta")}
						</div>
					</div>
				</div>
				{ui.text("tasks-list-136", "\n")}
			</aside>
			{ui.text("tasks-list-137", "\n")}
			<div className={ui.className("tasks-list-138", "main")} data-native-key="tasks-list-138">
				{ui.text("tasks-list-139", "\n  ")}
				<header className={ui.className("tasks-list-140", "top")} data-native-key="tasks-list-140">
					{ui.text("tasks-list-141", "\n    ")}
					<div
						className={ui.className("tasks-list-142", "crumb")}
						id={"crumb"}
						data-native-key="tasks-list-142"
					>
						{ui.text("tasks-list-143", "Workspace › ")}
						<b data-native-key="tasks-list-144">{ui.text("tasks-list-145", "Tasks")}</b>
					</div>
					{ui.text("tasks-list-146", "\n    ")}
					<div
						className={ui.className("tasks-list-147", "gsearch")}
						role={"button"}
						tabIndex={"0"}
						title={"Search · ⌘K"}
						data-native-key="tasks-list-147"
						onClick={(event) => ui.activate("tasks-list-147", event)}
					>
						<svg
							width={"14"}
							height={"14"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"currentColor"}
							strokeWidth={"2"}
							data-native-key="tasks-list-148"
						>
							<circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-list-149"></circle>
							<path d={"m20 20-3.5-3.5"} data-native-key="tasks-list-150"></path>
						</svg>
						{ui.text("tasks-list-151", "Search tasks, leads, people…")}
					</div>
					{ui.text("tasks-list-152", "\n    ")}
					{ui.text("tasks-list-153", "\n    ")}
					<div
						className={ui.className("tasks-list-154", "me")}
						id={"me"}
						role={"button"}
						tabIndex={"0"}
						title={"Account · profile, help, sign out"}
						data-native-key="tasks-list-154"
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
							data-native-key="tasks-list-155"
						>
							<path
								d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
								data-native-key="tasks-list-156"
							></path>
						</svg>
						<span
							className={ui.className("tasks-list-157", "avt")}
							title={"Rajender Reddy"}
							style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
							data-native-key="tasks-list-157"
						>
							{ui.identity("initials")}
						</span>
						<div data-native-key="tasks-list-159">
							<b data-native-key="tasks-list-160">{ui.identity("name")}</b>
							<small data-native-key="tasks-list-162">{ui.identity("role")}</small>
						</div>
					</div>
					{ui.text("tasks-list-164", "\n  ")}
				</header>
				{ui.text("tasks-list-165", "\n  ")}
				<TasksListContent ui={ui} />
				{ui.text("tasks-list-2160", "\n")}
			</div>
			{ui.text("tasks-list-2161", "\n")}
			<div
				className={ui.className("tasks-list-2162", "toast")}
				id={"toast"}
				data-native-key="tasks-list-2162"
			></div>
			{ui.text("tasks-list-2163", "\n\n\n\n")}
		</div>
	);
}
function TasksListContent({ ui }) {
	return (
				<div className={ui.className("tasks-list-166", "wrap")} id={"view"} data-native-key="tasks-list-166">
					<button
						className={ui.className("tasks-list-167", "back")}
						id={"tback"}
						type={"button"}
						data-native-key="tasks-list-167"
						onClick={(event) => ui.activate("tasks-list-167", event)}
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
							data-native-key="tasks-list-168"
						>
							<path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-list-169"></path>
						</svg>
						{ui.text("tasks-list-170", " Back to Today")}
					</button>
					<div className={ui.className("tasks-list-171", "vt")} data-native-key="tasks-list-171">
						<button
							data-v={"board"}
							type={"button"}
							data-native-key="tasks-list-172"
							onClick={(event) => ui.activate("tasks-list-172", event)}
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
								data-native-key="tasks-list-173"
							>
								<rect
									x={"3"}
									y={"4"}
									width={"5"}
									height={"16"}
									rx={"1"}
									data-native-key="tasks-list-174"
								></rect>
								<rect
									x={"10"}
									y={"4"}
									width={"5"}
									height={"11"}
									rx={"1"}
									data-native-key="tasks-list-175"
								></rect>
								<rect
									x={"17"}
									y={"4"}
									width={"4"}
									height={"7"}
									rx={"1"}
									data-native-key="tasks-list-176"
								></rect>
							</svg>
							{ui.text("tasks-list-177", "Board")}
						</button>
						<button
							data-v={"list"}
							className={ui.className("tasks-list-178", "on")}
							type={"button"}
							data-native-key="tasks-list-178"
							onClick={(event) => ui.activate("tasks-list-178", event)}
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
								data-native-key="tasks-list-179"
							>
								<path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="tasks-list-180"></path>
							</svg>
							{ui.text("tasks-list-181", "List")}
						</button>
						<button
							data-v={"cal"}
							type={"button"}
							data-native-key="tasks-list-182"
							onClick={(event) => ui.activate("tasks-list-182", event)}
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
								data-native-key="tasks-list-183"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="tasks-list-184"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="tasks-list-185"></path>
							</svg>
							{ui.text("tasks-list-186", "Calendar")}
						</button>
						<button
							data-v={"tl"}
							type={"button"}
							data-native-key="tasks-list-187"
							onClick={(event) => ui.activate("tasks-list-187", event)}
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
								data-native-key="tasks-list-188"
							>
								<path d={"M4 20V10M10 20V4M16 20v-7M22 20H2"} data-native-key="tasks-list-189"></path>
							</svg>
							{ui.text("tasks-list-190", "Timeline")}
						</button>
						<div className={ui.className("tasks-list-191", "r")} data-native-key="tasks-list-191">
							<button
								className={ui.className("tasks-list-192", "btn ghost")}
								id={"ttrash"}
								type={"button"}
								data-native-key="tasks-list-192"
								onClick={(event) => ui.activate("tasks-list-192", event)}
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
									data-native-key="tasks-list-193"
								>
									<path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-list-194"></path>
								</svg>
								{ui.text("tasks-list-195", "Trash · 1")}
							</button>
							<button
								className={ui.className("tasks-list-196", "btn pri")}
								id={"tnew"}
								type={"button"}
								data-native-key="tasks-list-196"
								onClick={(event) => ui.activate("tasks-list-196", event)}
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
									data-native-key="tasks-list-197"
								>
									<path d={"M12 5v14M5 12h14"} data-native-key="tasks-list-198"></path>
								</svg>
								{ui.text("tasks-list-199", "New task")}
							</button>
						</div>
					</div>
					<div className={ui.className("tasks-list-200", "fbar")} data-native-key="tasks-list-200">
						<div className={ui.className("tasks-list-201", "fl")} data-native-key="tasks-list-201">
							<label data-native-key="tasks-list-202">{ui.text("tasks-list-203", "Search")}</label>
							<label
								className={ui.className("tasks-list-204", "pill")}
								style={{ padding: "6px 12px" }}
								data-native-key="tasks-list-204"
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
									data-native-key="tasks-list-205"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-list-206"></circle>
									<path d={"m20 20-3.5-3.5"} data-native-key="tasks-list-207"></path>
								</svg>
								<input
									id={"tq"}
									placeholder={"Task or customer"}
									style={{ width: "150px" }}
									data-native-key="tasks-list-208"
									value={ui.value("tasks-list-208", "")}
									onChange={(event) => ui.change("tasks-list-208", event.target.value, event)}
								/>
							</label>
						</div>
						<div className={ui.className("tasks-list-209", "fl")} data-native-key="tasks-list-209">
							<label data-native-key="tasks-list-210">{ui.text("tasks-list-211", "Date")}</label>
							<div className={ui.className("tasks-list-212", "grp")} data-native-key="tasks-list-212">
								<select
									className={ui.className("tasks-list-213", "sel")}
									id={"tfield"}
									data-native-key="tasks-list-213"
									value={ui.value("tasks-list-213", "due")}
									onChange={(event) => ui.change("tasks-list-213", event.target.value, event)}
								>
									<option data-native-key="tasks-list-214">{ui.text("tasks-list-215", "Due date")}</option>
									<option data-native-key="tasks-list-216">
										{ui.text("tasks-list-217", "Created date")}
									</option>
									<option data-native-key="tasks-list-218">
										{ui.text("tasks-list-219", "Last modified")}
									</option>
								</select>
								<select
									className={ui.className("tasks-list-220", "sel")}
									id={"tdate"}
									data-native-key="tasks-list-220"
									value={ui.value("tasks-list-220", "any")}
									onChange={(event) => ui.change("tasks-list-220", event.target.value, event)}
								>
									{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
								</select>
							</div>
						</div>
						<div className={ui.className("tasks-list-235", "fl")} data-native-key="tasks-list-235">
							<label title={"Days since the task was created"} data-native-key="tasks-list-236">
								{ui.text("tasks-list-237", "Age · days open")}
							</label>
							<select
								className={ui.className("tasks-list-238", "sel")}
								id={"tage"}
								data-native-key="tasks-list-238"
								value={ui.value("tasks-list-238", "any")}
								onChange={(event) => ui.change("tasks-list-238", event.target.value, event)}
							>
								{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
								<option data-native-key="tasks-list-247">
									{ui.text("tasks-list-248", "More than 30 days")}
								</option>
							</select>
						</div>
						<div className={ui.className("tasks-list-249", "fl")} data-native-key="tasks-list-249">
							<label data-native-key="tasks-list-250">{ui.text("tasks-list-251", "Member name")}</label>
							<div className={ui.className("tasks-list-252", "mdd")} data-native-key="tasks-list-252">
								<button
									className={ui.className("tasks-list-253", "mbtn")}
									id={"tmem"}
									type={"button"}
									data-native-key="tasks-list-253"
									onClick={(event) => ui.activate("tasks-list-253", event)}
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
										data-native-key="tasks-list-254"
									>
										<circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="tasks-list-255"></circle>
										<path
											d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
											data-native-key="tasks-list-256"
										></path>
									</svg>
									{ui.text("tasks-list-257", "All members")}
									<svg
										width={"13"}
										height={"13"}
										viewBox={"0 0 24 24"}
										fill={"none"}
										stroke={"currentColor"}
										strokeWidth={"1.8"}
										strokeLinecap={"round"}
										strokeLinejoin={"round"}
										data-native-key="tasks-list-258"
									>
										<path d={"m6 9 6 6 6-6"} data-native-key="tasks-list-259"></path>
									</svg>
								</button>
							</div>
						</div>
						<div className={ui.className("tasks-list-260", "fl")} data-native-key="tasks-list-260">
							<label data-native-key="tasks-list-261">{ui.text("tasks-list-262", "Priority")}</label>
							<div className={ui.className("tasks-list-263", "grp")} data-native-key="tasks-list-263">
								{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
							</div>
						</div>
					</div>
					<div id={"tres"} data-native-key="tasks-list-276">
						<div className={ui.className("tasks-list-277", "afl")} data-native-key="tasks-list-277">
							<span data-native-key="tasks-list-278">
								{ui.text("tasks-list-279", "Showing ")}
								<b style={{ color: "var(--ink)" }} data-native-key="tasks-list-280">
									{ui.text("tasks-list-281", "55")}
								</b>
								{ui.text("tasks-list-282", " of 55 tasks")}
							</span>
						</div>
						<div className={ui.className("tasks-list-283", "tw")} data-native-key="tasks-list-283">
							<table className={ui.className("tasks-list-284", "at")} data-native-key="tasks-list-284">
								<tbody data-native-key="tasks-list-285">
									{ui.rows(
										"tasks-list-285",
										<>
											<tr
												data-native-key="tasks-list-286"
												onClick={(event) => ui.activate("tasks-list-286", event)}
											>
												<th
													style={{ width: "34px" }}
													data-native-key="tasks-list-287"
													onClick={(event) => ui.activate("tasks-list-287", event)}
												>
													<input
														type={"checkbox"}
														id={"selall"}
														data-native-key="tasks-list-288"
														checked={ui.checked("tasks-list-288", false)}
														onChange={(event) => ui.change("tasks-list-288", event.target.checked, event)}
													/>
												</th>
												{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
												<th
													data-native-key="tasks-list-307"
													onClick={(event) => ui.activate("tasks-list-307", event)}
												></th>
											</tr>
											{ui.visible("tasks-list-308") && (
												<tr
													className={ui.className("tasks-list-308", "rw")}
													data-t={"TSK-1902"}
													data-native-key="tasks-list-308"
													onClick={(event) => ui.activate("tasks-list-308", event)}
												>
													<td data-native-key="tasks-list-309">
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-310", "rs")}
															data-native-key="tasks-list-310"
															checked={ui.checked("tasks-list-310", false)}
															onChange={(event) => ui.change("tasks-list-310", event.target.checked, event)}
														/>
													</td>
													<td data-native-key="tasks-list-311">
														<b data-native-key="tasks-list-312">
															{ui.text(
																"tasks-list-313",
																"Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial",
															)}
														</b>
														<small data-native-key="tasks-list-314">
															{ui.text("tasks-list-315", "TSK-1902 · Dwarka Tiffins")}
														</small>
													</td>
													<td data-native-key="tasks-list-316">
														<span
															className={ui.className("tasks-list-317", "pr High")}
															data-native-key="tasks-list-317"
														>
															{ui.text("tasks-list-318", "High")}
														</span>
													</td>
													<td data-native-key="tasks-list-319">
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key="tasks-list-320"
														>
															<span
																className={ui.className("tasks-list-321", "avs")}
																title={"Sneha Verma"}
																data-native-key="tasks-list-321"
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key="tasks-list-322"
																>
																	<span
																		className={ui.className("tasks-list-323", "avt")}
																		title={"Sneha Verma"}
																		style={{
																			background: "#3B82F6",
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key="tasks-list-323"
																	>
																		{ui.text("tasks-list-324", "SV")}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key="tasks-list-325">
																{ui.text("tasks-list-326", "Sneha Verma")}
															</span>
														</span>
													</td>
													{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
													<td data-native-key="tasks-list-339">
														<button
															className={ui.className("tasks-list-340", "btn sm")}
															data-rem={"TSK-1902"}
															type={"button"}
															data-native-key="tasks-list-340"
															onClick={(event) => ui.activate("tasks-list-340", event)}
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
																data-native-key="tasks-list-341"
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key="tasks-list-342"
																></path>
															</svg>
															{ui.text("tasks-list-343", "Remind")}
														</button>
													</td>
												</tr>
											)}
											{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
											{ui.visible("tasks-list-584") && (
												<tr
													className={ui.className("tasks-list-584", "rw")}
													data-t={"TSK-1866"}
													data-native-key="tasks-list-584"
													onClick={(event) => ui.activate("tasks-list-584", event)}
												>
													<td data-native-key="tasks-list-585">
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-586", "rs")}
															data-native-key="tasks-list-586"
															checked={ui.checked("tasks-list-586", false)}
															onChange={(event) => ui.change("tasks-list-586", event.target.checked, event)}
														/>
													</td>
													<td data-native-key="tasks-list-587">
														<b data-native-key="tasks-list-588">
															{ui.text("tasks-list-589", "Site survey – Bharat Polymers, Jeedimetla")}
														</b>
														<small data-native-key="tasks-list-590">
															{ui.text("tasks-list-591", "TSK-1866 · Bharat Polymers")}
														</small>
													</td>
													<td data-native-key="tasks-list-592">
														<span
															className={ui.className("tasks-list-593", "pr High")}
															data-native-key="tasks-list-593"
														>
															{ui.text("tasks-list-594", "High")}
														</span>
													</td>
													<td data-native-key="tasks-list-595">
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key="tasks-list-596"
														>
															<span
																className={ui.className("tasks-list-597", "avs")}
																title={"Ravi Kumar"}
																data-native-key="tasks-list-597"
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key="tasks-list-598"
																>
																	<span
																		className={ui.className("tasks-list-599", "avt")}
																		title={"Ravi Kumar"}
																		style={{
																			background: "#0F766E",
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key="tasks-list-599"
																	>
																		{ui.text("tasks-list-600", "RK")}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key="tasks-list-601">
																{ui.text("tasks-list-602", "Ravi Kumar")}
															</span>
														</span>
													</td>
													{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
													<td data-native-key="tasks-list-613"></td>
													<td data-native-key="tasks-list-614">
														<button
															className={ui.className("tasks-list-615", "btn sm")}
															data-rem={"TSK-1866"}
															type={"button"}
															data-native-key="tasks-list-615"
															onClick={(event) => ui.activate("tasks-list-615", event)}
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
																data-native-key="tasks-list-616"
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key="tasks-list-617"
																></path>
															</svg>
															{ui.text("tasks-list-618", "Remind")}
														</button>
													</td>
												</tr>
											)}
											{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
											{ui.visible("tasks-list-1607") && (
												<tr
													className={ui.className("tasks-list-1607", "rw")}
													data-t={"TSK-1702"}
													data-native-key="tasks-list-1607"
													onClick={(event) => ui.activate("tasks-list-1607", event)}
												>
													<td data-native-key="tasks-list-1608">
														<input
															type={"checkbox"}
															className={ui.className("tasks-list-1609", "rs")}
															data-native-key="tasks-list-1609"
															checked={ui.checked("tasks-list-1609", false)}
															onChange={(event) => ui.change("tasks-list-1609", event.target.checked, event)}
														/>
													</td>
													<td data-native-key="tasks-list-1610">
														<b data-native-key="tasks-list-1611">
															{ui.text("tasks-list-1612", "Krupa Tiffin Centre – manifold installation")}
														</b>
														<small data-native-key="tasks-list-1613">
															{ui.text("tasks-list-1614", "TSK-1702 · Krupa Tiffin Centre")}
														</small>
													</td>
													<td data-native-key="tasks-list-1615">
														<span
															className={ui.className("tasks-list-1616", "pr High")}
															data-native-key="tasks-list-1616"
														>
															{ui.text("tasks-list-1617", "High")}
														</span>
													</td>
													<td data-native-key="tasks-list-1618">
														<span
															style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
															data-native-key="tasks-list-1619"
														>
															<span
																className={ui.className("tasks-list-1620", "avs")}
																title={"Naveen Kumar S"}
																data-native-key="tasks-list-1620"
															>
																<span
																	style={{
																		display: "inline-flex",
																		marginLeft: "0px",
																		borderRadius: "50%",
																		boxShadow: "0 0 0 2px #fff",
																	}}
																	data-native-key="tasks-list-1621"
																>
																	<span
																		className={ui.className("tasks-list-1622", "avt")}
																		title={"Naveen Kumar S"}
																		style={{
																			background: "#6B5BD6",
																			width: "22px",
																			height: "22px",
																			fontSize: "8px",
																		}}
																		data-native-key="tasks-list-1622"
																	>
																		{ui.text("tasks-list-1623", "NK")}
																	</span>
																</span>
															</span>
															<span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1624">
																{ui.text("tasks-list-1625", "Naveen Kumar S")}
															</span>
														</span>
													</td>
													<td data-native-key="tasks-list-1626">
														<span
															className={ui.className("tasks-list-1627", "age old")}
															data-native-key="tasks-list-1627"
														>
															{ui.text("tasks-list-1628", "159 d")}
														</span>
													</td>
													<td data-native-key="tasks-list-1629">
														<span
															className={ui.className("tasks-list-1630", "due")}
															data-native-key="tasks-list-1630"
														>
															{ui.text("tasks-list-1631", "08 Dec 2026")}
														</span>
													</td>
													<td data-native-key="tasks-list-1632">
														{ui.text("tasks-list-1633", "In Progress")}
													</td>
													<td data-native-key="tasks-list-1634"></td>
													<td data-native-key="tasks-list-1635"></td>
													<td data-native-key="tasks-list-1636">
														<button
															className={ui.className("tasks-list-1637", "btn sm")}
															data-rem={"TSK-1702"}
															type={"button"}
															data-native-key="tasks-list-1637"
															onClick={(event) => ui.activate("tasks-list-1637", event)}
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
																data-native-key="tasks-list-1638"
															>
																<path
																	d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																	data-native-key="tasks-list-1639"
																></path>
															</svg>
															{ui.text("tasks-list-1640", "Remind")}
														</button>
													</td>
												</tr>
											)}
											{__rows9.map((__r) => __tpl9[__r[0]](ui, __r))}
										</>,
									)}
								</tbody>
							</table>
						</div>
					</div>
				</div>
	);
}
