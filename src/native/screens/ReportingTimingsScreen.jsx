
const __tpl0 = [
(ui, __r) => (<button key={__r[1]}
									className={ui.className("reporting-timings-" + __r[1], __r[2])}
									data-srf={__r[3]}
									type={"button"}
									data-native-key={"reporting-timings-" + __r[1]}
									onClick={(event) => ui.activate("reporting-timings-" + __r[1], event)}
								>
									{ui.text("reporting-timings-" + (__r[1] + 1), __r[4])}
								</button>)
]
const __rows0 = [
[0,227,"pc on","All","Everyone"],
[0,229,"pc","Admin","Admins"],
[0,231,"pc","Manager","Managers"],
[0,233,"pc","Member","Members"]
]
const __tpl1 = [
(ui, __r) => (<th key={__r[1]}
													data-native-key={"reporting-timings-" + __r[1]}
													onClick={(event) => ui.activate("reporting-timings-" + __r[1], event)}
												>
													{ui.text("reporting-timings-" + (__r[1] + 1), __r[2])}
												</th>)
]
const __rows1 = [
[0,244,"Person"],
[0,246,"Reporting time"],
[0,248,"Grace"],
[0,250,"Late after"],
[0,252,"End time"],
[0,254,"Shift"],
[0,256,"Working days"]
]
const __tpl2 = [
(ui, __r) => (ui.visible("reporting-timings-" + __r[1]) && (
												<tr key={__r[1]}
													data-native-key={"reporting-timings-" + __r[1]}
													onClick={(event) => ui.activate("reporting-timings-" + __r[1], event)}
												>
													<td data-native-key={"reporting-timings-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-" + (__r[1] + 2), "us")}
															data-native-key={"reporting-timings-" + (__r[1] + 2)}
															checked={ui.checked("reporting-timings-" + (__r[1] + 2), false)}
															onChange={(event) =>
																ui.change("reporting-timings-" + (__r[1] + 2), event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 3)}>
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key={"reporting-timings-" + (__r[1] + 4)}
														>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 5), "avt")}
																title={__r[2]}
																style={{
																	background: __r[3],
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key={"reporting-timings-" + (__r[1] + 5)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 6), __r[4])}
															</span>
															<span data-native-key={"reporting-timings-" + (__r[1] + 7)}>
																<b data-native-key={"reporting-timings-" + (__r[1] + 8)}>
																	{ui.text("reporting-timings-" + (__r[1] + 9), __r[5])}
																</b>
																<small data-native-key={"reporting-timings-" + (__r[1] + 10)}>
																	{ui.text("reporting-timings-" + (__r[1] + 11), __r[6])}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 12)}>
														<b data-native-key={"reporting-timings-" + (__r[1] + 13)}>
															{ui.text("reporting-timings-" + (__r[1] + 14), __r[7])}
														</b>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 15)}>
														{ui.text("reporting-timings-" + (__r[1] + 16), __r[8])}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key={"reporting-timings-" + (__r[1] + 17)}
													>
														{ui.text("reporting-timings-" + (__r[1] + 18), __r[9])}
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 19)}>
														<b data-native-key={"reporting-timings-" + (__r[1] + 20)}>
															{ui.text("reporting-timings-" + (__r[1] + 21), __r[10])}
														</b>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 22)}>
														{ui.text("reporting-timings-" + (__r[1] + 23), "9 h ")}
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 24)}>
														<span
															className={ui.className("reporting-timings-" + (__r[1] + 25), "days")}
															data-native-key={"reporting-timings-" + (__r[1] + 25)}
														>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 26), "on")}
																title={"Mon"}
																data-native-key={"reporting-timings-" + (__r[1] + 26)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 27), "M")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 28), "on")}
																title={"Tue"}
																data-native-key={"reporting-timings-" + (__r[1] + 28)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 29), "T")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 30), "on")}
																title={"Wed"}
																data-native-key={"reporting-timings-" + (__r[1] + 30)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 31), "W")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 32), "on")}
																title={"Thu"}
																data-native-key={"reporting-timings-" + (__r[1] + 32)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 33), "T")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 34), "on")}
																title={"Fri"}
																data-native-key={"reporting-timings-" + (__r[1] + 34)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 35), "F")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 36), "on")}
																title={"Sat"}
																data-native-key={"reporting-timings-" + (__r[1] + 36)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 37), "S")}
															</span>
															<span title={"Sun"} data-native-key={"reporting-timings-" + (__r[1] + 38)}>
																{ui.text("reporting-timings-" + (__r[1] + 39), "S")}
															</span>
														</span>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 40)}>
														<button
															className={ui.className("reporting-timings-" + (__r[1] + 41), "btn sm")}
															data-ted={__r[11]}
															type={"button"}
															data-native-key={"reporting-timings-" + (__r[1] + 41)}
															onClick={(event) => ui.activate("reporting-timings-" + (__r[1] + 41), event)}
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
																data-native-key={"reporting-timings-" + (__r[1] + 42)}
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key={"reporting-timings-" + (__r[1] + 43)}
																></path>
															</svg>
															{ui.text("reporting-timings-" + (__r[1] + 44), "Edit")}
														</button>
													</td>
												</tr>
											)),
