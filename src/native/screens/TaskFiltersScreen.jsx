
const __tpl0 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"task-filters-" + __r[1]}></rect>)
]
const __rows0 = [
[0,16,"3","3"],
[0,17,"14","3"],
[0,18,"3","14"],
[0,19,"14","14"]
]
const __tpl1 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"task-filters-" + __r[1]}>
										{ui.text("task-filters-" + (__r[1] + 1), __r[2])}
									</option>)
]
const __rows1 = [
[0,225,"Due today"],
[0,227,"Due this week"],
[0,229,"Next 7 days"],
[0,231,"This month"],
[0,233,"Custom range"]
]
const __tpl2 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"task-filters-" + __r[1]}>
									{ui.text("task-filters-" + (__r[1] + 1), __r[2])}
								</option>)
]
const __rows2 = [
[0,241,"0 – 7 days"],
[0,243,"8 – 15 days"],
[0,245,"16 – 30 days"],
[0,247,"More than 30 days"]
]
const __tpl3 = [
(ui, __r) => (<button key={__r[1]}
									className={ui.className("task-filters-" + __r[1], "pc")}
									data-pri={__r[2]}
									type={"button"}
									data-native-key={"task-filters-" + __r[1]}
									onClick={(event) => ui.activate("task-filters-" + __r[1], event)}
								>
									<i style={{ background: __r[3] }} data-native-key={"task-filters-" + (__r[1] + 1)}></i>
									{ui.text("task-filters-" + (__r[1] + 2), __r[4])}
								</button>)
]
const __rows3 = [
[0,264,"Urgent","#B5472B","Urgent"],
[0,267,"High","#C9A14A","High"],
[0,270,"Medium","#2F5D8A","Medium"],
[0,273,"Low","#9AA19C","Low"]
]
const __tpl4 = [
(ui, __r) => (ui.visible("task-filters-" + __r[1]) && (
											<div key={__r[1]}
												className={ui.className("task-filters-" + __r[1], "tc")}
												data-t={"TSK-1902"}
												data-native-key={"task-filters-" + __r[1]}
												onClick={(event) => ui.activate("task-filters-" + __r[1], event)}
											>
												<button
													className={ui.className("task-filters-" + (__r[1] + 1), "qb")}
													data-rem={"TSK-1902"}
													title={"Send reminder"}
													type={"button"}
													data-native-key={"task-filters-" + (__r[1] + 1)}
													onClick={(event) => ui.activate("task-filters-" + (__r[1] + 1), event)}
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
														data-native-key={"task-filters-" + (__r[1] + 2)}
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key={"task-filters-" + (__r[1] + 3)}
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-" + (__r[1] + 4), "tt")}
													data-native-key={"task-filters-" + (__r[1] + 4)}
												>
													{ui.text("task-filters-" + (__r[1] + 5), "Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial")}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 6), "mod")}
													data-native-key={"task-filters-" + (__r[1] + 6)}
												>
													{ui.text("task-filters-" + (__r[1] + 7), "Modified: 24 Nov 2026")}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 8), "mt")}
													data-native-key={"task-filters-" + (__r[1] + 8)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 9), "pr High")}
														data-native-key={"task-filters-" + (__r[1] + 9)}
													>
														{ui.text("task-filters-" + (__r[1] + 10), "High")}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 11), "age old")}
														title={"Created 16 Oct 2026"}
														data-native-key={"task-filters-" + (__r[1] + 11)}
													>
														{ui.text("task-filters-" + (__r[1] + 12), "48 d old")}
													</span>
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 13), "ft")}
													data-native-key={"task-filters-" + (__r[1] + 13)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 14), "due over")}
														data-native-key={"task-filters-" + (__r[1] + 14)}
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
															data-native-key={"task-filters-" + (__r[1] + 15)}
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key={"task-filters-" + (__r[1] + 16)}
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (__r[1] + 17)}></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 18), "28 Nov 2026")}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 19), "sp")}
														data-native-key={"task-filters-" + (__r[1] + 19)}
													></span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 20), "icc")}
														title={"Comments"}
														data-native-key={"task-filters-" + (__r[1] + 20)}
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
															data-native-key={"task-filters-" + (__r[1] + 21)}
														>
															<path
																d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
																data-native-key={"task-filters-" + (__r[1] + 22)}
															></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 23), "1")}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 24), "icc bl")}
														title={"Reminders sent"}
														data-native-key={"task-filters-" + (__r[1] + 24)}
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
															data-native-key={"task-filters-" + (__r[1] + 25)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"task-filters-" + (__r[1] + 26)}
															></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 27), "1")}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 28), "avs")}
														title={"Sneha Verma"}
														data-native-key={"task-filters-" + (__r[1] + 28)}
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key={"task-filters-" + (__r[1] + 29)}
														>
															<span
																className={ui.className("task-filters-" + (__r[1] + 30), "avt")}
																title={"Sneha Verma"}
																style={{
																	background: "#3B82F6",
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key={"task-filters-" + (__r[1] + 30)}
															>
																{ui.text("task-filters-" + (__r[1] + 31), "SV")}
															</span>
														</span>
													</span>
												</div>
											</div>
										)),
(ui, __r) => (ui.visible("task-filters-" + __r[1]) && (
											<div key={__r[1]}
												className={ui.className("task-filters-" + __r[1], "tc")}
												data-t={__r[2]}
												data-native-key={"task-filters-" + __r[1]}
												onClick={(event) => ui.activate("task-filters-" + __r[1], event)}
											>
												<button
													className={ui.className("task-filters-" + (__r[1] + 1), "qb")}
													data-rem={__r[3]}
													title={"Send reminder"}
													type={"button"}
													data-native-key={"task-filters-" + (__r[1] + 1)}
													onClick={(event) => ui.activate("task-filters-" + (__r[1] + 1), event)}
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
														data-native-key={"task-filters-" + (__r[1] + 2)}
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key={"task-filters-" + (__r[1] + 3)}
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-" + (__r[1] + 4), "tt")}
													data-native-key={"task-filters-" + (__r[1] + 4)}
												>
													{ui.text("task-filters-" + (__r[1] + 5), __r[4])}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 6), "mod")}
													data-native-key={"task-filters-" + (__r[1] + 6)}
												>
													{ui.text("task-filters-" + (__r[1] + 7), __r[5])}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 8), "mt")}
													data-native-key={"task-filters-" + (__r[1] + 8)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 9), __r[6])}
														data-native-key={"task-filters-" + (__r[1] + 9)}
													>
														{ui.text("task-filters-" + (__r[1] + 10), __r[7])}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 11), __r[8])}
														title={__r[9]}
														data-native-key={"task-filters-" + (__r[1] + 11)}
													>
														{ui.text("task-filters-" + (__r[1] + 12), __r[10])}
													</span>
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 13), "ft")}
													data-native-key={"task-filters-" + (__r[1] + 13)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 14), "due over")}
														data-native-key={"task-filters-" + (__r[1] + 14)}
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
															data-native-key={"task-filters-" + (__r[1] + 15)}
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key={"task-filters-" + (__r[1] + 16)}
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (__r[1] + 17)}></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 18), __r[11])}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 19), "sp")}
														data-native-key={"task-filters-" + (__r[1] + 19)}
													></span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 20), "avs")}
														title={__r[12]}
														data-native-key={"task-filters-" + (__r[1] + 20)}
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key={"task-filters-" + (__r[1] + 21)}
														>
															<span
																className={ui.className("task-filters-" + (__r[1] + 22), "avt")}
																title={__r[13]}
																style={{
																	background: __r[14],
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key={"task-filters-" + (__r[1] + 22)}
															>
																{ui.text("task-filters-" + (__r[1] + 23), __r[15])}
															</span>
														</span>
													</span>
												</div>
											</div>
										))
]
const __rows4 = [
[0,290],
[1,322,"TSK-1905","TSK-1905","Follow up · Hyderabad Forgings","Modified: 25 Nov 2026","pr Medium","Medium","age","Created 25 Nov 2026","8 d old","29 Nov 2026","Akshay","Akshay","#A855F7","A"],
[1,346,"TSK-1899","TSK-1899","Sri Balaji Family Dhaba – first cylinder delivery","Modified: 29 Nov 2026","pr Medium","Medium","age old","Created 15 Oct 2026","49 d old","01 Dec 2026","Akshay","Akshay","#A855F7","A"],
[1,370,"TSK-1906","TSK-1906","Follow up · Bharat Polymers","Modified: 28 Nov 2026","pr Medium","Medium","age","Created 28 Nov 2026","5 d old","01 Dec 2026","Ravi Kumar","Ravi Kumar","#0F766E","RK"],
[1,394,"TSK-1907","TSK-1907","Follow up · Cuttack Agro Oils Ltd","Modified: 28 Nov 2026","pr High","High","age","Created 28 Nov 2026","5 d old","01 Dec 2026","Bijay Nayak","Bijay Nayak","#0E7490","BN"],
[1,418,"TSK-1908","TSK-1908","Follow up · KNR Constructions Ltd","Modified: 29 Nov 2026","pr High","High","age","Created 29 Nov 2026","4 d old","02 Dec 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[1,442,"TSK-1909","TSK-1909","Follow up · Nellore Aqua Feeds Ltd","Modified: 30 Nov 2026","pr Low","Low","age","Created 30 Nov 2026","3 d old","02 Dec 2026","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK"]
]
const __tpl5 = [
(ui, __r) => (ui.visible("task-filters-" + __r[1]) && (
											<div key={__r[1]}
												className={ui.className("task-filters-" + __r[1], "tc")}
												data-t={"TSK-1873"}
												data-native-key={"task-filters-" + __r[1]}
												onClick={(event) => ui.activate("task-filters-" + __r[1], event)}
											>
												<button
													className={ui.className("task-filters-" + (__r[1] + 1), "qb")}
													data-rem={"TSK-1873"}
													title={"Send reminder"}
													type={"button"}
													data-native-key={"task-filters-" + (__r[1] + 1)}
													onClick={(event) => ui.activate("task-filters-" + (__r[1] + 1), event)}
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
														data-native-key={"task-filters-" + (__r[1] + 2)}
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key={"task-filters-" + (__r[1] + 3)}
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-" + (__r[1] + 4), "tt")}
													data-native-key={"task-filters-" + (__r[1] + 4)}
												>
													{ui.text("task-filters-" + (__r[1] + 5), "Send revised quote to MRK Castings")}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 6), "mod")}
													data-native-key={"task-filters-" + (__r[1] + 6)}
												>
													{ui.text("task-filters-" + (__r[1] + 7), "Modified: 03 Dec 2026")}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 8), "mt")}
													data-native-key={"task-filters-" + (__r[1] + 8)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 9), "pr Urgent")}
														data-native-key={"task-filters-" + (__r[1] + 9)}
													>
														{ui.text("task-filters-" + (__r[1] + 10), "Urgent")}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 11), "age")}
														title={"Created 27 Nov 2026"}
														data-native-key={"task-filters-" + (__r[1] + 11)}
													>
														{ui.text("task-filters-" + (__r[1] + 12), "6 d old")}
													</span>
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 13), "ft")}
													data-native-key={"task-filters-" + (__r[1] + 13)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 14), "due")}
														data-native-key={"task-filters-" + (__r[1] + 14)}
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
															data-native-key={"task-filters-" + (__r[1] + 15)}
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key={"task-filters-" + (__r[1] + 16)}
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (__r[1] + 17)}></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 18), "04 Dec 2026")}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 19), "sp")}
														data-native-key={"task-filters-" + (__r[1] + 19)}
													></span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 20), "icc")}
														title={"Comments"}
														data-native-key={"task-filters-" + (__r[1] + 20)}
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
															data-native-key={"task-filters-" + (__r[1] + 21)}
														>
															<path
																d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
																data-native-key={"task-filters-" + (__r[1] + 22)}
															></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 23), "3")}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 24), "icc bl")}
														title={"Reminders sent"}
														data-native-key={"task-filters-" + (__r[1] + 24)}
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
															data-native-key={"task-filters-" + (__r[1] + 25)}
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key={"task-filters-" + (__r[1] + 26)}
															></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 27), "1")}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 28), "avs")}
														title={"Sneha Verma"}
														data-native-key={"task-filters-" + (__r[1] + 28)}
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key={"task-filters-" + (__r[1] + 29)}
														>
															<span
																className={ui.className("task-filters-" + (__r[1] + 30), "avt")}
																title={"Sneha Verma"}
																style={{
																	background: "#3B82F6",
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key={"task-filters-" + (__r[1] + 30)}
															>
																{ui.text("task-filters-" + (__r[1] + 31), "SV")}
															</span>
														</span>
													</span>
												</div>
											</div>
										)),
