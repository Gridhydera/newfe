
const __tpl0 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"system-activity-" + __r[1]}></rect>)
]
const __rows0 = [
[0,16,"3","3"],
[0,17,"14","3"],
[0,18,"3","14"],
[0,19,"14","14"]
]
const __tpl1 = [
(ui, __r) => (<div key={__r[1]}
									className={ui.className("system-activity-" + __r[1], __r[2])}
									data-k={__r[3]}
									data-native-key={"system-activity-" + __r[1]}
									onClick={(event) => ui.activate("system-activity-" + __r[1], event)}
								>
									<div
										className={ui.className("system-activity-" + (__r[1] + 1), "l")}
										data-native-key={"system-activity-" + (__r[1] + 1)}
									>
										{ui.text("system-activity-" + (__r[1] + 2), __r[4])}
									</div>
									<div
										className={ui.className("system-activity-" + (__r[1] + 3), "v")}
										data-native-key={"system-activity-" + (__r[1] + 3)}
									>
										{ui.text("system-activity-" + (__r[1] + 4), __r[5])}
									</div>
									<div
										className={ui.className("system-activity-" + (__r[1] + 5), "s")}
										data-native-key={"system-activity-" + (__r[1] + 5)}
									>
										{ui.text("system-activity-" + (__r[1] + 6), __r[6])}
									</div>
								</div>)
]
const __rows1 = [
[0,241,"kpi on","all","Total activities","51","8 people active"],
[0,248,"kpi","auth","Sign-ins & outs","15","1 failed"],
[0,255,"kpi","changes","Records changed","19","create · edit · delete"],
[0,262,"kpi","field","Field activity","10","check-ins & outs"],
[0,269,"kpi","export","Exports","3","reports & data"],
[0,276,"kpi","alerts","Needs a look","4","failed · deleted · settings"]
]
const __tpl2 = [
(ui, __r) => (<button key={__r[1]}
											className={ui.className("system-activity-" + __r[1], __r[2])}
											data-r={__r[3]}
											type={"button"}
											data-native-key={"system-activity-" + __r[1]}
											onClick={(event) => ui.activate("system-activity-" + __r[1], event)}
										>
											{ui.text("system-activity-" + (__r[1] + 1), __r[4])}
										</button>)
]
const __rows2 = [
[0,296,"chip on","All","All"],
[0,298,"chip","Member","Members"],
[0,300,"chip","Manager","Managers"],
[0,302,"chip","Admin","Admins"]
]
const __tpl3 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"system-activity-" + __r[1]}>
											{ui.text("system-activity-" + (__r[1] + 1), __r[2])}
										</option>)
]
const __rows3 = [
[0,309,"Everyone"],
[0,311,"Rajender Reddy"],
[0,313,"Sneha Verma"],
[0,315,"Dhiraj"],
[0,317,"Akshay"],
[0,319,"Ravi Kumar"],
[0,321,"Anil"],
[0,323,"Priya"],
[0,325,"Naveen Kumar S"]
]
const __tpl4 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"system-activity-" + __r[1]}>
											{ui.text("system-activity-" + (__r[1] + 1), __r[2])}
										</option>)
]
const __rows4 = [
[0,332,"All modules"],
[0,334,"Attendance"],
[0,336,"Auth"],
[0,338,"Field activity"],
[0,340,"Lead"],
[0,342,"Leave"],
[0,344,"People"],
[0,346,"Proposal"],
[0,348,"Reports"],
[0,350,"Settings"],
[0,352,"Task"]
]
const __tpl5 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"system-activity-" + __r[1]}>
											{ui.text("system-activity-" + (__r[1] + 1), __r[2])}
										</option>)
]
const __rows5 = [
[0,359,"All actions"],
[0,361,"Login"],
[0,363,"Logout"],
[0,365,"Failed login"],
[0,367,"Created"],
[0,369,"Updated"],
[0,371,"Deleted"],
[0,373,"Approved"],
[0,375,"Check-in"],
[0,377,"Export"],
[0,379,"Settings"],
[0,381,"Leave"],
[0,383,"Day completed"],
[0,385,"Attendance"]
]
const __tpl6 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"system-activity-" + __r[1]}>
											{ui.text("system-activity-" + (__r[1] + 1), __r[2])}
										</option>)
]
const __rows6 = [
[0,392,"Whole day"],
[0,394,"Morning · before 12 pm"],
[0,396,"Afternoon · 12 – 5 pm"],
[0,398,"Evening · after 5 pm"]
]
const __tpl7 = [
(ui, __r) => (<span key={__r[1]} data-native-key={"system-activity-" + __r[1]}>
														{ui.text("system-activity-" + (__r[1] + 1), __r[2])}
													</span>),
(ui, __r) => (<span key={__r[1]}
														className={ui.className("system-activity-" + __r[1], "sep")}
														data-native-key={"system-activity-" + __r[1]}
													></span>)
]
const __rows7 = [
[0,433,"03 Dec 2026, 08:31 pm"],
[1,435],
[0,436,"Reports"],
[1,438]
]
const __tpl8 = [
(ui, __r) => (<div key={__r[1]}
											className={ui.className("system-activity-" + __r[1], "ev")}
											data-id={__r[2]}
											data-native-key={"system-activity-" + __r[1]}
											onClick={(event) => ui.activate("system-activity-" + __r[1], event)}
										>
											<div
												className={ui.className("system-activity-" + (__r[1] + 1), "ic")}
												style={{ background: "#EDEFF5", borderColor: "#EDEFF5" }}
												data-native-key={"system-activity-" + (__r[1] + 1)}
											>
												<svg
													width={"15"}
													height={"15"}
													viewBox={"0 0 24 24"}
													fill={"none"}
													stroke={"#6B7A99"}
													strokeWidth={"1.8"}
													strokeLinecap={"round"}
													strokeLinejoin={"round"}
													data-native-key={"system-activity-" + (__r[1] + 2)}
												>
													<path
														d={__r[3]}
														data-native-key={"system-activity-" + (__r[1] + 3)}
													></path>
												</svg>
											</div>
											<div
												className={ui.className("system-activity-" + (__r[1] + 4), "card v11box")}
												tabIndex={"0"}
												role={"button"}
												data-native-key={"system-activity-" + (__r[1] + 4)}
												onClick={(event) => ui.activate("system-activity-" + (__r[1] + 4), event)}
											>
												<div
													className={ui.className("system-activity-" + (__r[1] + 5), "t v11h")}
													aria-expanded={"true"}
													tabIndex={"0"}
													data-native-key={"system-activity-" + (__r[1] + 5)}
												>
													<b data-native-key={"system-activity-" + (__r[1] + 6)}>
														{ui.text("system-activity-" + (__r[1] + 7), __r[4])}
													</b>
													<span
														className={ui.className("system-activity-" + (__r[1] + 8), __r[5])}
														data-native-key={"system-activity-" + (__r[1] + 8)}
													>
														{ui.text("system-activity-" + (__r[1] + 9), __r[6])}
													</span>
													<span
														className={ui.className("system-activity-" + (__r[1] + 10), "tag")}
														style={{ background: "#EDEFF5", color: "#6B7A99" }}
														data-native-key={"system-activity-" + (__r[1] + 10)}
													>
														{ui.text("system-activity-" + (__r[1] + 11), __r[7])}
													</span>
													<button
														type={"button"}
														className={ui.className("system-activity-" + (__r[1] + 12), "v11chev")}
														aria-label={"Fold or open this box"}
														tabIndex={"-1"}
														data-native-key={"system-activity-" + (__r[1] + 12)}
														onClick={(event) => ui.activate("system-activity-" + (__r[1] + 12), event)}
													></button>
												</div>
												<div
													className={ui.className("system-activity-" + (__r[1] + 13), "d")}
													data-native-key={"system-activity-" + (__r[1] + 13)}
												>
													{ui.text("system-activity-" + (__r[1] + 14), __r[8])}
												</div>
												<div
													className={ui.className("system-activity-" + (__r[1] + 15), "m")}
													data-native-key={"system-activity-" + (__r[1] + 15)}
												>
													<span data-native-key={"system-activity-" + (__r[1] + 16)}>
														{ui.text("system-activity-" + (__r[1] + 17), __r[9])}
													</span>
													<span
														className={ui.className("system-activity-" + (__r[1] + 18), "sep")}
														data-native-key={"system-activity-" + (__r[1] + 18)}
													></span>
													<span data-native-key={"system-activity-" + (__r[1] + 19)}>
														{ui.text("system-activity-" + (__r[1] + 20), "Auth")}
													</span>
												</div>
											</div>
										</div>),
(ui, __r) => (<div key={__r[1]}
											className={ui.className("system-activity-" + __r[1], "ev")}
											data-id={__r[2]}
											data-native-key={"system-activity-" + __r[1]}
											onClick={(event) => ui.activate("system-activity-" + __r[1], event)}
										>
											<div
												className={ui.className("system-activity-" + (__r[1] + 1), "ic")}
												style={{ background: __r[3], borderColor: __r[4] }}
												data-native-key={"system-activity-" + (__r[1] + 1)}
											>
												<svg
													width={"15"}
													height={"15"}
													viewBox={"0 0 24 24"}
													fill={"none"}
													stroke={__r[5]}
													strokeWidth={"1.8"}
													strokeLinecap={"round"}
													strokeLinejoin={"round"}
													data-native-key={"system-activity-" + (__r[1] + 2)}
												>
													<path d={__r[6]} data-native-key={"system-activity-" + (__r[1] + 3)}></path>
												</svg>
											</div>
											<div
												className={ui.className("system-activity-" + (__r[1] + 4), "card v11box")}
												tabIndex={"0"}
												role={"button"}
												data-native-key={"system-activity-" + (__r[1] + 4)}
												onClick={(event) => ui.activate("system-activity-" + (__r[1] + 4), event)}
											>
												<div
													className={ui.className("system-activity-" + (__r[1] + 5), "t v11h")}
													aria-expanded={"true"}
													tabIndex={"0"}
													data-native-key={"system-activity-" + (__r[1] + 5)}
												>
													<b data-native-key={"system-activity-" + (__r[1] + 6)}>
														{ui.text("system-activity-" + (__r[1] + 7), __r[7])}
													</b>
													<span
														className={ui.className("system-activity-" + (__r[1] + 8), __r[8])}
														data-native-key={"system-activity-" + (__r[1] + 8)}
													>
														{ui.text("system-activity-" + (__r[1] + 9), __r[9])}
													</span>
													<span
														className={ui.className("system-activity-" + (__r[1] + 10), "tag")}
														style={{ background: __r[10], color: __r[11] }}
														data-native-key={"system-activity-" + (__r[1] + 10)}
													>
														{ui.text("system-activity-" + (__r[1] + 11), __r[12])}
													</span>
													<button
														type={"button"}
														className={ui.className("system-activity-" + (__r[1] + 12), "v11chev")}
														aria-label={"Fold or open this box"}
														tabIndex={"-1"}
														data-native-key={"system-activity-" + (__r[1] + 12)}
														onClick={(event) => ui.activate("system-activity-" + (__r[1] + 12), event)}
													></button>
												</div>
												<div
													className={ui.className("system-activity-" + (__r[1] + 13), "d")}
													data-native-key={"system-activity-" + (__r[1] + 13)}
												>
													{ui.text(
														"system-activity-" + (__r[1] + 14),
														__r[13],
													)}
												</div>
												<div
													className={ui.className("system-activity-" + (__r[1] + 15), "obj")}
													data-native-key={"system-activity-" + (__r[1] + 15)}
												>
													<span data-native-key={"system-activity-" + (__r[1] + 16)}>
														{ui.text("system-activity-" + (__r[1] + 17), __r[14])}
													</span>
													{ui.text("system-activity-" + (__r[1] + 18), __r[15])}
												</div>
												<div
													className={ui.className("system-activity-" + (__r[1] + 19), "m")}
													data-native-key={"system-activity-" + (__r[1] + 19)}
												>
													<span data-native-key={"system-activity-" + (__r[1] + 20)}>
														{ui.text("system-activity-" + (__r[1] + 21), __r[16])}
													</span>
													<span
														className={ui.className("system-activity-" + (__r[1] + 22), "sep")}
														data-native-key={"system-activity-" + (__r[1] + 22)}
													></span>
													<span data-native-key={"system-activity-" + (__r[1] + 23)}>
														{ui.text("system-activity-" + (__r[1] + 24), __r[17])}
													</span>
													<span
														className={ui.className("system-activity-" + (__r[1] + 25), "sep")}
														data-native-key={"system-activity-" + (__r[1] + 25)}
													></span>
													<span
														className={ui.className("system-activity-" + (__r[1] + 26), "rec")}
														data-native-key={"system-activity-" + (__r[1] + 26)}
													>
														{ui.text("system-activity-" + (__r[1] + 27), __r[18])}
													</span>
												</div>
											</div>
										</div>)
]
const __rows8 = [
[0,441,"EVT-48249","M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9","Akshay","role Member","Member","Logout","Akshay logged out","03 Dec 2026, 08:08 pm"],
[0,462,"EVT-48248","M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9","Dhiraj","role Manager","Manager","Logout","Dhiraj logged out","03 Dec 2026, 07:59 pm"],
[0,483,"EVT-48247","M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3","Rajender Reddy","role Admin","Admin","Login","Rajender Reddy logged in","03 Dec 2026, 07:46 pm"],
[0,504,"EVT-48246","M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9","Sneha Verma","role Member","Member","Logout","Sneha Verma logged out","03 Dec 2026, 07:20 pm"],
[1,525,"EVT-48245","#E3ECF5","#E3ECF5","#2F5D8A","M4 20h4L19 9l-4-4L4 16z","Priya","role Manager","Manager","#E3ECF5","#2F5D8A","Updated","Priya reassigned “Bharat Polymers” from Anil to Ravi Kumar","Lead","Bharat Polymers","03 Dec 2026, 06:53 pm","Lead","L-0176"],
[0,553,"EVT-48243","M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9","Ravi Kumar","role Member","Member","Logout","Ravi Kumar logged out","03 Dec 2026, 06:12 pm"],
[1,574,"EVT-48241","#E2F1E8","#E2F1E8","#2E7D4F","m5 13 4 4L19 7","Dhiraj","role Manager","Manager","#E2F1E8","#2E7D4F","Approved","Dhiraj approved a 3% discount on proposal “LPG conversion – MRK Castings”","Proposal","LPG conversion – MRK Castings","03 Dec 2026, 06:01 pm","Proposal","PROP-0087"],
[1,602,"EVT-48240","#E3ECF5","#E3ECF5","#2F5D8A","M4 20h4L19 9l-4-4L4 16z","Sneha Verma","role Member","Member","#E3ECF5","#2F5D8A","Updated","Sneha Verma sent proposal “LPG conversion – Deccan Alloys Pvt Ltd” (v1) to the customer by email","Proposal","LPG conversion – Deccan Alloys Pvt Ltd","03 Dec 2026, 05:57 pm","Proposal","PROP-0092"],
[1,630,"EVT-48239","#E2F1E8","#E2F1E8","#2E7D4F","M12 5v14M5 12h14","Sneha Verma","role Member","Member","#E2F1E8","#2E7D4F","Created","Sneha Verma created proposal “LPG conversion – Deccan Alloys Pvt Ltd” from lead “Deccan Alloys Pvt Ltd” · ₹ 38.4 L","Proposal","LPG conversion – Deccan Alloys Pvt Ltd","03 Dec 2026, 05:51 pm","Proposal","PROP-0092"],
[1,658,"EVT-48238","#E2F1E8","#E2F1E8","#2E7D4F","M12 5v14M5 12h14","Sneha Verma","role Member","Member","#E2F1E8","#2E7D4F","Created","Sneha Verma created “Prepare LPG conversion proposal – Deccan Alloys”","Task","Prepare LPG conversion proposal – Deccan Alloys","03 Dec 2026, 05:41 pm","Task","TSK-1884"],
[1,686,"EVT-48242","#D9EBE2","#D9EBE2","#0F4A3A","M5 21V4M5 4h11l-2 4 2 4H5","Ravi Kumar","role Member","Member","#D9EBE2","#0F4A3A","Day completed","Ravi Kumar completed the day · 3 stops · 25 km · full day report ready","Attendance","Ravi Kumar · day report","03 Dec 2026, 05:35 pm","Field activity","ATT-2412"]
]
const __tpl9 = [
(ui, __r) => (<i key={__r[1]}
												title={__r[2]}
												style={{ height: __r[3] }}
												data-native-key={"system-activity-" + __r[1]}
											></i>)
]
const __rows9 = [
[0,727,"8:00 · 7 activities","100%"],
[0,728,"9:00 · 6 activities","86%"],
[0,729,"10:00 · 4 activities","57%"],
[0,730,"11:00 · 4 activities","57%"],
[0,731,"12:00 · 5 activities","71%"],
[0,732,"13:00 · 2 activities","29%"],
[0,733,"14:00 · 3 activities","43%"],
[0,734,"15:00 · 2 activities","29%"],
[0,735,"16:00 · 2 activities","29%"],
[0,736,"17:00 · 6 activities","86%"],
[0,737,"18:00 · 3 activities","43%"],
[0,738,"19:00 · 3 activities","43%"],
[0,739,"20:00 · 2 activities","29%"]
]
const __tpl10 = [
(ui, __r) => (<span key={__r[1]} data-native-key={"system-activity-" + __r[1]}>
												{ui.text("system-activity-" + (__r[1] + 1), __r[2])}
											</span>)
]
const __rows10 = [
[0,742,"8 am"],
[0,744,"12 pm"],
[0,746,"4 pm"],
[0,748,"9 pm"]
]
const __tpl11 = [
(ui, __r) => (<div key={__r[1]}
												className={ui.className("system-activity-" + __r[1], "bar")}
												data-native-key={"system-activity-" + __r[1]}
											>
												<span
													className={ui.className("system-activity-" + (__r[1] + 1), "n lk")}
													data-u={__r[2]}
													title={"View full day"}
													data-native-key={"system-activity-" + (__r[1] + 1)}
													onClick={(event) => ui.activate("system-activity-" + (__r[1] + 1), event)}
												>
													{ui.text("system-activity-" + (__r[1] + 2), __r[3])}
												</span>
												<span
													className={ui.className("system-activity-" + (__r[1] + 3), "tr")}
													data-native-key={"system-activity-" + (__r[1] + 3)}
												>
													<i style={{ width: __r[4] }} data-native-key={"system-activity-" + (__r[1] + 4)}></i>
												</span>
												<span
													className={ui.className("system-activity-" + (__r[1] + 5), "c")}
													data-native-key={"system-activity-" + (__r[1] + 5)}
												>
													{ui.text("system-activity-" + (__r[1] + 6), __r[5])}
												</span>
											</div>)
]
const __rows11 = [
[0,756,"Ravi Kumar","Ravi Kumar","100%","11"],
[0,763,"Sneha Verma","Sneha Verma","82%","9"],
[0,770,"Dhiraj","Dhiraj","64%","7"],
[0,777,"Anil","Anil","55%","6"],
[0,784,"Rajender Reddy","Rajender Reddy","55%","6"]
]
const __tpl12 = [
(ui, __r) => (<div key={__r[1]}
												className={ui.className("system-activity-" + __r[1], "bar")}
												data-native-key={"system-activity-" + __r[1]}
											>
												<span
													className={ui.className("system-activity-" + (__r[1] + 1), "n")}
													data-native-key={"system-activity-" + (__r[1] + 1)}
												>
													{ui.text("system-activity-" + (__r[1] + 2), __r[2])}
												</span>
												<span
													className={ui.className("system-activity-" + (__r[1] + 3), "tr")}
													data-native-key={"system-activity-" + (__r[1] + 3)}
												>
													<i
														style={{ width: __r[3], background: "var(--gold)" }}
														data-native-key={"system-activity-" + (__r[1] + 4)}
													></i>
												</span>
												<span
													className={ui.className("system-activity-" + (__r[1] + 5), "c")}
													data-native-key={"system-activity-" + (__r[1] + 5)}
												>
													{ui.text("system-activity-" + (__r[1] + 6), __r[4])}
												</span>
											</div>)
]
const __rows12 = [
[0,797,"Auth","100%","15"],
[0,804,"Field activity","67%","10"],
[0,811,"Lead","40%","6"],
[0,818,"Attendance","27%","4"],
[0,825,"Task","27%","4"],
[0,832,"Leave","20%","3"],
[0,839,"Proposal","20%","3"],
[0,846,"Settings","13%","2"],
[0,853,"Reports","13%","2"],
[0,860,"People","13%","2"]
]
const __tpl13 = [
(ui, __r) => (<li key={__r[1]} data-native-key={"system-activity-" + __r[1]}>
												{ui.text("system-activity-" + (__r[1] + 1), __r[2])}
											</li>)
]
const __rows13 = [
[0,903,"Field check-in, check-out and duty start / end"],
[0,905,"Leave, attendance and calendar changes"],
[0,907,"Report downloads and data exports"],
[0,909,"Settings, roles and permission changes"]
]
const __tpl14 = [
(ui, __r) => (<div key={__r[1]}
									className={ui.className("system-activity-" + __r[1], "nt unread")}
									data-i={__r[2]}
									data-native-key={"system-activity-" + __r[1]}
									onClick={(event) => ui.activate("system-activity-" + __r[1], event)}
								>
									<div
										className={ui.className("system-activity-" + (__r[1] + 1), "ic")}
										data-native-key={"system-activity-" + (__r[1] + 1)}
									>
										<svg
											width={"15"}
											height={"15"}
											viewBox={"0 0 24 24"}
											fill={"none"}
											stroke={"#B5472B"}
											strokeWidth={"1.8"}
											strokeLinecap={"round"}
											strokeLinejoin={"round"}
											data-native-key={"system-activity-" + (__r[1] + 2)}
										>
											<circle cx={"12"} cy={"12"} r={"3"} data-native-key={"system-activity-" + (__r[1] + 3)}></circle>
											<path
												d={"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"}
												data-native-key={"system-activity-" + (__r[1] + 4)}
											></path>
										</svg>
									</div>
									<div data-native-key={"system-activity-" + (__r[1] + 5)}>
										<b data-native-key={"system-activity-" + (__r[1] + 6)}>
											{ui.text("system-activity-" + (__r[1] + 7), __r[3])}
										</b>
										<p data-native-key={"system-activity-" + (__r[1] + 8)}>
											{ui.text("system-activity-" + (__r[1] + 9), __r[4])}
										</p>
										<small data-native-key={"system-activity-" + (__r[1] + 10)}>
											{ui.text("system-activity-" + (__r[1] + 11), __r[5])}
										</small>
									</div>
									<button
										className={ui.className("system-activity-" + (__r[1] + 12), "btn x")}
										type={"button"}
										data-native-key={"system-activity-" + (__r[1] + 12)}
										onClick={(event) => ui.activate("system-activity-" + (__r[1] + 12), event)}
									>
										{ui.text("system-activity-" + (__r[1] + 13), "Mark read")}
									</button>
								</div>),
(ui, __r) => (<div key={__r[1]}
									className={ui.className("system-activity-" + __r[1], "nt unread")}
									data-i={__r[2]}
									data-native-key={"system-activity-" + __r[1]}
									onClick={(event) => ui.activate("system-activity-" + __r[1], event)}
								>
									<div
										className={ui.className("system-activity-" + (__r[1] + 1), "ic")}
										data-native-key={"system-activity-" + (__r[1] + 1)}
									>
										<svg
											width={"15"}
											height={"15"}
											viewBox={"0 0 24 24"}
											fill={"none"}
											stroke={"#B5472B"}
											strokeWidth={"1.8"}
											strokeLinecap={"round"}
											strokeLinejoin={"round"}
											data-native-key={"system-activity-" + (__r[1] + 2)}
										>
											<path
												d={__r[3]}
												data-native-key={"system-activity-" + (__r[1] + 3)}
											></path>
										</svg>
									</div>
									<div data-native-key={"system-activity-" + (__r[1] + 4)}>
										<b data-native-key={"system-activity-" + (__r[1] + 5)}>{ui.text("system-activity-" + (__r[1] + 6), __r[4])}</b>
										<p data-native-key={"system-activity-" + (__r[1] + 7)}>
											{ui.text("system-activity-" + (__r[1] + 8), __r[5])}
										</p>
										<small data-native-key={"system-activity-" + (__r[1] + 9)}>
											{ui.text("system-activity-" + (__r[1] + 10), __r[6])}
										</small>
									</div>
									<button
										className={ui.className("system-activity-" + (__r[1] + 11), "btn x")}
										type={"button"}
										data-native-key={"system-activity-" + (__r[1] + 11)}
										onClick={(event) => ui.activate("system-activity-" + (__r[1] + 11), event)}
									>
										{ui.text("system-activity-" + (__r[1] + 12), "Mark read")}
									</button>
								</div>)
]
const __rows14 = [
[0,953,"1","Rajender Reddy","Turned on “Export field report” for Managers","Today, 09:11 am"],
[1,967,"2","M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13","Priya","Deleted duplicate task TSK-1860","Today, 12:16 pm"],
[1,980,"3","M12 3v12m0 0-4-4m4 4 4-4M4 21h16","Dhiraj","Exported the member list (21 rows)","Today, 01:38 pm"],
[0,993,"4","Naveen Kumar S","Added office “Pashamylaram Site Office”","Today, 01:22 pm"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SystemActivityScreen({ ui }) {
	return (
		<div className="native-document native-activity" data-native-screen="system-activity">
			<aside className={ui.className("system-activity-1", "side")} data-native-key="system-activity-1">
				{ui.text("system-activity-2", "\n  ")}
				<div className={ui.className("system-activity-3", "brand")} data-native-key="system-activity-3">
					<img
						className={ui.className("system-activity-4", "v11lock")}
						alt={"Clear Energy · Grid"}
						src={"/assets/89cf749235ef1a9bbc.png"}
						data-native-key="system-activity-4"
					/>
				</div>
				{ui.text("system-activity-5", "\n  ")}
				<nav
					className={ui.className("system-activity-6", "nav")}
					id={"nav"}
					aria-label={"Grid menu"}
					data-native-key="system-activity-6"
				>
					<a
						href={"#"}
						data-v4={"today"}
						data-r={"today"}
						title={"Opens the Today tab"}
						data-native-key="system-activity-7"
						onClick={(event) => ui.activate("system-activity-7", event)}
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
							data-native-key="system-activity-8"
						>
							<circle cx={"12"} cy={"12"} r={"10"} data-native-key="system-activity-9"></circle>
							<path d={"M12 6v6l4 2"} data-native-key="system-activity-10"></path>
						</svg>
						{ui.text("system-activity-11", "Today")}
						<span className={ui.className("system-activity-12", "nw")} data-native-key="system-activity-12">
							{ui.text("system-activity-13", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"dashboard"}
						data-r={"dash"}
						title={"Opens the Dashboard tab"}
						data-native-key="system-activity-14"
						onClick={(event) => ui.activate("system-activity-14", event)}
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
							data-native-key="system-activity-15"
						>
							{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
						</svg>
						{ui.text("system-activity-20", "Dashboard")}
						<span className={ui.className("system-activity-21", "nw")} data-native-key="system-activity-21">
							{ui.text("system-activity-22", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"task-filters"}
						data-r={"tasks"}
						title={"Opens the Tasks tab"}
						data-native-key="system-activity-23"
						onClick={(event) => ui.activate("system-activity-23", event)}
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
							data-native-key="system-activity-24"
						>
							<rect
								x={"3"}
								y={"3"}
								width={"18"}
								height={"18"}
								rx={"2"}
								data-native-key="system-activity-25"
							></rect>
							<path d={"M9 11l2 2 4-4"} data-native-key="system-activity-26"></path>
						</svg>
						{ui.text("system-activity-27", "Tasks")}
						<span
							className={ui.className("system-activity-28", "cnt")}
							data-v6cnt={"task-filters"}
							data-native-key="system-activity-28"
							onClick={(event) => ui.activate("system-activity-28", event)}
						>
							{ui.text("system-activity-29", "11")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leads"}
						data-r={""}
						title={"Opens the Leads tab"}
						data-native-key="system-activity-30"
						onClick={(event) => ui.activate("system-activity-30", event)}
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
							data-native-key="system-activity-31"
						>
							<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="system-activity-32"></path>
						</svg>
						{ui.text("system-activity-33", "Leads")}
						<span
							className={ui.className("system-activity-34", "cnt")}
							data-v6cnt={"leads"}
							data-native-key="system-activity-34"
							onClick={(event) => ui.activate("system-activity-34", event)}
						>
							{ui.text("system-activity-35", "26")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"vendors"}
						data-r={""}
						title={"Opens the Vendors tab"}
						data-native-key="system-activity-36"
						onClick={(event) => ui.activate("system-activity-36", event)}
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
							data-native-key="system-activity-37"
						>
							<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="system-activity-38"></path>
							<circle cx={"7"} cy={"17"} r={"2"} data-native-key="system-activity-39"></circle>
							<circle cx={"17"} cy={"17"} r={"2"} data-native-key="system-activity-40"></circle>
						</svg>
						{ui.text("system-activity-41", "Vendors")}
						<span
							className={ui.className("system-activity-42", "cnt")}
							data-v6cnt={"vendors"}
							data-native-key="system-activity-42"
							onClick={(event) => ui.activate("system-activity-42", event)}
						>
							{ui.text("system-activity-43", "11")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"inventory"}
						data-r={""}
						title={"Opens the Inventory tab"}
						data-native-key="system-activity-44"
						onClick={(event) => ui.activate("system-activity-44", event)}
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
							data-native-key="system-activity-45"
						>
							<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="system-activity-46"></path>
							<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="system-activity-47"></path>
						</svg>
						{ui.text("system-activity-48", "Inventory")}
						<span className={ui.className("system-activity-49", "nw")} data-native-key="system-activity-49">
							{ui.text("system-activity-50", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"people"}
						data-r={"people"}
						title={"Opens the People tab"}
						data-native-key="system-activity-51"
						onClick={(event) => ui.activate("system-activity-51", event)}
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
							data-native-key="system-activity-52"
						>
							<circle cx={"9"} cy={"7"} r={"4"} data-native-key="system-activity-53"></circle>
							<path
								d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
								data-native-key="system-activity-54"
							></path>
						</svg>
						{ui.text("system-activity-55", "People")}
						<span className={ui.className("system-activity-56", "nw")} data-native-key="system-activity-56">
							{ui.text("system-activity-57", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leave-appeals"}
						data-r={"leave"}
						title={"Opens the Leave tab"}
						data-native-key="system-activity-58"
						onClick={(event) => ui.activate("system-activity-58", event)}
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
							data-native-key="system-activity-59"
						>
							<rect
								x={"3"}
								y={"5"}
								width={"18"}
								height={"16"}
								rx={"2"}
								data-native-key="system-activity-60"
							></rect>
							<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="system-activity-61"></path>
						</svg>
						{ui.text("system-activity-62", "Leave")}
						<span className={ui.className("system-activity-63", "nw")} data-native-key="system-activity-63">
							{ui.text("system-activity-64", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"field-activity"}
						data-r={""}
						title={"Opens the Field Activity tab"}
						data-native-key="system-activity-65"
						onClick={(event) => ui.activate("system-activity-65", event)}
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
							data-native-key="system-activity-66"
						>
							<circle cx={"12"} cy={"10"} r={"3"} data-native-key="system-activity-67"></circle>
							<path
								d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
								data-native-key="system-activity-68"
							></path>
						</svg>
						{ui.text("system-activity-69", "Field Activity")}
					</a>
					<a
						href={"#"}
						data-v4={"announcements"}
						data-r={"ann"}
						title={"Opens the Announcements tab"}
						data-native-key="system-activity-70"
						onClick={(event) => ui.activate("system-activity-70", event)}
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
							data-native-key="system-activity-71"
						>
							<path
								d={
									"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
								}
								data-native-key="system-activity-72"
							></path>
						</svg>
						{ui.text("system-activity-73", "Announcements")}
						<span className={ui.className("system-activity-74", "nw")} data-native-key="system-activity-74">
							{ui.text("system-activity-75", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reports"}
						data-r={""}
						title={"Opens the Reports tab"}
						data-native-key="system-activity-76"
						onClick={(event) => ui.activate("system-activity-76", event)}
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
							data-native-key="system-activity-77"
						>
							<path d={"M3 3v18h18"} data-native-key="system-activity-78"></path>
							<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="system-activity-79"></rect>
							<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="system-activity-80"></rect>
							<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="system-activity-81"></rect>
						</svg>
						{ui.text("system-activity-82", "Reports")}
					</a>
					<h6 data-native-key="system-activity-83">{ui.text("system-activity-84", "Admin")}</h6>
					<a
						href={"#"}
						data-v4={"priority"}
						data-r={""}
						title={"Opens the Priority parameters tab"}
						data-native-key="system-activity-85"
						onClick={(event) => ui.activate("system-activity-85", event)}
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
							data-native-key="system-activity-86"
						>
							<path
								d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
								data-native-key="system-activity-87"
							></path>
						</svg>
						{ui.text("system-activity-88", "Priority parameters")}
					</a>
					<a
						href={"#"}
						data-v4={"masters"}
						data-r={""}
						title={"Opens the Masters tab"}
						data-native-key="system-activity-89"
						onClick={(event) => ui.activate("system-activity-89", event)}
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
							data-native-key="system-activity-90"
						>
							<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="system-activity-91"></ellipse>
							<path
								d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
								data-native-key="system-activity-92"
							></path>
						</svg>
						{ui.text("system-activity-93", "Masters")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:roles"}
						data-r={"settings"}
						title={"Opens the Users & permissions tab"}
						data-native-key="system-activity-94"
						onClick={(event) => ui.activate("system-activity-94", event)}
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
							data-native-key="system-activity-95"
						>
							<path
								d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
								data-native-key="system-activity-96"
							></path>
							<path d={"M9 12l2 2 4-4"} data-native-key="system-activity-97"></path>
						</svg>
						{ui.text("system-activity-98", "Users & permissions")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:offices"}
						data-r={"settings"}
						title={"Opens the Offices tab"}
						data-native-key="system-activity-99"
						onClick={(event) => ui.activate("system-activity-99", event)}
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
							data-native-key="system-activity-100"
						>
							<path
								d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
								data-native-key="system-activity-101"
							></path>
						</svg>
						{ui.text("system-activity-102", "Offices")}
					</a>
					<a
						href={"#"}
						data-v4={"system-activity"}
						data-r={""}
						className={ui.className("system-activity-103", "on")}
						aria-current={"page"}
						title={"Opens the System activity tab"}
						data-native-key="system-activity-103"
						onClick={(event) => ui.activate("system-activity-103", event)}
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
							data-native-key="system-activity-104"
						>
							<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="system-activity-105"></path>
						</svg>
						{ui.text("system-activity-106", "System activity")}
						<span className={ui.className("system-activity-107", "nw")} data-native-key="system-activity-107">
							{ui.text("system-activity-108", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:timings"}
						data-r={"settings"}
						title={"Opens the Reporting timings tab"}
						data-native-key="system-activity-109"
						onClick={(event) => ui.activate("system-activity-109", event)}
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
							data-native-key="system-activity-110"
						>
							<circle cx={"12"} cy={"13"} r={"8"} data-native-key="system-activity-111"></circle>
							<path d={"M12 9v4l2 2M10 2h4"} data-native-key="system-activity-112"></path>
						</svg>
						{ui.text("system-activity-113", "Reporting timings")}
						<span className={ui.className("system-activity-114", "nw")} data-native-key="system-activity-114">
							{ui.text("system-activity-115", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:general"}
						data-r={"settings"}
						title={"Opens the Settings tab"}
						data-native-key="system-activity-116"
						onClick={(event) => ui.activate("system-activity-116", event)}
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
							data-native-key="system-activity-117"
						>
							<circle cx={"12"} cy={"12"} r={"3"} data-native-key="system-activity-118"></circle>
							<path
								d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
								data-native-key="system-activity-119"
							></path>
						</svg>
						{ui.text("system-activity-120", "Settings")}
					</a>
					<a
						href={"#"}
						data-v4={"task-filters:trash"}
						data-r={"tasks"}
						title={"Opens the Trash tab"}
						data-native-key="system-activity-121"
						onClick={(event) => ui.activate("system-activity-121", event)}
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
							data-native-key="system-activity-122"
						>
							<path
								d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
								data-native-key="system-activity-123"
							></path>
						</svg>
						{ui.text("system-activity-124", "Trash")}
						<span className={ui.className("system-activity-125", "nw")} data-native-key="system-activity-125">
							{ui.text("system-activity-126", "new")}
						</span>
					</a>
				</nav>
				{ui.text("system-activity-127", "\n  ")}
				<div
					className={ui.className("system-activity-128", "side-foot")}
					id={"sfoot"}
					role={"button"}
					tabIndex={"0"}
					title={"Account · profile, help, sign out"}
					data-native-key="system-activity-128"
					onClick={(event) => ui.account(event)}
				>
					<div
						className={ui.className("system-activity-129", "av")}
						style={{
							background: "#C8183A",
							color: "#fff",
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							fontWeight: "700",
						}}
						data-native-key="system-activity-129"
					>
						{ui.identity("initials")}
					</div>
					<div data-native-key="system-activity-131">
						<div
							className={ui.className("system-activity-132", "ws-name")}
							data-native-key="system-activity-132"
						>
							{ui.identity("name")}
						</div>
						<div
							className={ui.className("system-activity-134", "ws-meta")}
							data-native-key="system-activity-134"
						>
							{ui.identity("meta")}
						</div>
					</div>
				</div>
				{ui.text("system-activity-136", "\n")}
			</aside>
			{ui.text("system-activity-137", "\n\n")}
			<div className={ui.className("system-activity-138", "main")} data-native-key="system-activity-138">
				{ui.text("system-activity-139", "\n  ")}
				<header className={ui.className("system-activity-140", "top")} data-native-key="system-activity-140">
					{ui.text("system-activity-141", "\n    ")}
					<div
						className={ui.className("system-activity-142", "crumb")}
						id={"crumb"}
						data-native-key="system-activity-142"
					>
						{ui.text("system-activity-143", "Workspace › ")}
						<b data-native-key="system-activity-144">{ui.text("system-activity-145", "Activities")}</b>
					</div>
					{ui.text("system-activity-146", "\n    ")}
					<div
						className={ui.className("system-activity-147", "gsearch")}
						role={"button"}
						tabIndex={"0"}
						title={"Search · ⌘K"}
						data-native-key="system-activity-147"
						onClick={(event) => ui.activate("system-activity-147", event)}
					>
						<svg
							width={"14"}
							height={"14"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"currentColor"}
							strokeWidth={"2"}
							data-native-key="system-activity-148"
						>
							<circle cx={"11"} cy={"11"} r={"7"} data-native-key="system-activity-149"></circle>
							<path d={"m20 20-3.5-3.5"} data-native-key="system-activity-150"></path>
						</svg>
						{ui.text("system-activity-151", "Search tasks, leads, people…")}
					</div>
					{ui.text("system-activity-152", "\n    ")}
					<div
						className={ui.className("system-activity-153", "me")}
						role={"button"}
						tabIndex={"0"}
						title={"Account · profile, help, sign out"}
						data-native-key="system-activity-153"
						onClick={(event) => ui.activate("system-activity-153", event)}
					>
						<svg
							width={"18"}
							height={"18"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"var(--red)"}
							strokeWidth={"1.8"}
							data-native-key="system-activity-154"
						>
							<path
								d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
								data-native-key="system-activity-155"
							></path>
						</svg>
						<div className={ui.className("system-activity-156", "av")} data-native-key="system-activity-156">
							{ui.text("system-activity-157", "RR")}
						</div>
						<div data-native-key="system-activity-158">
							<b data-native-key="system-activity-159">{ui.text("system-activity-160", "Rajender Reddy")}</b>
							<small data-native-key="system-activity-161">{ui.text("system-activity-162", "Admin")}</small>
						</div>
					</div>
					{ui.text("system-activity-163", "\n  ")}
				</header>
				{ui.text("system-activity-164", "\n\n  ")}
				<div className={ui.className("system-activity-165", "wrap")} data-native-key="system-activity-165">
					{ui.text("system-activity-166", "\n   ")}
					<div id={"mainview"} data-native-key="system-activity-167">
						{ui.text("system-activity-168", "\n    ")}
						<div className={ui.className("system-activity-169", "hd")} data-native-key="system-activity-169">
							{ui.text("system-activity-170", "\n      ")}
							<div data-native-key="system-activity-171">
								{ui.text("system-activity-172", "\n        ")}
								<h1 data-native-key="system-activity-173">
									{ui.heading("system-activity-174", "System ")}
									<em data-native-key="system-activity-175">{ui.text("system-activity-176", "activity.")}</em>
								</h1>
								{ui.text("system-activity-177", "\n        ")}
								<div
									className={ui.className("system-activity-178", "sub")}
									id={"subline"}
									data-native-key="system-activity-178"
								>
									{ui.text("system-activity-179", "51 audit logs for 03 Dec 2026 · recorded automatically")}
								</div>
								{ui.text("system-activity-180", "\n      ")}
							</div>
							{ui.text("system-activity-181", "\n      ")}
							<div className={ui.className("system-activity-182", "r")} data-native-key="system-activity-182">
								{ui.text("system-activity-183", "\n        ")}
								<label
									className={ui.className("system-activity-184", "pill")}
									data-native-key="system-activity-184"
								>
									<svg
										width={"14"}
										height={"14"}
										viewBox={"0 0 24 24"}
										fill={"none"}
										stroke={"currentColor"}
										strokeWidth={"2"}
										data-native-key="system-activity-185"
									>
										<circle cx={"11"} cy={"11"} r={"7"} data-native-key="system-activity-186"></circle>
										<path d={"m20 20-3.5-3.5"} data-native-key="system-activity-187"></path>
									</svg>
									<input
										id={"q"}
										placeholder={"Search logs…"}
										autoComplete={"off"}
										data-native-key="system-activity-188"
										value={ui.value("system-activity-188", "")}
										onChange={(event) => ui.change("system-activity-188", event.target.value, event)}
									/>
								</label>
								{ui.text("system-activity-189", "\n        ")}
								<button
									className={ui.className("system-activity-190", "btn")}
									id={"csv"}
									type={"button"}
									data-native-key="system-activity-190"
									onClick={(event) => ui.activate("system-activity-190", event)}
								>
									<svg
										width={"14"}
										height={"14"}
										viewBox={"0 0 24 24"}
										fill={"none"}
										stroke={"currentColor"}
										strokeWidth={"2"}
										data-native-key="system-activity-191"
									>
										<path d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"} data-native-key="system-activity-192"></path>
									</svg>
									{ui.text("system-activity-193", "Export filtered")}
								</button>
								{ui.text("system-activity-194", "\n        ")}
								<button
									className={ui.className("system-activity-195", "btn pri")}
									id={"dlall"}
									type={"button"}
									data-native-key="system-activity-195"
									onClick={(event) => ui.activate("system-activity-195", event)}
								>
									<svg
										width={"14"}
										height={"14"}
										viewBox={"0 0 24 24"}
										fill={"none"}
										stroke={"currentColor"}
										strokeWidth={"2"}
										data-native-key="system-activity-196"
									>
										<path d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"} data-native-key="system-activity-197"></path>
									</svg>
									{ui.text("system-activity-198", "Download all activity")}
								</button>
								{ui.text("system-activity-199", "\n        ")}
								<button
									className={ui.className("system-activity-200", "btn")}
									id={"pdf"}
									type={"button"}
									data-native-key="system-activity-200"
									onClick={(event) => ui.activate("system-activity-200", event)}
								>
									<svg
										width={"14"}
										height={"14"}
										viewBox={"0 0 24 24"}
										fill={"none"}
										stroke={"currentColor"}
										strokeWidth={"2"}
										data-native-key="system-activity-201"
									>
										<path d={"M6 2h9l5 5v15H6z"} data-native-key="system-activity-202"></path>
										<path d={"M14 2v6h6"} data-native-key="system-activity-203"></path>
									</svg>
									{ui.text("system-activity-204", "Day report (PDF)")}
								</button>
								{ui.text("system-activity-205", "\n      ")}
							</div>
							{ui.text("system-activity-206", "\n    ")}
						</div>
						{ui.text("system-activity-207", "\n\n    ")}
						<div
							className={ui.className("system-activity-208", "admnote")}
							data-native-key="system-activity-208"
						>
							<svg
								width={"16"}
								height={"16"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.9"}
								data-native-key="system-activity-209"
							>
								<rect
									x={"5"}
									y={"11"}
									width={"14"}
									height={"9"}
									rx={"2"}
									data-native-key="system-activity-210"
								></rect>
								<path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="system-activity-211"></path>
							</svg>
							<span data-native-key="system-activity-212">
								<b data-native-key="system-activity-213">{ui.text("system-activity-214", "Admin only.")}</b>
								{ui.text(
									"system-activity-215",
									" Every action by members, managers and admins is written to this one log automatically. Entries cannot be edited or deleted, and they are kept for 12 months.",
								)}
							</span>
						</div>
						{ui.text("system-activity-216", "\n\n    ")}
						<div
							className={ui.className("system-activity-217", "tabs")}
							data-native-key="system-activity-217"
						>
							{ui.text("system-activity-218", "\n      ")}
							<button
								className={ui.className("system-activity-219", "tab on")}
								data-tab={"log"}
								type={"button"}
								data-native-key="system-activity-219"
								onClick={(event) => ui.activate("system-activity-219", event)}
							>
								<svg
									width={"14"}
									height={"14"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"2"}
									data-native-key="system-activity-220"
								>
									<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="system-activity-221"></path>
								</svg>
								{ui.text("system-activity-222", "Activity Log")}
							</button>
							{ui.text("system-activity-223", "\n      ")}
							<button
								className={ui.className("system-activity-224", "tab")}
								data-tab={"all"}
								type={"button"}
								data-native-key="system-activity-224"
								onClick={(event) => ui.activate("system-activity-224", event)}
							>
								<svg
									width={"14"}
									height={"14"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									data-native-key="system-activity-225"
								>
									<rect
										x={"3"}
										y={"4"}
										width={"18"}
										height={"16"}
										rx={"2"}
										data-native-key="system-activity-226"
									></rect>
									<path d={"M3 10h18M9 4v16"} data-native-key="system-activity-227"></path>
								</svg>
								{ui.text("system-activity-228", "All data")}
							</button>
							{ui.text("system-activity-229", "\n      ")}
							<button
								className={ui.className("system-activity-230", "tab")}
								data-tab={"notif"}
								type={"button"}
								data-native-key="system-activity-230"
								onClick={(event) => ui.activate("system-activity-230", event)}
							>
								<svg
									width={"14"}
									height={"14"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									data-native-key="system-activity-231"
								>
									<path
										d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
										data-native-key="system-activity-232"
									></path>
								</svg>
								{ui.text("system-activity-233", "Notifications ")}
								<span
									className={ui.className("system-activity-234", "b")}
									id={"nb"}
									data-native-key="system-activity-234"
								>
									{ui.text("system-activity-235", "5")}
								</span>
							</button>
							{ui.text("system-activity-236", "\n    ")}
						</div>
						{ui.text("system-activity-237", "\n\n    ")}
						<section id={"p-log"} data-native-key="system-activity-238">
							{ui.text("system-activity-239", "\n      ")}
							<div
								className={ui.className("system-activity-240", "kpis")}
								id={"kpis"}
								data-native-key="system-activity-240"
							>
								{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
							</div>
							{ui.text("system-activity-283", "\n\n      ")}
							<div
								className={ui.className("system-activity-284", "filters")}
								data-native-key="system-activity-284"
							>
								{ui.text("system-activity-285", "\n        ")}
								<div
									className={ui.className("system-activity-286", "fl")}
									data-native-key="system-activity-286"
								>
									<label data-native-key="system-activity-287">
										{ui.text("system-activity-288", "Date")}
									</label>
									<input
										type={"date"}
										id={"fdate"}
										data-native-key="system-activity-289"
										value={ui.value("system-activity-289", "2026-12-03")}
										onChange={(event) => ui.change("system-activity-289", event.target.value, event)}
									/>
								</div>
								{ui.text("system-activity-290", "\n        ")}
								<div
									className={ui.className("system-activity-291", "fl")}
									data-native-key="system-activity-291"
								>
									<label data-native-key="system-activity-292">
										{ui.text("system-activity-293", "Role")}
									</label>
									<div
										className={ui.className("system-activity-294", "chips")}
										id={"roleChips"}
										data-native-key="system-activity-294"
									>
										{ui.text("system-activity-295", "\n          ")}
										{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
									</div>
								</div>
								{ui.text("system-activity-304", "\n        ")}
								<div
									className={ui.className("system-activity-305", "fl")}
									data-native-key="system-activity-305"
								>
									<label data-native-key="system-activity-306">
										{ui.text("system-activity-307", "Person")}
									</label>
									<select
										id={"fuser"}
										data-native-key="system-activity-308"
										value={ui.value("system-activity-308", "All")}
										onChange={(event) => ui.change("system-activity-308", event.target.value, event)}
									>
										{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
									</select>
								</div>
								{ui.text("system-activity-327", "\n        ")}
								<div
									className={ui.className("system-activity-328", "fl")}
									data-native-key="system-activity-328"
								>
									<label data-native-key="system-activity-329">
										{ui.text("system-activity-330", "Module")}
									</label>
									<select
										id={"fmod"}
										data-native-key="system-activity-331"
										value={ui.value("system-activity-331", "All")}
										onChange={(event) => ui.change("system-activity-331", event.target.value, event)}
									>
										{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
									</select>
								</div>
								{ui.text("system-activity-354", "\n        ")}
								<div
									className={ui.className("system-activity-355", "fl")}
									data-native-key="system-activity-355"
								>
									<label data-native-key="system-activity-356">
										{ui.text("system-activity-357", "Action")}
									</label>
									<select
										id={"fact"}
										data-native-key="system-activity-358"
										value={ui.value("system-activity-358", "All")}
										onChange={(event) => ui.change("system-activity-358", event.target.value, event)}
									>
										{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
									</select>
								</div>
								{ui.text("system-activity-387", "\n        ")}
								<div
									className={ui.className("system-activity-388", "fl")}
									data-native-key="system-activity-388"
								>
									<label data-native-key="system-activity-389">
										{ui.text("system-activity-390", "Time")}
									</label>
									<select
										id={"ftime"}
										data-native-key="system-activity-391"
										value={ui.value("system-activity-391", "all")}
										onChange={(event) => ui.change("system-activity-391", event.target.value, event)}
									>
										{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
									</select>
								</div>
								{ui.text("system-activity-400", "\n        ")}
								<div
									className={ui.className("system-activity-401", "fspace")}
									data-native-key="system-activity-401"
								>
									<button
										className={ui.className("system-activity-402", "btn")}
										id={"reset"}
										type={"button"}
										data-native-key="system-activity-402"
										onClick={(event) => ui.activate("system-activity-402", event)}
									>
										{ui.text("system-activity-403", "Reset filters")}
									</button>
								</div>
								{ui.text("system-activity-404", "\n      ")}
							</div>
							{ui.text("system-activity-405", "\n\n      ")}
							<div
								className={ui.className("system-activity-406", "cols")}
								data-native-key="system-activity-406"
							>
								{ui.text("system-activity-407", "\n        ")}
								<div data-native-key="system-activity-408">
									{ui.text("system-activity-409", "\n          ")}
									<div id={"feed"} data-native-key="system-activity-410">
										<div
											className={ui.className("system-activity-411", "day")}
											data-native-key="system-activity-411"
										>
											{ui.text("system-activity-412", "Evening")}
										</div>
										<div
											className={ui.className("system-activity-413", "ev")}
											data-id={"EVT-48250"}
											data-native-key="system-activity-413"
											onClick={(event) => ui.activate("system-activity-413", event)}
										>
											<div
												className={ui.className("system-activity-414", "ic")}
												style={{ background: "#EEE7F6", borderColor: "#EEE7F6" }}
												data-native-key="system-activity-414"
											>
												<svg
													width={"15"}
													height={"15"}
													viewBox={"0 0 24 24"}
													fill={"none"}
													stroke={"#6B4C9A"}
													strokeWidth={"1.8"}
													strokeLinecap={"round"}
													strokeLinejoin={"round"}
													data-native-key="system-activity-415"
												>
													<path
														d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"}
														data-native-key="system-activity-416"
													></path>
												</svg>
											</div>
											<div
												className={ui.className("system-activity-417", "card v11box")}
												tabIndex={"0"}
												role={"button"}
												data-native-key="system-activity-417"
												onClick={(event) => ui.activate("system-activity-417", event)}
											>
												<div
													className={ui.className("system-activity-418", "t v11h")}
													aria-expanded={"true"}
													tabIndex={"0"}
													data-native-key="system-activity-418"
												>
													<b data-native-key="system-activity-419">
														{ui.text("system-activity-420", "Rajender Reddy")}
													</b>
													<span
														className={ui.className("system-activity-421", "role Admin")}
														data-native-key="system-activity-421"
													>
														{ui.text("system-activity-422", "Admin")}
													</span>
													<span
														className={ui.className("system-activity-423", "tag")}
														style={{ background: "#EEE7F6", color: "#6B4C9A" }}
														data-native-key="system-activity-423"
													>
														{ui.text("system-activity-424", "Export")}
													</span>
													<button
														type={"button"}
														className={ui.className("system-activity-425", "v11chev")}
														aria-label={"Fold or open this box"}
														tabIndex={"-1"}
														data-native-key="system-activity-425"
														onClick={(event) => ui.activate("system-activity-425", event)}
													></button>
												</div>
												<div
													className={ui.className("system-activity-426", "d")}
													data-native-key="system-activity-426"
												>
													{ui.text(
														"system-activity-427",
														"Rajender Reddy downloaded today’s Field Activity report (PDF)",
													)}
												</div>
												<div
													className={ui.className("system-activity-428", "obj")}
													data-native-key="system-activity-428"
												>
													<span data-native-key="system-activity-429">
														{ui.text("system-activity-430", "Report")}
													</span>
													{ui.text("system-activity-431", "Field Activity report")}
												</div>
												<div
													className={ui.className("system-activity-432", "m")}
													data-native-key="system-activity-432"
												>
													{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
													<span
														className={ui.className("system-activity-439", "rec")}
														data-native-key="system-activity-439"
													>
														{ui.text("system-activity-440", "RPT-FIELD")}
													</span>
												</div>
											</div>
										</div>
										{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
									</div>
									{ui.text("system-activity-714", "\n          ")}
									<div
										className={ui.className("system-activity-715", "more")}
										data-native-key="system-activity-715"
									>
										<button
											className={ui.className("system-activity-716", "btn")}
											id={"more"}
											type={"button"}
											data-native-key="system-activity-716"
											onClick={(event) => ui.activate("system-activity-716", event)}
										>
											{ui.text("system-activity-717", "Load earlier activity (39 more)")}
										</button>
									</div>
									{ui.text("system-activity-718", "\n        ")}
								</div>
								{ui.text("system-activity-719", "\n        ")}
								<aside data-native-key="system-activity-720">
									{ui.text("system-activity-721", "\n          ")}
									<div
										className={ui.className("system-activity-722", "panel v11box")}
										data-native-key="system-activity-722"
									>
										<h3
											className={ui.className("system-activity-723", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="system-activity-723"
											onClick={(event) => ui.fold("system-activity-723", event)}
										>
											{ui.text("system-activity-724", "Activity by hour")}
											<button
												type={"button"}
												className={ui.className("system-activity-725", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="system-activity-725"
												onClick={(event) => ui.activate("system-activity-725", event)}
											></button>
										</h3>
										<div
											className={ui.className("system-activity-726", "spark")}
											id={"spark"}
											data-native-key="system-activity-726"
										>
											{__rows9.map((__r) => __tpl9[__r[0]](ui, __r))}
											<i
												title={"21:00 · 0 activities"}
												style={{ height: "3%" }}
												className={ui.className("system-activity-740", "now")}
												data-native-key="system-activity-740"
											></i>
										</div>
										<div
											className={ui.className("system-activity-741", "axis")}
											data-native-key="system-activity-741"
										>
											{__rows10.map((__r) => __tpl10[__r[0]](ui, __r))}
										</div>
									</div>
									{ui.text("system-activity-750", "\n          ")}
									<div
										className={ui.className("system-activity-751", "panel v11box")}
										data-native-key="system-activity-751"
									>
										<h3
											className={ui.className("system-activity-752", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="system-activity-752"
											onClick={(event) => ui.fold("system-activity-752", event)}
										>
											{ui.text("system-activity-753", "Most active today")}
											<button
												type={"button"}
												className={ui.className("system-activity-754", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="system-activity-754"
												onClick={(event) => ui.activate("system-activity-754", event)}
											></button>
										</h3>
										<div id={"top"} data-native-key="system-activity-755">
											{__rows11.map((__r) => __tpl11[__r[0]](ui, __r))}
										</div>
									</div>
									{ui.text("system-activity-791", "\n          ")}
									<div
										className={ui.className("system-activity-792", "panel v11box")}
										data-native-key="system-activity-792"
									>
										<h3
											className={ui.className("system-activity-793", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="system-activity-793"
											onClick={(event) => ui.fold("system-activity-793", event)}
										>
											{ui.text("system-activity-794", "By module")}
											<button
												type={"button"}
												className={ui.className("system-activity-795", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="system-activity-795"
												onClick={(event) => ui.activate("system-activity-795", event)}
											></button>
										</h3>
										<div id={"bymod"} data-native-key="system-activity-796">
											{__rows12.map((__r) => __tpl12[__r[0]](ui, __r))}
										</div>
									</div>
									{ui.text("system-activity-867", "\n          ")}
									<div
										className={ui.className("system-activity-868", "panel simp v11box")}
										data-native-key="system-activity-868"
									>
										<h3
											className={ui.className("system-activity-869", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="system-activity-869"
											onClick={(event) => ui.fold("system-activity-869", event)}
										>
											{ui.text("system-activity-870", "Try it · act as a field member")}
											<button
												type={"button"}
												className={ui.className("system-activity-871", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="system-activity-871"
												onClick={(event) => ui.activate("system-activity-871", event)}
											></button>
										</h3>
										{ui.text("system-activity-872", "\n            ")}
										<p
											className={ui.className("system-activity-873", "pol")}
											style={{ padding: "0", margin: "0 0 10px" }}
											data-native-key="system-activity-873"
										>
											{ui.text(
												"system-activity-874",
												"The log updates only when someone does something. Pick a person and check in, check out or complete the day.",
											)}
										</p>
										{ui.text("system-activity-875", "\n            ")}
										<select
											id={"simu"}
											style={{ width: "100%", marginBottom: "8px" }}
											data-native-key="system-activity-876"
											value={ui.value("system-activity-876", "Akshay")}
											onChange={(event) => ui.change("system-activity-876", event.target.value, event)}
										>
											<option data-native-key="system-activity-877">
												{ui.text("system-activity-878", "Akshay")}
											</option>
											<option data-native-key="system-activity-879">
												{ui.text("system-activity-880", "Sneha Verma")}
											</option>
										</select>
										{ui.text("system-activity-881", "\n            ")}
										<div
											className={ui.className("system-activity-882", "simst")}
											id={"simst"}
											data-native-key="system-activity-882"
										>
											{ui.text("system-activity-883", "Off duty. Checking in will also start the day.")}
										</div>
										{ui.text("system-activity-884", "\n            ")}
										<div
											style={{ display: "grid", gap: "7px", marginTop: "10px" }}
											data-native-key="system-activity-885"
										>
											<button
												className={ui.className("system-activity-886", "btn")}
												id={"simin"}
												type={"button"}
												data-native-key="system-activity-886"
												onClick={(event) => ui.activate("system-activity-886", event)}
											>
												{ui.text("system-activity-887", "Check in at next site")}
											</button>
											<button
												className={ui.className("system-activity-888", "btn")}
												id={"simout"}
												disabled={ui.disabled("system-activity-888", true)}
												type={"button"}
												data-native-key="system-activity-888"
												onClick={(event) => ui.activate("system-activity-888", event)}
											>
												{ui.text("system-activity-889", "Check out of site")}
											</button>
											<button
												className={ui.className("system-activity-890", "btn pri")}
												id={"simend"}
												disabled={ui.disabled("system-activity-890", true)}
												type={"button"}
												data-native-key="system-activity-890"
												onClick={(event) => ui.activate("system-activity-890", event)}
											>
												{ui.text("system-activity-891", "Complete my day")}
											</button>
										</div>
									</div>
									{ui.text("system-activity-892", "\n          ")}
									<div
										className={ui.className("system-activity-893", "panel v11box")}
										data-native-key="system-activity-893"
									>
										<h3
											className={ui.className("system-activity-894", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="system-activity-894"
											onClick={(event) => ui.fold("system-activity-894", event)}
										>
											{ui.text("system-activity-895", "What gets recorded")}
											<button
												type={"button"}
												className={ui.className("system-activity-896", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="system-activity-896"
												onClick={(event) => ui.activate("system-activity-896", event)}
											></button>
										</h3>
										{ui.text("system-activity-897", "\n            ")}
										<ul
											className={ui.className("system-activity-898", "pol")}
											data-native-key="system-activity-898"
										>
											<li data-native-key="system-activity-899">
												{ui.text("system-activity-900", "Sign in, sign out and failed sign-ins")}
											</li>
											<li data-native-key="system-activity-901">
												{ui.text(
													"system-activity-902",
													"Create, edit, delete and stage changes on leads, tasks and people",
												)}
											</li>
											{__rows13.map((__r) => __tpl13[__r[0]](ui, __r))}
										</ul>
									</div>
									{ui.text("system-activity-911", "\n        ")}
								</aside>
								{ui.text("system-activity-912", "\n      ")}
							</div>
							{ui.text("system-activity-913", "\n    ")}
						</section>
						{ui.text("system-activity-914", "\n\n    ")}
						<section id={"p-all"} hidden={true} data-native-key="system-activity-915">
							{ui.text("system-activity-916", "\n      ")}
							<div
								className={ui.className("system-activity-917", "panel")}
								style={{
									padding: "16px 18px",
									marginBottom: "14px",
									display: "flex",
									alignItems: "center",
									gap: "14px",
									flexWrap: "wrap",
								}}
								data-native-key="system-activity-917"
							>
								{ui.text("system-activity-918", "\n        ")}
								<div style={{ flex: "1", minWidth: "220px" }} data-native-key="system-activity-919">
									<h3
										style={{ margin: "0 0 3px" }}
										data-native-key="system-activity-920"
										onClick={(event) => ui.fold("system-activity-920", event)}
									>
										{ui.text("system-activity-921", "All user activity · ")}
										<span id={"allsub"} data-native-key="system-activity-922"></span>
									</h3>
									<div
										className={ui.className("system-activity-923", "sub")}
										data-native-key="system-activity-923"
									>
										{ui.text(
											"system-activity-924",
											"Every member, manager and admin together, ignoring filters. One click downloads it as a spreadsheet-ready CSV (summary per person + full log).",
										)}
									</div>
								</div>
								{ui.text("system-activity-925", "\n        ")}
								<button
									className={ui.className("system-activity-926", "btn pri")}
									id={"dlall2"}
									type={"button"}
									data-native-key="system-activity-926"
									onClick={(event) => ui.activate("system-activity-926", event)}
								>
									{ui.text("system-activity-927", "Download all activity")}
								</button>
								{ui.text("system-activity-928", "\n      ")}
							</div>
							{ui.text("system-activity-929", "\n      ")}
							<div
								className={ui.className("system-activity-930", "panel")}
								style={{ padding: "0", overflow: "auto", marginBottom: "14px" }}
								data-native-key="system-activity-930"
							>
								<table
									className={ui.className("system-activity-931", "at")}
									id={"alls"}
									data-native-key="system-activity-931"
								></table>
							</div>
							{ui.text("system-activity-932", "\n      ")}
							<div
								className={ui.className("system-activity-933", "panel")}
								style={{ padding: "0", overflow: "auto", maxHeight: "560px" }}
								data-native-key="system-activity-933"
							>
								<table
									className={ui.className("system-activity-934", "at")}
									id={"allt"}
									data-native-key="system-activity-934"
								></table>
							</div>
							{ui.text("system-activity-935", "\n    ")}
						</section>
						{ui.text("system-activity-936", "\n    ")}
						<section id={"p-notif"} hidden={true} data-native-key="system-activity-937">
							{ui.text("system-activity-938", "\n      ")}
							<div id={"nlist"} data-native-key="system-activity-939">
								<div
									className={ui.className("system-activity-940", "nt unread")}
									data-i={"0"}
									data-native-key="system-activity-940"
									onClick={(event) => ui.activate("system-activity-940", event)}
								>
									<div
										className={ui.className("system-activity-941", "ic")}
										data-native-key="system-activity-941"
									>
										<svg
											width={"15"}
											height={"15"}
											viewBox={"0 0 24 24"}
											fill={"none"}
											stroke={"#B5472B"}
											strokeWidth={"1.8"}
											strokeLinecap={"round"}
											strokeLinejoin={"round"}
											data-native-key="system-activity-942"
										>
											<path
												d={"M12 3 2 21h20zM12 10v5M12 18v.5"}
												data-native-key="system-activity-943"
											></path>
										</svg>
									</div>
									<div data-native-key="system-activity-944">
										<b data-native-key="system-activity-945">{ui.text("system-activity-946", "Akshay")}</b>
										<p data-native-key="system-activity-947">
											{ui.text(
												"system-activity-948",
												"Failed login attempt · wrong password entered (attempt 1 of 5)",
											)}
										</p>
										<small data-native-key="system-activity-949">
											{ui.text("system-activity-950", "Today, 02:13 pm")}
										</small>
									</div>
									<button
										className={ui.className("system-activity-951", "btn x")}
										type={"button"}
										data-native-key="system-activity-951"
										onClick={(event) => ui.activate("system-activity-951", event)}
									>
										{ui.text("system-activity-952", "Mark read")}
									</button>
								</div>
								{__rows14.map((__r) => __tpl14[__r[0]](ui, __r))}
								<div
									className={ui.className("system-activity-1007", "nt")}
									data-i={"5"}
									data-native-key="system-activity-1007"
									onClick={(event) => ui.activate("system-activity-1007", event)}
								>
									<div
										className={ui.className("system-activity-1008", "ic")}
										data-native-key="system-activity-1008"
									>
										<svg
											width={"15"}
											height={"15"}
											viewBox={"0 0 24 24"}
											fill={"none"}
											stroke={"#B5472B"}
											strokeWidth={"1.8"}
											strokeLinecap={"round"}
											strokeLinejoin={"round"}
											data-native-key="system-activity-1009"
										>
											<circle cx={"12"} cy={"12"} r={"9"} data-native-key="system-activity-1010"></circle>
											<path d={"M12 7v5l3 2"} data-native-key="system-activity-1011"></path>
										</svg>
									</div>
									<div data-native-key="system-activity-1012">
										<b data-native-key="system-activity-1013">{ui.text("system-activity-1014", "System")}</b>
										<p data-native-key="system-activity-1015">
											{ui.text(
												"system-activity-1016",
												"Yesterday’s activity log: 31 entries, 0 failed logins",
											)}
										</p>
										<small data-native-key="system-activity-1017">
											{ui.text("system-activity-1018", "Today, 08:00 am")}
										</small>
									</div>
								</div>
							</div>
							{ui.text("system-activity-1019", "\n    ")}
						</section>
						{ui.text("system-activity-1020", "\n   ")}
					</div>
					{ui.text("system-activity-1021", "\n   ")}
					<div id={"dayview"} hidden={true} data-native-key="system-activity-1022"></div>
					{ui.text("system-activity-1023", "\n  ")}
				</div>
				{ui.text("system-activity-1024", "\n")}
			</div>
			{ui.text("system-activity-1025", "\n\n")}
			<div
				className={ui.className("system-activity-1026", "toast")}
				id={"toast"}
				data-native-key="system-activity-1026"
			></div>
			{ui.text("system-activity-1027", "\n\n\n\n\n\n")}
		</div>
	);
}