(ui, __r) => (ui.visible("reporting-timings-" + __r[1]) && (
												<tr key={__r[1]}
													data-native-key={"reporting-timings-" + __r[1]}
													onClick={(event) => ui.activate("reporting-timings-" + __r[1], event)}
												>
													<td data-native-key={"reporting-timings-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-" + (__r[1] + 2), "us")}
															data-native-key={"reporting-timings-" + (__r[1] + 2)}
															checked={ui.checked("reporting-timings-" + (__r[1] + 2), false)}
															onChange={(event) =>
																ui.change("reporting-timings-" + (__r[1] + 2), event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 3)}>
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key={"reporting-timings-" + (__r[1] + 4)}
														>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 5), "avt")}
																title={__r[2]}
																style={{
																	background: __r[3],
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key={"reporting-timings-" + (__r[1] + 5)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 6), __r[4])}
															</span>
															<span data-native-key={"reporting-timings-" + (__r[1] + 7)}>
																<b data-native-key={"reporting-timings-" + (__r[1] + 8)}>
																	{ui.text("reporting-timings-" + (__r[1] + 9), __r[5])}
																</b>
																<small data-native-key={"reporting-timings-" + (__r[1] + 10)}>
																	{ui.text(
																		"reporting-timings-" + (__r[1] + 11),
																		__r[6],
																	)}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 12)}>
														<b data-native-key={"reporting-timings-" + (__r[1] + 13)}>
															{ui.text("reporting-timings-" + (__r[1] + 14), "09:00 am")}
														</b>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 15)}>
														{ui.text("reporting-timings-" + (__r[1] + 16), "10 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key={"reporting-timings-" + (__r[1] + 17)}
													>
														{ui.text("reporting-timings-" + (__r[1] + 18), "09:10 am")}
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 19)}>
														<b data-native-key={"reporting-timings-" + (__r[1] + 20)}>
															{ui.text("reporting-timings-" + (__r[1] + 21), "06:00 pm")}
														</b>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 22)}>
														{ui.text("reporting-timings-" + (__r[1] + 23), "9 h ")}
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 24)}>
														<span
															className={ui.className("reporting-timings-" + (__r[1] + 25), "days")}
															data-native-key={"reporting-timings-" + (__r[1] + 25)}
														>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 26), "on")}
																title={"Mon"}
																data-native-key={"reporting-timings-" + (__r[1] + 26)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 27), "M")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 28), "on")}
																title={"Tue"}
																data-native-key={"reporting-timings-" + (__r[1] + 28)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 29), "T")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 30), "on")}
																title={"Wed"}
																data-native-key={"reporting-timings-" + (__r[1] + 30)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 31), "W")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 32), "on")}
																title={"Thu"}
																data-native-key={"reporting-timings-" + (__r[1] + 32)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 33), "T")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 34), "on")}
																title={"Fri"}
																data-native-key={"reporting-timings-" + (__r[1] + 34)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 35), "F")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 36), "on")}
																title={"Sat"}
																data-native-key={"reporting-timings-" + (__r[1] + 36)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 37), "S")}
															</span>
															<span title={"Sun"} data-native-key={"reporting-timings-" + (__r[1] + 38)}>
																{ui.text("reporting-timings-" + (__r[1] + 39), "S")}
															</span>
														</span>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 40)}>
														<button
															className={ui.className("reporting-timings-" + (__r[1] + 41), "btn sm")}
															data-ted={__r[7]}
															type={"button"}
															data-native-key={"reporting-timings-" + (__r[1] + 41)}
															onClick={(event) => ui.activate("reporting-timings-" + (__r[1] + 41), event)}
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
																data-native-key={"reporting-timings-" + (__r[1] + 42)}
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key={"reporting-timings-" + (__r[1] + 43)}
																></path>
															</svg>
															{ui.text("reporting-timings-" + (__r[1] + 44), "Edit")}
														</button>
													</td>
												</tr>
											))
]
const __rows2 = [
[0,259,"Rajender Reddy","#F29D1B","RR","Rajender Reddy","Admin · Head office · LB Nagar","09:30 am","15 min","09:45 am","06:30 pm","Rajender Reddy"],
[0,304,"Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Admin · Head office · LB Nagar","09:30 am","15 min","09:45 am","06:30 pm","Naveen Kumar S"],
[0,349,"Dhiraj","#E0574F","D","Dhiraj","Manager · Head office · LB Nagar","09:30 am","15 min","09:45 am","06:30 pm","Dhiraj"],
[0,394,"Priya","#2F5D8A","P","Priya","Manager · Head office · LB Nagar","10:00 am","15 min","10:15 am","07:00 pm","Priya"],
[1,439,"Sneha Verma","#3B82F6","SV","Sneha Verma","Member · Head office · LB Nagar · new timing from 01 Dec","Sneha Verma"],
[1,484,"Akshay","#A855F7","A","Akshay","Member · Jeedimetla branch · new timing from 01 Dec","Akshay"],
[0,529,"Ravi Kumar","#0F766E","RK","Ravi Kumar","Member · Jeedimetla branch","08:30 am","10 min","08:40 am","05:30 pm","Ravi Kumar"],
[0,574,"Anil","#C2410C","A","Anil","Member · Pashamylaram Site Office","08:00 am","10 min","08:10 am","05:00 pm","Anil"]
]
const __tpl3 = [
(ui, __r) => (<span key={__r[1]}
																className={ui.className("reporting-timings-" + __r[1], "on")}
																title={__r[2]}
																data-native-key={"reporting-timings-" + __r[1]}
															>
																{ui.text("reporting-timings-" + (__r[1] + 1), __r[3])}
															</span>),
(ui, __r) => (<span key={__r[1]} title={__r[2]} data-native-key={"reporting-timings-" + __r[1]}>
																{ui.text("reporting-timings-" + (__r[1] + 1), "S")}
															</span>)
]
const __rows3 = [
[0,645,"Mon","M"],
[0,647,"Tue","T"],
[0,649,"Wed","W"],
[0,651,"Thu","T"],
[0,653,"Fri","F"],
[1,655,"Sat"],
[1,657,"Sun"]
]
const __tpl4 = [
(ui, __r) => (<span key={__r[1]}
																className={ui.className("reporting-timings-" + __r[1], "on")}
																title={__r[2]}
																data-native-key={"reporting-timings-" + __r[1]}
															>
																{ui.text("reporting-timings-" + (__r[1] + 1), __r[3])}
															</span>)
]
const __rows4 = [
[0,690,"Mon","M"],
[0,692,"Tue","T"],
[0,694,"Wed","W"],
[0,696,"Thu","T"],
[0,698,"Fri","F"],
[0,700,"Sat","S"]
]
const __tpl5 = [
(ui, __r) => (<span key={__r[1]}
																className={ui.className("reporting-timings-" + __r[1], "on")}
																title={__r[2]}
																data-native-key={"reporting-timings-" + __r[1]}
															>
																{ui.text("reporting-timings-" + (__r[1] + 1), __r[3])}
															</span>)
]
const __rows5 = [
[0,735,"Mon","M"],
[0,737,"Tue","T"],
[0,739,"Wed","W"],
[0,741,"Thu","T"],
[0,743,"Fri","F"],
[0,745,"Sat","S"]
]
const __tpl6 = [
(ui, __r) => (<span key={__r[1]}
																className={ui.className("reporting-timings-" + __r[1], "on")}
																title={__r[2]}
																data-native-key={"reporting-timings-" + __r[1]}
															>
																{ui.text("reporting-timings-" + (__r[1] + 1), __r[3])}
															</span>)
]
const __rows6 = [
[0,780,"Mon","M"],
[0,782,"Tue","T"],
[0,784,"Wed","W"],
[0,786,"Thu","T"],
[0,788,"Fri","F"],
[0,790,"Sat","S"]
]
const __tpl7 = [
(ui, __r) => (<div key={__r[1]}
								className={ui.className("reporting-timings-" + __r[1], "gr")}
								data-native-key={"reporting-timings-" + __r[1]}
							>
								<span
									style={{
										display: "flex",
										gap: "7px",
										alignItems: "center",
										whiteSpace: "nowrap",
										overflow: "hidden",
									}}
									data-native-key={"reporting-timings-" + (__r[1] + 1)}
								>
									<span
										className={ui.className("reporting-timings-" + (__r[1] + 2), "avt")}
										title={__r[2]}
										style={{ background: __r[3], width: "18px", height: "18px", fontSize: "8px" }}
										data-native-key={"reporting-timings-" + (__r[1] + 2)}
									>
										{ui.text("reporting-timings-" + (__r[1] + 3), __r[4])}
									</span>
									{ui.text("reporting-timings-" + (__r[1] + 4), __r[5])}
								</span>
								<div
									className={ui.className("reporting-timings-" + (__r[1] + 5), "gt")}
									data-native-key={"reporting-timings-" + (__r[1] + 5)}
								>
									<div
										className={ui.className("reporting-timings-" + (__r[1] + 6), "gs")}
										style={{ left: __r[6], width: __r[7] }}
										data-native-key={"reporting-timings-" + (__r[1] + 6)}
									>
										{ui.text("reporting-timings-" + (__r[1] + 7), __r[8])}
									</div>
									<div
										className={ui.className("reporting-timings-" + (__r[1] + 8), "gg")}
										style={{ left: __r[9], width: __r[10] }}
										title={"Grace period"}
										data-native-key={"reporting-timings-" + (__r[1] + 8)}
									></div>
								</div>
							</div>)
]
const __rows7 = [
[0,803,"Rajender Reddy","#F29D1B","RR","Rajender Reddy","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"],
[0,812,"Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"],
[0,821,"Dhiraj","#E0574F","D","Dhiraj","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"],
[0,830,"Priya","#2F5D8A","P","Priya","26.666666666666668%","60%","10:00 am – 07:00 pm","26.666666666666668%","1.6666666666666643%"],
[0,839,"Sneha Verma","#3B82F6","SV","Sneha Verma","20%","60%","09:00 am – 06:00 pm","20%","1.1111111111111107%"],
[0,848,"Akshay","#A855F7","A","Akshay","20%","60%","09:00 am – 06:00 pm","20%","1.1111111111111107%"],
[0,857,"Ravi Kumar","#0F766E","RK","Ravi Kumar","16.666666666666664%","60.00000000000001%","08:30 am – 05:30 pm","16.666666666666664%","1.1111111111111143%"],
[0,866,"Anil","#C2410C","A","Anil","13.333333333333334%","59.99999999999999%","08:00 am – 05:00 pm","13.333333333333334%","1.111111111111109%"],
[0,875,"Swapnil Rawal","#2563EB","SR","Swapnil Rawal","26.666666666666668%","56.66666666666667%","10:00 am – 06:30 pm","26.666666666666668%","1.6666666666666643%"],
[0,884,"Ravi Teja","#B45309","RT","Ravi Teja","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"],
[0,893,"Bijay Nayak","#0E7490","BN","Bijay Nayak","20%","60%","09:00 am – 06:00 pm","20%","1.1111111111111107%"],
[0,902,"Amit Patil","#9D174D","AP","Amit Patil","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"]
]
const __tpl8 = [
(ui, __r) => (<span key={__r[1]} data-native-key={"reporting-timings-" + __r[1]}>
										{ui.text("reporting-timings-" + (__r[1] + 1), __r[2])}
									</span>)
]
const __rows8 = [
[0,914,"6 am"],
[0,916,"9 am"],
[0,918,"12 pm"],
[0,920,"3 pm"],
[0,922,"6 pm"],
[0,924,"9 pm"]
]
const __tpl9 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"reporting-timings-" + __r[1]}>
											{ui.text("reporting-timings-" + (__r[1] + 1), __r[2])}
										</option>)
]
const __rows9 = [
[0,941,"Rajender Reddy"],
[0,943,"Naveen Kumar S"],
[0,945,"Dhiraj"],
[0,947,"Priya"],
[0,949,"Sneha Verma"],
[0,951,"Akshay"],
[0,953,"Ravi Kumar"],
[0,955,"Anil"],
[0,957,"Swapnil Rawal"],
[0,959,"Ravi Teja"],
[0,961,"Bijay Nayak"],
[0,963,"Amit Patil"]
]
const __tpl10 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"reporting-timings-" + __r[1]}></rect>)
]
const __rows10 = [
[0,16,"3","3"],
[0,17,"14","3"],
[0,18,"3","14"],
[0,19,"14","14"]
]
const __tpl11 = [
(ui, __r) => (<button key={__r[1]}
									className={ui.className("reporting-timings-" + __r[1], __r[2])}
									data-srf={__r[3]}
									type={"button"}
									data-native-key={"reporting-timings-" + __r[1]}
									onClick={(event) => ui.activate("reporting-timings-" + __r[1], event)}
								>
									{ui.text("reporting-timings-" + (__r[1] + 1), __r[4])}
								</button>)
]
const __rows11 = [
[0,227,"pc on","All","Everyone"],
[0,229,"pc","Admin","Admins"],
[0,231,"pc","Manager","Managers"],
[0,233,"pc","Member","Members"]
]
const __tpl12 = [
(ui, __r) => (<th key={__r[1]}
													data-native-key={"reporting-timings-" + __r[1]}
													onClick={(event) => ui.activate("reporting-timings-" + __r[1], event)}
												>
													{ui.text("reporting-timings-" + (__r[1] + 1), __r[2])}
												</th>)
]
const __rows12 = [
[0,244,"Person"],
[0,246,"Reporting time"],
[0,248,"Grace"],
[0,250,"Late after"],
[0,252,"End time"],
[0,254,"Shift"],
[0,256,"Working days"]
]
const __tpl13 = [
(ui, __r) => (ui.visible("reporting-timings-" + __r[1]) && (
												<tr key={__r[1]}
													data-native-key={"reporting-timings-" + __r[1]}
													onClick={(event) => ui.activate("reporting-timings-" + __r[1], event)}
												>
													<td data-native-key={"reporting-timings-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-" + (__r[1] + 2), "us")}
															data-native-key={"reporting-timings-" + (__r[1] + 2)}
															checked={ui.checked("reporting-timings-" + (__r[1] + 2), false)}
															onChange={(event) =>
																ui.change("reporting-timings-" + (__r[1] + 2), event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 3)}>
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key={"reporting-timings-" + (__r[1] + 4)}
														>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 5), "avt")}
																title={__r[2]}
																style={{
																	background: __r[3],
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key={"reporting-timings-" + (__r[1] + 5)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 6), __r[4])}
															</span>
															<span data-native-key={"reporting-timings-" + (__r[1] + 7)}>
																<b data-native-key={"reporting-timings-" + (__r[1] + 8)}>
																	{ui.text("reporting-timings-" + (__r[1] + 9), __r[5])}
																</b>
																<small data-native-key={"reporting-timings-" + (__r[1] + 10)}>
																	{ui.text("reporting-timings-" + (__r[1] + 11), __r[6])}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 12)}>
														<b data-native-key={"reporting-timings-" + (__r[1] + 13)}>
															{ui.text("reporting-timings-" + (__r[1] + 14), __r[7])}
														</b>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 15)}>
														{ui.text("reporting-timings-" + (__r[1] + 16), __r[8])}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key={"reporting-timings-" + (__r[1] + 17)}
													>
														{ui.text("reporting-timings-" + (__r[1] + 18), __r[9])}
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 19)}>
														<b data-native-key={"reporting-timings-" + (__r[1] + 20)}>
															{ui.text("reporting-timings-" + (__r[1] + 21), __r[10])}
														</b>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 22)}>
														{ui.text("reporting-timings-" + (__r[1] + 23), "9 h ")}
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 24)}>
														<span
															className={ui.className("reporting-timings-" + (__r[1] + 25), "days")}
															data-native-key={"reporting-timings-" + (__r[1] + 25)}
														>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 26), "on")}
																title={"Mon"}
																data-native-key={"reporting-timings-" + (__r[1] + 26)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 27), "M")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 28), "on")}
																title={"Tue"}
																data-native-key={"reporting-timings-" + (__r[1] + 28)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 29), "T")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 30), "on")}
																title={"Wed"}
																data-native-key={"reporting-timings-" + (__r[1] + 30)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 31), "W")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 32), "on")}
																title={"Thu"}
																data-native-key={"reporting-timings-" + (__r[1] + 32)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 33), "T")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 34), "on")}
																title={"Fri"}
																data-native-key={"reporting-timings-" + (__r[1] + 34)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 35), "F")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 36), "on")}
																title={"Sat"}
																data-native-key={"reporting-timings-" + (__r[1] + 36)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 37), "S")}
															</span>
															<span title={"Sun"} data-native-key={"reporting-timings-" + (__r[1] + 38)}>
																{ui.text("reporting-timings-" + (__r[1] + 39), "S")}
															</span>
														</span>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 40)}>
														<button
															className={ui.className("reporting-timings-" + (__r[1] + 41), "btn sm")}
															data-ted={__r[11]}
															type={"button"}
															data-native-key={"reporting-timings-" + (__r[1] + 41)}
															onClick={(event) => ui.activate("reporting-timings-" + (__r[1] + 41), event)}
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
																data-native-key={"reporting-timings-" + (__r[1] + 42)}
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key={"reporting-timings-" + (__r[1] + 43)}
																></path>
															</svg>
															{ui.text("reporting-timings-" + (__r[1] + 44), "Edit")}
														</button>
													</td>
												</tr>
											)),