(ui, __r) => (ui.visible("task-filters-" + __r[1]) && (
											<div key={__r[1]}
												className={ui.className("task-filters-" + __r[1], "tc")}
												data-t={__r[2]}
												data-native-key={"task-filters-" + __r[1]}
												onClick={(event) => ui.activate("task-filters-" + __r[1], event)}
											>
												<button
													className={ui.className("task-filters-" + (__r[1] + 1), "qb")}
													data-rem={__r[3]}
													title={"Send reminder"}
													type={"button"}
													data-native-key={"task-filters-" + (__r[1] + 1)}
													onClick={(event) => ui.activate("task-filters-" + (__r[1] + 1), event)}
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
														data-native-key={"task-filters-" + (__r[1] + 2)}
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key={"task-filters-" + (__r[1] + 3)}
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-" + (__r[1] + 4), "tt")}
													data-native-key={"task-filters-" + (__r[1] + 4)}
												>
													{ui.text("task-filters-" + (__r[1] + 5), __r[4])}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 6), "mod")}
													data-native-key={"task-filters-" + (__r[1] + 6)}
												>
													{ui.text("task-filters-" + (__r[1] + 7), __r[5])}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 8), "mt")}
													data-native-key={"task-filters-" + (__r[1] + 8)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 9), __r[6])}
														data-native-key={"task-filters-" + (__r[1] + 9)}
													>
														{ui.text("task-filters-" + (__r[1] + 10), __r[7])}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 11), __r[8])}
														title={__r[9]}
														data-native-key={"task-filters-" + (__r[1] + 11)}
													>
														{ui.text("task-filters-" + (__r[1] + 12), __r[10])}
													</span>
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 13), "ft")}
													data-native-key={"task-filters-" + (__r[1] + 13)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 14), "due")}
														data-native-key={"task-filters-" + (__r[1] + 14)}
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
															data-native-key={"task-filters-" + (__r[1] + 15)}
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key={"task-filters-" + (__r[1] + 16)}
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (__r[1] + 17)}></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 18), __r[11])}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 19), "sp")}
														data-native-key={"task-filters-" + (__r[1] + 19)}
													></span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 20), "avs")}
														title={__r[12]}
														data-native-key={"task-filters-" + (__r[1] + 20)}
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key={"task-filters-" + (__r[1] + 21)}
														>
															<span
																className={ui.className("task-filters-" + (__r[1] + 22), "avt")}
																title={__r[13]}
																style={{
																	background: __r[14],
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key={"task-filters-" + (__r[1] + 22)}
															>
																{ui.text("task-filters-" + (__r[1] + 23), __r[15])}
															</span>
														</span>
													</span>
												</div>
											</div>
										))
]
const __rows5 = [
[0,518],
[1,550,"TSK-1903","TSK-1903","Sangam Dhaba – commercial LPG pitch","Modified: 30 Nov 2026","pr Medium","Medium","age old","Created 16 Oct 2026","48 d old","05 Dec 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[1,574,"TSK-1881","TSK-1881","Collect GST certificate from Kakatiya Foods","Modified: 03 Dec 2026","pr Medium","Medium","age","Created 03 Dec 2026","0 d old","06 Dec 2026","Ravi Kumar","Ravi Kumar","#0F766E","RK"],
[1,598,"TSK-1923","TSK-1923","Follow up · Rourkela Steel Re-Rolling Mills Ltd","Modified: 30 Nov 2026","pr High","High","age","Created 30 Nov 2026","3 d old","07 Dec 2026","Bijay Nayak","Bijay Nayak","#0E7490","BN"],
[1,622,"TSK-1924","TSK-1924","Follow up · Nashik Bio Pharma Ltd","Modified: 04 Dec 2026","pr Medium","Medium","age","Created 04 Dec 2026","-1 d old","07 Dec 2026","Amit Patil","Amit Patil","#9D174D","AP"],
[1,646,"TSK-1925","TSK-1925","Follow up · Venus Polymers","Modified: 30 Nov 2026","pr High","High","age","Created 30 Nov 2026","3 d old","08 Dec 2026","Akshay","Akshay","#A855F7","A"],
[1,670,"TSK-1926","TSK-1926","Assign an owner · Ciro Pharma Pvt Ltd","Modified: 06 Dec 2026","pr Low","Low","age","Created 06 Dec 2026","-3 d old","08 Dec 2026","Dhiraj","Dhiraj","#E0574F","D"],
[1,694,"TSK-1927","TSK-1927","Follow up · Guntur Spices & Foods","Modified: 01 Dec 2026","pr Medium","Medium","age","Created 01 Dec 2026","2 d old","08 Dec 2026","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK"],
[1,718,"TSK-1928","TSK-1928","Follow up · Hubli Textile Processors","Modified: 02 Dec 2026","pr High","High","age","Created 02 Dec 2026","1 d old","09 Dec 2026","Ravi Teja","Ravi Teja","#B45309","RT"],
[1,742,"TSK-1904","TSK-1904","Khadyam Tiffins – collect KYC documents","Modified: 20 Nov 2026","pr Low","Low","age old","Created 16 Oct 2026","48 d old","10 Dec 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[1,766,"TSK-1929","TSK-1929","Follow up · Utkal Dairy Cooperative","Modified: 08 Dec 2026","pr Low","Low","age","Created 08 Dec 2026","-5 d old","10 Dec 2026","Bijay Nayak","Bijay Nayak","#0E7490","BN"],
[1,790,"TSK-1879","TSK-1879","Vendor KYC – Shree Gas Equipments","Modified: 25 Nov 2026","pr Low","Low","age","Created 25 Nov 2026","8 d old","12 Dec 2026","Swapnil Rawal","Swapnil Rawal","#2563EB","SR"],
[1,814,"TSK-1840","TSK-1840","Renew PESO licence documents","Modified: 28 Nov 2026","pr High","High","age old","Created 02 Nov 2026","31 d old","15 Dec 2026","Swapnil Rawal","Swapnil Rawal","#2563EB","SR"],
[1,838,"TSK-1930","TSK-1930","Follow up · SAPL Industries","Modified: 15 Nov 2026","pr Medium","Medium","age","Created 15 Nov 2026","18 d old","15 Dec 2026","Dhiraj","Dhiraj","#E0574F","D"]
]
const __tpl6 = [
(ui, __r) => (ui.visible("task-filters-" + __r[1]) && (
											<div key={__r[1]}
												className={ui.className("task-filters-" + __r[1], "tc")}
												data-t={__r[2]}
												data-native-key={"task-filters-" + __r[1]}
												onClick={(event) => ui.activate("task-filters-" + __r[1], event)}
											>
												<button
													className={ui.className("task-filters-" + (__r[1] + 1), "qb")}
													data-rem={__r[3]}
													title={"Send reminder"}
													type={"button"}
													data-native-key={"task-filters-" + (__r[1] + 1)}
													onClick={(event) => ui.activate("task-filters-" + (__r[1] + 1), event)}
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
														data-native-key={"task-filters-" + (__r[1] + 2)}
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key={"task-filters-" + (__r[1] + 3)}
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-" + (__r[1] + 4), "tt")}
													data-native-key={"task-filters-" + (__r[1] + 4)}
												>
													{ui.text("task-filters-" + (__r[1] + 5), __r[4])}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 6), "mod")}
													data-native-key={"task-filters-" + (__r[1] + 6)}
												>
													{ui.text("task-filters-" + (__r[1] + 7), __r[5])}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 8), "mt")}
													data-native-key={"task-filters-" + (__r[1] + 8)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 9), __r[6])}
														data-native-key={"task-filters-" + (__r[1] + 9)}
													>
														{ui.text("task-filters-" + (__r[1] + 10), __r[7])}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 11), __r[8])}
														title={__r[9]}
														data-native-key={"task-filters-" + (__r[1] + 11)}
													>
														{ui.text("task-filters-" + (__r[1] + 12), __r[10])}
													</span>
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 13), "ft")}
													data-native-key={"task-filters-" + (__r[1] + 13)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 14), "due")}
														data-native-key={"task-filters-" + (__r[1] + 14)}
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
															data-native-key={"task-filters-" + (__r[1] + 15)}
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key={"task-filters-" + (__r[1] + 16)}
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (__r[1] + 17)}></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 18), __r[11])}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 19), "sp")}
														data-native-key={"task-filters-" + (__r[1] + 19)}
													></span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 20), "avs")}
														title={__r[12]}
														data-native-key={"task-filters-" + (__r[1] + 20)}
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key={"task-filters-" + (__r[1] + 21)}
														>
															<span
																className={ui.className("task-filters-" + (__r[1] + 22), "avt")}
																title={__r[13]}
																style={{
																	background: __r[14],
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key={"task-filters-" + (__r[1] + 22)}
															>
																{ui.text("task-filters-" + (__r[1] + 23), __r[15])}
															</span>
														</span>
													</span>
												</div>
											</div>
										)),
(ui, __r) => (ui.visible("task-filters-" + __r[1]) && (
											<div key={__r[1]}
												className={ui.className("task-filters-" + __r[1], "tc")}
												data-t={__r[2]}
												data-native-key={"task-filters-" + __r[1]}
												onClick={(event) => ui.activate("task-filters-" + __r[1], event)}
											>
												<button
													className={ui.className("task-filters-" + (__r[1] + 1), "qb")}
													data-rem={__r[3]}
													title={"Send reminder"}
													type={"button"}
													data-native-key={"task-filters-" + (__r[1] + 1)}
													onClick={(event) => ui.activate("task-filters-" + (__r[1] + 1), event)}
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
														data-native-key={"task-filters-" + (__r[1] + 2)}
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key={"task-filters-" + (__r[1] + 3)}
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-" + (__r[1] + 4), "tt")}
													data-native-key={"task-filters-" + (__r[1] + 4)}
												>
													{ui.text(
														"task-filters-" + (__r[1] + 5),
														__r[4],
													)}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 6), "mod")}
													data-native-key={"task-filters-" + (__r[1] + 6)}
												>
													{ui.text("task-filters-" + (__r[1] + 7), __r[5])}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 8), "mt")}
													data-native-key={"task-filters-" + (__r[1] + 8)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 9), __r[6])}
														data-native-key={"task-filters-" + (__r[1] + 9)}
													>
														{ui.text("task-filters-" + (__r[1] + 10), __r[7])}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 11), "age")}
														title={__r[8]}
														data-native-key={"task-filters-" + (__r[1] + 11)}
													>
														{ui.text("task-filters-" + (__r[1] + 12), __r[9])}
													</span>
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 13), "ft")}
													data-native-key={"task-filters-" + (__r[1] + 13)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 14), "due")}
														data-native-key={"task-filters-" + (__r[1] + 14)}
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
															data-native-key={"task-filters-" + (__r[1] + 15)}
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key={"task-filters-" + (__r[1] + 16)}
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (__r[1] + 17)}></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 18), __r[10])}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 19), "sp")}
														data-native-key={"task-filters-" + (__r[1] + 19)}
													></span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 20), "avs")}
														title={__r[11]}
														data-native-key={"task-filters-" + (__r[1] + 20)}
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key={"task-filters-" + (__r[1] + 21)}
														>
															<span
																className={ui.className("task-filters-" + (__r[1] + 22), "avt")}
																title={__r[12]}
																style={{
																	background: __r[13],
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key={"task-filters-" + (__r[1] + 22)}
															>
																{ui.text("task-filters-" + (__r[1] + 23), __r[14])}
															</span>
														</span>
													</span>
												</div>
											</div>
										))
]
const __rows6 = [
[0,868,"TSK-1910","TSK-1910","Follow up · Kakatiya Foods","Modified: 03 Dec 2026","pr High","High","age","Created 03 Dec 2026","0 d old","03 Dec 2026","Ravi Kumar","Ravi Kumar","#0F766E","RK"],
[0,892,"TSK-1911","TSK-1911","Follow up · SLMI Infra Projects Pvt Ltd","Modified: 30 Nov 2026","pr High","High","age","Created 30 Nov 2026","3 d old","03 Dec 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[0,916,"TSK-1912","TSK-1912","Follow up · Paradip Agro Chemicals Pvt Ltd","Modified: 30 Nov 2026","pr Medium","Medium","age","Created 30 Nov 2026","3 d old","03 Dec 2026","Bijay Nayak","Bijay Nayak","#0E7490","BN"],
[0,940,"TSK-1797","TSK-1797","Maryadha Ramana – cylinder bank sizing","Modified: 30 Nov 2026","pr Medium","Medium","age old","Created 24 Sep 2026","70 d old","04 Dec 2026","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK"],
[0,964,"TSK-1913","TSK-1913","Follow up · K2 Infragen Ltd","Modified: 02 Dec 2026","pr High","High","age","Created 02 Dec 2026","1 d old","04 Dec 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[0,988,"TSK-1914","TSK-1914","Follow up · Deccan Pharma canteen","Modified: 01 Dec 2026","pr Medium","Medium","age","Created 01 Dec 2026","2 d old","04 Dec 2026","Ravi Kumar","Ravi Kumar","#0F766E","RK"],
[1,1012,"TSK-1932","TSK-1932","Sunrise Hospitals – central kitchen – close the rate contract","Modified: 01 Dec 2026","pr High","High","Created 01 Dec 2026","2 d old","04 Dec 2026","Akshay","Akshay","#A855F7","A"],
[1,1036,"TSK-1936","TSK-1936","Medchal Pharma Labs Pvt Ltd – follow up on the TEaaS proposal","Modified: 27 Nov 2026","pr High","High","Created 27 Nov 2026","6 d old","04 Dec 2026","Akshay","Akshay","#A855F7","A"],
[0,1060,"TSK-1884","TSK-1884","Prepare LPG conversion proposal – Deccan Alloys","Modified: 03 Dec 2026","pr High","High","age","Created 03 Dec 2026","0 d old","05 Dec 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[1,1084,"TSK-1915","TSK-1915","Assign an owner · Raghava Constructions (India) Pvt Ltd","Modified: 03 Dec 2026","pr Low","Low","Created 03 Dec 2026","0 d old","05 Dec 2026","Dhiraj","Dhiraj","#E0574F","D"],
[0,1108,"TSK-1916","TSK-1916","Follow up · Hotel Minerva Grand","Modified: 02 Dec 2026","pr Medium","Medium","age","Created 02 Dec 2026","1 d old","05 Dec 2026","Akshay","Akshay","#A855F7","A"],
[0,1132,"TSK-1917","TSK-1917","Follow up · City Care Clinic","Modified: 03 Dec 2026","pr Medium","Medium","age","Created 03 Dec 2026","0 d old","05 Dec 2026","Ravi Kumar","Ravi Kumar","#0F766E","RK"],
[0,1156,"TSK-1918","TSK-1918","Follow up · Jharsuguda Alu Products Pvt Ltd","Modified: 28 Nov 2026","pr High","High","age","Created 28 Nov 2026","5 d old","05 Dec 2026","Bijay Nayak","Bijay Nayak","#0E7490","BN"],
[0,1180,"TSK-1919","TSK-1919","Follow up · Peenya Forge Works","Modified: 03 Dec 2026","pr High","High","age","Created 03 Dec 2026","0 d old","05 Dec 2026","Ravi Teja","Ravi Teja","#B45309","RT"],
[1,1204,"TSK-1931","TSK-1931","Annapurna Caterers – send the revised price for 47.5 kg","Modified: 28 Nov 2026","pr Medium","Medium","Created 28 Nov 2026","5 d old","05 Dec 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[1,1228,"TSK-1939","TSK-1939","Nizam Biscuits Pvt Ltd – agree the ₹/1000 kcal tariff","Modified: 02 Dec 2026","pr High","High","Created 02 Dec 2026","1 d old","05 Dec 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[0,1252,"TSK-1858","TSK-1858","Hotel Minerva – 47.5 kg cylinder trial follow-up","Modified: 01 Dec 2026","pr Medium","Medium","age","Created 18 Nov 2026","15 d old","06 Dec 2026","Akshay","Akshay","#A855F7","A"],
[0,1276,"TSK-1920","TSK-1920","Follow up · Sri Venkateswara Industries","Modified: 03 Dec 2026","pr Medium","Medium","age","Created 03 Dec 2026","0 d old","06 Dec 2026","Anil","Anil","#C2410C","A"],
[0,1300,"TSK-1921","TSK-1921","Assign an owner · Vintage Coffee and Beverages Ltd","Modified: 03 Dec 2026","pr Low","Low","age","Created 03 Dec 2026","0 d old","06 Dec 2026","Dhiraj","Dhiraj","#E0574F","D"],
[0,1324,"TSK-1922","TSK-1922","Follow up · Vizag Hot Mix Infra Pvt Ltd","Modified: 03 Dec 2026","pr High","High","age","Created 03 Dec 2026","0 d old","06 Dec 2026","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK"],
[1,1348,"TSK-1934","TSK-1934","Sri Lakshmi Dairy Products Pvt Ltd – share the site-survey report","Modified: 30 Nov 2026","pr High","High","Created 30 Nov 2026","3 d old","06 Dec 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[1,1372,"TSK-1938","TSK-1938","Krishna Galvanisers – first call with the plant manager","Modified: 02 Dec 2026","pr Medium","Medium","Created 02 Dec 2026","1 d old","07 Dec 2026","Bijay Nayak","Bijay Nayak","#0E7490","BN"],
[1,1396,"TSK-1935","TSK-1935","Mahaveer Textile Processors – send TEaaS tariff options","Modified: 01 Dec 2026","pr Medium","Medium","Created 01 Dec 2026","2 d old","08 Dec 2026","Amit Patil","Amit Patil","#9D174D","AP"],
[1,1420,"TSK-1933","TSK-1933","Hyderabad Food Court Co. – site visit at the Hitec City food court","Modified: 02 Dec 2026","pr Medium","Medium","Created 02 Dec 2026","1 d old","09 Dec 2026","Naveen Kumar S","Naveen Kumar S","#6B5BD6","NK"]
]
const __tpl7 = [
(ui, __r) => (ui.visible("task-filters-" + __r[1]) && (
											<div key={__r[1]}
												className={ui.className("task-filters-" + __r[1], "tc")}
												data-t={__r[2]}
												data-native-key={"task-filters-" + __r[1]}
												onClick={(event) => ui.activate("task-filters-" + __r[1], event)}
											>
												<div
													className={ui.className("task-filters-" + (__r[1] + 1), "tt strike")}
													data-native-key={"task-filters-" + (__r[1] + 1)}
												>
													{ui.text("task-filters-" + (__r[1] + 2), __r[3])}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 3), "mod")}
													data-native-key={"task-filters-" + (__r[1] + 3)}
												>
													{ui.text("task-filters-" + (__r[1] + 4), __r[4])}
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 5), "mt")}
													data-native-key={"task-filters-" + (__r[1] + 5)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 6), __r[5])}
														data-native-key={"task-filters-" + (__r[1] + 6)}
													>
														{ui.text("task-filters-" + (__r[1] + 7), __r[6])}
													</span>
												</div>
												<div
													className={ui.className("task-filters-" + (__r[1] + 8), "ft")}
													data-native-key={"task-filters-" + (__r[1] + 8)}
												>
													<span
														className={ui.className("task-filters-" + (__r[1] + 9), "due")}
														data-native-key={"task-filters-" + (__r[1] + 9)}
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
															data-native-key={"task-filters-" + (__r[1] + 10)}
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key={"task-filters-" + (__r[1] + 11)}
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (__r[1] + 12)}></path>
														</svg>
														{ui.text("task-filters-" + (__r[1] + 13), __r[7])}
													</span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 14), "sp")}
														data-native-key={"task-filters-" + (__r[1] + 14)}
													></span>
													<span
														className={ui.className("task-filters-" + (__r[1] + 15), "avs")}
														title={__r[8]}
														data-native-key={"task-filters-" + (__r[1] + 15)}
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key={"task-filters-" + (__r[1] + 16)}
														>
															<span
																className={ui.className("task-filters-" + (__r[1] + 17), "avt")}
																title={__r[9]}
																style={{
																	background: __r[10],
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key={"task-filters-" + (__r[1] + 17)}
															>
																{ui.text("task-filters-" + (__r[1] + 18), __r[11])}
															</span>
														</span>
													</span>
												</div>
											</div>
										))
]
const __rows7 = [
[0,1536,"TSK-1571","Nilachal Bakery","Modified: 16 Oct 2026","pr Low","Low","05 May 2026","Dhiraj","Dhiraj","#E0574F","D"],
[0,1555,"TSK-1580","Sheela Foam Limited","Modified: 16 Oct 2026","pr Medium","Medium","14 May 2026","Dhiraj","Dhiraj","#E0574F","D"],
[0,1574,"TSK-1640","Call SAPL Industries on 25 June","Modified: 16 Oct 2026","pr Medium","Medium","25 Jun 2026","Dhiraj","Dhiraj","#E0574F","D"],
[0,1593,"TSK-1755","Karachi Bakery","Modified: 24 Sep 2026","pr Low","Low","01 Sep 2026","Sneha Verma","Sneha Verma","#3B82F6","SV"],
[0,1612,"TSK-1849","Venus Polymers – energy audit data","Modified: 30 Nov 2026","pr High","High","30 Nov 2026","Akshay","Akshay","#A855F7","A"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TaskFiltersScreen({ ui, shell = false }) {
	if (shell) return <TaskFiltersContent ui={ui} />;
	return (
		<div className="native-document native-shared" data-native-screen="task-filters">
			<aside className={ui.className("task-filters-1", "side")} data-native-key="task-filters-1">
				{ui.text("task-filters-2", "\n  ")}
				<div className={ui.className("task-filters-3", "brand")} data-native-key="task-filters-3">
					<img
						className={ui.className("task-filters-4", "v11lock")}
						alt={"Clear Energy · Grid"}
						src={"/assets/89cf749235ef1a9bbc.png"}
						data-native-key="task-filters-4"
					/>
				</div>
				{ui.text("task-filters-5", "\n  ")}
				<nav
					className={ui.className("task-filters-6", "nav")}
					id={"nav"}
					aria-label={"Grid menu"}
					data-native-key="task-filters-6"
				>
					<a
						href={"#"}
						data-v4={"today"}
						data-r={"today"}
						title={"Opens the Today tab"}
						data-native-key="task-filters-7"
						onClick={(event) => ui.activate("task-filters-7", event)}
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
							data-native-key="task-filters-8"
						>
							<circle cx={"12"} cy={"12"} r={"10"} data-native-key="task-filters-9"></circle>
							<path d={"M12 6v6l4 2"} data-native-key="task-filters-10"></path>
						</svg>
						{ui.text("task-filters-11", "Today")}
						<span className={ui.className("task-filters-12", "nw")} data-native-key="task-filters-12">
							{ui.text("task-filters-13", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"dashboard"}
						data-r={"dash"}
						title={"Opens the Dashboard tab"}
						data-native-key="task-filters-14"
						onClick={(event) => ui.activate("task-filters-14", event)}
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
							data-native-key="task-filters-15"
						>
							{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
						</svg>
						{ui.text("task-filters-20", "Dashboard")}
						<span className={ui.className("task-filters-21", "nw")} data-native-key="task-filters-21">
							{ui.text("task-filters-22", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"task-filters"}
						data-r={"tasks"}
						className={ui.className("task-filters-23", "on")}
						aria-current={"page"}
						title={"Opens the Tasks tab"}
						data-native-key="task-filters-23"
						onClick={(event) => ui.activate("task-filters-23", event)}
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
							data-native-key="task-filters-24"
						>
							<rect
								x={"3"}
								y={"3"}
								width={"18"}
								height={"18"}
								rx={"2"}
								data-native-key="task-filters-25"
							></rect>
							<path d={"M9 11l2 2 4-4"} data-native-key="task-filters-26"></path>
						</svg>
						{ui.text("task-filters-27", "Tasks")}
						<span
							className={ui.className("task-filters-28", "cnt")}
							data-v6cnt={"task-filters"}
							data-native-key="task-filters-28"
							onClick={(event) => ui.activate("task-filters-28", event)}
						>
							{ui.text("task-filters-29", "50")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leads"}
						data-r={""}
						title={"Opens the Leads tab"}
						data-native-key="task-filters-30"
						onClick={(event) => ui.activate("task-filters-30", event)}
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
							data-native-key="task-filters-31"
						>
							<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="task-filters-32"></path>
						</svg>
						{ui.text("task-filters-33", "Leads")}
						<span
							className={ui.className("task-filters-34", "cnt")}
							data-v6cnt={"leads"}
							data-native-key="task-filters-34"
							onClick={(event) => ui.activate("task-filters-34", event)}
						>
							{ui.text("task-filters-35", "26")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"vendors"}
						data-r={""}
						title={"Opens the Vendors tab"}
						data-native-key="task-filters-36"
						onClick={(event) => ui.activate("task-filters-36", event)}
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
							data-native-key="task-filters-37"
						>
							<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="task-filters-38"></path>
							<circle cx={"7"} cy={"17"} r={"2"} data-native-key="task-filters-39"></circle>
							<circle cx={"17"} cy={"17"} r={"2"} data-native-key="task-filters-40"></circle>
						</svg>
						{ui.text("task-filters-41", "Vendors")}
						<span
							className={ui.className("task-filters-42", "cnt")}
							data-v6cnt={"vendors"}
							data-native-key="task-filters-42"
							onClick={(event) => ui.activate("task-filters-42", event)}
						>
							{ui.text("task-filters-43", "8")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"inventory"}
						data-r={""}
						title={"Opens the Inventory tab"}
						data-native-key="task-filters-44"
						onClick={(event) => ui.activate("task-filters-44", event)}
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
							data-native-key="task-filters-45"
						>
							<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="task-filters-46"></path>
							<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="task-filters-47"></path>
						</svg>
						{ui.text("task-filters-48", "Inventory")}
						<span className={ui.className("task-filters-49", "nw")} data-native-key="task-filters-49">
							{ui.text("task-filters-50", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"people"}
						data-r={"people"}
						title={"Opens the People tab"}
						data-native-key="task-filters-51"
						onClick={(event) => ui.activate("task-filters-51", event)}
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
							data-native-key="task-filters-52"
						>
							<circle cx={"9"} cy={"7"} r={"4"} data-native-key="task-filters-53"></circle>
							<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="task-filters-54"></path>
						</svg>
						{ui.text("task-filters-55", "People")}
						<span className={ui.className("task-filters-56", "nw")} data-native-key="task-filters-56">
							{ui.text("task-filters-57", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leave-appeals"}
						data-r={"leave"}
						title={"Opens the Leave tab"}
						data-native-key="task-filters-58"
						onClick={(event) => ui.activate("task-filters-58", event)}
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
							data-native-key="task-filters-59"
						>
							<rect
								x={"3"}
								y={"5"}
								width={"18"}
								height={"16"}
								rx={"2"}
								data-native-key="task-filters-60"
							></rect>
							<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="task-filters-61"></path>
						</svg>
						{ui.text("task-filters-62", "Leave")}
						<span className={ui.className("task-filters-63", "nw")} data-native-key="task-filters-63">
							{ui.text("task-filters-64", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"field-activity"}
						data-r={""}
						title={"Opens the Field Activity tab"}
						data-native-key="task-filters-65"
						onClick={(event) => ui.activate("task-filters-65", event)}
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
							data-native-key="task-filters-66"
						>
							<circle cx={"12"} cy={"10"} r={"3"} data-native-key="task-filters-67"></circle>
							<path
								d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
								data-native-key="task-filters-68"
							></path>
						</svg>
						{ui.text("task-filters-69", "Field Activity")}
					</a>
					<a
						href={"#"}
						data-v4={"announcements"}
						data-r={"ann"}
						title={"Opens the Announcements tab"}
						data-native-key="task-filters-70"
						onClick={(event) => ui.activate("task-filters-70", event)}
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
							data-native-key="task-filters-71"
						>
							<path
								d={
									"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
								}
								data-native-key="task-filters-72"
							></path>
						</svg>
						{ui.text("task-filters-73", "Announcements")}
						<span className={ui.className("task-filters-74", "nw")} data-native-key="task-filters-74">
							{ui.text("task-filters-75", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reports"}
						data-r={""}
						title={"Opens the Reports tab"}
						data-native-key="task-filters-76"
						onClick={(event) => ui.activate("task-filters-76", event)}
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
							data-native-key="task-filters-77"
						>
							<path d={"M3 3v18h18"} data-native-key="task-filters-78"></path>
							<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="task-filters-79"></rect>
							<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="task-filters-80"></rect>
							<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="task-filters-81"></rect>
						</svg>
						{ui.text("task-filters-82", "Reports")}
					</a>
					<h6 data-native-key="task-filters-83">{ui.text("task-filters-84", "Admin")}</h6>
					<a
						href={"#"}
						data-v4={"priority"}
						data-r={""}
						title={"Opens the Priority parameters tab"}
						data-native-key="task-filters-85"
						onClick={(event) => ui.activate("task-filters-85", event)}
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
							data-native-key="task-filters-86"
						>
							<path
								d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
								data-native-key="task-filters-87"
							></path>
						</svg>
						{ui.text("task-filters-88", "Priority parameters")}
					</a>
					<a
						href={"#"}
						data-v4={"masters"}
						data-r={""}
						title={"Opens the Masters tab"}
						data-native-key="task-filters-89"
						onClick={(event) => ui.activate("task-filters-89", event)}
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
							data-native-key="task-filters-90"
						>
							<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="task-filters-91"></ellipse>
							<path
								d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
								data-native-key="task-filters-92"
							></path>
						</svg>
						{ui.text("task-filters-93", "Masters")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:roles"}
						data-r={"settings"}
						title={"Opens the Users & permissions tab"}
						data-native-key="task-filters-94"
						onClick={(event) => ui.activate("task-filters-94", event)}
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
							data-native-key="task-filters-95"
						>
							<path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="task-filters-96"></path>
							<path d={"M9 12l2 2 4-4"} data-native-key="task-filters-97"></path>
						</svg>
						{ui.text("task-filters-98", "Users & permissions")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:offices"}
						data-r={"settings"}
						title={"Opens the Offices tab"}
						data-native-key="task-filters-99"
						onClick={(event) => ui.activate("task-filters-99", event)}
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
							data-native-key="task-filters-100"
						>
							<path
								d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
								data-native-key="task-filters-101"
							></path>
						</svg>
						{ui.text("task-filters-102", "Offices")}
					</a>
					<a
						href={"#"}
						data-v4={"system-activity"}
						data-r={""}
						title={"Opens the System activity tab"}
						data-native-key="task-filters-103"
						onClick={(event) => ui.activate("task-filters-103", event)}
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
							data-native-key="task-filters-104"
						>
							<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="task-filters-105"></path>
						</svg>
						{ui.text("task-filters-106", "System activity")}
						<span className={ui.className("task-filters-107", "nw")} data-native-key="task-filters-107">
							{ui.text("task-filters-108", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:timings"}
						data-r={"settings"}
						title={"Opens the Reporting timings tab"}
						data-native-key="task-filters-109"
						onClick={(event) => ui.activate("task-filters-109", event)}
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
							data-native-key="task-filters-110"
						>
							<circle cx={"12"} cy={"13"} r={"8"} data-native-key="task-filters-111"></circle>
							<path d={"M12 9v4l2 2M10 2h4"} data-native-key="task-filters-112"></path>
						</svg>
						{ui.text("task-filters-113", "Reporting timings")}
						<span className={ui.className("task-filters-114", "nw")} data-native-key="task-filters-114">
							{ui.text("task-filters-115", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:general"}
						data-r={"settings"}
						title={"Opens the Settings tab"}
						data-native-key="task-filters-116"
						onClick={(event) => ui.activate("task-filters-116", event)}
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
							data-native-key="task-filters-117"
						>
							<circle cx={"12"} cy={"12"} r={"3"} data-native-key="task-filters-118"></circle>
							<path
								d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
								data-native-key="task-filters-119"
							></path>
						</svg>
						{ui.text("task-filters-120", "Settings")}
					</a>
					<a
						href={"#"}
						data-v4={"task-filters:trash"}
						data-r={"tasks"}
						title={"Opens the Trash tab"}
						data-native-key="task-filters-121"
						onClick={(event) => ui.activate("task-filters-121", event)}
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
							data-native-key="task-filters-122"
						>
							<path
								d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
								data-native-key="task-filters-123"
							></path>
						</svg>
						{ui.text("task-filters-124", "Trash")}
						<span className={ui.className("task-filters-125", "nw")} data-native-key="task-filters-125">
							{ui.text("task-filters-126", "new")}
						</span>
					</a>
				</nav>
				{ui.text("task-filters-127", "\n  ")}
				<div
					className={ui.className("task-filters-128", "side-foot")}
					id={"sfoot"}
					role={"button"}
					tabIndex={"0"}
					title={"Account · profile, help, sign out"}
					data-native-key="task-filters-128"
					onClick={(event) => ui.account(event)}
				>
					<div
						className={ui.className("task-filters-129", "av")}
						style={{
							background: "#C8183A",
							color: "#fff",
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							fontWeight: "700",
						}}
						data-native-key="task-filters-129"
					>
						{ui.identity("initials")}
					</div>
					<div data-native-key="task-filters-131">
						<div className={ui.className("task-filters-132", "ws-name")} data-native-key="task-filters-132">
							{ui.identity("name")}
						</div>
						<div className={ui.className("task-filters-134", "ws-meta")} data-native-key="task-filters-134">
							{ui.identity("meta")}
						</div>
					</div>
				</div>
				{ui.text("task-filters-136", "\n")}
			</aside>
			{ui.text("task-filters-137", "\n")}
			<div className={ui.className("task-filters-138", "main")} data-native-key="task-filters-138">
				{ui.text("task-filters-139", "\n  ")}
				<header className={ui.className("task-filters-140", "top")} data-native-key="task-filters-140">
					{ui.text("task-filters-141", "\n    ")}
					<div
						className={ui.className("task-filters-142", "crumb")}
						id={"crumb"}
						data-native-key="task-filters-142"
					>
						{ui.text("task-filters-143", "Workspace › ")}
						<b data-native-key="task-filters-144">{ui.text("task-filters-145", "Tasks")}</b>
					</div>
					{ui.text("task-filters-146", "\n    ")}
					<div
						className={ui.className("task-filters-147", "gsearch")}
						role={"button"}
						tabIndex={"0"}
						title={"Search · ⌘K"}
						data-native-key="task-filters-147"
						onClick={(event) => ui.activate("task-filters-147", event)}
					>
						<svg
							width={"14"}
							height={"14"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"currentColor"}
							strokeWidth={"2"}
							data-native-key="task-filters-148"
						>
							<circle cx={"11"} cy={"11"} r={"7"} data-native-key="task-filters-149"></circle>
							<path d={"m20 20-3.5-3.5"} data-native-key="task-filters-150"></path>
						</svg>
						{ui.text("task-filters-151", "Search tasks, leads, people…")}
					</div>
					{ui.text("task-filters-152", "\n    ")}
					{ui.text("task-filters-153", "\n    ")}
					<div
						className={ui.className("task-filters-154", "me")}
						id={"me"}
						role={"button"}
						tabIndex={"0"}
						title={"Account · profile, help, sign out"}
						data-native-key="task-filters-154"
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
							data-native-key="task-filters-155"
						>
							<path
								d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
								data-native-key="task-filters-156"
							></path>
						</svg>
						<span
							className={ui.className("task-filters-157", "avt")}
							title={"Rajender Reddy"}
							style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
							data-native-key="task-filters-157"
						>
							{ui.identity("initials")}
						</span>
						<div data-native-key="task-filters-159">
							<b data-native-key="task-filters-160">{ui.identity("name")}</b>
							<small data-native-key="task-filters-162">{ui.identity("role")}</small>
						</div>
					</div>
					{ui.text("task-filters-164", "\n  ")}
				</header>
				{ui.text("task-filters-165", "\n  ")}
				<TaskFiltersContent ui={ui} />
				{ui.text("task-filters-1631", "\n")}
			</div>
			{ui.text("task-filters-1632", "\n")}
			<div
				className={ui.className("task-filters-1633", "toast")}
				id={"toast"}
				data-native-key="task-filters-1633"
			></div>
			{ui.text("task-filters-1634", "\n\n\n\n")}
		</div>
	);
}
function TaskFiltersContent({ ui }) {
	return (
				<div
					className={ui.className("task-filters-166", "wrap")}
					id={"view"}
					data-native-key="task-filters-166"
				>
					<button
						className={ui.className("task-filters-167", "back")}
						id={"tback"}
						type={"button"}
						data-native-key="task-filters-167"
						onClick={(event) => ui.activate("task-filters-167", event)}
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
							data-native-key="task-filters-168"
						>
							<path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="task-filters-169"></path>
						</svg>
						{ui.text("task-filters-170", " Back to Today")}
					</button>
					<div className={ui.className("task-filters-171", "vt")} data-native-key="task-filters-171">
						<button
							data-v={"board"}
							className={ui.className("task-filters-172", "on")}
							type={"button"}
							data-native-key="task-filters-172"
							onClick={(event) => ui.activate("task-filters-172", event)}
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
								data-native-key="task-filters-173"
							>
								<rect
									x={"3"}
									y={"4"}
									width={"5"}
									height={"16"}
									rx={"1"}
									data-native-key="task-filters-174"
								></rect>
								<rect
									x={"10"}
									y={"4"}
									width={"5"}
									height={"11"}
									rx={"1"}
									data-native-key="task-filters-175"
								></rect>
								<rect
									x={"17"}
									y={"4"}
									width={"4"}
									height={"7"}
									rx={"1"}
									data-native-key="task-filters-176"
								></rect>
							</svg>
							{ui.text("task-filters-177", "Board")}
						</button>
						<button
							data-v={"list"}
							type={"button"}
							data-native-key="task-filters-178"
							onClick={(event) => ui.activate("task-filters-178", event)}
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
								data-native-key="task-filters-179"
							>
								<path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="task-filters-180"></path>
							</svg>
							{ui.text("task-filters-181", "List")}
						</button>
						<button
							data-v={"cal"}
							type={"button"}
							data-native-key="task-filters-182"
							onClick={(event) => ui.activate("task-filters-182", event)}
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
								data-native-key="task-filters-183"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="task-filters-184"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-185"></path>
							</svg>
							{ui.text("task-filters-186", "Calendar")}
						</button>
						<button
							data-v={"tl"}
							type={"button"}
							data-native-key="task-filters-187"
							onClick={(event) => ui.activate("task-filters-187", event)}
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
								data-native-key="task-filters-188"
							>
								<path d={"M4 20V10M10 20V4M16 20v-7M22 20H2"} data-native-key="task-filters-189"></path>
							</svg>
							{ui.text("task-filters-190", "Timeline")}
						</button>
						<div className={ui.className("task-filters-191", "r")} data-native-key="task-filters-191">
							<button
								className={ui.className("task-filters-192", "btn ghost")}
								id={"ttrash"}
								type={"button"}
								data-native-key="task-filters-192"
								onClick={(event) => ui.activate("task-filters-192", event)}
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
									data-native-key="task-filters-193"
								>
									<path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="task-filters-194"></path>
								</svg>
								{ui.text("task-filters-195", "Trash · 1")}
							</button>
							<button
								className={ui.className("task-filters-196", "btn pri")}
								id={"tnew"}
								type={"button"}
								data-native-key="task-filters-196"
								onClick={(event) => ui.activate("task-filters-196", event)}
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
									data-native-key="task-filters-197"
								>
									<path d={"M12 5v14M5 12h14"} data-native-key="task-filters-198"></path>
								</svg>
								{ui.text("task-filters-199", "New task")}
							</button>
						</div>
					</div>
					<div className={ui.className("task-filters-200", "fbar")} data-native-key="task-filters-200">
						<div className={ui.className("task-filters-201", "fl")} data-native-key="task-filters-201">
							<label data-native-key="task-filters-202">{ui.text("task-filters-203", "Search")}</label>
							<label
								className={ui.className("task-filters-204", "pill")}
								style={{ padding: "6px 12px" }}
								data-native-key="task-filters-204"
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
									data-native-key="task-filters-205"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="task-filters-206"></circle>
									<path d={"m20 20-3.5-3.5"} data-native-key="task-filters-207"></path>
								</svg>
								<input
									id={"tq"}
									placeholder={"Task or customer"}
									style={{ width: "150px" }}
									data-native-key="task-filters-208"
									value={ui.value("task-filters-208", "")}
									onChange={(event) => ui.change("task-filters-208", event.target.value, event)}
								/>
							</label>
						</div>
						<div className={ui.className("task-filters-209", "fl")} data-native-key="task-filters-209">
							<label data-native-key="task-filters-210">{ui.text("task-filters-211", "Date")}</label>
							<div className={ui.className("task-filters-212", "grp")} data-native-key="task-filters-212">
								<select
									className={ui.className("task-filters-213", "sel")}
									id={"tfield"}
									data-native-key="task-filters-213"
									value={ui.value("task-filters-213", "due")}
									onChange={(event) => ui.change("task-filters-213", event.target.value, event)}
								>
									<option data-native-key="task-filters-214">
										{ui.text("task-filters-215", "Due date")}
									</option>
									<option data-native-key="task-filters-216">
										{ui.text("task-filters-217", "Created date")}
									</option>
									<option data-native-key="task-filters-218">
										{ui.text("task-filters-219", "Last modified")}
									</option>
								</select>
								<select
									className={ui.className("task-filters-220", "sel")}
									id={"tdate"}
									data-native-key="task-filters-220"
									value={ui.value("task-filters-220", "any")}
									onChange={(event) => ui.change("task-filters-220", event.target.value, event)}
								>
									<option data-native-key="task-filters-221">
										{ui.text("task-filters-222", "Any time")}
									</option>
									<option data-native-key="task-filters-223">{ui.text("task-filters-224", "Overdue")}</option>
									{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
								</select>
							</div>
						</div>
						<div className={ui.className("task-filters-235", "fl")} data-native-key="task-filters-235">
							<label title={"Days since the task was created"} data-native-key="task-filters-236">
								{ui.text("task-filters-237", "Age · days open")}
							</label>
							<select
								className={ui.className("task-filters-238", "sel")}
								id={"tage"}
								data-native-key="task-filters-238"
								value={ui.value("task-filters-238", "any")}
								onChange={(event) => ui.change("task-filters-238", event.target.value, event)}
							>
								<option data-native-key="task-filters-239">{ui.text("task-filters-240", "Any age")}</option>
								{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
							</select>
						</div>
						<div className={ui.className("task-filters-249", "fl")} data-native-key="task-filters-249">
							<label data-native-key="task-filters-250">{ui.text("task-filters-251", "Member name")}</label>
							<div className={ui.className("task-filters-252", "mdd")} data-native-key="task-filters-252">
								<button
									className={ui.className("task-filters-253", "mbtn")}
									id={"tmem"}
									type={"button"}
									data-native-key="task-filters-253"
									onClick={(event) => ui.activate("task-filters-253", event)}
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
										data-native-key="task-filters-254"
									>
										<circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="task-filters-255"></circle>
										<path
											d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
											data-native-key="task-filters-256"
										></path>
									</svg>
									{ui.text("task-filters-257", "All members")}
									<svg
										width={"13"}
										height={"13"}
										viewBox={"0 0 24 24"}
										fill={"none"}
										stroke={"currentColor"}
										strokeWidth={"1.8"}
										strokeLinecap={"round"}
										strokeLinejoin={"round"}
										data-native-key="task-filters-258"
									>
										<path d={"m6 9 6 6 6-6"} data-native-key="task-filters-259"></path>
									</svg>
								</button>
							</div>
						</div>
						<div className={ui.className("task-filters-260", "fl")} data-native-key="task-filters-260">
							<label data-native-key="task-filters-261">{ui.text("task-filters-262", "Priority")}</label>
							<div className={ui.className("task-filters-263", "grp")} data-native-key="task-filters-263">
								{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
							</div>
						</div>
					</div>
					<div id={"tres"} data-native-key="task-filters-276">
						<div className={ui.className("task-filters-277", "afl")} data-native-key="task-filters-277">
							<span data-native-key="task-filters-278">
								{ui.text("task-filters-279", "Showing ")}
								<b style={{ color: "var(--ink)" }} data-native-key="task-filters-280">
									{ui.text("task-filters-281", "55")}
								</b>
								{ui.text("task-filters-282", " of 55 tasks")}
							</span>
						</div>
						{ui.taskTrashOpen ? ui.renderTaskTrash() : (
						<div className={ui.className("task-filters-283", "board")} data-native-key="task-filters-283">
							<div className={ui.className("task-filters-284", "colm")} data-native-key="task-filters-284">
								{ui.boardColumn(
									"task-filters-284",
									"To-Do23",
									<>
										<h4
											data-native-key="task-filters-285"
											onClick={(event) => ui.fold("task-filters-285", event)}
										>
											<i style={{ background: "#6E7470" }} data-native-key="task-filters-286"></i>
											{ui.text("task-filters-287", "To-Do")}
											<small data-native-key="task-filters-288">{ui.text("task-filters-289", "23")}</small>
										</h4>
										{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
										{ui.visible("task-filters-466") && (
											<div
												className={ui.className("task-filters-466", "tc")}
												data-t={"TSK-1866"}
												data-native-key="task-filters-466"
												onClick={(event) => ui.activate("task-filters-466", event)}
											>
												<button
													className={ui.className("task-filters-467", "qb")}
													data-rem={"TSK-1866"}
													title={"Send reminder"}
													type={"button"}
													data-native-key="task-filters-467"
													onClick={(event) => ui.activate("task-filters-467", event)}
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
														data-native-key="task-filters-468"
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key="task-filters-469"
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-470", "tt")}
													data-native-key="task-filters-470"
												>
													{ui.text("task-filters-471", "Site survey – Bharat Polymers, Jeedimetla")}
												</div>
												<div
													className={ui.className("task-filters-472", "mod")}
													data-native-key="task-filters-472"
												>
													{ui.text("task-filters-473", "Modified: 02 Dec 2026")}
												</div>
												<div
													className={ui.className("task-filters-474", "mt")}
													data-native-key="task-filters-474"
												>
													<span
														className={ui.className("task-filters-475", "pr High")}
														data-native-key="task-filters-475"
													>
														{ui.text("task-filters-476", "High")}
													</span>
													<span
														className={ui.className("task-filters-477", "age")}
														title={"Created 20 Nov 2026"}
														data-native-key="task-filters-477"
													>
														{ui.text("task-filters-478", "13 d old")}
													</span>
												</div>
												<div
													className={ui.className("task-filters-479", "ft")}
													data-native-key="task-filters-479"
												>
													<span
														className={ui.className("task-filters-480", "due")}
														data-native-key="task-filters-480"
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
															data-native-key="task-filters-481"
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key="task-filters-482"
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-483"></path>
														</svg>
														{ui.text("task-filters-484", "03 Dec 2026")}
													</span>
													<span
														className={ui.className("task-filters-485", "sp")}
														data-native-key="task-filters-485"
													></span>
													<span
														className={ui.className("task-filters-486", "icc")}
														title={"Comments"}
														data-native-key="task-filters-486"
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
															data-native-key="task-filters-487"
														>
															<path
																d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
																data-native-key="task-filters-488"
															></path>
														</svg>
														{ui.text("task-filters-489", "1")}
													</span>
													<span
														className={ui.className("task-filters-490", "avs")}
														title={"Ravi Kumar"}
														data-native-key="task-filters-490"
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key="task-filters-491"
														>
															<span
																className={ui.className("task-filters-492", "avt")}
																title={"Ravi Kumar"}
																style={{
																	background: "#0F766E",
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key="task-filters-492"
															>
																{ui.text("task-filters-493", "RK")}
															</span>
														</span>
													</span>
												</div>
											</div>
										)}
										{ui.visible("task-filters-494") && (
											<div
												className={ui.className("task-filters-494", "tc")}
												data-t={"TSK-1937"}
												data-native-key="task-filters-494"
												onClick={(event) => ui.activate("task-filters-494", event)}
											>
												<button
													className={ui.className("task-filters-495", "qb")}
													data-rem={"TSK-1937"}
													title={"Send reminder"}
													type={"button"}
													data-native-key="task-filters-495"
													onClick={(event) => ui.activate("task-filters-495", event)}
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
														data-native-key="task-filters-496"
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key="task-filters-497"
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-498", "tt")}
													data-native-key="task-filters-498"
												>
													{ui.text(
														"task-filters-499",
														"Godavari Rice Industries – call back after the harvest week",
													)}
												</div>
												<div
													className={ui.className("task-filters-500", "mod")}
													data-native-key="task-filters-500"
												>
													{ui.text("task-filters-501", "Modified: 29 Nov 2026")}
												</div>
												<div
													className={ui.className("task-filters-502", "mt")}
													data-native-key="task-filters-502"
												>
													<span
														className={ui.className("task-filters-503", "pr Medium")}
														data-native-key="task-filters-503"
													>
														{ui.text("task-filters-504", "Medium")}
													</span>
													<span
														className={ui.className("task-filters-505", "age")}
														title={"Created 29 Nov 2026"}
														data-native-key="task-filters-505"
													>
														{ui.text("task-filters-506", "4 d old")}
													</span>
												</div>
												<div
													className={ui.className("task-filters-507", "ft")}
													data-native-key="task-filters-507"
												>
													<span
														className={ui.className("task-filters-508", "due")}
														data-native-key="task-filters-508"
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
															data-native-key="task-filters-509"
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key="task-filters-510"
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-511"></path>
														</svg>
														{ui.text("task-filters-512", "03 Dec 2026")}
													</span>
													<span
														className={ui.className("task-filters-513", "sp")}
														data-native-key="task-filters-513"
													></span>
													<span
														className={ui.className("task-filters-514", "avs")}
														title={"Naveen Kumar S"}
														data-native-key="task-filters-514"
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key="task-filters-515"
														>
															<span
																className={ui.className("task-filters-516", "avt")}
																title={"Naveen Kumar S"}
																style={{
																	background: "#6B5BD6",
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key="task-filters-516"
															>
																{ui.text("task-filters-517", "NK")}
															</span>
														</span>
													</span>
												</div>
											</div>
										)}
										{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
									</>,
								)}
							</div>
							<div className={ui.className("task-filters-862", "colm")} data-native-key="task-filters-862">
								{ui.boardColumn(
									"task-filters-862",
									"This Week24",
									<>
										<h4
											data-native-key="task-filters-863"
											onClick={(event) => ui.fold("task-filters-863", event)}
										>
											<i style={{ background: "#C9A14A" }} data-native-key="task-filters-864"></i>
											{ui.text("task-filters-865", "This Week")}
											<small data-native-key="task-filters-866">{ui.text("task-filters-867", "24")}</small>
										</h4>
										{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
									</>,
								)}
							</div>
							<div className={ui.className("task-filters-1444", "colm")} data-native-key="task-filters-1444">
								{ui.boardColumn(
									"task-filters-1444",
									"In Progress3",
									<>
										<h4
											data-native-key="task-filters-1445"
											onClick={(event) => ui.fold("task-filters-1445", event)}
										>
											<i style={{ background: "#0F4A3A" }} data-native-key="task-filters-1446"></i>
											{ui.text("task-filters-1447", "In Progress")}
											<small data-native-key="task-filters-1448">{ui.text("task-filters-1449", "3")}</small>
										</h4>
										{ui.visible("task-filters-1450") && (
											<div
												className={ui.className("task-filters-1450", "tc")}
												data-t={"TSK-1851"}
												data-native-key="task-filters-1450"
												onClick={(event) => ui.activate("task-filters-1450", event)}
											>
												<button
													className={ui.className("task-filters-1451", "qb")}
													data-rem={"TSK-1851"}
													title={"Send reminder"}
													type={"button"}
													data-native-key="task-filters-1451"
													onClick={(event) => ui.activate("task-filters-1451", event)}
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
														data-native-key="task-filters-1452"
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key="task-filters-1453"
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-1454", "tt")}
													data-native-key="task-filters-1454"
												>
													{ui.text("task-filters-1455", "Annapurna Rice Mills – burner trial report")}
												</div>
												<div
													className={ui.className("task-filters-1456", "mod")}
													data-native-key="task-filters-1456"
												>
													{ui.text("task-filters-1457", "Modified: 01 Dec 2026")}
												</div>
												<div
													className={ui.className("task-filters-1458", "mt")}
													data-native-key="task-filters-1458"
												>
													<span
														className={ui.className("task-filters-1459", "pr Urgent")}
														data-native-key="task-filters-1459"
													>
														{ui.text("task-filters-1460", "Urgent")}
													</span>
													<span
														className={ui.className("task-filters-1461", "age")}
														title={"Created 10 Nov 2026"}
														data-native-key="task-filters-1461"
													>
														{ui.text("task-filters-1462", "23 d old")}
													</span>
												</div>
												<div
													className={ui.className("task-filters-1463", "ft")}
													data-native-key="task-filters-1463"
												>
													<span
														className={ui.className("task-filters-1464", "due over")}
														data-native-key="task-filters-1464"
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
															data-native-key="task-filters-1465"
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key="task-filters-1466"
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1467"></path>
														</svg>
														{ui.text("task-filters-1468", "02 Dec 2026")}
													</span>
													<span
														className={ui.className("task-filters-1469", "sp")}
														data-native-key="task-filters-1469"
													></span>
													<span
														className={ui.className("task-filters-1470", "icc")}
														title={"Comments"}
														data-native-key="task-filters-1470"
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
															data-native-key="task-filters-1471"
														>
															<path
																d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
																data-native-key="task-filters-1472"
															></path>
														</svg>
														{ui.text("task-filters-1473", "3")}
													</span>
													<span
														className={ui.className("task-filters-1474", "icc bl")}
														title={"Reminders sent"}
														data-native-key="task-filters-1474"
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
															data-native-key="task-filters-1475"
														>
															<path
																d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
																data-native-key="task-filters-1476"
															></path>
														</svg>
														{ui.text("task-filters-1477", "1")}
													</span>
													<span
														className={ui.className("task-filters-1478", "avs")}
														title={"Anil"}
														data-native-key="task-filters-1478"
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key="task-filters-1479"
														>
															<span
																className={ui.className("task-filters-1480", "avt")}
																title={"Anil"}
																style={{
																	background: "#C2410C",
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key="task-filters-1480"
															>
																{ui.text("task-filters-1481", "A")}
															</span>
														</span>
													</span>
												</div>
											</div>
										)}
										{ui.visible("task-filters-1482") && (
											<div
												className={ui.className("task-filters-1482", "tc")}
												data-t={"TSK-1887"}
												data-native-key="task-filters-1482"
												onClick={(event) => ui.activate("task-filters-1482", event)}
											>
												<button
													className={ui.className("task-filters-1483", "qb")}
													data-rem={"TSK-1887"}
													title={"Send reminder"}
													type={"button"}
													data-native-key="task-filters-1483"
													onClick={(event) => ui.activate("task-filters-1483", event)}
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
														data-native-key="task-filters-1484"
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key="task-filters-1485"
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-1486", "tt")}
													data-native-key="task-filters-1486"
												>
													{ui.text(
														"task-filters-1487",
														"Sri Venkateswara Industries – share site photos with design",
													)}
												</div>
												<div
													className={ui.className("task-filters-1488", "mod")}
													data-native-key="task-filters-1488"
												>
													{ui.text("task-filters-1489", "Modified: 03 Dec 2026")}
												</div>
												<div
													className={ui.className("task-filters-1490", "mt")}
													data-native-key="task-filters-1490"
												>
													<span
														className={ui.className("task-filters-1491", "pr Low")}
														data-native-key="task-filters-1491"
													>
														{ui.text("task-filters-1492", "Low")}
													</span>
													<span
														className={ui.className("task-filters-1493", "age")}
														title={"Created 03 Dec 2026"}
														data-native-key="task-filters-1493"
													>
														{ui.text("task-filters-1494", "0 d old")}
													</span>
												</div>
												<div
													className={ui.className("task-filters-1495", "ft")}
													data-native-key="task-filters-1495"
												>
													<span
														className={ui.className("task-filters-1496", "due")}
														data-native-key="task-filters-1496"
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
															data-native-key="task-filters-1497"
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key="task-filters-1498"
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1499"></path>
														</svg>
														{ui.text("task-filters-1500", "04 Dec 2026")}
													</span>
													<span
														className={ui.className("task-filters-1501", "sp")}
														data-native-key="task-filters-1501"
													></span>
													<span
														className={ui.className("task-filters-1502", "avs")}
														title={"Anil"}
														data-native-key="task-filters-1502"
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key="task-filters-1503"
														>
															<span
																className={ui.className("task-filters-1504", "avt")}
																title={"Anil"}
																style={{
																	background: "#C2410C",
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key="task-filters-1504"
															>
																{ui.text("task-filters-1505", "A")}
															</span>
														</span>
													</span>
												</div>
											</div>
										)}
										{ui.visible("task-filters-1506") && (
											<div
												className={ui.className("task-filters-1506", "tc")}
												data-t={"TSK-1702"}
												data-native-key="task-filters-1506"
												onClick={(event) => ui.activate("task-filters-1506", event)}
											>
												<button
													className={ui.className("task-filters-1507", "qb")}
													data-rem={"TSK-1702"}
													title={"Send reminder"}
													type={"button"}
													data-native-key="task-filters-1507"
													onClick={(event) => ui.activate("task-filters-1507", event)}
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
														data-native-key="task-filters-1508"
													>
														<path
															d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
															data-native-key="task-filters-1509"
														></path>
													</svg>
												</button>
												<div
													className={ui.className("task-filters-1510", "tt")}
													data-native-key="task-filters-1510"
												>
													{ui.text("task-filters-1511", "Krupa Tiffin Centre – manifold installation")}
												</div>
												<div
													className={ui.className("task-filters-1512", "mod")}
													data-native-key="task-filters-1512"
												>
													{ui.text("task-filters-1513", "Modified: 27 Nov 2026")}
												</div>
												<div
													className={ui.className("task-filters-1514", "mt")}
													data-native-key="task-filters-1514"
												>
													<span
														className={ui.className("task-filters-1515", "pr High")}
														data-native-key="task-filters-1515"
													>
														{ui.text("task-filters-1516", "High")}
													</span>
													<span
														className={ui.className("task-filters-1517", "age old")}
														title={"Created 27 Jun 2026"}
														data-native-key="task-filters-1517"
													>
														{ui.text("task-filters-1518", "159 d old")}
													</span>
												</div>
												<div
													className={ui.className("task-filters-1519", "ft")}
													data-native-key="task-filters-1519"
												>
													<span
														className={ui.className("task-filters-1520", "due")}
														data-native-key="task-filters-1520"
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
															data-native-key="task-filters-1521"
														>
															<rect
																x={"4"}
																y={"5"}
																width={"16"}
																height={"16"}
																rx={"2"}
																data-native-key="task-filters-1522"
															></rect>
															<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1523"></path>
														</svg>
														{ui.text("task-filters-1524", "08 Dec 2026")}
													</span>
													<span
														className={ui.className("task-filters-1525", "sp")}
														data-native-key="task-filters-1525"
													></span>
													<span
														className={ui.className("task-filters-1526", "avs")}
														title={"Naveen Kumar S"}
														data-native-key="task-filters-1526"
													>
														<span
															style={{
																display: "inline-flex",
																marginLeft: "0px",
																borderRadius: "50%",
																boxShadow: "0 0 0 2px #fff",
															}}
															data-native-key="task-filters-1527"
														>
															<span
																className={ui.className("task-filters-1528", "avt")}
																title={"Naveen Kumar S"}
																style={{
																	background: "#6B5BD6",
																	width: "22px",
																	height: "22px",
																	fontSize: "8px",
																}}
																data-native-key="task-filters-1528"
															>
																{ui.text("task-filters-1529", "NK")}
															</span>
														</span>
													</span>
												</div>
											</div>
										)}
									</>,
								)}
							</div>
							<div className={ui.className("task-filters-1530", "colm")} data-native-key="task-filters-1530">
								{ui.boardColumn(
									"task-filters-1530",
									"Done5",
									<>
										<h4
											data-native-key="task-filters-1531"
											onClick={(event) => ui.fold("task-filters-1531", event)}
										>
											<i style={{ background: "#2E7D4F" }} data-native-key="task-filters-1532"></i>
											{ui.text("task-filters-1533", "Done")}
											<small data-native-key="task-filters-1534">{ui.text("task-filters-1535", "5")}</small>
										</h4>
										{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
									</>,
								)}
							</div>
						</div>
						)}
					</div>
				</div>
	);
}