(ui, __r) => (ui.visible("reporting-timings-" + __r[1]) && (
												<tr key={__r[1]}
													data-native-key={"reporting-timings-" + __r[1]}
													onClick={(event) => ui.activate("reporting-timings-" + __r[1], event)}
												>
													<td data-native-key={"reporting-timings-" + (__r[1] + 1)}>
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-" + (__r[1] + 2), "us")}
															data-native-key={"reporting-timings-" + (__r[1] + 2)}
															checked={ui.checked("reporting-timings-" + (__r[1] + 2), false)}
															onChange={(event) =>
																ui.change("reporting-timings-" + (__r[1] + 2), event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 3)}>
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key={"reporting-timings-" + (__r[1] + 4)}
														>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 5), "avt")}
																title={__r[2]}
																style={{
																	background: __r[3],
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key={"reporting-timings-" + (__r[1] + 5)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 6), __r[4])}
															</span>
															<span data-native-key={"reporting-timings-" + (__r[1] + 7)}>
																<b data-native-key={"reporting-timings-" + (__r[1] + 8)}>
																	{ui.text("reporting-timings-" + (__r[1] + 9), __r[5])}
																</b>
																<small data-native-key={"reporting-timings-" + (__r[1] + 10)}>
																	{ui.text(
																		"reporting-timings-" + (__r[1] + 11),
																		__r[6],
																	)}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 12)}>
														<b data-native-key={"reporting-timings-" + (__r[1] + 13)}>
															{ui.text("reporting-timings-" + (__r[1] + 14), "09:00 am")}
														</b>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 15)}>
														{ui.text("reporting-timings-" + (__r[1] + 16), "10 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key={"reporting-timings-" + (__r[1] + 17)}
													>
														{ui.text("reporting-timings-" + (__r[1] + 18), "09:10 am")}
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 19)}>
														<b data-native-key={"reporting-timings-" + (__r[1] + 20)}>
															{ui.text("reporting-timings-" + (__r[1] + 21), "06:00 pm")}
														</b>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 22)}>
														{ui.text("reporting-timings-" + (__r[1] + 23), "9 h ")}
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 24)}>
														<span
															className={ui.className("reporting-timings-" + (__r[1] + 25), "days")}
															data-native-key={"reporting-timings-" + (__r[1] + 25)}
														>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 26), "on")}
																title={"Mon"}
																data-native-key={"reporting-timings-" + (__r[1] + 26)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 27), "M")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 28), "on")}
																title={"Tue"}
																data-native-key={"reporting-timings-" + (__r[1] + 28)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 29), "T")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 30), "on")}
																title={"Wed"}
																data-native-key={"reporting-timings-" + (__r[1] + 30)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 31), "W")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 32), "on")}
																title={"Thu"}
																data-native-key={"reporting-timings-" + (__r[1] + 32)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 33), "T")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 34), "on")}
																title={"Fri"}
																data-native-key={"reporting-timings-" + (__r[1] + 34)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 35), "F")}
															</span>
															<span
																className={ui.className("reporting-timings-" + (__r[1] + 36), "on")}
																title={"Sat"}
																data-native-key={"reporting-timings-" + (__r[1] + 36)}
															>
																{ui.text("reporting-timings-" + (__r[1] + 37), "S")}
															</span>
															<span title={"Sun"} data-native-key={"reporting-timings-" + (__r[1] + 38)}>
																{ui.text("reporting-timings-" + (__r[1] + 39), "S")}
															</span>
														</span>
													</td>
													<td data-native-key={"reporting-timings-" + (__r[1] + 40)}>
														<button
															className={ui.className("reporting-timings-" + (__r[1] + 41), "btn sm")}
															data-ted={__r[7]}
															type={"button"}
															data-native-key={"reporting-timings-" + (__r[1] + 41)}
															onClick={(event) => ui.activate("reporting-timings-" + (__r[1] + 41), event)}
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
																data-native-key={"reporting-timings-" + (__r[1] + 42)}
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key={"reporting-timings-" + (__r[1] + 43)}
																></path>
															</svg>
															{ui.text("reporting-timings-" + (__r[1] + 44), "Edit")}
														</button>
													</td>
												</tr>
											))
]
const __rows13 = [
[0,259,"Rajender Reddy","#F29D1B","RR","Rajender Reddy","Admin · Head office · LB Nagar","09:30 am","15 min","09:45 am","06:30 pm","Rajender Reddy"],
[0,304,"Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","Admin · Head office · LB Nagar","09:30 am","15 min","09:45 am","06:30 pm","Naveen Kumar S"],
[0,349,"Dhiraj","#E0574F","D","Dhiraj","Manager · Head office · LB Nagar","09:30 am","15 min","09:45 am","06:30 pm","Dhiraj"],
[0,394,"Priya","#2F5D8A","P","Priya","Manager · Head office · LB Nagar","10:00 am","15 min","10:15 am","07:00 pm","Priya"],
[1,439,"Sneha Verma","#3B82F6","SV","Sneha Verma","Member · Head office · LB Nagar · new timing from 01 Dec","Sneha Verma"],
[1,484,"Akshay","#A855F7","A","Akshay","Member · Jeedimetla branch · new timing from 01 Dec","Akshay"],
[0,529,"Ravi Kumar","#0F766E","RK","Ravi Kumar","Member · Jeedimetla branch","08:30 am","10 min","08:40 am","05:30 pm","Ravi Kumar"],
[0,574,"Anil","#C2410C","A","Anil","Member · Pashamylaram Site Office","08:00 am","10 min","08:10 am","05:00 pm","Anil"]
]
const __tpl14 = [
(ui, __r) => (<span key={__r[1]}
																className={ui.className("reporting-timings-" + __r[1], "on")}
																title={__r[2]}
																data-native-key={"reporting-timings-" + __r[1]}
															>
																{ui.text("reporting-timings-" + (__r[1] + 1), __r[3])}
															</span>),
(ui, __r) => (<span key={__r[1]} title={__r[2]} data-native-key={"reporting-timings-" + __r[1]}>
																{ui.text("reporting-timings-" + (__r[1] + 1), "S")}
															</span>)
]
const __rows14 = [
[0,645,"Mon","M"],
[0,647,"Tue","T"],
[0,649,"Wed","W"],
[0,651,"Thu","T"],
[0,653,"Fri","F"],
[1,655,"Sat"],
[1,657,"Sun"]
]
const __tpl15 = [
(ui, __r) => (<span key={__r[1]}
																className={ui.className("reporting-timings-" + __r[1], "on")}
																title={__r[2]}
																data-native-key={"reporting-timings-" + __r[1]}
															>
																{ui.text("reporting-timings-" + (__r[1] + 1), __r[3])}
															</span>)
]
const __rows15 = [
[0,690,"Mon","M"],
[0,692,"Tue","T"],
[0,694,"Wed","W"],
[0,696,"Thu","T"],
[0,698,"Fri","F"],
[0,700,"Sat","S"]
]
const __tpl16 = [
(ui, __r) => (<span key={__r[1]}
																className={ui.className("reporting-timings-" + __r[1], "on")}
																title={__r[2]}
																data-native-key={"reporting-timings-" + __r[1]}
															>
																{ui.text("reporting-timings-" + (__r[1] + 1), __r[3])}
															</span>)
]
const __rows16 = [
[0,735,"Mon","M"],
[0,737,"Tue","T"],
[0,739,"Wed","W"],
[0,741,"Thu","T"],
[0,743,"Fri","F"],
[0,745,"Sat","S"]
]
const __tpl17 = [
(ui, __r) => (<span key={__r[1]}
																className={ui.className("reporting-timings-" + __r[1], "on")}
																title={__r[2]}
																data-native-key={"reporting-timings-" + __r[1]}
															>
																{ui.text("reporting-timings-" + (__r[1] + 1), __r[3])}
															</span>)
]
const __rows17 = [
[0,780,"Mon","M"],
[0,782,"Tue","T"],
[0,784,"Wed","W"],
[0,786,"Thu","T"],
[0,788,"Fri","F"],
[0,790,"Sat","S"]
]
const __tpl18 = [
(ui, __r) => (<div key={__r[1]}
								className={ui.className("reporting-timings-" + __r[1], "gr")}
								data-native-key={"reporting-timings-" + __r[1]}
							>
								<span
									style={{
										display: "flex",
										gap: "7px",
										alignItems: "center",
										whiteSpace: "nowrap",
										overflow: "hidden",
									}}
									data-native-key={"reporting-timings-" + (__r[1] + 1)}
								>
									<span
										className={ui.className("reporting-timings-" + (__r[1] + 2), "avt")}
										title={__r[2]}
										style={{ background: __r[3], width: "18px", height: "18px", fontSize: "8px" }}
										data-native-key={"reporting-timings-" + (__r[1] + 2)}
									>
										{ui.text("reporting-timings-" + (__r[1] + 3), __r[4])}
									</span>
									{ui.text("reporting-timings-" + (__r[1] + 4), __r[5])}
								</span>
								<div
									className={ui.className("reporting-timings-" + (__r[1] + 5), "gt")}
									data-native-key={"reporting-timings-" + (__r[1] + 5)}
								>
									<div
										className={ui.className("reporting-timings-" + (__r[1] + 6), "gs")}
										style={{ left: __r[6], width: __r[7] }}
										data-native-key={"reporting-timings-" + (__r[1] + 6)}
									>
										{ui.text("reporting-timings-" + (__r[1] + 7), __r[8])}
									</div>
									<div
										className={ui.className("reporting-timings-" + (__r[1] + 8), "gg")}
										style={{ left: __r[9], width: __r[10] }}
										title={"Grace period"}
										data-native-key={"reporting-timings-" + (__r[1] + 8)}
									></div>
								</div>
							</div>)
]
const __rows18 = [
[0,803,"Rajender Reddy","#F29D1B","RR","Rajender Reddy","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"],
[0,812,"Naveen Kumar S","#6B5BD6","NK","Naveen Kumar S","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"],
[0,821,"Dhiraj","#E0574F","D","Dhiraj","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"],
[0,830,"Priya","#2F5D8A","P","Priya","26.666666666666668%","60%","10:00 am – 07:00 pm","26.666666666666668%","1.6666666666666643%"],
[0,839,"Sneha Verma","#3B82F6","SV","Sneha Verma","20%","60%","09:00 am – 06:00 pm","20%","1.1111111111111107%"],
[0,848,"Akshay","#A855F7","A","Akshay","20%","60%","09:00 am – 06:00 pm","20%","1.1111111111111107%"],
[0,857,"Ravi Kumar","#0F766E","RK","Ravi Kumar","16.666666666666664%","60.00000000000001%","08:30 am – 05:30 pm","16.666666666666664%","1.1111111111111143%"],
[0,866,"Anil","#C2410C","A","Anil","13.333333333333334%","59.99999999999999%","08:00 am – 05:00 pm","13.333333333333334%","1.111111111111109%"],
[0,875,"Swapnil Rawal","#2563EB","SR","Swapnil Rawal","26.666666666666668%","56.66666666666667%","10:00 am – 06:30 pm","26.666666666666668%","1.6666666666666643%"],
[0,884,"Ravi Teja","#B45309","RT","Ravi Teja","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"],
[0,893,"Bijay Nayak","#0E7490","BN","Bijay Nayak","20%","60%","09:00 am – 06:00 pm","20%","1.1111111111111107%"],
[0,902,"Amit Patil","#9D174D","AP","Amit Patil","23.333333333333332%","60.000000000000014%","09:30 am – 06:30 pm","23.333333333333332%","1.6666666666666679%"]
]
const __tpl19 = [
(ui, __r) => (<span key={__r[1]} data-native-key={"reporting-timings-" + __r[1]}>
										{ui.text("reporting-timings-" + (__r[1] + 1), __r[2])}
									</span>)
]
const __rows19 = [
[0,914,"6 am"],
[0,916,"9 am"],
[0,918,"12 pm"],
[0,920,"3 pm"],
[0,922,"6 pm"],
[0,924,"9 pm"]
]
const __tpl20 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"reporting-timings-" + __r[1]}>
											{ui.text("reporting-timings-" + (__r[1] + 1), __r[2])}
										</option>)
]
const __rows20 = [
[0,941,"Rajender Reddy"],
[0,943,"Naveen Kumar S"],
[0,945,"Dhiraj"],
[0,947,"Priya"],
[0,949,"Sneha Verma"],
[0,951,"Akshay"],
[0,953,"Ravi Kumar"],
[0,955,"Anil"],
[0,957,"Swapnil Rawal"],
[0,959,"Ravi Teja"],
[0,961,"Bijay Nayak"],
[0,963,"Amit Patil"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ReportingTimingsScreen({ ui, shell = false }) {
	if (shell) return (
<div
					className={ui.className("reporting-timings-166", "wrap")}
					id={"view"}
					data-native-key="reporting-timings-166"
				>
					<div
						className={ui.className("reporting-timings-167", "hd")}
						data-native-key="reporting-timings-167"
					>
						<div data-native-key="reporting-timings-168">
							<h1 data-native-key="reporting-timings-169">
								{ui.heading("reporting-timings-170", "Set")}
								<em data-native-key="reporting-timings-171">{ui.text("reporting-timings-172", "tings.")}</em>
							</h1>
							<div
								className={ui.className("reporting-timings-173", "sub")}
								data-native-key="reporting-timings-173"
							>
								{ui.text(
									"reporting-timings-174",
									"Company-wide settings for Grid. Changes are recorded in System Activity.",
								)}
							</div>
						</div>
					</div>
					<nav
						className={ui.className("reporting-timings-175", "snav")}
						data-native-key="reporting-timings-175"
					>
						<a
							data-st={"general"}
							data-native-key="reporting-timings-176"
							onClick={(event) => ui.activate("reporting-timings-176", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-177"
							>
								<circle cx={"12"} cy={"12"} r={"3"} data-native-key="reporting-timings-178"></circle>
								<path
									d={
										"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
									}
									data-native-key="reporting-timings-179"
								></path>
							</svg>
							{ui.text("reporting-timings-180", "General")}
						</a>
						<a
							data-st={"roles"}
							data-native-key="reporting-timings-181"
							onClick={(event) => ui.activate("reporting-timings-181", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-182"
							>
								<path
									d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
									data-native-key="reporting-timings-183"
								></path>
							</svg>
							{ui.text("reporting-timings-184", "Roles & permissions")}
						</a>
						<a
							data-st={"timings"}
							className={ui.className("reporting-timings-185", "on")}
							data-native-key="reporting-timings-185"
							onClick={(event) => ui.activate("reporting-timings-185", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-186"
							>
								<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-187"></circle>
								<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-188"></path>
							</svg>
							{ui.text("reporting-timings-189", "Reporting timings")}
						</a>
						<a
							data-st={"leave"}
							data-native-key="reporting-timings-190"
							onClick={(event) => ui.activate("reporting-timings-190", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-191"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="reporting-timings-192"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="reporting-timings-193"></path>
							</svg>
							{ui.text("reporting-timings-194", "Leave policy")}
						</a>
						<a
							data-st={"notif"}
							data-native-key="reporting-timings-195"
							onClick={(event) => ui.activate("reporting-timings-195", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-196"
							>
								<path
									d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
									data-native-key="reporting-timings-197"
								></path>
							</svg>
							{ui.text("reporting-timings-198", "Notifications")}
						</a>
						<a
							data-st={"channels"}
							data-native-key="reporting-timings-199"
							onClick={(event) => ui.activate("reporting-timings-199", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-200"
							>
								<path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="reporting-timings-201"></path>
								<path
									d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
									data-native-key="reporting-timings-202"
								></path>
							</svg>
							{ui.text("reporting-timings-203", "Email & WhatsApp")}
						</a>
						<a
							data-st={"offices"}
							data-native-key="reporting-timings-204"
							onClick={(event) => ui.activate("reporting-timings-204", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-205"
							>
								<rect
									x={"5"}
									y={"3"}
									width={"14"}
									height={"18"}
									rx={"1"}
									data-native-key="reporting-timings-206"
								></rect>
								<path
									d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
									data-native-key="reporting-timings-207"
								></path>
							</svg>
							{ui.text("reporting-timings-208", "Offices")}
						</a>
					</nav>
					<div
						className={ui.className("reporting-timings-209", "panel")}
						style={{ padding: "18px 20px" }}
						data-native-key="reporting-timings-209"
					>
						<h3
							style={{ marginBottom: "4px" }}
							data-native-key="reporting-timings-210"
							onClick={(event) => ui.fold("reporting-timings-210", event)}
						>
							{ui.text("reporting-timings-211", "Reporting timings for each person")}
						</h3>
						<div
							className={ui.className("reporting-timings-212", "note")}
							style={{ marginBottom: "12px" }}
							data-native-key="reporting-timings-212"
						>
							{ui.text(
								"reporting-timings-213",
								"Every user has their own reporting time, end time and grace period — not tied to their position. Attendance and Field Activity use these to mark ",
							)}
							<b data-native-key="reporting-timings-214">{ui.text("reporting-timings-215", "Late")}</b>
							{ui.text("reporting-timings-216", " (check-in after the grace period) and ")}
							<b data-native-key="reporting-timings-217">{ui.text("reporting-timings-218", "Early leave")}</b>
							{ui.text(
								"reporting-timings-219",
								" (check-out before the end time). A new user starts at 09:30 am – 06:30 pm with 15 min grace until you set their own timing.",
							)}
						</div>
						<div
							style={{
								display: "flex",
								gap: "10px",
								alignItems: "center",
								flexWrap: "wrap",
								marginBottom: "10px",
							}}
							data-native-key="reporting-timings-220"
						>
							<label
								className={ui.className("reporting-timings-221", "pill")}
								style={{ padding: "6px 12px" }}
								data-native-key="reporting-timings-221"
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
									data-native-key="reporting-timings-222"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="reporting-timings-223"></circle>
									<path d={"m20 20-3.5-3.5"} data-native-key="reporting-timings-224"></path>
								</svg>
								<input
									id={"sq"}
									placeholder={"Search name or office"}
									style={{ width: "170px" }}
									data-native-key="reporting-timings-225"
									value={ui.value("reporting-timings-225", "")}
									onChange={(event) => ui.change("reporting-timings-225", event.target.value, event)}
								/>
							</label>
							<div
								className={ui.className("reporting-timings-226", "grp")}
								style={{ display: "flex", gap: "6px" }}
								data-native-key="reporting-timings-226"
							>
								{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
							</div>
							<span style={{ flex: "1" }} data-native-key="reporting-timings-235"></span>
							<span
								className={ui.className("reporting-timings-236", "note")}
								data-native-key="reporting-timings-236"
							>
								{ui.text("reporting-timings-237", "12 of 12 people")}
							</span>
						</div>
						<div
							className={ui.className("reporting-timings-238", "tw")}
							data-native-key="reporting-timings-238"
						>
							<table
								className={ui.className("reporting-timings-239", "at rt")}
								data-native-key="reporting-timings-239"
							>
								<tbody data-native-key="reporting-timings-240">
									{ui.rows(
										"reporting-timings-240",
										<>
											<tr
												data-native-key="reporting-timings-241"
												onClick={(event) => ui.activate("reporting-timings-241", event)}
											>
												<th
													style={{ width: "34px" }}
													data-native-key="reporting-timings-242"
													onClick={(event) => ui.activate("reporting-timings-242", event)}
												>
													<input
														type={"checkbox"}
														id={"sall"}
														data-native-key="reporting-timings-243"
														checked={ui.checked("reporting-timings-243", false)}
														onChange={(event) =>
															ui.change("reporting-timings-243", event.target.checked, event)
														}
													/>
												</th>
												{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
												<th
													data-native-key="reporting-timings-258"
													onClick={(event) => ui.activate("reporting-timings-258", event)}
												></th>
											</tr>
											{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
											{ui.visible("reporting-timings-619") && (
												<tr
													data-native-key="reporting-timings-619"
													onClick={(event) => ui.activate("reporting-timings-619", event)}
												>
													<td data-native-key="reporting-timings-620">
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-621", "us")}
															data-native-key="reporting-timings-621"
															checked={ui.checked("reporting-timings-621", false)}
															onChange={(event) =>
																ui.change("reporting-timings-621", event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key="reporting-timings-622">
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key="reporting-timings-623"
														>
															<span
																className={ui.className("reporting-timings-624", "avt")}
																title={"Swapnil Rawal"}
																style={{
																	background: "#2563EB",
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key="reporting-timings-624"
															>
																{ui.text("reporting-timings-625", "SR")}
															</span>
															<span data-native-key="reporting-timings-626">
																<b data-native-key="reporting-timings-627">
																	{ui.text("reporting-timings-628", "Swapnil Rawal")}
																</b>
																<small data-native-key="reporting-timings-629">
																	{ui.text("reporting-timings-630", "Member · Head office · LB Nagar")}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-631">
														<b data-native-key="reporting-timings-632">
															{ui.text("reporting-timings-633", "10:00 am")}
														</b>
													</td>
													<td data-native-key="reporting-timings-634">
														{ui.text("reporting-timings-635", "15 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key="reporting-timings-636"
													>
														{ui.text("reporting-timings-637", "10:15 am")}
													</td>
													<td data-native-key="reporting-timings-638">
														<b data-native-key="reporting-timings-639">
															{ui.text("reporting-timings-640", "06:30 pm")}
														</b>
													</td>
													<td data-native-key="reporting-timings-641">
														{ui.text("reporting-timings-642", "8 h 30 min")}
													</td>
													<td data-native-key="reporting-timings-643">
														<span
															className={ui.className("reporting-timings-644", "days")}
															data-native-key="reporting-timings-644"
														>
															{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
														</span>
													</td>
													<td data-native-key="reporting-timings-659">
														<button
															className={ui.className("reporting-timings-660", "btn sm")}
															data-ted={"Swapnil Rawal"}
															type={"button"}
															data-native-key="reporting-timings-660"
															onClick={(event) => ui.activate("reporting-timings-660", event)}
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
																data-native-key="reporting-timings-661"
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key="reporting-timings-662"
																></path>
															</svg>
															{ui.text("reporting-timings-663", "Edit")}
														</button>
													</td>
												</tr>
											)}
											{ui.visible("reporting-timings-664") && (
												<tr
													data-native-key="reporting-timings-664"
													onClick={(event) => ui.activate("reporting-timings-664", event)}
												>
													<td data-native-key="reporting-timings-665">
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-666", "us")}
															data-native-key="reporting-timings-666"
															checked={ui.checked("reporting-timings-666", false)}
															onChange={(event) =>
																ui.change("reporting-timings-666", event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key="reporting-timings-667">
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key="reporting-timings-668"
														>
															<span
																className={ui.className("reporting-timings-669", "avt")}
																title={"Ravi Teja"}
																style={{
																	background: "#B45309",
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key="reporting-timings-669"
															>
																{ui.text("reporting-timings-670", "RT")}
															</span>
															<span data-native-key="reporting-timings-671">
																<b data-native-key="reporting-timings-672">
																	{ui.text("reporting-timings-673", "Ravi Teja")}
																</b>
																<small data-native-key="reporting-timings-674">
																	{ui.text("reporting-timings-675", "Member · Head office · LB Nagar")}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-676">
														<b data-native-key="reporting-timings-677">
															{ui.text("reporting-timings-678", "09:30 am")}
														</b>
													</td>
													<td data-native-key="reporting-timings-679">
														{ui.text("reporting-timings-680", "15 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key="reporting-timings-681"
													>
														{ui.text("reporting-timings-682", "09:45 am")}
													</td>
													<td data-native-key="reporting-timings-683">
														<b data-native-key="reporting-timings-684">
															{ui.text("reporting-timings-685", "06:30 pm")}
														</b>
													</td>
													<td data-native-key="reporting-timings-686">
														{ui.text("reporting-timings-687", "9 h ")}
													</td>
													<td data-native-key="reporting-timings-688">
														<span
															className={ui.className("reporting-timings-689", "days")}
															data-native-key="reporting-timings-689"
														>
															{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
															<span title={"Sun"} data-native-key="reporting-timings-702">
																{ui.text("reporting-timings-703", "S")}
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-704">
														<button
															className={ui.className("reporting-timings-705", "btn sm")}
															data-ted={"Ravi Teja"}
															type={"button"}
															data-native-key="reporting-timings-705"
															onClick={(event) => ui.activate("reporting-timings-705", event)}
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
																data-native-key="reporting-timings-706"
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key="reporting-timings-707"
																></path>
															</svg>
															{ui.text("reporting-timings-708", "Edit")}
														</button>
													</td>
												</tr>
											)}
											{ui.visible("reporting-timings-709") && (
												<tr
													data-native-key="reporting-timings-709"
													onClick={(event) => ui.activate("reporting-timings-709", event)}
												>
													<td data-native-key="reporting-timings-710">
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-711", "us")}
															data-native-key="reporting-timings-711"
															checked={ui.checked("reporting-timings-711", false)}
															onChange={(event) =>
																ui.change("reporting-timings-711", event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key="reporting-timings-712">
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key="reporting-timings-713"
														>
															<span
																className={ui.className("reporting-timings-714", "avt")}
																title={"Bijay Nayak"}
																style={{
																	background: "#0E7490",
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key="reporting-timings-714"
															>
																{ui.text("reporting-timings-715", "BN")}
															</span>
															<span data-native-key="reporting-timings-716">
																<b data-native-key="reporting-timings-717">
																	{ui.text("reporting-timings-718", "Bijay Nayak")}
																</b>
																<small data-native-key="reporting-timings-719">
																	{ui.text("reporting-timings-720", "Member · Head office · LB Nagar")}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-721">
														<b data-native-key="reporting-timings-722">
															{ui.text("reporting-timings-723", "09:00 am")}
														</b>
													</td>
													<td data-native-key="reporting-timings-724">
														{ui.text("reporting-timings-725", "10 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key="reporting-timings-726"
													>
														{ui.text("reporting-timings-727", "09:10 am")}
													</td>
													<td data-native-key="reporting-timings-728">
														<b data-native-key="reporting-timings-729">
															{ui.text("reporting-timings-730", "06:00 pm")}
														</b>
													</td>
													<td data-native-key="reporting-timings-731">
														{ui.text("reporting-timings-732", "9 h ")}
													</td>
													<td data-native-key="reporting-timings-733">
														<span
															className={ui.className("reporting-timings-734", "days")}
															data-native-key="reporting-timings-734"
														>
															{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
															<span title={"Sun"} data-native-key="reporting-timings-747">
																{ui.text("reporting-timings-748", "S")}
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-749">
														<button
															className={ui.className("reporting-timings-750", "btn sm")}
															data-ted={"Bijay Nayak"}
															type={"button"}
															data-native-key="reporting-timings-750"
															onClick={(event) => ui.activate("reporting-timings-750", event)}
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
																data-native-key="reporting-timings-751"
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key="reporting-timings-752"
																></path>
															</svg>
															{ui.text("reporting-timings-753", "Edit")}
														</button>
													</td>
												</tr>
											)}
											{ui.visible("reporting-timings-754") && (
												<tr
													data-native-key="reporting-timings-754"
													onClick={(event) => ui.activate("reporting-timings-754", event)}
												>
													<td data-native-key="reporting-timings-755">
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-756", "us")}
															data-native-key="reporting-timings-756"
															checked={ui.checked("reporting-timings-756", false)}
															onChange={(event) =>
																ui.change("reporting-timings-756", event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key="reporting-timings-757">
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key="reporting-timings-758"
														>
															<span
																className={ui.className("reporting-timings-759", "avt")}
																title={"Amit Patil"}
																style={{
																	background: "#9D174D",
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key="reporting-timings-759"
															>
																{ui.text("reporting-timings-760", "AP")}
															</span>
															<span data-native-key="reporting-timings-761">
																<b data-native-key="reporting-timings-762">
																	{ui.text("reporting-timings-763", "Amit Patil")}
																</b>
																<small data-native-key="reporting-timings-764">
																	{ui.text("reporting-timings-765", "Member · Head office · LB Nagar")}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-766">
														<b data-native-key="reporting-timings-767">
															{ui.text("reporting-timings-768", "09:30 am")}
														</b>
													</td>
													<td data-native-key="reporting-timings-769">
														{ui.text("reporting-timings-770", "15 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key="reporting-timings-771"
													>
														{ui.text("reporting-timings-772", "09:45 am")}
													</td>
													<td data-native-key="reporting-timings-773">
														<b data-native-key="reporting-timings-774">
															{ui.text("reporting-timings-775", "06:30 pm")}
														</b>
													</td>
													<td data-native-key="reporting-timings-776">
														{ui.text("reporting-timings-777", "9 h ")}
													</td>
													<td data-native-key="reporting-timings-778">
														<span
															className={ui.className("reporting-timings-779", "days")}
															data-native-key="reporting-timings-779"
														>
															{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
															<span title={"Sun"} data-native-key="reporting-timings-792">
																{ui.text("reporting-timings-793", "S")}
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-794">
														<button
															className={ui.className("reporting-timings-795", "btn sm")}
															data-ted={"Amit Patil"}
															type={"button"}
															data-native-key="reporting-timings-795"
															onClick={(event) => ui.activate("reporting-timings-795", event)}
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
																data-native-key="reporting-timings-796"
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key="reporting-timings-797"
																></path>
															</svg>
															{ui.text("reporting-timings-798", "Edit")}
														</button>
													</td>
												</tr>
											)}
										</>,
									)}
								</tbody>
							</table>
						</div>
					</div>
					<div
						style={{ display: "grid", gridTemplateColumns: "minmax(0,1.3fr) minmax(0,1fr)", gap: "16px" }}
						data-native-key="reporting-timings-799"
					>
						<div
							className={ui.className("reporting-timings-800", "panel glance")}
							style={{ padding: "16px 18px" }}
							data-native-key="reporting-timings-800"
						>
							<h3
								data-native-key="reporting-timings-801"
								onClick={(event) => ui.fold("reporting-timings-801", event)}
							>
								{ui.text("reporting-timings-802", "Day at a glance")}
							</h3>
							{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
							<div
								className={ui.className("reporting-timings-911", "gax")}
								data-native-key="reporting-timings-911"
							>
								<span data-native-key="reporting-timings-912"></span>
								<div data-native-key="reporting-timings-913">
									{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-926", "lg2")}
								data-native-key="reporting-timings-926"
							>
								<span data-native-key="reporting-timings-927">
									<i style={{ background: "var(--primary)" }} data-native-key="reporting-timings-928"></i>
									{ui.text("reporting-timings-929", "Working hours")}
								</span>
								<span data-native-key="reporting-timings-930">
									<i style={{ background: "var(--gold)" }} data-native-key="reporting-timings-931"></i>
									{ui.text("reporting-timings-932", "Grace period")}
								</span>
							</div>
						</div>
						<div
							className={ui.className("reporting-timings-933", "panel")}
							style={{ padding: "16px 18px" }}
							data-native-key="reporting-timings-933"
						>
							<h3
								data-native-key="reporting-timings-934"
								onClick={(event) => ui.fold("reporting-timings-934", event)}
							>
								{ui.text("reporting-timings-935", "Check how a day will be marked")}
							</h3>
							<div
								style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gap: "8px" }}
								data-native-key="reporting-timings-936"
							>
								<div
									className={ui.className("reporting-timings-937", "fl")}
									data-native-key="reporting-timings-937"
								>
									<label data-native-key="reporting-timings-938">
										{ui.text("reporting-timings-939", "Person")}
									</label>
									<select
										className={ui.className("reporting-timings-940", "sel")}
										id={"ckr"}
										data-native-key="reporting-timings-940"
										value={ui.value("reporting-timings-940", "Sneha Verma")}
										onChange={(event) => ui.change("reporting-timings-940", event.target.value, event)}
									>
										{__rows9.map((__r) => __tpl9[__r[0]](ui, __r))}
									</select>
								</div>
								<div
									className={ui.className("reporting-timings-965", "fl")}
									data-native-key="reporting-timings-965"
								>
									<label data-native-key="reporting-timings-966">
										{ui.text("reporting-timings-967", "Check-in")}
									</label>
									<input
										type={"time"}
										className={ui.className("reporting-timings-968", "inp")}
										id={"cki"}
										data-native-key="reporting-timings-968"
										value={ui.value("reporting-timings-968", "09:14")}
										onChange={(event) => ui.change("reporting-timings-968", event.target.value, event)}
									/>
								</div>
								<div
									className={ui.className("reporting-timings-969", "fl")}
									data-native-key="reporting-timings-969"
								>
									<label data-native-key="reporting-timings-970">
										{ui.text("reporting-timings-971", "Check-out")}
									</label>
									<input
										type={"time"}
										className={ui.className("reporting-timings-972", "inp")}
										id={"cko"}
										data-native-key="reporting-timings-972"
										value={ui.value("reporting-timings-972", "17:40")}
										onChange={(event) => ui.change("reporting-timings-972", event.target.value, event)}
									/>
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-973", "note")}
								style={{ marginTop: "8px" }}
								data-native-key="reporting-timings-973"
							>
								{ui.text("reporting-timings-974", "Sneha Verma · 09:00 am – 06:00 pm · 10 min grace")}
							</div>
							<div
								className={ui.className("reporting-timings-975", "res late")}
								data-native-key="reporting-timings-975"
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
									data-native-key="reporting-timings-976"
								>
									<path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-977"></path>
								</svg>
								{ui.text("reporting-timings-978", "Late by 14 min — Sneha’s grace ended at 09:10 am")}
							</div>
							<div
								className={ui.className("reporting-timings-979", "res late")}
								data-native-key="reporting-timings-979"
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
									data-native-key="reporting-timings-980"
								>
									<path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-981"></path>
								</svg>
								{ui.text("reporting-timings-982", "Early leave by 20 min — Sneha’s shift ends 06:00 pm")}
							</div>
						</div>
					</div>
					<div
						className={ui.className("reporting-timings-983", "panel")}
						style={{ padding: "16px 18px" }}
						data-native-key="reporting-timings-983"
					>
						<h3
							data-native-key="reporting-timings-984"
							onClick={(event) => ui.fold("reporting-timings-984", event)}
						>
							{ui.text("reporting-timings-985", "Change history")}
						</h3>
						<div
							className={ui.className("reporting-timings-986", "hist")}
							data-native-key="reporting-timings-986"
						>
							<div
								className={ui.className("reporting-timings-987", "hi")}
								data-native-key="reporting-timings-987"
							>
								<span
									className={ui.className("reporting-timings-988", "bi")}
									style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
									data-native-key="reporting-timings-988"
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
										data-native-key="reporting-timings-989"
									>
										<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-990"></circle>
										<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-991"></path>
									</svg>
								</span>
								<div data-native-key="reporting-timings-992">
									<b data-native-key="reporting-timings-993">
										{ui.text("reporting-timings-994", "Rajender Reddy")}
									</b>
									{ui.text("reporting-timings-995", " changed ")}
									<b data-native-key="reporting-timings-996">
										{ui.text("reporting-timings-997", "Sneha Verma")}
									</b>
									{ui.text(
										"reporting-timings-998",
										" · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
									)}
									<small data-native-key="reporting-timings-999">
										{ui.text("reporting-timings-1000", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
									</small>
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-1001", "hi")}
								data-native-key="reporting-timings-1001"
							>
								<span
									className={ui.className("reporting-timings-1002", "bi")}
									style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
									data-native-key="reporting-timings-1002"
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
										data-native-key="reporting-timings-1003"
									>
										<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1004"></circle>
										<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1005"></path>
									</svg>
								</span>
								<div data-native-key="reporting-timings-1006">
									<b data-native-key="reporting-timings-1007">
										{ui.text("reporting-timings-1008", "Rajender Reddy")}
									</b>
									{ui.text("reporting-timings-1009", " changed ")}
									<b data-native-key="reporting-timings-1010">
										{ui.text("reporting-timings-1011", "Akshay")}
									</b>
									{ui.text(
										"reporting-timings-1012",
										" · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
									)}
									<small data-native-key="reporting-timings-1013">
										{ui.text("reporting-timings-1014", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
									</small>
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-1015", "hi")}
								data-native-key="reporting-timings-1015"
							>
								<span
									className={ui.className("reporting-timings-1016", "bi")}
									style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
									data-native-key="reporting-timings-1016"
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
										data-native-key="reporting-timings-1017"
									>
										<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1018"></circle>
										<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1019"></path>
									</svg>
								</span>
								<div data-native-key="reporting-timings-1020">
									<b data-native-key="reporting-timings-1021">{ui.text("reporting-timings-1022", "Priya")}</b>
									{ui.text("reporting-timings-1023", " changed ")}
									<b data-native-key="reporting-timings-1024">{ui.text("reporting-timings-1025", "Anil")}</b>
									{ui.text(
										"reporting-timings-1026",
										" · reporting time 09:00 am → 08:00 am · end time 06:00 pm → 05:00 pm (Pashamylaram site shift)",
									)}
									<small data-native-key="reporting-timings-1027">
										{ui.text("reporting-timings-1028", "15 Nov 2026, 06:10 pm · applies from 17 Nov 2026")}
									</small>
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-1029", "hi")}
								data-native-key="reporting-timings-1029"
							>
								<span
									className={ui.className("reporting-timings-1030", "bi")}
									style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
									data-native-key="reporting-timings-1030"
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
										data-native-key="reporting-timings-1031"
									>
										<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1032"></circle>
										<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1033"></path>
									</svg>
								</span>
								<div data-native-key="reporting-timings-1034">
									<b data-native-key="reporting-timings-1035">
										{ui.text("reporting-timings-1036", "Naveen Kumar S")}
									</b>
									{ui.text("reporting-timings-1037", " changed ")}
									<b data-native-key="reporting-timings-1038">
										{ui.text("reporting-timings-1039", "Swapnil Rawal")}
									</b>
									{ui.text("reporting-timings-1040", " · end time 06:00 pm → 06:30 pm")}
									<small data-native-key="reporting-timings-1041">
										{ui.text("reporting-timings-1042", "02 Oct 2026, 11:05 am · applies from 05 Oct 2026")}
									</small>
								</div>
							</div>
						</div>
					</div>
				</div>
	);
	return (
		<div className="native-document native-shared" data-native-screen="reporting-timings">
			<aside className={ui.className("reporting-timings-1", "side")} data-native-key="reporting-timings-1">
				{ui.text("reporting-timings-2", "\n  ")}
				<div className={ui.className("reporting-timings-3", "brand")} data-native-key="reporting-timings-3">
					<img
						className={ui.className("reporting-timings-4", "v11lock")}
						alt={"Clear Energy · Grid"}
						src={"/assets/89cf749235ef1a9bbc.png"}
						data-native-key="reporting-timings-4"
					/>
				</div>
				{ui.text("reporting-timings-5", "\n  ")}
				<nav
					className={ui.className("reporting-timings-6", "nav")}
					id={"nav"}
					aria-label={"Grid menu"}
					data-native-key="reporting-timings-6"
				>
					<a
						href={"#"}
						data-v4={"today"}
						data-r={"today"}
						title={"Opens the Today tab"}
						data-native-key="reporting-timings-7"
						onClick={(event) => ui.activate("reporting-timings-7", event)}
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
							data-native-key="reporting-timings-8"
						>
							<circle cx={"12"} cy={"12"} r={"10"} data-native-key="reporting-timings-9"></circle>
							<path d={"M12 6v6l4 2"} data-native-key="reporting-timings-10"></path>
						</svg>
						{ui.text("reporting-timings-11", "Today")}
						<span
							className={ui.className("reporting-timings-12", "nw")}
							data-native-key="reporting-timings-12"
						>
							{ui.text("reporting-timings-13", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"dashboard"}
						data-r={"dash"}
						title={"Opens the Dashboard tab"}
						data-native-key="reporting-timings-14"
						onClick={(event) => ui.activate("reporting-timings-14", event)}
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
							data-native-key="reporting-timings-15"
						>
							{__rows10.map((__r) => __tpl10[__r[0]](ui, __r))}
						</svg>
						{ui.text("reporting-timings-20", "Dashboard")}
						<span
							className={ui.className("reporting-timings-21", "nw")}
							data-native-key="reporting-timings-21"
						>
							{ui.text("reporting-timings-22", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"task-filters"}
						data-r={"tasks"}
						title={"Opens the Tasks tab"}
						data-native-key="reporting-timings-23"
						onClick={(event) => ui.activate("reporting-timings-23", event)}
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
							data-native-key="reporting-timings-24"
						>
							<rect
								x={"3"}
								y={"3"}
								width={"18"}
								height={"18"}
								rx={"2"}
								data-native-key="reporting-timings-25"
							></rect>
							<path d={"M9 11l2 2 4-4"} data-native-key="reporting-timings-26"></path>
						</svg>
						{ui.text("reporting-timings-27", "Tasks")}
						<span
							className={ui.className("reporting-timings-28", "cnt")}
							data-v6cnt={"task-filters"}
							data-native-key="reporting-timings-28"
							onClick={(event) => ui.activate("reporting-timings-28", event)}
						>
							{ui.text("reporting-timings-29", "50")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leads"}
						data-r={""}
						title={"Opens the Leads tab"}
						data-native-key="reporting-timings-30"
						onClick={(event) => ui.activate("reporting-timings-30", event)}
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
							data-native-key="reporting-timings-31"
						>
							<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="reporting-timings-32"></path>
						</svg>
						{ui.text("reporting-timings-33", "Leads")}
						<span
							className={ui.className("reporting-timings-34", "cnt")}
							data-v6cnt={"leads"}
							data-native-key="reporting-timings-34"
							onClick={(event) => ui.activate("reporting-timings-34", event)}
						>
							{ui.text("reporting-timings-35", "26")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"vendors"}
						data-r={""}
						title={"Opens the Vendors tab"}
						data-native-key="reporting-timings-36"
						onClick={(event) => ui.activate("reporting-timings-36", event)}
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
							data-native-key="reporting-timings-37"
						>
							<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="reporting-timings-38"></path>
							<circle cx={"7"} cy={"17"} r={"2"} data-native-key="reporting-timings-39"></circle>
							<circle cx={"17"} cy={"17"} r={"2"} data-native-key="reporting-timings-40"></circle>
						</svg>
						{ui.text("reporting-timings-41", "Vendors")}
						<span
							className={ui.className("reporting-timings-42", "cnt")}
							data-v6cnt={"vendors"}
							data-native-key="reporting-timings-42"
							onClick={(event) => ui.activate("reporting-timings-42", event)}
						>
							{ui.text("reporting-timings-43", "8")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"inventory"}
						data-r={""}
						title={"Opens the Inventory tab"}
						data-native-key="reporting-timings-44"
						onClick={(event) => ui.activate("reporting-timings-44", event)}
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
							data-native-key="reporting-timings-45"
						>
							<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="reporting-timings-46"></path>
							<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="reporting-timings-47"></path>
						</svg>
						{ui.text("reporting-timings-48", "Inventory")}
						<span
							className={ui.className("reporting-timings-49", "nw")}
							data-native-key="reporting-timings-49"
						>
							{ui.text("reporting-timings-50", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"people"}
						data-r={"people"}
						title={"Opens the People tab"}
						data-native-key="reporting-timings-51"
						onClick={(event) => ui.activate("reporting-timings-51", event)}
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
							data-native-key="reporting-timings-52"
						>
							<circle cx={"9"} cy={"7"} r={"4"} data-native-key="reporting-timings-53"></circle>
							<path
								d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
								data-native-key="reporting-timings-54"
							></path>
						</svg>
						{ui.text("reporting-timings-55", "People")}
						<span
							className={ui.className("reporting-timings-56", "nw")}
							data-native-key="reporting-timings-56"
						>
							{ui.text("reporting-timings-57", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leave-appeals"}
						data-r={"leave"}
						title={"Opens the Leave tab"}
						data-native-key="reporting-timings-58"
						onClick={(event) => ui.activate("reporting-timings-58", event)}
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
							data-native-key="reporting-timings-59"
						>
							<rect
								x={"3"}
								y={"5"}
								width={"18"}
								height={"16"}
								rx={"2"}
								data-native-key="reporting-timings-60"
							></rect>
							<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="reporting-timings-61"></path>
						</svg>
						{ui.text("reporting-timings-62", "Leave")}
						<span
							className={ui.className("reporting-timings-63", "nw")}
							data-native-key="reporting-timings-63"
						>
							{ui.text("reporting-timings-64", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"field-activity"}
						data-r={""}
						title={"Opens the Field Activity tab"}
						data-native-key="reporting-timings-65"
						onClick={(event) => ui.activate("reporting-timings-65", event)}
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
							data-native-key="reporting-timings-66"
						>
							<circle cx={"12"} cy={"10"} r={"3"} data-native-key="reporting-timings-67"></circle>
							<path
								d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
								data-native-key="reporting-timings-68"
							></path>
						</svg>
						{ui.text("reporting-timings-69", "Field Activity")}
					</a>
					<a
						href={"#"}
						data-v4={"announcements"}
						data-r={"ann"}
						title={"Opens the Announcements tab"}
						data-native-key="reporting-timings-70"
						onClick={(event) => ui.activate("reporting-timings-70", event)}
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
							data-native-key="reporting-timings-71"
						>
							<path
								d={
									"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
								}
								data-native-key="reporting-timings-72"
							></path>
						</svg>
						{ui.text("reporting-timings-73", "Announcements")}
						<span
							className={ui.className("reporting-timings-74", "nw")}
							data-native-key="reporting-timings-74"
						>
							{ui.text("reporting-timings-75", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reports"}
						data-r={""}
						title={"Opens the Reports tab"}
						data-native-key="reporting-timings-76"
						onClick={(event) => ui.activate("reporting-timings-76", event)}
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
							data-native-key="reporting-timings-77"
						>
							<path d={"M3 3v18h18"} data-native-key="reporting-timings-78"></path>
							<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="reporting-timings-79"></rect>
							<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="reporting-timings-80"></rect>
							<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="reporting-timings-81"></rect>
						</svg>
						{ui.text("reporting-timings-82", "Reports")}
					</a>
					<h6 data-native-key="reporting-timings-83">{ui.text("reporting-timings-84", "Admin")}</h6>
					<a
						href={"#"}
						data-v4={"priority"}
						data-r={""}
						title={"Opens the Priority parameters tab"}
						data-native-key="reporting-timings-85"
						onClick={(event) => ui.activate("reporting-timings-85", event)}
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
							data-native-key="reporting-timings-86"
						>
							<path
								d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
								data-native-key="reporting-timings-87"
							></path>
						</svg>
						{ui.text("reporting-timings-88", "Priority parameters")}
					</a>
					<a
						href={"#"}
						data-v4={"masters"}
						data-r={""}
						title={"Opens the Masters tab"}
						data-native-key="reporting-timings-89"
						onClick={(event) => ui.activate("reporting-timings-89", event)}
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
							data-native-key="reporting-timings-90"
						>
							<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="reporting-timings-91"></ellipse>
							<path
								d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
								data-native-key="reporting-timings-92"
							></path>
						</svg>
						{ui.text("reporting-timings-93", "Masters")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:roles"}
						data-r={"settings"}
						title={"Opens the Users & permissions tab"}
						data-native-key="reporting-timings-94"
						onClick={(event) => ui.activate("reporting-timings-94", event)}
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
							data-native-key="reporting-timings-95"
						>
							<path
								d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
								data-native-key="reporting-timings-96"
							></path>
							<path d={"M9 12l2 2 4-4"} data-native-key="reporting-timings-97"></path>
						</svg>
						{ui.text("reporting-timings-98", "Users & permissions")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:offices"}
						data-r={"settings"}
						title={"Opens the Offices tab"}
						data-native-key="reporting-timings-99"
						onClick={(event) => ui.activate("reporting-timings-99", event)}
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
							data-native-key="reporting-timings-100"
						>
							<path
								d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
								data-native-key="reporting-timings-101"
							></path>
						</svg>
						{ui.text("reporting-timings-102", "Offices")}
					</a>
					<a
						href={"#"}
						data-v4={"system-activity"}
						data-r={""}
						title={"Opens the System activity tab"}
						data-native-key="reporting-timings-103"
						onClick={(event) => ui.activate("reporting-timings-103", event)}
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
							data-native-key="reporting-timings-104"
						>
							<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="reporting-timings-105"></path>
						</svg>
						{ui.text("reporting-timings-106", "System activity")}
						<span
							className={ui.className("reporting-timings-107", "nw")}
							data-native-key="reporting-timings-107"
						>
							{ui.text("reporting-timings-108", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:timings"}
						data-r={"settings"}
						className={ui.className("reporting-timings-109", "on")}
						aria-current={"page"}
						title={"Opens the Reporting timings tab"}
						data-native-key="reporting-timings-109"
						onClick={(event) => ui.activate("reporting-timings-109", event)}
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
							data-native-key="reporting-timings-110"
						>
							<circle cx={"12"} cy={"13"} r={"8"} data-native-key="reporting-timings-111"></circle>
							<path d={"M12 9v4l2 2M10 2h4"} data-native-key="reporting-timings-112"></path>
						</svg>
						{ui.text("reporting-timings-113", "Reporting timings")}
						<span
							className={ui.className("reporting-timings-114", "nw")}
							data-native-key="reporting-timings-114"
						>
							{ui.text("reporting-timings-115", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:general"}
						data-r={"settings"}
						title={"Opens the Settings tab"}
						data-native-key="reporting-timings-116"
						onClick={(event) => ui.activate("reporting-timings-116", event)}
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
							data-native-key="reporting-timings-117"
						>
							<circle cx={"12"} cy={"12"} r={"3"} data-native-key="reporting-timings-118"></circle>
							<path
								d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
								data-native-key="reporting-timings-119"
							></path>
						</svg>
						{ui.text("reporting-timings-120", "Settings")}
					</a>
					<a
						href={"#"}
						data-v4={"task-filters:trash"}
						data-r={"tasks"}
						title={"Opens the Trash tab"}
						data-native-key="reporting-timings-121"
						onClick={(event) => ui.activate("reporting-timings-121", event)}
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
							data-native-key="reporting-timings-122"
						>
							<path
								d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
								data-native-key="reporting-timings-123"
							></path>
						</svg>
						{ui.text("reporting-timings-124", "Trash")}
						<span
							className={ui.className("reporting-timings-125", "nw")}
							data-native-key="reporting-timings-125"
						>
							{ui.text("reporting-timings-126", "new")}
						</span>
					</a>
				</nav>
				{ui.text("reporting-timings-127", "\n  ")}
				<div
					className={ui.className("reporting-timings-128", "side-foot")}
					id={"sfoot"}
					role={"button"}
					tabIndex={"0"}
					title={"Account · profile, help, sign out"}
					data-native-key="reporting-timings-128"
					onClick={(event) => ui.account(event)}
				>
					<div
						className={ui.className("reporting-timings-129", "av")}
						style={{
							background: "#C8183A",
							color: "#fff",
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							fontWeight: "700",
						}}
						data-native-key="reporting-timings-129"
					>
						{ui.identity("initials")}
					</div>
					<div data-native-key="reporting-timings-131">
						<div
							className={ui.className("reporting-timings-132", "ws-name")}
							data-native-key="reporting-timings-132"
						>
							{ui.identity("name")}
						</div>
						<div
							className={ui.className("reporting-timings-134", "ws-meta")}
							data-native-key="reporting-timings-134"
						>
							{ui.identity("meta")}
						</div>
					</div>
				</div>
				{ui.text("reporting-timings-136", "\n")}
			</aside>
			{ui.text("reporting-timings-137", "\n")}
			<div className={ui.className("reporting-timings-138", "main")} data-native-key="reporting-timings-138">
				{ui.text("reporting-timings-139", "\n  ")}
				<header
					className={ui.className("reporting-timings-140", "top")}
					data-native-key="reporting-timings-140"
				>
					{ui.text("reporting-timings-141", "\n    ")}
					<div
						className={ui.className("reporting-timings-142", "crumb")}
						id={"crumb"}
						data-native-key="reporting-timings-142"
					>
						{ui.text("reporting-timings-143", "Workspace › ")}
						<b data-native-key="reporting-timings-144">{ui.text("reporting-timings-145", "Settings")}</b>
					</div>
					{ui.text("reporting-timings-146", "\n    ")}
					<div
						className={ui.className("reporting-timings-147", "gsearch")}
						role={"button"}
						tabIndex={"0"}
						title={"Search · ⌘K"}
						data-native-key="reporting-timings-147"
						onClick={(event) => ui.activate("reporting-timings-147", event)}
					>
						<svg
							width={"14"}
							height={"14"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"currentColor"}
							strokeWidth={"2"}
							data-native-key="reporting-timings-148"
						>
							<circle cx={"11"} cy={"11"} r={"7"} data-native-key="reporting-timings-149"></circle>
							<path d={"m20 20-3.5-3.5"} data-native-key="reporting-timings-150"></path>
						</svg>
						{ui.text("reporting-timings-151", "Search tasks, leads, people…")}
					</div>
					{ui.text("reporting-timings-152", "\n    ")}
					{ui.text("reporting-timings-153", "\n    ")}
					<div
						className={ui.className("reporting-timings-154", "me")}
						id={"me"}
						role={"button"}
						tabIndex={"0"}
						title={"Account · profile, help, sign out"}
						data-native-key="reporting-timings-154"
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
							data-native-key="reporting-timings-155"
						>
							<path
								d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
								data-native-key="reporting-timings-156"
							></path>
						</svg>
						<span
							className={ui.className("reporting-timings-157", "avt")}
							title={"Rajender Reddy"}
							style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
							data-native-key="reporting-timings-157"
						>
							{ui.identity("initials")}
						</span>
						<div data-native-key="reporting-timings-159">
							<b data-native-key="reporting-timings-160">{ui.identity("name")}</b>
							<small data-native-key="reporting-timings-162">{ui.identity("role")}</small>
						</div>
					</div>
					{ui.text("reporting-timings-164", "\n  ")}
				</header>
				{ui.text("reporting-timings-165", "\n  ")}
				<div
					className={ui.className("reporting-timings-166", "wrap")}
					id={"view"}
					data-native-key="reporting-timings-166"
				>
					<div
						className={ui.className("reporting-timings-167", "hd")}
						data-native-key="reporting-timings-167"
					>
						<div data-native-key="reporting-timings-168">
							<h1 data-native-key="reporting-timings-169">
								{ui.heading("reporting-timings-170", "Set")}
								<em data-native-key="reporting-timings-171">{ui.text("reporting-timings-172", "tings.")}</em>
							</h1>
							<div
								className={ui.className("reporting-timings-173", "sub")}
								data-native-key="reporting-timings-173"
							>
								{ui.text(
									"reporting-timings-174",
									"Company-wide settings for Grid. Changes are recorded in System Activity.",
								)}
							</div>
						</div>
					</div>
					<nav
						className={ui.className("reporting-timings-175", "snav")}
						data-native-key="reporting-timings-175"
					>
						<a
							data-st={"general"}
							data-native-key="reporting-timings-176"
							onClick={(event) => ui.activate("reporting-timings-176", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-177"
							>
								<circle cx={"12"} cy={"12"} r={"3"} data-native-key="reporting-timings-178"></circle>
								<path
									d={
										"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
									}
									data-native-key="reporting-timings-179"
								></path>
							</svg>
							{ui.text("reporting-timings-180", "General")}
						</a>
						<a
							data-st={"roles"}
							data-native-key="reporting-timings-181"
							onClick={(event) => ui.activate("reporting-timings-181", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-182"
							>
								<path
									d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
									data-native-key="reporting-timings-183"
								></path>
							</svg>
							{ui.text("reporting-timings-184", "Roles & permissions")}
						</a>
						<a
							data-st={"timings"}
							className={ui.className("reporting-timings-185", "on")}
							data-native-key="reporting-timings-185"
							onClick={(event) => ui.activate("reporting-timings-185", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-186"
							>
								<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-187"></circle>
								<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-188"></path>
							</svg>
							{ui.text("reporting-timings-189", "Reporting timings")}
						</a>
						<a
							data-st={"leave"}
							data-native-key="reporting-timings-190"
							onClick={(event) => ui.activate("reporting-timings-190", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-191"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="reporting-timings-192"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="reporting-timings-193"></path>
							</svg>
							{ui.text("reporting-timings-194", "Leave policy")}
						</a>
						<a
							data-st={"notif"}
							data-native-key="reporting-timings-195"
							onClick={(event) => ui.activate("reporting-timings-195", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-196"
							>
								<path
									d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
									data-native-key="reporting-timings-197"
								></path>
							</svg>
							{ui.text("reporting-timings-198", "Notifications")}
						</a>
						<a
							data-st={"channels"}
							data-native-key="reporting-timings-199"
							onClick={(event) => ui.activate("reporting-timings-199", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-200"
							>
								<path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="reporting-timings-201"></path>
								<path
									d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
									data-native-key="reporting-timings-202"
								></path>
							</svg>
							{ui.text("reporting-timings-203", "Email & WhatsApp")}
						</a>
						<a
							data-st={"offices"}
							data-native-key="reporting-timings-204"
							onClick={(event) => ui.activate("reporting-timings-204", event)}
						>
							<svg
								width={"15"}
								height={"15"}
								viewBox={"0 0 24 24"}
								fill={"none"}
								stroke={"currentColor"}
								strokeWidth={"1.8"}
								strokeLinecap={"round"}
								strokeLinejoin={"round"}
								data-native-key="reporting-timings-205"
							>
								<rect
									x={"5"}
									y={"3"}
									width={"14"}
									height={"18"}
									rx={"1"}
									data-native-key="reporting-timings-206"
								></rect>
								<path
									d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
									data-native-key="reporting-timings-207"
								></path>
							</svg>
							{ui.text("reporting-timings-208", "Offices")}
						</a>
					</nav>
					<div
						className={ui.className("reporting-timings-209", "panel")}
						style={{ padding: "18px 20px" }}
						data-native-key="reporting-timings-209"
					>
						<h3
							style={{ marginBottom: "4px" }}
							data-native-key="reporting-timings-210"
							onClick={(event) => ui.fold("reporting-timings-210", event)}
						>
							{ui.text("reporting-timings-211", "Reporting timings for each person")}
						</h3>
						<div
							className={ui.className("reporting-timings-212", "note")}
							style={{ marginBottom: "12px" }}
							data-native-key="reporting-timings-212"
						>
							{ui.text(
								"reporting-timings-213",
								"Every user has their own reporting time, end time and grace period — not tied to their position. Attendance and Field Activity use these to mark ",
							)}
							<b data-native-key="reporting-timings-214">{ui.text("reporting-timings-215", "Late")}</b>
							{ui.text("reporting-timings-216", " (check-in after the grace period) and ")}
							<b data-native-key="reporting-timings-217">{ui.text("reporting-timings-218", "Early leave")}</b>
							{ui.text(
								"reporting-timings-219",
								" (check-out before the end time). A new user starts at 09:30 am – 06:30 pm with 15 min grace until you set their own timing.",
							)}
						</div>
						<div
							style={{
								display: "flex",
								gap: "10px",
								alignItems: "center",
								flexWrap: "wrap",
								marginBottom: "10px",
							}}
							data-native-key="reporting-timings-220"
						>
							<label
								className={ui.className("reporting-timings-221", "pill")}
								style={{ padding: "6px 12px" }}
								data-native-key="reporting-timings-221"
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
									data-native-key="reporting-timings-222"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="reporting-timings-223"></circle>
									<path d={"m20 20-3.5-3.5"} data-native-key="reporting-timings-224"></path>
								</svg>
								<input
									id={"sq"}
									placeholder={"Search name or office"}
									style={{ width: "170px" }}
									data-native-key="reporting-timings-225"
									value={ui.value("reporting-timings-225", "")}
									onChange={(event) => ui.change("reporting-timings-225", event.target.value, event)}
								/>
							</label>
							<div
								className={ui.className("reporting-timings-226", "grp")}
								style={{ display: "flex", gap: "6px" }}
								data-native-key="reporting-timings-226"
							>
								{__rows11.map((__r) => __tpl11[__r[0]](ui, __r))}
							</div>
							<span style={{ flex: "1" }} data-native-key="reporting-timings-235"></span>
							<span
								className={ui.className("reporting-timings-236", "note")}
								data-native-key="reporting-timings-236"
							>
								{ui.text("reporting-timings-237", "12 of 12 people")}
							</span>
						</div>
						<div
							className={ui.className("reporting-timings-238", "tw")}
							data-native-key="reporting-timings-238"
						>
							<table
								className={ui.className("reporting-timings-239", "at rt")}
								data-native-key="reporting-timings-239"
							>
								<tbody data-native-key="reporting-timings-240">
									{ui.rows(
										"reporting-timings-240",
										<>
											<tr
												data-native-key="reporting-timings-241"
												onClick={(event) => ui.activate("reporting-timings-241", event)}
											>
												<th
													style={{ width: "34px" }}
													data-native-key="reporting-timings-242"
													onClick={(event) => ui.activate("reporting-timings-242", event)}
												>
													<input
														type={"checkbox"}
														id={"sall"}
														data-native-key="reporting-timings-243"
														checked={ui.checked("reporting-timings-243", false)}
														onChange={(event) =>
															ui.change("reporting-timings-243", event.target.checked, event)
														}
													/>
												</th>
												{__rows12.map((__r) => __tpl12[__r[0]](ui, __r))}
												<th
													data-native-key="reporting-timings-258"
													onClick={(event) => ui.activate("reporting-timings-258", event)}
												></th>
											</tr>
											{__rows13.map((__r) => __tpl13[__r[0]](ui, __r))}
											{ui.visible("reporting-timings-619") && (
												<tr
													data-native-key="reporting-timings-619"
													onClick={(event) => ui.activate("reporting-timings-619", event)}
												>
													<td data-native-key="reporting-timings-620">
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-621", "us")}
															data-native-key="reporting-timings-621"
															checked={ui.checked("reporting-timings-621", false)}
															onChange={(event) =>
																ui.change("reporting-timings-621", event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key="reporting-timings-622">
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key="reporting-timings-623"
														>
															<span
																className={ui.className("reporting-timings-624", "avt")}
																title={"Swapnil Rawal"}
																style={{
																	background: "#2563EB",
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key="reporting-timings-624"
															>
																{ui.text("reporting-timings-625", "SR")}
															</span>
															<span data-native-key="reporting-timings-626">
																<b data-native-key="reporting-timings-627">
																	{ui.text("reporting-timings-628", "Swapnil Rawal")}
																</b>
																<small data-native-key="reporting-timings-629">
																	{ui.text("reporting-timings-630", "Member · Head office · LB Nagar")}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-631">
														<b data-native-key="reporting-timings-632">
															{ui.text("reporting-timings-633", "10:00 am")}
														</b>
													</td>
													<td data-native-key="reporting-timings-634">
														{ui.text("reporting-timings-635", "15 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key="reporting-timings-636"
													>
														{ui.text("reporting-timings-637", "10:15 am")}
													</td>
													<td data-native-key="reporting-timings-638">
														<b data-native-key="reporting-timings-639">
															{ui.text("reporting-timings-640", "06:30 pm")}
														</b>
													</td>
													<td data-native-key="reporting-timings-641">
														{ui.text("reporting-timings-642", "8 h 30 min")}
													</td>
													<td data-native-key="reporting-timings-643">
														<span
															className={ui.className("reporting-timings-644", "days")}
															data-native-key="reporting-timings-644"
														>
															{__rows14.map((__r) => __tpl14[__r[0]](ui, __r))}
														</span>
													</td>
													<td data-native-key="reporting-timings-659">
														<button
															className={ui.className("reporting-timings-660", "btn sm")}
															data-ted={"Swapnil Rawal"}
															type={"button"}
															data-native-key="reporting-timings-660"
															onClick={(event) => ui.activate("reporting-timings-660", event)}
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
																data-native-key="reporting-timings-661"
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key="reporting-timings-662"
																></path>
															</svg>
															{ui.text("reporting-timings-663", "Edit")}
														</button>
													</td>
												</tr>
											)}
											{ui.visible("reporting-timings-664") && (
												<tr
													data-native-key="reporting-timings-664"
													onClick={(event) => ui.activate("reporting-timings-664", event)}
												>
													<td data-native-key="reporting-timings-665">
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-666", "us")}
															data-native-key="reporting-timings-666"
															checked={ui.checked("reporting-timings-666", false)}
															onChange={(event) =>
																ui.change("reporting-timings-666", event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key="reporting-timings-667">
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key="reporting-timings-668"
														>
															<span
																className={ui.className("reporting-timings-669", "avt")}
																title={"Ravi Teja"}
																style={{
																	background: "#B45309",
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key="reporting-timings-669"
															>
																{ui.text("reporting-timings-670", "RT")}
															</span>
															<span data-native-key="reporting-timings-671">
																<b data-native-key="reporting-timings-672">
																	{ui.text("reporting-timings-673", "Ravi Teja")}
																</b>
																<small data-native-key="reporting-timings-674">
																	{ui.text("reporting-timings-675", "Member · Head office · LB Nagar")}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-676">
														<b data-native-key="reporting-timings-677">
															{ui.text("reporting-timings-678", "09:30 am")}
														</b>
													</td>
													<td data-native-key="reporting-timings-679">
														{ui.text("reporting-timings-680", "15 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key="reporting-timings-681"
													>
														{ui.text("reporting-timings-682", "09:45 am")}
													</td>
													<td data-native-key="reporting-timings-683">
														<b data-native-key="reporting-timings-684">
															{ui.text("reporting-timings-685", "06:30 pm")}
														</b>
													</td>
													<td data-native-key="reporting-timings-686">
														{ui.text("reporting-timings-687", "9 h ")}
													</td>
													<td data-native-key="reporting-timings-688">
														<span
															className={ui.className("reporting-timings-689", "days")}
															data-native-key="reporting-timings-689"
														>
															{__rows15.map((__r) => __tpl15[__r[0]](ui, __r))}
															<span title={"Sun"} data-native-key="reporting-timings-702">
																{ui.text("reporting-timings-703", "S")}
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-704">
														<button
															className={ui.className("reporting-timings-705", "btn sm")}
															data-ted={"Ravi Teja"}
															type={"button"}
															data-native-key="reporting-timings-705"
															onClick={(event) => ui.activate("reporting-timings-705", event)}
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
																data-native-key="reporting-timings-706"
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key="reporting-timings-707"
																></path>
															</svg>
															{ui.text("reporting-timings-708", "Edit")}
														</button>
													</td>
												</tr>
											)}
											{ui.visible("reporting-timings-709") && (
												<tr
													data-native-key="reporting-timings-709"
													onClick={(event) => ui.activate("reporting-timings-709", event)}
												>
													<td data-native-key="reporting-timings-710">
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-711", "us")}
															data-native-key="reporting-timings-711"
															checked={ui.checked("reporting-timings-711", false)}
															onChange={(event) =>
																ui.change("reporting-timings-711", event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key="reporting-timings-712">
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key="reporting-timings-713"
														>
															<span
																className={ui.className("reporting-timings-714", "avt")}
																title={"Bijay Nayak"}
																style={{
																	background: "#0E7490",
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key="reporting-timings-714"
															>
																{ui.text("reporting-timings-715", "BN")}
															</span>
															<span data-native-key="reporting-timings-716">
																<b data-native-key="reporting-timings-717">
																	{ui.text("reporting-timings-718", "Bijay Nayak")}
																</b>
																<small data-native-key="reporting-timings-719">
																	{ui.text("reporting-timings-720", "Member · Head office · LB Nagar")}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-721">
														<b data-native-key="reporting-timings-722">
															{ui.text("reporting-timings-723", "09:00 am")}
														</b>
													</td>
													<td data-native-key="reporting-timings-724">
														{ui.text("reporting-timings-725", "10 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key="reporting-timings-726"
													>
														{ui.text("reporting-timings-727", "09:10 am")}
													</td>
													<td data-native-key="reporting-timings-728">
														<b data-native-key="reporting-timings-729">
															{ui.text("reporting-timings-730", "06:00 pm")}
														</b>
													</td>
													<td data-native-key="reporting-timings-731">
														{ui.text("reporting-timings-732", "9 h ")}
													</td>
													<td data-native-key="reporting-timings-733">
														<span
															className={ui.className("reporting-timings-734", "days")}
															data-native-key="reporting-timings-734"
														>
															{__rows16.map((__r) => __tpl16[__r[0]](ui, __r))}
															<span title={"Sun"} data-native-key="reporting-timings-747">
																{ui.text("reporting-timings-748", "S")}
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-749">
														<button
															className={ui.className("reporting-timings-750", "btn sm")}
															data-ted={"Bijay Nayak"}
															type={"button"}
															data-native-key="reporting-timings-750"
															onClick={(event) => ui.activate("reporting-timings-750", event)}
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
																data-native-key="reporting-timings-751"
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key="reporting-timings-752"
																></path>
															</svg>
															{ui.text("reporting-timings-753", "Edit")}
														</button>
													</td>
												</tr>
											)}
											{ui.visible("reporting-timings-754") && (
												<tr
													data-native-key="reporting-timings-754"
													onClick={(event) => ui.activate("reporting-timings-754", event)}
												>
													<td data-native-key="reporting-timings-755">
														<input
															type={"checkbox"}
															className={ui.className("reporting-timings-756", "us")}
															data-native-key="reporting-timings-756"
															checked={ui.checked("reporting-timings-756", false)}
															onChange={(event) =>
																ui.change("reporting-timings-756", event.target.checked, event)
															}
														/>
													</td>
													<td data-native-key="reporting-timings-757">
														<span
															style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
															data-native-key="reporting-timings-758"
														>
															<span
																className={ui.className("reporting-timings-759", "avt")}
																title={"Amit Patil"}
																style={{
																	background: "#9D174D",
																	width: "28px",
																	height: "28px",
																	fontSize: "11px",
																}}
																data-native-key="reporting-timings-759"
															>
																{ui.text("reporting-timings-760", "AP")}
															</span>
															<span data-native-key="reporting-timings-761">
																<b data-native-key="reporting-timings-762">
																	{ui.text("reporting-timings-763", "Amit Patil")}
																</b>
																<small data-native-key="reporting-timings-764">
																	{ui.text("reporting-timings-765", "Member · Head office · LB Nagar")}
																</small>
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-766">
														<b data-native-key="reporting-timings-767">
															{ui.text("reporting-timings-768", "09:30 am")}
														</b>
													</td>
													<td data-native-key="reporting-timings-769">
														{ui.text("reporting-timings-770", "15 min")}
													</td>
													<td
														style={{ color: "var(--red)", fontWeight: "600" }}
														data-native-key="reporting-timings-771"
													>
														{ui.text("reporting-timings-772", "09:45 am")}
													</td>
													<td data-native-key="reporting-timings-773">
														<b data-native-key="reporting-timings-774">
															{ui.text("reporting-timings-775", "06:30 pm")}
														</b>
													</td>
													<td data-native-key="reporting-timings-776">
														{ui.text("reporting-timings-777", "9 h ")}
													</td>
													<td data-native-key="reporting-timings-778">
														<span
															className={ui.className("reporting-timings-779", "days")}
															data-native-key="reporting-timings-779"
														>
															{__rows17.map((__r) => __tpl17[__r[0]](ui, __r))}
															<span title={"Sun"} data-native-key="reporting-timings-792">
																{ui.text("reporting-timings-793", "S")}
															</span>
														</span>
													</td>
													<td data-native-key="reporting-timings-794">
														<button
															className={ui.className("reporting-timings-795", "btn sm")}
															data-ted={"Amit Patil"}
															type={"button"}
															data-native-key="reporting-timings-795"
															onClick={(event) => ui.activate("reporting-timings-795", event)}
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
																data-native-key="reporting-timings-796"
															>
																<path
																	d={"M4 20h4L19 9l-4-4L4 16z"}
																	data-native-key="reporting-timings-797"
																></path>
															</svg>
															{ui.text("reporting-timings-798", "Edit")}
														</button>
													</td>
												</tr>
											)}
										</>,
									)}
								</tbody>
							</table>
						</div>
					</div>
					<div
						style={{ display: "grid", gridTemplateColumns: "minmax(0,1.3fr) minmax(0,1fr)", gap: "16px" }}
						data-native-key="reporting-timings-799"
					>
						<div
							className={ui.className("reporting-timings-800", "panel glance")}
							style={{ padding: "16px 18px" }}
							data-native-key="reporting-timings-800"
						>
							<h3
								data-native-key="reporting-timings-801"
								onClick={(event) => ui.fold("reporting-timings-801", event)}
							>
								{ui.text("reporting-timings-802", "Day at a glance")}
							</h3>
							{__rows18.map((__r) => __tpl18[__r[0]](ui, __r))}
							<div
								className={ui.className("reporting-timings-911", "gax")}
								data-native-key="reporting-timings-911"
							>
								<span data-native-key="reporting-timings-912"></span>
								<div data-native-key="reporting-timings-913">
									{__rows19.map((__r) => __tpl19[__r[0]](ui, __r))}
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-926", "lg2")}
								data-native-key="reporting-timings-926"
							>
								<span data-native-key="reporting-timings-927">
									<i style={{ background: "var(--primary)" }} data-native-key="reporting-timings-928"></i>
									{ui.text("reporting-timings-929", "Working hours")}
								</span>
								<span data-native-key="reporting-timings-930">
									<i style={{ background: "var(--gold)" }} data-native-key="reporting-timings-931"></i>
									{ui.text("reporting-timings-932", "Grace period")}
								</span>
							</div>
						</div>
						<div
							className={ui.className("reporting-timings-933", "panel")}
							style={{ padding: "16px 18px" }}
							data-native-key="reporting-timings-933"
						>
							<h3
								data-native-key="reporting-timings-934"
								onClick={(event) => ui.fold("reporting-timings-934", event)}
							>
								{ui.text("reporting-timings-935", "Check how a day will be marked")}
							</h3>
							<div
								style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gap: "8px" }}
								data-native-key="reporting-timings-936"
							>
								<div
									className={ui.className("reporting-timings-937", "fl")}
									data-native-key="reporting-timings-937"
								>
									<label data-native-key="reporting-timings-938">
										{ui.text("reporting-timings-939", "Person")}
									</label>
									<select
										className={ui.className("reporting-timings-940", "sel")}
										id={"ckr"}
										data-native-key="reporting-timings-940"
										value={ui.value("reporting-timings-940", "Sneha Verma")}
										onChange={(event) => ui.change("reporting-timings-940", event.target.value, event)}
									>
										{__rows20.map((__r) => __tpl20[__r[0]](ui, __r))}
									</select>
								</div>
								<div
									className={ui.className("reporting-timings-965", "fl")}
									data-native-key="reporting-timings-965"
								>
									<label data-native-key="reporting-timings-966">
										{ui.text("reporting-timings-967", "Check-in")}
									</label>
									<input
										type={"time"}
										className={ui.className("reporting-timings-968", "inp")}
										id={"cki"}
										data-native-key="reporting-timings-968"
										value={ui.value("reporting-timings-968", "09:14")}
										onChange={(event) => ui.change("reporting-timings-968", event.target.value, event)}
									/>
								</div>
								<div
									className={ui.className("reporting-timings-969", "fl")}
									data-native-key="reporting-timings-969"
								>
									<label data-native-key="reporting-timings-970">
										{ui.text("reporting-timings-971", "Check-out")}
									</label>
									<input
										type={"time"}
										className={ui.className("reporting-timings-972", "inp")}
										id={"cko"}
										data-native-key="reporting-timings-972"
										value={ui.value("reporting-timings-972", "17:40")}
										onChange={(event) => ui.change("reporting-timings-972", event.target.value, event)}
									/>
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-973", "note")}
								style={{ marginTop: "8px" }}
								data-native-key="reporting-timings-973"
							>
								{ui.text("reporting-timings-974", "Sneha Verma · 09:00 am – 06:00 pm · 10 min grace")}
							</div>
							<div
								className={ui.className("reporting-timings-975", "res late")}
								data-native-key="reporting-timings-975"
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
									data-native-key="reporting-timings-976"
								>
									<path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-977"></path>
								</svg>
								{ui.text("reporting-timings-978", "Late by 14 min — Sneha’s grace ended at 09:10 am")}
							</div>
							<div
								className={ui.className("reporting-timings-979", "res late")}
								data-native-key="reporting-timings-979"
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
									data-native-key="reporting-timings-980"
								>
									<path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-981"></path>
								</svg>
								{ui.text("reporting-timings-982", "Early leave by 20 min — Sneha’s shift ends 06:00 pm")}
							</div>
						</div>
					</div>
					<div
						className={ui.className("reporting-timings-983", "panel")}
						style={{ padding: "16px 18px" }}
						data-native-key="reporting-timings-983"
					>
						<h3
							data-native-key="reporting-timings-984"
							onClick={(event) => ui.fold("reporting-timings-984", event)}
						>
							{ui.text("reporting-timings-985", "Change history")}
						</h3>
						<div
							className={ui.className("reporting-timings-986", "hist")}
							data-native-key="reporting-timings-986"
						>
							<div
								className={ui.className("reporting-timings-987", "hi")}
								data-native-key="reporting-timings-987"
							>
								<span
									className={ui.className("reporting-timings-988", "bi")}
									style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
									data-native-key="reporting-timings-988"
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
										data-native-key="reporting-timings-989"
									>
										<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-990"></circle>
										<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-991"></path>
									</svg>
								</span>
								<div data-native-key="reporting-timings-992">
									<b data-native-key="reporting-timings-993">
										{ui.text("reporting-timings-994", "Rajender Reddy")}
									</b>
									{ui.text("reporting-timings-995", " changed ")}
									<b data-native-key="reporting-timings-996">
										{ui.text("reporting-timings-997", "Sneha Verma")}
									</b>
									{ui.text(
										"reporting-timings-998",
										" · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
									)}
									<small data-native-key="reporting-timings-999">
										{ui.text("reporting-timings-1000", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
									</small>
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-1001", "hi")}
								data-native-key="reporting-timings-1001"
							>
								<span
									className={ui.className("reporting-timings-1002", "bi")}
									style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
									data-native-key="reporting-timings-1002"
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
										data-native-key="reporting-timings-1003"
									>
										<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1004"></circle>
										<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1005"></path>
									</svg>
								</span>
								<div data-native-key="reporting-timings-1006">
									<b data-native-key="reporting-timings-1007">
										{ui.text("reporting-timings-1008", "Rajender Reddy")}
									</b>
									{ui.text("reporting-timings-1009", " changed ")}
									<b data-native-key="reporting-timings-1010">
										{ui.text("reporting-timings-1011", "Akshay")}
									</b>
									{ui.text(
										"reporting-timings-1012",
										" · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
									)}
									<small data-native-key="reporting-timings-1013">
										{ui.text("reporting-timings-1014", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
									</small>
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-1015", "hi")}
								data-native-key="reporting-timings-1015"
							>
								<span
									className={ui.className("reporting-timings-1016", "bi")}
									style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
									data-native-key="reporting-timings-1016"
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
										data-native-key="reporting-timings-1017"
									>
										<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1018"></circle>
										<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1019"></path>
									</svg>
								</span>
								<div data-native-key="reporting-timings-1020">
									<b data-native-key="reporting-timings-1021">{ui.text("reporting-timings-1022", "Priya")}</b>
									{ui.text("reporting-timings-1023", " changed ")}
									<b data-native-key="reporting-timings-1024">{ui.text("reporting-timings-1025", "Anil")}</b>
									{ui.text(
										"reporting-timings-1026",
										" · reporting time 09:00 am → 08:00 am · end time 06:00 pm → 05:00 pm (Pashamylaram site shift)",
									)}
									<small data-native-key="reporting-timings-1027">
										{ui.text("reporting-timings-1028", "15 Nov 2026, 06:10 pm · applies from 17 Nov 2026")}
									</small>
								</div>
							</div>
							<div
								className={ui.className("reporting-timings-1029", "hi")}
								data-native-key="reporting-timings-1029"
							>
								<span
									className={ui.className("reporting-timings-1030", "bi")}
									style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
									data-native-key="reporting-timings-1030"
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
										data-native-key="reporting-timings-1031"
									>
										<circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1032"></circle>
										<path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1033"></path>
									</svg>
								</span>
								<div data-native-key="reporting-timings-1034">
									<b data-native-key="reporting-timings-1035">
										{ui.text("reporting-timings-1036", "Naveen Kumar S")}
									</b>
									{ui.text("reporting-timings-1037", " changed ")}
									<b data-native-key="reporting-timings-1038">
										{ui.text("reporting-timings-1039", "Swapnil Rawal")}
									</b>
									{ui.text("reporting-timings-1040", " · end time 06:00 pm → 06:30 pm")}
									<small data-native-key="reporting-timings-1041">
										{ui.text("reporting-timings-1042", "02 Oct 2026, 11:05 am · applies from 05 Oct 2026")}
									</small>
								</div>
							</div>
						</div>
					</div>
				</div>
				{ui.text("reporting-timings-1043", "\n")}
			</div>
			{ui.text("reporting-timings-1044", "\n")}
			<div
				className={ui.className("reporting-timings-1045", "toast")}
				id={"toast"}
				data-native-key="reporting-timings-1045"
			></div>
			{ui.text("reporting-timings-1046", "\n\n\n\n")}
		</div>
	);
}
