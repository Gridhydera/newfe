
const __tpl0 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"reports-" + __r[1]}></rect>)
]
const __rows0 = [
[0,20,"3","3"],
[0,21,"14","3"],
[0,22,"3","14"],
[0,23,"14","14"]
]
const __tpl1 = [
(ui, __r) => (<div key={__r[1]}
										className={ui.className("reports-" + __r[1], "v7libi")}
										data-q={
											__r[2]
										}
										data-native-key={"reports-" + __r[1]}
										onClick={(event) => ui.activate("reports-" + __r[1], event)}
									>
										<div className={ui.className("reports-" + (__r[1] + 1), "n")} data-native-key={"reports-" + (__r[1] + 1)}>
											{ui.text("reports-" + (__r[1] + 2), __r[3])}
										</div>
										<div className={ui.className("reports-" + (__r[1] + 3), "b")} data-native-key={"reports-" + (__r[1] + 3)}>
											<b data-native-key={"reports-" + (__r[1] + 4)}>{ui.text("reports-" + (__r[1] + 5), __r[4])}</b>
											<small data-native-key={"reports-" + (__r[1] + 6)}>
												{ui.text(
													"reports-" + (__r[1] + 7),
													__r[5],
												)}
											</small>
											<span className={ui.className("reports-" + (__r[1] + 8), "rv-open")} data-native-key={"reports-" + (__r[1] + 8)}>
												{ui.text("reports-" + (__r[1] + 9), "Open report ›")}
											</span>
										</div>
									</div>)
]
const __rows1 = [
[0,185,"lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis.","01","Lead pipeline","Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis."],
[0,195,"lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.","02","Lead follow-ups","Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."],
[0,205,"tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once.","03","Tasks","Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once."],
[0,215,"team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score.","04","Team performance","One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score."],
[0,225,"field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.","05","Field day report","Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."],
[0,235,"site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.","06","Site check-ins","Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."],
[0,245,"attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.","07","Attendance","Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."],
[0,255,"leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.","08","Leave & comp-off","Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."],
[0,265,"vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit.","09","Vendor price comparison","Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit."],
[0,275,"purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.","10","Purchase orders","Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."],
[0,285,"proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices.","11","Proposals","Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices."],
[0,295,"system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.","12","System activity","Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."],
[0,305,"price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.","13","Price basis history","Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."],
[0,315,"retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.","14","Retail Business refills","Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."],
[0,325,"retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.","15","Retail Business leads","Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."],
[0,335,"saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value.","16","SAAS / TEaaS pipeline","Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value."]
]
const __tpl2 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"reports-" + __r[1]}>{ui.text("reports-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows2 = [
[0,360,"Today"],
[0,362,"Yesterday"],
[0,364,"Last week"],
[0,366,"Last 3 months"],
[0,368,"Last 6 months"],
[0,370,"Last 12 months"],
[0,372,"Custom dates…"]
]
const __tpl3 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"reports-" + __r[1]}>{ui.text("reports-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows3 = [
[0,387,"All states"],
[0,389,"Telangana"],
[0,391,"Andhra Pradesh"],
[0,393,"Karnataka"],
[0,395,"Odisha"],
[0,397,"Maharashtra"]
]
const __tpl4 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"reports-" + __r[1]}>
											{ui.text("reports-" + (__r[1] + 1), __r[2])}
										</option>)
]
const __rows4 = [
[0,405,"Akshay · Telangana"],
[0,407,"Amit Patil · Maharashtra"],
[0,409,"Anil · Telangana"],
[0,411,"Bijay Nayak · Odisha"],
[0,413,"Dhiraj · Telangana"],
[0,415,"Naveen Kumar S · Telangana"],
[0,417,"Priya · Telangana"],
[0,419,"Ravi Kumar · Telangana"],
[0,421,"Ravi Teja · Karnataka"],
[0,423,"Sneha Verma · Telangana"]
]
const __tpl5 = [
(ui, __r) => (<div key={__r[1]} className={ui.className("reports-" + __r[1], "rk")} data-native-key={"reports-" + __r[1]}>
									<div className={ui.className("reports-" + (__r[1] + 1), "l")} data-native-key={"reports-" + (__r[1] + 1)}>
										{ui.text("reports-" + (__r[1] + 2), __r[2])}
									</div>
									<div className={ui.className("reports-" + (__r[1] + 3), "v")} data-native-key={"reports-" + (__r[1] + 3)}>
										{ui.text("reports-" + (__r[1] + 4), __r[3])}
									</div>
									<div className={ui.className("reports-" + (__r[1] + 5), "s")} data-native-key={"reports-" + (__r[1] + 5)}>
										<span className={ui.className("reports-" + (__r[1] + 6), "dl")} data-native-key={"reports-" + (__r[1] + 6)}>
											{ui.text("reports-" + (__r[1] + 7), __r[4])}
										</span>
									</div>
									<svg
										viewBox={"0 0 84 28"}
										width={"84"}
										height={"28"}
										className={ui.className("reports-" + (__r[1] + 8), "kpi-sp")}
										data-native-key={"reports-" + (__r[1] + 8)}
									>
										<polyline
											points={
												__r[5]
											}
											fill={"none"}
											stroke={"#9A958A"}
											strokeWidth={"2"}
											strokeLinecap={"round"}
											strokeLinejoin={"round"}
											data-native-key={"reports-" + (__r[1] + 9)}
										></polyline>
										<circle
											cx={"82"}
											cy={__r[6]}
											r={"3.5"}
											fill={"#1B5E3F"}
											stroke={"#fff"}
											strokeWidth={"2"}
											data-native-key={"reports-" + (__r[1] + 10)}
										></circle>
									</svg>
								</div>),
(ui, __r) => (<div key={__r[1]} className={ui.className("reports-" + __r[1], "rk")} data-native-key={"reports-" + __r[1]}>
									<div className={ui.className("reports-" + (__r[1] + 1), "l")} data-native-key={"reports-" + (__r[1] + 1)}>
										{ui.text("reports-" + (__r[1] + 2), __r[2])}
									</div>
									<div className={ui.className("reports-" + (__r[1] + 3), "v")} data-native-key={"reports-" + (__r[1] + 3)}>
										{ui.text("reports-" + (__r[1] + 4), __r[3])}
									</div>
									<div className={ui.className("reports-" + (__r[1] + 5), "s")} data-native-key={"reports-" + (__r[1] + 5)}>
										<span className={ui.className("reports-" + (__r[1] + 6), "dl")} data-native-key={"reports-" + (__r[1] + 6)}>
											{ui.text("reports-" + (__r[1] + 7), __r[4])}
										</span>
									</div>
									<svg
										viewBox={"0 0 84 28"}
										width={"84"}
										height={"28"}
										className={ui.className("reports-" + (__r[1] + 8), "kpi-sp")}
										data-native-key={"reports-" + (__r[1] + 8)}
									>
										<polyline
											points={__r[5]}
											fill={"none"}
											stroke={"#9A958A"}
											strokeWidth={"2"}
											strokeLinecap={"round"}
											strokeLinejoin={"round"}
											data-native-key={"reports-" + (__r[1] + 9)}
										></polyline>
										<circle
											cx={"82"}
											cy={__r[6]}
											r={"3.5"}
											fill={"#1B5E3F"}
											stroke={"#fff"}
											strokeWidth={"2"}
											data-native-key={"reports-" + (__r[1] + 10)}
										></circle>
									</svg>
								</div>)
]
const __rows5 = [
[0,446,"Leads created","53","no earlier period","2,17.727272727272727 18,6.81818181818182 34,6.81818181818182 50,6.81818181818182 66,5 82,10.454545454545453","10.454545454545453"],
[1,457,"Proposals sent","26","no earlier period","2,25 18,22.5 34,15 50,10 66,7.5 82,5","5"],
[1,468,"Won","11","no earlier period","2,25 18,20 34,15 50,5 66,5 82,25","25"],
[1,479,"Win rate","42 %","of proposals sent in the range","2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25","25"],
[0,490,"Saving pipeline / yr","₹63.0 Cr","no earlier period","2,24.38576619794221 18,20.453879376960806 34,8.708200195167024 50,23.956163299784468 66,8.890067069833304 82,5","5"],
[0,501,"Visits","2,846","no earlier period","2,5.969696969696969 18,5 34,5.686868686868685 50,5.969696969696969 66,5.848484848484851 82,6.535353535353536","6.535353535353536"],
[0,512,"Days to proposal","46.8 d","average, created → proposal sent","2,25 18,24.719386630919498 34,17.17417077612199 50,12.225291973898504 66,5 82,12.406355594284813","12.406355594284813"]
]
const __tpl6 = [
(ui, __r) => (<line key={__r[1]}
												x1={"38"}
												x2={"502"}
												y1={__r[2]}
												y2={__r[3]}
												stroke={"#EBE2CD"}
												data-native-key={"reports-" + __r[1]}
											></line>),
(ui, __r) => (<text key={__r[1]}
												x={__r[2]}
												y={__r[3]}
												fontSize={"10.5"}
												fill={"#8A847C"}
												textAnchor={__r[4]}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), __r[5])}
											</text>),
(ui, __r) => (<polyline key={__r[1]}
												points={__r[2]}
												fill={"none"}
												stroke={__r[3]}
												strokeWidth={"2"}
												strokeLinejoin={"round"}
												strokeLinecap={"round"}
												data-native-key={"reports-" + __r[1]}
											></polyline>),
(ui, __r) => (<circle key={__r[1]}
												cx={"502"}
												cy={__r[2]}
												r={"4"}
												fill={__r[3]}
												stroke={"#FFFFFF"}
												strokeWidth={"2"}
												data-native-key={"reports-" + __r[1]}
											></circle>),
(ui, __r) => (<text key={__r[1]}
												x={"511"}
												y={__r[2]}
												fontSize={"11"}
												fill={"#1F2421"}
												textAnchor={"start"}
												fontWeight={"600"}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), __r[3])}
											</text>)
]
const __rows6 = [
[0,562,"208","208"],
[1,563,"30","212","end","0"],
[0,565,"159.5","159.5"],
[1,566,"30","163.5","end","5"],
[0,568,"111","111"],
[1,569,"30","115","end","10"],
[0,571,"62.5","62.5"],
[1,572,"30","66.5","end","15"],
[0,574,"14","14"],
[1,575,"30","18","end","20"],
[1,577,"38","228","middle","Jun 26"],
[1,579,"130.8","228","middle","Jul 26"],
[1,581,"223.6","228","middle","Aug 26"],
[1,583,"316.4","228","middle","Sep 26"],
[1,585,"409.2","228","middle","Oct 26"],
[1,587,"502","228","middle","Nov 26"],
[2,589,"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998","#9A958A"],
[3,590,"130.39999999999998","#9A958A"],
[4,591,"134.39999999999998","8"],
[2,593,"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208","#1B5E3F"],
[3,594,"208","#1B5E3F"],
[4,595,"212","0"]
]
const __tpl7 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
																<td data-native-key={"reports-" + (__r[1] + 5)}>{ui.text("reports-" + (__r[1] + 6), __r[4])}</td>
															</tr>
														))
]
const __rows7 = [
[0,611,"Jun 26","4","0"],
[0,618,"Jul 26","10","1"],
[0,625,"Aug 26","10","2"],
[0,632,"Sep 26","10","4"],
[0,639,"Oct 26","11","4"],
[0,646,"Nov 26","8","0"]
]
const __tpl8 = [
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={__r[3]}
												data-tt={__r[4]}
												data-tc={__r[5]}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={"0"}
													y={__r[6]}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={"0"}
													y={__r[7]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[8])}
												</text>
												<path
													d={__r[9]}
													fill={__r[10]}
													data-native-key={"reports-" + (__r[1] + 4)}
												></path>
												<text
													x={__r[11]}
													y={__r[12]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 5)}
												>
													{ui.text("reports-" + (__r[1] + 6), __r[13])}
												</text>
												<text
													x={__r[14]}
													y={__r[15]}
													fontSize={"10.5"}
													fill={"#8A847C"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 7)}
												>
													{ui.text("reports-" + (__r[1] + 8), __r[16])}
												</text>
											</g>)
]
const __rows8 = [
[0,683,"47","89 % of previous stage · 89 % of new leads","Contacted","#68a083","33","50","Contacted","M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z","#68a083","284.44","50","47","304.44","50","· 89 % of previous"],
[0,692,"39","83 % of previous stage · 74 % of new leads","Qualified","#4a8a69","63","80","Qualified","M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z","#4a8a69","264.28","80","39","284.28","80","· 83 % of previous"],
[0,701,"34","87 % of previous stage · 64 % of new leads","Site survey","#2f7051","93","110","Site survey","M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z","#2f7051","251.68","110","34","271.68","110","· 87 % of previous"],
[0,710,"28","82 % of previous stage · 53 % of new leads","Proposal & negotiation","#1b5e3f","123","140","Proposal & negotiation","M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z","#1b5e3f","236.56","140","28","256.56","140","· 82 % of previous"],
[0,719,"11","39 % of previous stage · 21 % of new leads","Won","#0f3d27","153","170","Won","M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z","#0f3d27","193.72","170","11","213.72","170","· 39 % of previous"]
]
const __tpl9 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
															</tr>
														))
]
const __rows9 = [
[0,737,"New","53"],
[0,742,"Contacted","47"],
[0,747,"Qualified","39"],
[0,752,"Site survey","34"]
]
const __tpl10 = [
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"leads created in the range"}
												data-tt={__r[3]}
												data-tc={"#1B5E3F"}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={"0"}
													y={__r[4]}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={"0"}
													y={__r[5]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[6])}
												</text>
												<path
													d={__r[7]}
													fill={"#1B5E3F"}
													data-native-key={"reports-" + (__r[1] + 4)}
												></path>
												<text
													x={__r[8]}
													y={__r[9]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 5)}
												>
													{ui.text("reports-" + (__r[1] + 6), __r[10])}
												</text>
											</g>)
]
const __rows10 = [
[0,800,"11","Already on LPG","3","20","Already on LPG","M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z","328.3","20","11"],
[0,807,"10","LDO","33","50","LDO","M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z","311","50","10"],
[0,814,"10","Furnace oil","63","80","Furnace oil","M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z","311","80","10"],
[0,821,"10","LPG cylinders","93","110","LPG cylinders","M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z","311","110","10"],
[0,828,"6","HSD / diesel","123","140","HSD / diesel","M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z","241.8","140","6"],
[0,835,"3","Coal","153","170","Coal","M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z","189.9","170","3"],
[0,842,"3","To confirm","183","200","To confirm","M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z","189.9","200","3"]
]
const __tpl11 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>
																	{ui.text("reports-" + (__r[1] + 2), __r[2])}
																</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
															</tr>
														)),
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
															</tr>
														))
]
const __rows11 = [
[0,858,"Already on LPG","11"],
[1,863,"LDO","10"],
[1,868,"Furnace oil","10"],
[0,873,"LPG cylinders","10"],
[0,878,"HSD / diesel","6"],
[1,883,"Coal","3"],
[1,888,"To confirm","3"]
]
const __tpl12 = [
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"leads created in the range"}
												data-tt={__r[3]}
												data-tc={"#1B5E3F"}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={"0"}
													y={__r[4]}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={"0"}
													y={__r[5]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[6])}
												</text>
												<path
													d={__r[7]}
													fill={"#1B5E3F"}
													data-native-key={"reports-" + (__r[1] + 4)}
												></path>
												<text
													x={__r[8]}
													y={__r[9]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 5)}
												>
													{ui.text("reports-" + (__r[1] + 6), __r[10])}
												</text>
											</g>),
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"leads created in the range"}
												data-tt={__r[3]}
												data-tc={"#1B5E3F"}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={"0"}
													y={__r[4]}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={"0"}
													y={__r[5]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[6])}
												</text>
												<path
													d={
														__r[7]
													}
													fill={"#1B5E3F"}
													data-native-key={"reports-" + (__r[1] + 4)}
												></path>
												<text
													x={__r[8]}
													y={__r[9]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 5)}
												>
													{ui.text("reports-" + (__r[1] + 6), __r[10])}
												</text>
											</g>)
]
const __rows12 = [
[0,916,"18","Hotels, hospitals & laundries","3","20","Hotels, hospitals & laundr…","M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z","453.2","20","18"],
[0,923,"5","Asphalt / hot mix plants","33","50","Asphalt / hot mix plants","M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z","253","50","5"],
[0,930,"4","Agro processing (rice, spices, tea, seeds)","63","80","Agro processing (rice, spi…","M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z","237.6","80","4"],
[1,937,"3","Chemicals, dyes & paints","93","110","Chemicals, dyes & paints","M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z","222.2","110","3"],
[1,944,"3","Pharma & bulk drugs","123","140","Pharma & bulk drugs","M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z","222.2","140","3"],
[1,951,"3","Food processing","153","170","Food processing","M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z","222.2","170","3"],
[0,958,"2","Aluminium & non-ferrous","183","200","Aluminium & non-ferrous","M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z","206.8","200","2"],
[0,965,"2","Forging & heat treatment","213","230","Forging & heat treatment","M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z","206.8","230","2"],
[1,972,"13","Other plant types","243","260","Other plant types","M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z","376.20000000000005","260","13"]
]
const __tpl13 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>
																	{ui.text("reports-" + (__r[1] + 2), __r[2])}
																</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
															</tr>
														))
]
const __rows13 = [
[0,988,"Hotels, hospitals & laundries","18"],
[0,993,"Asphalt / hot mix plants","5"],
[0,998,"Agro processing (rice, spices, tea, seeds)","4"],
[0,1003,"Chemicals, dyes & paints","3"],
[0,1008,"Pharma & bulk drugs","3"],
[0,1013,"Food processing","3"],
[0,1018,"Aluminium & non-ferrous","2"],
[0,1023,"Forging & heat treatment","2"],
[0,1028,"Other plant types","13"]
]
const __tpl14 = [
(ui, __r) => (<span key={__r[1]} data-native-key={"reports-" + __r[1]}>
												<i style={{ background: __r[2] }} data-native-key={"reports-" + (__r[1] + 1)}></i>
												{ui.text("reports-" + (__r[1] + 2), __r[3])}
											</span>)
]
const __rows14 = [
[0,1059,"#2a78d6","Tender / award list · 12"],
[0,1062,"#eb6834","Referral · 19"],
[0,1065,"#1baf7a","Cold outreach · 13"],
[0,1068,"#eda100","Website / inbound · 6"],
[0,1071,"#8a847c","Other · 3"]
]
const __tpl15 = [
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"of leads created"}
												data-tt={__r[3]}
												data-tc={__r[4]}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={__r[5]}
													y={"10"}
													width={__r[6]}
													height={"30"}
													rx={"3"}
													fill={__r[7]}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={__r[8]}
													y={"30"}
													fontSize={"11"}
													fill={__r[9]}
													textAnchor={"middle"}
													fontWeight={"700"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[10])}
												</text>
											</g>),
(ui, __r) => (<text key={__r[1]}
												x={__r[2]}
												y={"56"}
												fontSize={"10"}
												fill={"#8A847C"}
												textAnchor={__r[3]}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), __r[4])}
											</text>)
]
const __rows15 = [
[0,1075,"12 leads · 23 %","Tender / award list","#2a78d6","0","224.41509433962264","#2a78d6","112.20754716981132","#fff","23 %"],
[0,1079,"19 leads · 36 %","Referral","#eb6834","226.41509433962264","356.49056603773585","#eb6834","404.66037735849056","#fff","36 %"],
[0,1083,"13 leads · 25 %","Cold outreach","#1baf7a","584.9056603773585","243.28301886792454","#1baf7a","706.5471698113207","#1F2421","25 %"],
[0,1087,"6 leads · 11 %","Website / inbound","#eda100","830.188679245283","111.20754716981132","#eda100","885.7924528301886","#1F2421","11 %"],
[0,1091,"3 leads · 6 %","Other","#8a847c","943.3962264150942","56.60377358490566","#8a847c","971.6981132075471","#1F2421","6 %"],
[1,1095,"0","start","0 %"],
[1,1097,"1000","end","100 %"]
]
const __tpl16 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>
																	{ui.text("reports-" + (__r[1] + 2), __r[2])}
																</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
																<td data-native-key={"reports-" + (__r[1] + 5)}>{ui.text("reports-" + (__r[1] + 6), __r[4])}</td>
															</tr>
														)),
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
																<td data-native-key={"reports-" + (__r[1] + 5)}>{ui.text("reports-" + (__r[1] + 6), __r[4])}</td>
															</tr>
														))
]
const __rows16 = [
[0,1110,"Tender / award list","12","23 %"],
[1,1117,"Referral","19","36 %"],
[0,1124,"Cold outreach","13","25 %"],
[0,1131,"Website / inbound","6","11 %"],
[1,1138,"Other","3","6 %"]
]
const __tpl17 = [
(ui, __r) => (<line key={__r[1]}
												x1={"40"}
												x2={"550"}
												y1={__r[2]}
												y2={__r[3]}
												stroke={"#EBE2CD"}
												data-native-key={"reports-" + __r[1]}
											></line>),
(ui, __r) => (<text key={__r[1]}
												x={__r[2]}
												y={__r[3]}
												fontSize={"10.5"}
												fill={"#8A847C"}
												textAnchor={__r[4]}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), __r[5])}
											</text>),
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"customer saving / year, leads created in the range"}
												data-tt={__r[3]}
												data-tc={__r[4]}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={__r[5]}
													y={"22"}
													width={"85"}
													height={"202"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<path
													d={__r[6]}
													fill={__r[7]}
													data-native-key={"reports-" + (__r[1] + 2)}
												></path>
											</g>),
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"customer saving / year, leads created in the range"}
												data-tt={__r[3]}
												data-tc={__r[4]}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={__r[5]}
													y={"22"}
													width={"85"}
													height={"202"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<path
													d={
														__r[6]
													}
													fill={__r[7]}
													data-native-key={"reports-" + (__r[1] + 2)}
												></path>
											</g>),
(ui, __r) => (<text key={__r[1]}
												x={__r[2]}
												y={__r[3]}
												fontSize={"11"}
												fill={"#1F2421"}
												textAnchor={"middle"}
												fontWeight={"600"}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), __r[4])}
											</text>)
]
const __rows17 = [
[0,1178,"198","198"],
[1,1179,"32","202","end","0"],
[0,1181,"154","154"],
[1,1182,"32","158","end","12.5"],
[0,1184,"110","110"],
[1,1185,"32","114","end","25"],
[0,1187,"66","66"],
[1,1188,"32","70","end","37.5"],
[0,1190,"22","22"],
[1,1191,"32","26","end","50"],
[2,1193,"2.79 Cr / yr","New","#86b59c","40","M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z","#86b59c"],
[1,1196,"82.5","216","middle","New"],
[2,1198,"3.97 Cr / yr","Contacted","#68a083","125","M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z","#68a083"],
[1,1201,"167.5","216","middle","Contacted"],
[3,1203,"1.27 Cr / yr","Qualified","#4a8a69","210","M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z","#4a8a69"],
[1,1206,"252.5","216","middle","Qualified"],
[2,1208,"10.29 Cr / yr","Site survey","#2f7051","295","M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z","#2f7051"],
[1,1211,"337.5","216","middle","Site survey"],
[2,1213,"40.56 Cr / yr","Proposal & neg.","#1b5e3f","380","M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z","#1b5e3f"],
[4,1216,"422.5","49.22880000000001","40.56"],
[1,1218,"422.5","216","middle","Proposal & neg."],
[3,1220,"4.14 Cr / yr","Won","#0f3d27","465","M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z","#0f3d27"],
[4,1223,"507.5","177.4272","4.14"],
[1,1225,"507.5","216","middle","Won"]
]
const __tpl18 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>
																	{ui.text("reports-" + (__r[1] + 4), __r[3])}
																</td>
															</tr>
														)),
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>
																	{ui.text("reports-" + (__r[1] + 2), __r[2])}
																</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>
																	{ui.text("reports-" + (__r[1] + 4), __r[3])}
																</td>
															</tr>
														))
]
const __rows18 = [
[0,1236,"New","2.79 Cr / yr"],
[0,1241,"Contacted","3.97 Cr / yr"],
[0,1246,"Qualified","1.27 Cr / yr"],
[1,1251,"Site survey","10.29 Cr / yr"],
[1,1256,"Proposal & neg.","40.56 Cr / yr"],
[0,1261,"Won","4.14 Cr / yr"]
]
const __tpl19 = [
(ui, __r) => (<line key={__r[1]}
												x1={"38"}
												x2={"502"}
												y1={__r[2]}
												y2={__r[3]}
												stroke={"#EBE2CD"}
												data-native-key={"reports-" + __r[1]}
											></line>),
(ui, __r) => (<text key={__r[1]}
												x={__r[2]}
												y={__r[3]}
												fontSize={"10.5"}
												fill={"#8A847C"}
												textAnchor={__r[4]}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), __r[5])}
											</text>)
]
const __rows19 = [
[0,1289,"208","208"],
[1,1290,"30","212","end","0"],
[0,1292,"159.5","159.5"],
[1,1293,"30","163.5","end","125"],
[0,1295,"111","111"],
[1,1296,"30","115","end","250"],
[0,1298,"62.5","62.5"],
[1,1299,"30","66.5","end","375"],
[0,1301,"14","14"],
[1,1302,"30","18","end","500"],
[1,1304,"38","228","middle","Jun 26"],
[1,1306,"130.8","228","middle","Jul 26"],
[1,1308,"223.6","228","middle","Aug 26"],
[1,1310,"316.4","228","middle","Sep 26"],
[1,1312,"409.2","228","middle","Oct 26"],
[1,1314,"502","228","middle","Nov 26"]
]
const __tpl20 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
															</tr>
														))
]
const __rows20 = [
[0,1333,"Jun 26","0"],
[0,1338,"Jul 26","80"],
[0,1343,"Aug 26","290"],
[0,1348,"Sep 26","292.9"],
[0,1353,"Oct 26","296"],
[0,1358,"Nov 26","296"]
]
const __tpl21 = [
(ui, __r) => (<th key={__r[1]}
													className={ui.className("reports-" + __r[1], __r[2])}
													tabIndex={"0"}
													title={__r[3]}
													aria-sort={"none"}
													data-native-key={"reports-" + __r[1]}
													onClick={(event) => ui.activate("reports-" + __r[1], event)}
												>
													{ui.text("reports-" + (__r[1] + 1), __r[4])}
												</th>)
]
const __rows21 = [
[0,1385,"r gs-h","Sort by LDO ₹/L","LDO ₹/L"],
[0,1387,"r gs-h","Sort by FO ₹/L","FO ₹/L"],
[0,1389,"r gs-h","Sort by HSD ₹/L","HSD ₹/L"],
[0,1391,"gs-h","Sort by Records","Records"]
]
const __tpl22 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
														<tr key={__r[1]}
															data-native-key={"reports-" + __r[1]}
															onClick={(event) => ui.activate("reports-" + __r[1], event)}
														>
															<td
																className={ui.className("reports-" + (__r[1] + 1), "nowrap")}
																data-native-key={"reports-" + (__r[1] + 1)}
															>
																<b data-native-key={"reports-" + (__r[1] + 2)}>{ui.text("reports-" + (__r[1] + 3), __r[2])}</b>
															</td>
															<td
																className={ui.className("reports-" + (__r[1] + 4), "r mono")}
																data-native-key={"reports-" + (__r[1] + 4)}
															>
																{ui.text("reports-" + (__r[1] + 5), __r[3])}
															</td>
															<td data-native-key={"reports-" + (__r[1] + 6)}>
																<span
																	className={ui.className("reports-" + (__r[1] + 7), "v7bar")}
																	style={{ width: __r[4] }}
																	data-native-key={"reports-" + (__r[1] + 7)}
																></span>
															</td>
															<td
																className={ui.className("reports-" + (__r[1] + 8), "r mono")}
																data-native-key={"reports-" + (__r[1] + 8)}
															>
																{ui.text("reports-" + (__r[1] + 9), __r[5])}
															</td>
															<td
																className={ui.className("reports-" + (__r[1] + 10), "r mono")}
																data-native-key={"reports-" + (__r[1] + 10)}
															>
																{ui.text("reports-" + (__r[1] + 11), __r[6])}
															</td>
															<td
																className={ui.className("reports-" + (__r[1] + 12), "r mono")}
																data-native-key={"reports-" + (__r[1] + 12)}
															>
																{ui.text("reports-" + (__r[1] + 13), __r[7])}
															</td>
															<td data-native-key={"reports-" + (__r[1] + 14)}>{ui.text("reports-" + (__r[1] + 15), "1 record")}</td>
														</tr>
													))
]
const __rows22 = [
[0,1394,"Jul-2026","128.40","23%","104.50","71.20","94.10"],
[0,1410,"Aug-2026","130.15","43%","105.80","72.00","94.60"],
[0,1426,"Sep-2026","133.63","83%","107.00","73.30","95.65"],
[0,1442,"Oct-2026","135.10","100%","108.20","73.90","96.10"]
]
const __tpl23 = [
(ui, __r) => (<line key={__r[1]}
												x1={"40"}
												x2={"550"}
												y1={__r[2]}
												y2={__r[3]}
												stroke={"#EBE2CD"}
												data-native-key={"reports-" + __r[1]}
											></line>),
(ui, __r) => (<text key={__r[1]}
												x={__r[2]}
												y={__r[3]}
												fontSize={"10.5"}
												fill={"#8A847C"}
												textAnchor={__r[4]}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), __r[5])}
											</text>),
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"visits recorded in Field Activity"}
												data-tt={__r[3]}
												data-tc={"#1B5E3F"}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={__r[4]}
													y={"22"}
													width={"85"}
													height={"202"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<path
													d={__r[5]}
													fill={"#1B5E3F"}
													data-native-key={"reports-" + (__r[1] + 2)}
												></path>
											</g>),
(ui, __r) => (<text key={__r[1]}
												x={"167.5"}
												y={"104.88"}
												fontSize={"11"}
												fill={"#1F2421"}
												textAnchor={"middle"}
												fontWeight={"600"}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), "495")}
											</text>)
]
const __rows23 = [
[0,1526,"198","198"],
[1,1527,"32","202","end","0"],
[0,1529,"154","154"],
[1,1530,"32","158","end","250"],
[0,1532,"110","110"],
[1,1533,"32","114","end","500"],
[0,1535,"66","66"],
[1,1536,"32","70","end","750"],
[0,1538,"22","22"],
[1,1539,"32","26","end","1,000"],
[2,1541,"471","Jun 26","40","M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"],
[1,1544,"82.5","216","middle","Jun 26"],
[2,1546,"495","Jul 26","125","M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"],
[3,1549],
[1,1551,"167.5","216","middle","Jul 26"],
[2,1553,"478","Aug 26","210","M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"],
[1,1556,"252.5","216","middle","Aug 26"],
[2,1558,"471","Sep 26","295","M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"],
[1,1561,"337.5","216","middle","Sep 26"]
]
const __tpl24 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
															</tr>
														))
]
const __rows24 = [
[0,1584,"Jun 26","471"],
[0,1589,"Jul 26","495"],
[0,1594,"Aug 26","478"],
[0,1599,"Sep 26","471"],
[0,1604,"Oct 26","474"],
[0,1609,"Nov 26","457"]
]
const __tpl25 = [
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"visits in the range"}
												data-tt={__r[3]}
												data-tc={"#1B5E3F"}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={"0"}
													y={__r[4]}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={"0"}
													y={__r[5]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[6])}
												</text>
												<path
													d={__r[7]}
													fill={"#1B5E3F"}
													data-native-key={"reports-" + (__r[1] + 4)}
												></path>
												<text
													x={__r[8]}
													y={__r[9]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 5)}
												>
													{ui.text("reports-" + (__r[1] + 6), __r[10])}
												</text>
											</g>),
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"visits in the range"}
												data-tt={__r[3]}
												data-tc={"#1B5E3F"}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={"0"}
													y={__r[4]}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={"0"}
													y={__r[5]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[6])}
												</text>
												<path
													d={
														__r[7]
													}
													fill={"#1B5E3F"}
													data-native-key={"reports-" + (__r[1] + 4)}
												></path>
												<text
													x={__r[8]}
													y={__r[9]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 5)}
												>
													{ui.text("reports-" + (__r[1] + 6), __r[10])}
												</text>
											</g>)
]
const __rows25 = [
[0,1637,"667","Refill / order booked","3","20","Refill / order booked","M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z","378.77200000000005","20","667"],
[1,1644,"569","Follow-up fixed","33","50","Follow-up fixed","M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z","347.804","50","569"],
[0,1651,"430","Service check done","63","80","Service check done","M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z","303.88","80","430"],
[0,1658,"249","Interested","93","110","Interested","M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z","246.684","110","249"],
[0,1665,"243","Decision maker away","123","140","Decision maker away","M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z","244.788","140","243"],
[0,1672,"190","Complaint noted","153","170","Complaint noted","M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z","228.04","170","190"],
[0,1679,"159","Not interested","183","200","Not interested","M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z","218.244","200","159"],
[0,1686,"131","Asked for proposal","213","230","Asked for proposal","M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z","209.39600000000002","230","131"],
[0,1693,"95","Quote shared","243","260","Quote shared","M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z","198.02","260","95"],
[1,1700,"90","Trial agreed","273","290","Trial agreed","M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z","196.44","290","90"],
[1,1707,"23","Price negotiated","303","320","Price negotiated","M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z","175.268","320","23"]
]
const __tpl26 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>
																	{ui.text("reports-" + (__r[1] + 2), __r[2])}
																</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
															</tr>
														))
]
const __rows26 = [
[0,1723,"Refill / order booked","667"],
[0,1728,"Follow-up fixed","569"],
[0,1733,"Service check done","430"],
[0,1738,"Interested","249"],
[0,1743,"Decision maker away","243"],
[0,1748,"Complaint noted","190"],
[0,1753,"Not interested","159"],
[0,1758,"Asked for proposal","131"],
[0,1763,"Quote shared","95"],
[0,1768,"Trial agreed","90"],
[0,1773,"Price negotiated","23"]
]
const __tpl27 = [
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={__r[3]}
												data-tt={__r[4]}
												data-tc={"#1B5E3F"}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={"0"}
													y={__r[5]}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={"0"}
													y={__r[6]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[7])}
												</text>
												<path
													d={__r[8]}
													fill={"#1B5E3F"}
													data-native-key={"reports-" + (__r[1] + 4)}
												></path>
												<text
													x={__r[9]}
													y={__r[10]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 5)}
												>
													{ui.text("reports-" + (__r[1] + 6), __r[11])}
												</text>
												<text
													x={__r[12]}
													y={__r[13]}
													fontSize={"10.5"}
													fill={"#8A847C"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 7)}
												>
													{ui.text("reports-" + (__r[1] + 8), __r[14])}
												</text>
											</g>)
]
const __rows27 = [
[0,1801,"528","87 % of site check-ins inside the 200 m radius (432 of 495)","Akshay","3","20","Akshay","M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z","243.60000000000002","20","528 visits","319.6","20","· 87 % of check-ins inside radius"],
[0,1810,"519","90 % of site check-ins inside the 200 m radius (433 of 479)","Sneha Verma","33","50","Sneha Verma","M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z","241.8","50","519 visits","317.8","50","· 90 % of check-ins inside radius"],
[0,1819,"511","87 % of site check-ins inside the 200 m radius (401 of 462)","Ravi Kumar","63","80","Ravi Kumar","M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z","240.2","80","511 visits","316.2","80","· 87 % of check-ins inside radius"],
[0,1828,"507","85 % of site check-ins inside the 200 m radius (401 of 474)","Priya","93","110","Priya","M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z","239.4","110","507 visits","315.4","110","· 85 % of check-ins inside radius"],
[0,1837,"487","87 % of site check-ins inside the 200 m radius (398 of 456)","Amit Patil","123","140","Amit Patil","M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z","235.39999999999998","140","487 visits","311.4","140","· 87 % of check-ins inside radius"],
[0,1846,"294","86 % of site check-ins inside the 200 m radius (227 of 264)","Anil","153","170","Anil","M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z","196.8","170","294 visits","272.8","170","· 86 % of check-ins inside radius"]
]
const __tpl28 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
																<td data-native-key={"reports-" + (__r[1] + 5)}>
																	{ui.text("reports-" + (__r[1] + 6), __r[4])}
																</td>
															</tr>
														)),
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>
																	{ui.text("reports-" + (__r[1] + 2), __r[2])}
																</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
																<td data-native-key={"reports-" + (__r[1] + 5)}>
																	{ui.text("reports-" + (__r[1] + 6), __r[4])}
																</td>
															</tr>
														))
]
const __rows28 = [
[0,1866,"Akshay","528","87 % of check-ins inside radius"],
[1,1873,"Sneha Verma","519","90 % of check-ins inside radius"],
[1,1880,"Ravi Kumar","511","87 % of check-ins inside radius"],
[0,1887,"Priya","507","85 % of check-ins inside radius"],
[1,1894,"Amit Patil","487","87 % of check-ins inside radius"],
[0,1901,"Anil","294","86 % of check-ins inside radius"]
]
const __tpl29 = [
(ui, __r) => (<text key={__r[1]}
												x={__r[2]}
												y={__r[3]}
												fontSize={__r[4]}
												fill={__r[5]}
												textAnchor={__r[6]}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), __r[7])}
											</text>),
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={__r[3]}
												data-tt={__r[4]}
												data-tc={__r[5]}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={__r[6]}
													y={__r[7]}
													width={"101.2"}
													height={"30"}
													rx={"4"}
													fill={__r[8]}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={__r[9]}
													y={__r[10]}
													fontSize={"11"}
													fill={__r[11]}
													textAnchor={"middle"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[12])}
												</text>
											</g>)
]
const __rows29 = [
[0,1931,"95.6","12","10.5","#8A847C","middle","8–10"],
[0,1933,"198.79999999999998","12","10.5","#8A847C","middle","10–12"],
[0,1935,"302","12","10.5","#8A847C","middle","12–2"],
[0,1937,"405.20000000000005","12","10.5","#8A847C","middle","2–4"],
[0,1939,"508.40000000000003","12","10.5","#8A847C","middle","4–6"],
[0,1941,"0","42","11.5","#1F2421","start","Mon"],
[1,1943,"30 visits","8–10 h","Mon","#c3dccf","45","23","#c3dccf","95.6","42","#1F2421","30"],
[1,1947,"237 visits","10–12 h","Mon","#0f3d27","148.2","23","#0f3d27","198.79999999999998","42","#fff","237"],
[1,1951,"150 visits","12–2 h","Mon","#3f8663","251.4","23","#3f8663","302","42","#fff","150"],
[1,1955,"69 visits","2–4 h","Mon","#98c2ab","354.6","23","#98c2ab","405.20000000000005","42","#1F2421","69"],
[1,1959,"0 visits","4–6 h","Mon","#e6efea","457.8","23","#e6efea","508.40000000000003","42","#1F2421","0"],
[0,1963,"0","74","11.5","#1F2421","start","Tue"],
[1,1965,"25 visits","8–10 h","Tue","#c3dccf","45","55","#c3dccf","95.6","74","#1F2421","25"],
[1,1969,"236 visits","10–12 h","Tue","#0f3d27","148.2","55","#0f3d27","198.79999999999998","74","#fff","236"],
[1,1973,"148 visits","12–2 h","Tue","#3f8663","251.4","55","#3f8663","302","74","#fff","148"],
[1,1977,"58 visits","2–4 h","Tue","#98c2ab","354.6","55","#98c2ab","405.20000000000005","74","#1F2421","58"],
[1,1981,"1 visits","4–6 h","Tue","#c3dccf","457.8","55","#c3dccf","508.40000000000003","74","#1F2421","1"],
[0,1985,"0","106","11.5","#1F2421","start","Wed"],
[1,1987,"28 visits","8–10 h","Wed","#c3dccf","45","87","#c3dccf","95.6","106","#1F2421","28"],
[1,1991,"235 visits","10–12 h","Wed","#0f3d27","148.2","87","#0f3d27","198.79999999999998","106","#fff","235"],
[1,1995,"153 visits","12–2 h","Wed","#3f8663","251.4","87","#3f8663","302","106","#fff","153"],
[1,1999,"63 visits","2–4 h","Wed","#98c2ab","354.6","87","#98c2ab","405.20000000000005","106","#1F2421","63"],
[1,2003,"0 visits","4–6 h","Wed","#e6efea","457.8","87","#e6efea","508.40000000000003","106","#1F2421","0"],
[0,2007,"0","138","11.5","#1F2421","start","Thu"],
[1,2009,"28 visits","8–10 h","Thu","#c3dccf","45","119","#c3dccf","95.6","138","#1F2421","28"],
[1,2013,"232 visits","10–12 h","Thu","#0f3d27","148.2","119","#0f3d27","198.79999999999998","138","#fff","232"],
[1,2017,"147 visits","12–2 h","Thu","#3f8663","251.4","119","#3f8663","302","138","#fff","147"],
[1,2021,"68 visits","2–4 h","Thu","#98c2ab","354.6","119","#98c2ab","405.20000000000005","138","#1F2421","68"],
[1,2025,"0 visits","4–6 h","Thu","#e6efea","457.8","119","#e6efea","508.40000000000003","138","#1F2421","0"],
[0,2029,"0","170","11.5","#1F2421","start","Fri"],
[1,2031,"18 visits","8–10 h","Fri","#c3dccf","45","151","#c3dccf","95.6","170","#1F2421","18"],
[1,2035,"238 visits","10–12 h","Fri","#0f3d27","148.2","151","#0f3d27","198.79999999999998","170","#fff","238"],
[1,2039,"150 visits","12–2 h","Fri","#3f8663","251.4","151","#3f8663","302","170","#fff","150"],
[1,2043,"68 visits","2–4 h","Fri","#98c2ab","354.6","151","#98c2ab","405.20000000000005","170","#1F2421","68"],
[1,2047,"0 visits","4–6 h","Fri","#e6efea","457.8","151","#e6efea","508.40000000000003","170","#1F2421","0"],
[0,2051,"0","202","11.5","#1F2421","start","Sat"],
[1,2053,"19 visits","8–10 h","Sat","#c3dccf","45","183","#c3dccf","95.6","202","#1F2421","19"],
[1,2057,"236 visits","10–12 h","Sat","#0f3d27","148.2","183","#0f3d27","198.79999999999998","202","#fff","236"],
[1,2061,"149 visits","12–2 h","Sat","#3f8663","251.4","183","#3f8663","302","202","#fff","149"],
[1,2065,"60 visits","2–4 h","Sat","#98c2ab","354.6","183","#98c2ab","405.20000000000005","202","#1F2421","60"],
[1,2069,"0 visits","4–6 h","Sat","#e6efea","457.8","183","#e6efea","508.40000000000003","202","#1F2421","0"]
]
const __tpl30 = [
(ui, __r) => (<span key={__r[1]} data-native-key={"reports-" + __r[1]}>{ui.text("reports-" + (__r[1] + 1), __r[2])}</span>),
(ui, __r) => (<i key={__r[1]} style={{ background: __r[2] }} data-native-key={"reports-" + __r[1]}></i>)
]
const __rows30 = [
[0,2074,"fewer"],
[1,2076,"#e6efea"],
[1,2077,"#c3dccf"],
[1,2078,"#98c2ab"],
[1,2079,"#6ba587"],
[1,2080,"#3f8663"],
[1,2081,"#1b5e3f"],
[1,2082,"#0f3d27"],
[0,2083,"more visits"]
]
const __tpl31 = [
(ui, __r) => (<th key={__r[1]}
														className={ui.className("reports-" + __r[1], "gs-h")}
														tabIndex={"0"}
														title={__r[2]}
														aria-sort={"none"}
														data-native-key={"reports-" + __r[1]}
														onClick={(event) => ui.activate("reports-" + __r[1], event)}
													>
														{ui.text("reports-" + (__r[1] + 1), __r[3])}
													</th>)
]
const __rows31 = [
[0,2089,"Sort by Day","Day"],
[0,2091,"Sort by 8–10 h","8–10 h"],
[0,2093,"Sort by 10–12 h","10–12 h"],
[0,2095,"Sort by 12–2 h","12–2 h"],
[0,2097,"Sort by 2–4 h","2–4 h"],
[0,2099,"Sort by 4–6 h","4–6 h"]
]
const __tpl32 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
																<td data-native-key={"reports-" + (__r[1] + 5)}>{ui.text("reports-" + (__r[1] + 6), __r[4])}</td>
																<td data-native-key={"reports-" + (__r[1] + 7)}>{ui.text("reports-" + (__r[1] + 8), __r[5])}</td>
																<td data-native-key={"reports-" + (__r[1] + 9)}>{ui.text("reports-" + (__r[1] + 10), __r[6])}</td>
																<td data-native-key={"reports-" + (__r[1] + 11)}>{ui.text("reports-" + (__r[1] + 12), __r[7])}</td>
															</tr>
														))
]
const __rows32 = [
[0,2102,"Mon","30","237","150","69","0"],
[0,2115,"Tue","25","236","148","58","1"],
[0,2128,"Wed","28","235","153","63","0"],
[0,2141,"Thu","28","232","147","68","0"],
[0,2154,"Fri","18","238","150","68","0"],
[0,2167,"Sat","19","236","149","60","0"]
]
const __tpl33 = [
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={"active vendors supplying this category"}
												data-tt={__r[3]}
												data-tc={"#1B5E3F"}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={"0"}
													y={__r[4]}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={"0"}
													y={__r[5]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[6])}
												</text>
												<path
													d={__r[7]}
													fill={"#1B5E3F"}
													data-native-key={"reports-" + (__r[1] + 4)}
												></path>
												<text
													x={__r[8]}
													y={__r[9]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 5)}
												>
													{ui.text("reports-" + (__r[1] + 6), __r[10])}
												</text>
											</g>)
]
const __rows33 = [
[0,2227,"2","Burners","63","80","Burners","M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z","299.2","80","2"],
[0,2234,"2","Regulators","93","110","Regulators","M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z","299.2","110","2"],
[0,2241,"2","Filters & strainers","123","140","Filters & strainers","M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z","299.2","140","2"],
[0,2248,"2","Vaporisers","153","170","Vaporisers","M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z","299.2","170","2"],
[0,2255,"2","Cylinders & LPG","183","200","Cylinders & LPG","M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z","299.2","200","2"],
[0,2262,"2","Civil & fabrication","213","230","Civil & fabrication","M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z","299.2","230","2"],
[0,2269,"1","Electrical & cables","243","260","Electrical & cables","M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z","237.6","260","1"],
[0,2276,"1","Gauges & instruments","273","290","Gauges & instruments","M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z","237.6","290","1"]
]
const __tpl34 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>
																	{ui.text("reports-" + (__r[1] + 2), __r[2])}
																</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
															</tr>
														)),
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>{ui.text("reports-" + (__r[1] + 2), __r[2])}</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
															</tr>
														))
]
const __rows34 = [
[0,2292,"Pipes & fittings","4"],
[1,2297,"Valves","3"],
[1,2302,"Burners","2"],
[0,2307,"Regulators","2"],
[0,2312,"Filters & strainers","2"],
[0,2317,"Vaporisers","2"],
[0,2322,"Cylinders & LPG","2"],
[0,2327,"Civil & fabrication","2"],
[0,2332,"Electrical & cables","1"],
[0,2337,"Gauges & instruments","1"]
]
const __tpl35 = [
(ui, __r) => (<line key={__r[1]}
												x1={__r[2]}
												x2={__r[3]}
												y1={"16"}
												y2={"228"}
												stroke={"#EBE2CD"}
												data-native-key={"reports-" + __r[1]}
											></line>),
(ui, __r) => (<text key={__r[1]}
												x={__r[2]}
												y={"10"}
												fontSize={"10"}
												fill={"#8A847C"}
												textAnchor={"middle"}
												data-native-key={"reports-" + __r[1]}
											>
												{ui.text("reports-" + (__r[1] + 1), __r[3])}
											</text>),
(ui, __r) => (<g key={__r[1]}
												className={ui.className("reports-" + __r[1], "mk")}
												tabIndex={"0"}
												data-tv={__r[2]}
												data-tn={__r[3]}
												data-tt={__r[4]}
												data-tc={"#1B5E3F"}
												data-native-key={"reports-" + __r[1]}
												onClick={(event) => ui.activate("reports-" + __r[1], event)}
											>
												<rect
													x={"0"}
													y={__r[5]}
													width={"1000"}
													height={"34"}
													fill={"transparent"}
													data-native-key={"reports-" + (__r[1] + 1)}
												></rect>
												<text
													x={"0"}
													y={__r[6]}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key={"reports-" + (__r[1] + 2)}
												>
													{ui.text("reports-" + (__r[1] + 3), __r[7])}
												</text>
												<line
													x1={"230"}
													x2={__r[8]}
													y1={__r[9]}
													y2={__r[10]}
													stroke={"#86b59c"}
													strokeWidth={"2"}
													data-native-key={"reports-" + (__r[1] + 4)}
												></line>
												<circle
													cx={"230"}
													cy={__r[11]}
													r={"5"}
													fill={"#1B5E3F"}
													stroke={"#fff"}
													strokeWidth={"2"}
													data-native-key={"reports-" + (__r[1] + 5)}
												></circle>
												<circle
													cx={__r[12]}
													cy={__r[13]}
													r={"5"}
													fill={"#86b59c"}
													stroke={"#fff"}
													strokeWidth={"2"}
													data-native-key={"reports-" + (__r[1] + 6)}
												></circle>
												<text
													x={__r[14]}
													y={__r[15]}
													fontSize={"11"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key={"reports-" + (__r[1] + 7)}
												>
													{ui.text("reports-" + (__r[1] + 8), __r[16])}
												</text>
											</g>)
]
const __rows35 = [
[0,2432,"230","230"],
[1,2433,"230","L1"],
[0,2435,"350","350"],
[1,2436,"350","+10 %"],
[0,2438,"470","470"],
[1,2439,"470","+20 %"],
[0,2441,"590","590"],
[1,2442,"590","+30 %"],
[0,2444,"710","710"],
[1,2445,"710","+40 %"],
[0,2447,"830","830"],
[1,2448,"830","+50 %"],
[2,2450,"+35 % above L1","L1 ₹18,400 · highest ₹24,900","Gas filter DN50","18","38","Gas filter DN50","650","34","34","34","650","34","662","38","₹6,500 saved / unit"],
[2,2459,"+42 % above L1","L1 ₹3,150 · highest ₹4,480","Ball valve DN50","52","72","Ball valve DN50","734","68","68","68","734","68","746","72","₹1,330 saved / unit"],
[2,2468,"+25 % above L1","L1 ₹9,800 · highest ₹12,250","Regulator 2 bar","86","106","Regulator 2 bar","530","102","102","102","530","102","542","106","₹2,450 saved / unit"],
[2,2477,"+22 % above L1","L1 ₹1,68,000 · highest ₹2,05,000","Gas train DN80","120","140","Gas train DN80","494","136","136","136","494","136","506","140","₹37,000 saved / unit"]
]
const __tpl36 = [
(ui, __r) => (<th key={__r[1]}
														className={ui.className("reports-" + __r[1], "gs-h")}
														tabIndex={"0"}
														title={__r[2]}
														aria-sort={"none"}
														data-native-key={"reports-" + __r[1]}
														onClick={(event) => ui.activate("reports-" + __r[1], event)}
													>
														{ui.text("reports-" + (__r[1] + 1), __r[3])}
													</th>)
]
const __rows36 = [
[0,2508,"Sort by Item","Item"],
[0,2510,"Sort by L1 ₹","L1 ₹"],
[0,2512,"Sort by Highest ₹","Highest ₹"],
[0,2514,"Sort by Spread","Spread"]
]
const __tpl37 = [
(ui, __r) => (ui.visible("reports-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"reports-" + __r[1]}
																onClick={(event) => ui.activate("reports-" + __r[1], event)}
															>
																<td data-native-key={"reports-" + (__r[1] + 1)}>
																	{ui.text("reports-" + (__r[1] + 2), __r[2])}
																</td>
																<td data-native-key={"reports-" + (__r[1] + 3)}>{ui.text("reports-" + (__r[1] + 4), __r[3])}</td>
																<td data-native-key={"reports-" + (__r[1] + 5)}>{ui.text("reports-" + (__r[1] + 6), __r[4])}</td>
																<td data-native-key={"reports-" + (__r[1] + 7)}>{ui.text("reports-" + (__r[1] + 8), __r[5])}</td>
															</tr>
														))
]
const __rows37 = [
[0,2517,"Gas filter DN50","18,400","24,900","+35 %"],
[0,2526,"Ball valve DN50","3,150","4,480","+42 %"],
[0,2535,"Regulator 2 bar","9,800","12,250","+25 %"],
[0,2544,"Gas train DN80","1,68,000","2,05,000","+22 %"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ReportsScreen({ ui }) {
	return (
		<div className="native-document native-outer" data-native-screen="reports">
			<section
				className={ui.className("reports-1", "mockup-section active")}
				id={"reports"}
				data-native-key="reports-1"
			>
				<div className={ui.className("reports-2", "app-shell")} data-native-key="reports-2">
					<aside className={ui.className("reports-3", "app-side")} data-native-key="reports-3">
						{ui.text("reports-4", "\n  ")}
						<a
							className={ui.className("reports-5", "brand")}
							href={"#overview"}
							title={"Back to the overview"}
							data-native-key="reports-5"
							onClick={(event) => ui.activate("reports-5", event)}
						>
							<span
								className={ui.className("reports-6", "brand-logo")}
								role={"img"}
								aria-label={"Clear Energy"}
								data-native-key="reports-6"
								onClick={(event) => ui.activate("reports-6", event)}
							></span>
						</a>
						{ui.text("reports-7", "\n  ")}
						<nav className={ui.className("reports-8", "app-nav")} data-native-key="reports-8">
							{ui.text("reports-9", "\n    ")}
							<div className={ui.className("reports-10", "nav-group")} data-native-key="reports-10">
								<a
									className={ui.className("reports-11", "nav-item")}
									href={"#today"}
									data-v4tab={"today"}
									title={"Opens web tab 21 · Today"}
									data-native-key="reports-11"
									onClick={(event) => ui.activate("reports-11", event)}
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
										data-native-key="reports-12"
									>
										<circle cx={"12"} cy={"12"} r={"10"} data-native-key="reports-13"></circle>
										<path d={"M12 6v6l4 2"} data-native-key="reports-14"></path>
									</svg>
									{ui.text("reports-15", "Today ")}
									<span
										className={ui.className("reports-16", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="reports-16"
									>
										{ui.text("reports-17", "new")}
									</span>
								</a>
								<a
									className={ui.className("reports-18", "nav-item")}
									href={"#dashboard"}
									data-v4tab={"dashboard"}
									title={"Opens web tab 22 · Dashboard"}
									data-native-key="reports-18"
									onClick={(event) => ui.activate("reports-18", event)}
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
										data-native-key="reports-19"
									>
										{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
									</svg>
									{ui.text("reports-24", "Dashboard ")}
									<span
										className={ui.className("reports-25", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="reports-25"
									>
										{ui.text("reports-26", "new")}
									</span>
								</a>
								<a
									className={ui.className("reports-27", "nav-item")}
									href={"#task-filters"}
									data-v4tab={"task-filters"}
									title={"Opens web tab 15 · Task filters"}
									data-native-key="reports-27"
									onClick={(event) => ui.activate("reports-27", event)}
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
										data-native-key="reports-28"
									>
										<rect
											x={"3"}
											y={"3"}
											width={"18"}
											height={"18"}
											rx={"2"}
											data-native-key="reports-29"
										></rect>
										<path d={"M9 11l2 2 4-4"} data-native-key="reports-30"></path>
									</svg>
									{ui.text("reports-31", "Tasks")}
									<span
										className={ui.className("reports-32", "cnt")}
										data-v6cnt={"task-filters"}
										data-native-key="reports-32"
										onClick={(event) => ui.activate("reports-32", event)}
									>
										{ui.text("reports-33", "11")}
									</span>
								</a>
								<a
									className={ui.className("reports-34", "nav-item")}
									href={"#leads"}
									data-v4tab={"leads"}
									title={"Opens web tab 1 · Leads grid"}
									data-native-key="reports-34"
									onClick={(event) => ui.activate("reports-34", event)}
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
										data-native-key="reports-35"
									>
										<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="reports-36"></path>
									</svg>
									{ui.text("reports-37", "Leads")}
									<span
										className={ui.className("reports-38", "cnt")}
										data-v6cnt={"leads"}
										data-native-key="reports-38"
										onClick={(event) => ui.activate("reports-38", event)}
									>
										{ui.text("reports-39", "26")}
									</span>
								</a>
								<a
									className={ui.className("reports-40", "nav-item")}
									href={"#vendors"}
									data-v4tab={"vendors"}
									title={"Opens web tab 4 · Vendors"}
									data-native-key="reports-40"
									onClick={(event) => ui.activate("reports-40", event)}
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
										data-native-key="reports-41"
									>
										<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="reports-42"></path>
										<circle cx={"7"} cy={"17"} r={"2"} data-native-key="reports-43"></circle>
										<circle cx={"17"} cy={"17"} r={"2"} data-native-key="reports-44"></circle>
									</svg>
									{ui.text("reports-45", "Vendors")}
									<span
										className={ui.className("reports-46", "cnt")}
										data-v6cnt={"vendors"}
										data-native-key="reports-46"
										onClick={(event) => ui.activate("reports-46", event)}
									>
										{ui.text("reports-47", "11")}
									</span>
								</a>
								<a
									className={ui.className("reports-48", "nav-item")}
									href={"#inventory"}
									data-v4tab={"inventory"}
									title={"Opens web tab 24 · Inventory"}
									data-native-key="reports-48"
									onClick={(event) => ui.activate("reports-48", event)}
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
										data-native-key="reports-49"
									>
										<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="reports-50"></path>
										<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="reports-51"></path>
									</svg>
									{ui.text("reports-52", "Inventory ")}
									<span
										className={ui.className("reports-53", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="reports-53"
									>
										{ui.text("reports-54", "new")}
									</span>
								</a>
								<a
									className={ui.className("reports-55", "nav-item")}
									href={"#people"}
									data-v4tab={"people"}
									title={"Opens web tab 23 · People"}
									data-native-key="reports-55"
									onClick={(event) => ui.activate("reports-55", event)}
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
										data-native-key="reports-56"
									>
										<circle cx={"9"} cy={"7"} r={"4"} data-native-key="reports-57"></circle>
										<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="reports-58"></path>
									</svg>
									{ui.text("reports-59", "People ")}
									<span
										className={ui.className("reports-60", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="reports-60"
									>
										{ui.text("reports-61", "new")}
									</span>
								</a>
								<a
									className={ui.className("reports-62", "nav-item")}
									href={"#leave-appeals"}
									data-v4tab={"leave-appeals"}
									title={"Opens web tab 18 · Leave appeals"}
									data-native-key="reports-62"
									onClick={(event) => ui.activate("reports-62", event)}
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
										data-native-key="reports-63"
									>
										<rect
											x={"3"}
											y={"5"}
											width={"18"}
											height={"16"}
											rx={"2"}
											data-native-key="reports-64"
										></rect>
										<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="reports-65"></path>
									</svg>
									{ui.text("reports-66", "Leave ")}
									<span
										className={ui.className("reports-67", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="reports-67"
									>
										{ui.text("reports-68", "new")}
									</span>
								</a>
								<a
									className={ui.className("reports-69", "nav-item")}
									href={"#field-activity"}
									data-v4tab={"field-activity"}
									title={"Opens tab 13 · Field Activity"}
									data-native-key="reports-69"
									onClick={(event) => ui.activate("reports-69", event)}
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
										data-native-key="reports-70"
									>
										<circle cx={"12"} cy={"10"} r={"3"} data-native-key="reports-71"></circle>
										<path
											d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
											data-native-key="reports-72"
										></path>
									</svg>
									{ui.text("reports-73", "Field Activity")}
								</a>
								<a
									className={ui.className("reports-74", "nav-item")}
									href={"#announcements"}
									data-v4tab={"announcements"}
									title={"Opens web tab 19 · Announcements"}
									data-native-key="reports-74"
									onClick={(event) => ui.activate("reports-74", event)}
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
										data-native-key="reports-75"
									>
										<path
											d={
												"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
											}
											data-native-key="reports-76"
										></path>
									</svg>
									{ui.text("reports-77", "Announcements ")}
									<span
										className={ui.className("reports-78", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="reports-78"
									>
										{ui.text("reports-79", "new")}
									</span>
								</a>
								<a
									className={ui.className("reports-80", "nav-item active")}
									href={"#reports"}
									data-v4tab={"reports"}
									title={"Opens web tab 10 · Reports & analytics"}
									data-native-key="reports-80"
									onClick={(event) => ui.activate("reports-80", event)}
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
										data-native-key="reports-81"
									>
										<path d={"M3 3v18h18"} data-native-key="reports-82"></path>
										<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="reports-83"></rect>
										<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="reports-84"></rect>
										<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="reports-85"></rect>
									</svg>
									{ui.text("reports-86", "Reports")}
								</a>
							</div>
							{ui.text("reports-87", "\n    ")}
							<div className={ui.className("reports-88", "nav-group")} data-native-key="reports-88">
								<h6 data-native-key="reports-89">{ui.text("reports-90", "Admin")}</h6>
								<a
									className={ui.className("reports-91", "nav-item")}
									href={"#priority"}
									data-v4tab={"priority"}
									title={"Opens web tab 9 · Priority parameters"}
									data-native-key="reports-91"
									onClick={(event) => ui.activate("reports-91", event)}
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
										data-native-key="reports-92"
									>
										<path
											d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
											data-native-key="reports-93"
										></path>
									</svg>
									{ui.text("reports-94", "Priority parameters")}
								</a>
								<a
									className={ui.className("reports-95", "nav-item")}
									href={"#masters"}
									data-v4tab={"masters"}
									title={"Opens web tab 11 · Masters"}
									data-native-key="reports-95"
									onClick={(event) => ui.activate("reports-95", event)}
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
										data-native-key="reports-96"
									>
										<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="reports-97"></ellipse>
										<path
											d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
											data-native-key="reports-98"
										></path>
									</svg>
									{ui.text("reports-99", "Masters")}
									<span
										className={ui.className("reports-100", "cnt v10cnt")}
										title={"2 new items waiting for approval"}
										data-native-key="reports-100"
									>
										{ui.text("reports-101", "2")}
									</span>
								</a>
								<a
									className={ui.className("reports-102", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:roles"}
									title={"Opens web tab 20 · Settings › Roles & permissions"}
									data-native-key="reports-102"
									onClick={(event) => ui.activate("reports-102", event)}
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
										data-native-key="reports-103"
									>
										<path
											d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
											data-native-key="reports-104"
										></path>
										<path d={"M9 12l2 2 4-4"} data-native-key="reports-105"></path>
									</svg>
									{ui.text("reports-106", "Users & permissions")}
								</a>
								<a
									className={ui.className("reports-107", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:offices"}
									title={"Opens web tab 20 · Settings › Offices"}
									data-native-key="reports-107"
									onClick={(event) => ui.activate("reports-107", event)}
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
										data-native-key="reports-108"
									>
										<path
											d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
											data-native-key="reports-109"
										></path>
									</svg>
									{ui.text("reports-110", "Offices")}
								</a>
								<a
									className={ui.className("reports-111", "nav-item")}
									href={"#system-activity"}
									data-v4tab={"system-activity"}
									title={"Opens web tab 14 · System Activity"}
									data-native-key="reports-111"
									onClick={(event) => ui.activate("reports-111", event)}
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
										data-native-key="reports-112"
									>
										<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="reports-113"></path>
									</svg>
									{ui.text("reports-114", "System activity ")}
									<span
										className={ui.className("reports-115", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="reports-115"
									>
										{ui.text("reports-116", "new")}
									</span>
								</a>
								<a
									className={ui.className("reports-117", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:timings"}
									title={"Opens web tab 20 · Settings › Reporting timings"}
									data-native-key="reports-117"
									onClick={(event) => ui.activate("reports-117", event)}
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
										data-native-key="reports-118"
									>
										<circle cx={"12"} cy={"13"} r={"8"} data-native-key="reports-119"></circle>
										<path d={"M12 9v4l2 2M10 2h4"} data-native-key="reports-120"></path>
									</svg>
									{ui.text("reports-121", "Reporting timings ")}
									<span
										className={ui.className("reports-122", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="reports-122"
									>
										{ui.text("reports-123", "new")}
									</span>
								</a>
								<a
									className={ui.className("reports-124", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:general"}
									title={"Opens web tab 20 · Settings › General"}
									data-native-key="reports-124"
									onClick={(event) => ui.activate("reports-124", event)}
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
										data-native-key="reports-125"
									>
										<circle cx={"12"} cy={"12"} r={"3"} data-native-key="reports-126"></circle>
										<path
											d={
												"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
											}
											data-native-key="reports-127"
										></path>
									</svg>
									{ui.text("reports-128", "Settings")}
								</a>
								<a
									className={ui.className("reports-129", "nav-item")}
									href={"#task-filters"}
									data-v4tab={"task-filters:trash"}
									title={"Opens web tab 15 · Admin › Trash"}
									data-native-key="reports-129"
									onClick={(event) => ui.activate("reports-129", event)}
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
										data-native-key="reports-130"
									>
										<path
											d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
											data-native-key="reports-131"
										></path>
									</svg>
									{ui.text("reports-132", "Trash ")}
									<span
										className={ui.className("reports-133", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="reports-133"
									>
										{ui.text("reports-134", "new")}
									</span>
								</a>
							</div>
							{ui.text("reports-135", "\n  ")}
						</nav>
						{ui.text("reports-136", "\n  ")}
						<div
							className={ui.className("reports-137", "side-foot v5me")}
							role={"button"}
							tabIndex={"0"}
							aria-haspopup={"menu"}
							title={"Account · profile, help, sign out"}
							data-native-key="reports-137"
							onClick={(event) => ui.account(event)}
						>
							<div className={ui.className("reports-138", "avatar")} data-native-key="reports-138">
								{ui.identity("initials")}
							</div>
							<div data-native-key="reports-140">
								<div className={ui.className("reports-141", "ws-name")} data-native-key="reports-141">
									{ui.identity("name")}
								</div>
								<div className={ui.className("reports-143", "ws-meta")} data-native-key="reports-143">
									{ui.identity("meta")}
								</div>
							</div>
						</div>
						{ui.text("reports-145", "\n")}
					</aside>
					<div className={ui.className("reports-146", "app-main")} data-native-key="reports-146">
						<div className={ui.className("reports-147", "topbar")} data-native-key="reports-147">
							<div data-native-key="reports-148">
								<div className={ui.className("reports-149", "crumb")} data-native-key="reports-149">
									<a
										href={"#today"}
										className={ui.className("reports-150", "v7cl")}
										data-native-key="reports-150"
										onClick={(event) => ui.activate("reports-150", event)}
									>
										{ui.text("reports-151", "Workspace")}
									</a>
									{ui.text("reports-152", " ")}
									<i className={ui.className("reports-153", "v7cs")} data-native-key="reports-153">
										{ui.text("reports-154", "›")}
									</i>
									{ui.text("reports-155", " ")}
									<b data-native-key="reports-156">{ui.text("reports-157", "Reports")}</b>
								</div>
								<h1 data-native-key="reports-158">{ui.heading("reports-159", "Reports & analytics")}</h1>
							</div>
							<span
								className={ui.className("reports-160", "badge cr")}
								style={{ marginLeft: "12px" }}
								data-native-key="reports-160"
							>
								{ui.text("reports-161", "Sample data")}
							</span>
							<div
								className={ui.className("reports-162", "cmdk")}
								role={"button"}
								tabIndex={"0"}
								title={"Search · ⌘K"}
								data-native-key="reports-162"
								onClick={(event) => ui.activate("reports-162", event)}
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
									data-native-key="reports-163"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="reports-164"></circle>
									<path d={"M20 20l-3.5-3.5"} data-native-key="reports-165"></path>
								</svg>
								{ui.text("reports-166", " Search leads, tasks, vendors… ")}
								<kbd data-native-key="reports-167">{ui.text("reports-168", "⌘K")}</kbd>
							</div>
						</div>
						{ui.text("reports-169", "\n")}
						<div className={ui.className("reports-170", "content rpt")} data-native-key="reports-170">
							{ui.text("reports-171", "\n  ")}
							<div className={ui.className("reports-172", "card v7lib")} data-native-key="reports-172">
								<div className={ui.className("reports-173", "v7libh")} data-native-key="reports-173">
									<div data-native-key="reports-174">
										<h3 data-native-key="reports-175" onClick={(event) => ui.fold("reports-175", event)}>
											{ui.text("reports-176", "Report library ")}
											<small data-native-key="reports-177">
												<span className={ui.className("reports-178", "v12rn")} data-native-key="reports-178">
													{ui.text("reports-179", "16")}
												</span>
												{ui.text(
													"reports-180",
													" reports · open one, pick the period, download Excel or PDF",
												)}
											</small>
										</h3>
										<div
											className={ui.className("reports-181", "muted")}
											style={{ fontSize: "12px" }}
											data-native-key="reports-181"
										>
											{ui.text(
												"reports-182",
												"Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
											)}
										</div>
									</div>
									<input
										type={"search"}
										className={ui.className("reports-183", "v7libq")}
										placeholder={"Find a report…"}
										data-native-key="reports-183"
										value={ui.value("reports-183", "")}
										onChange={(event) => ui.change("reports-183", event.target.value, event)}
									/>
								</div>
								<div className={ui.className("reports-184", "v7libg")} data-native-key="reports-184">
									{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
									<div
										className={ui.className("reports-345", "v7libi")}
										data-adm={"1"}
										hidden={true}
										data-q={
											"retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
										}
										data-native-key="reports-345"
										onClick={(event) => ui.activate("reports-345", event)}
									>
										<div className={ui.className("reports-346", "n")} data-native-key="reports-346">
											{ui.text("reports-347", "17")}
										</div>
										<div className={ui.className("reports-348", "b")} data-native-key="reports-348">
											<b data-native-key="reports-349">
												{ui.text("reports-350", "Retail margin (Admin only)")}
											</b>
											<small data-native-key="reports-351">
												{ui.text(
													"reports-352",
													"ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
												)}
											</small>
											<span className={ui.className("reports-353", "rv-open")} data-native-key="reports-353">
												{ui.text("reports-354", "Open report ›")}
											</span>
										</div>
									</div>
								</div>
							</div>
							<div className={ui.className("reports-355", "rc-filters")} data-native-key="reports-355">
								{ui.text("reports-356", "\n    ")}
								<label data-native-key="reports-357">
									{ui.text("reports-358", "Date range")}
									<select
										className={ui.className("reports-359", "select")}
										id={"rptRange"}
										data-native-key="reports-359"
										value={ui.value("reports-359", "6")}
										onChange={(event) => ui.change("reports-359", event.target.value, event)}
									>
										{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
									</select>
								</label>
								<span
									className={ui.className("reports-374", "rc-custom")}
									id={"rptCustom"}
									hidden={true}
									data-native-key="reports-374"
								>
									<label data-native-key="reports-375">
										{ui.text("reports-376", "From")}
										<input
											type={"date"}
											className={ui.className("reports-377", "select")}
											id={"rptFrom"}
											min={"2026-06-01"}
											max={"2026-12-03"}
											data-native-key="reports-377"
											value={ui.value("reports-377", "2026-11-01")}
											onChange={(event) => ui.change("reports-377", event.target.value, event)}
										/>
									</label>
									<label data-native-key="reports-378">
										{ui.text("reports-379", "To")}
										<input
											type={"date"}
											className={ui.className("reports-380", "select")}
											id={"rptTo"}
											min={"2026-06-01"}
											max={"2026-12-03"}
											data-native-key="reports-380"
											value={ui.value("reports-380", "2026-12-03")}
											onChange={(event) => ui.change("reports-380", event.target.value, event)}
										/>
									</label>
									<button
										type={"button"}
										className={ui.className("reports-381", "btn")}
										id={"rptApply"}
										data-native-key="reports-381"
										onClick={(event) => ui.activate("reports-381", event)}
									>
										{ui.text("reports-382", "Apply")}
									</button>
								</span>
								{ui.text("reports-383", "\n    ")}
								<label data-native-key="reports-384">
									{ui.text("reports-385", "State")}
									<select
										className={ui.className("reports-386", "select")}
										id={"rptState"}
										data-native-key="reports-386"
										value={ui.value("reports-386", "all")}
										onChange={(event) => ui.change("reports-386", event.target.value, event)}
									>
										{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
									</select>
								</label>
								{ui.text("reports-399", "\n    ")}
								<label data-native-key="reports-400">
									{ui.text("reports-401", "Sales engineer")}
									<select
										className={ui.className("reports-402", "select")}
										id={"rptOwner"}
										style={{ minWidth: "210px" }}
										data-native-key="reports-402"
										value={ui.value("reports-402", "all")}
										onChange={(event) => ui.change("reports-402", event.target.value, event)}
									>
										<option data-native-key="reports-403">{ui.text("reports-404", "All engineers")}</option>
										{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
									</select>
								</label>
								{ui.text("reports-425", "\n    ")}
								<span
									className={ui.className("reports-426", "rc-scope")}
									id={"rptScope"}
									data-native-key="reports-426"
								>
									{ui.text("reports-427", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
								</span>
								<span style={{ flex: "1" }} data-native-key="reports-428"></span>
								{ui.text("reports-429", "\n    ")}
								<button
									type={"button"}
									className={ui.className("reports-430", "btn")}
									data-export={"xlsx"}
									data-native-key="reports-430"
									onClick={(event) => ui.activate("reports-430", event)}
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
										data-native-key="reports-431"
									>
										<path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="reports-432"></path>
									</svg>
									{ui.text("reports-433", " Download Excel")}
								</button>
								<button
									type={"button"}
									className={ui.className("reports-434", "btn")}
									data-export={"pdf"}
									data-native-key="reports-434"
									onClick={(event) => ui.activate("reports-434", event)}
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
										data-native-key="reports-435"
									>
										<path d={"M6 2h8l6 6v14H6z"} data-native-key="reports-436"></path>
										<path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="reports-437"></path>
									</svg>
									{ui.text("reports-438", " Download PDF")}
								</button>
								<span className={ui.className("reports-439", "mk")} data-native-key="reports-439">
									{ui.text("reports-440", "1")}
								</span>
								{ui.text("reports-441", "\n  ")}
							</div>
							{ui.text("reports-442", "\n  ")}
							<div
								className={ui.className("reports-443", "rc-toast")}
								id={"rptToast"}
								hidden={true}
								data-native-key="reports-443"
							></div>
							{ui.text("reports-444", "\n  ")}
							<div
								className={ui.className("reports-445", "rc-kpis")}
								id={"rkRow"}
								data-native-key="reports-445"
							>
								{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
							</div>
							{ui.text("reports-523", "\n\n  ")}
							<div className={ui.className("reports-524", "rc-sec v11box")} data-native-key="reports-524">
								<h3
									className={ui.className("reports-525", "v11h")}
									aria-expanded={"true"}
									tabIndex={"0"}
									data-native-key="reports-525"
									onClick={(event) => ui.fold("reports-525", event)}
								>
									{ui.text("reports-526", "Sales pipeline")}
									<button
										type={"button"}
										className={ui.className("reports-527", "v11chev")}
										aria-label={"Fold or open this box"}
										tabIndex={"-1"}
										data-native-key="reports-527"
										onClick={(event) => ui.activate("reports-527", event)}
									></button>
								</h3>
								<span data-native-key="reports-528">
									{ui.text("reports-529", "From new lead to won — the Leads module")}
								</span>
							</div>
							{ui.text("reports-530", "\n  ")}
							<div className={ui.className("reports-531", "rc-grid")} data-native-key="reports-531">
								{ui.text("reports-532", "\n    ")}
								<div
									className={ui.className("reports-533", "rc-card v11box")}
									data-chart={"trend"}
									style={{}}
									data-native-key="reports-533"
									onClick={(event) => ui.activate("reports-533", event)}
								>
									{ui.text("reports-534", "\n  ")}
									<div
										className={ui.className("reports-535", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-535"
										onClick={(event) => ui.fold("reports-535", event)}
									>
										<div data-native-key="reports-536">
											<h4 data-native-key="reports-537" onClick={(event) => ui.fold("reports-537", event)}>
												{ui.text("reports-538", "Leads created and won, by month")}
												<span className={ui.className("reports-539", "mk")} data-native-key="reports-539">
													{ui.text("reports-540", "2")}
												</span>
											</h4>
											<div className={ui.className("reports-541", "sub")} data-native-key="reports-541">
												{ui.text(
													"reports-542",
													"Won leads are the accent; leads created is the context line",
												)}
											</div>
										</div>
										{ui.text("reports-543", "\n    ")}
										<div className={ui.className("reports-544", "rc-tools")} data-native-key="reports-544">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-545", "on")}
												data-native-key="reports-545"
												onClick={(event) => ui.activate("reports-545", event)}
											>
												{ui.text("reports-546", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-547"
												onClick={(event) => ui.activate("reports-547", event)}
											>
												{ui.text("reports-548", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-549"
												onClick={(event) => ui.activate("reports-549", event)}
											>
												{ui.text("reports-550", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-551", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-551"
											onClick={(event) => ui.activate("reports-551", event)}
										></button>
									</div>
									{ui.text("reports-552", "\n  ")}
									<div className={ui.className("reports-553", "rc-plot")} data-native-key="reports-553">
										<div className={ui.className("reports-554", "rc-legend")} data-native-key="reports-554">
											<span data-native-key="reports-555">
												<i
													style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
													data-native-key="reports-556"
												></i>
												{ui.text("reports-557", "Leads created")}
											</span>
											<span data-native-key="reports-558">
												<i
													style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
													data-native-key="reports-559"
												></i>
												{ui.text("reports-560", "Won")}
											</span>
										</div>
										<svg
											viewBox={"0 0 560 236"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-561"
											onClick={(event) => ui.activate("reports-561", event)}
										>
											{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
											<line
												className={ui.className("reports-597", "xh")}
												x1={"0"}
												x2={"0"}
												y1={"14"}
												y2={"208"}
												stroke={"#8A847C"}
												strokeWidth={"1"}
												style={{ display: "none" }}
												data-native-key="reports-597"
											></line>
											<g className={ui.className("reports-598", "xd")} data-native-key="reports-598"></g>
											<rect
												className={ui.className("reports-599", "xhit")}
												x={"38"}
												y={"14"}
												width={"464"}
												height={"194"}
												fill={"transparent"}
												data-native-key="reports-599"
											></rect>
										</svg>
									</div>
									<div
										className={ui.className("reports-600", "rc-table")}
										hidden={true}
										data-native-key="reports-600"
									>
										<table data-native-key="reports-601">
											<thead data-native-key="reports-602">
												<tr
													data-native-key="reports-603"
													onClick={(event) => ui.activate("reports-603", event)}
												>
													<th
														className={ui.className("reports-604", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Month"}
														aria-sort={"none"}
														data-native-key="reports-604"
														onClick={(event) => ui.activate("reports-604", event)}
													>
														{ui.text("reports-605", "Month")}
													</th>
													<th
														className={ui.className("reports-606", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Leads created"}
														aria-sort={"none"}
														data-native-key="reports-606"
														onClick={(event) => ui.activate("reports-606", event)}
													>
														{ui.text("reports-607", "Leads created")}
													</th>
													<th
														className={ui.className("reports-608", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Won"}
														aria-sort={"none"}
														data-native-key="reports-608"
														onClick={(event) => ui.activate("reports-608", event)}
													>
														{ui.text("reports-609", "Won")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-610">
												{ui.rows(
													"reports-610",
													<>
														{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-653", "\n    ")}
								<div
									className={ui.className("reports-654", "rc-card v11box")}
									data-chart={"funnel"}
									style={{}}
									data-native-key="reports-654"
									onClick={(event) => ui.activate("reports-654", event)}
								>
									{ui.text("reports-655", "\n  ")}
									<div
										className={ui.className("reports-656", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-656"
										onClick={(event) => ui.fold("reports-656", event)}
									>
										<div data-native-key="reports-657">
											<h4 data-native-key="reports-658" onClick={(event) => ui.fold("reports-658", event)}>
												{ui.text("reports-659", "Pipeline funnel")}
												<span className={ui.className("reports-660", "mk")} data-native-key="reports-660">
													{ui.text("reports-661", "3")}
												</span>
											</h4>
											<div className={ui.className("reports-662", "sub")} data-native-key="reports-662">
												{ui.text(
													"reports-663",
													"Leads that reached each stage, and the drop from the stage before",
												)}
											</div>
										</div>
										{ui.text("reports-664", "\n    ")}
										<div className={ui.className("reports-665", "rc-tools")} data-native-key="reports-665">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-666", "on")}
												data-native-key="reports-666"
												onClick={(event) => ui.activate("reports-666", event)}
											>
												{ui.text("reports-667", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-668"
												onClick={(event) => ui.activate("reports-668", event)}
											>
												{ui.text("reports-669", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-670"
												onClick={(event) => ui.activate("reports-670", event)}
											>
												{ui.text("reports-671", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-672", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-672"
											onClick={(event) => ui.activate("reports-672", event)}
										></button>
									</div>
									{ui.text("reports-673", "\n  ")}
									<div className={ui.className("reports-674", "rc-plot")} data-native-key="reports-674">
										<svg
											viewBox={"0 0 560 186"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-675"
											onClick={(event) => ui.activate("reports-675", event)}
										>
											<g
												className={ui.className("reports-676", "mk")}
												tabIndex={"0"}
												data-tv={"53"}
												data-tn={"all leads created in the range"}
												data-tt={"New"}
												data-tc={"#86b59c"}
												data-native-key="reports-676"
												onClick={(event) => ui.activate("reports-676", event)}
											>
												<rect
													x={"0"}
													y={"3"}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key="reports-677"
												></rect>
												<text
													x={"0"}
													y={"20"}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key="reports-678"
												>
													{ui.text("reports-679", "New")}
												</text>
												<path
													d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
													fill={"#86b59c"}
													data-native-key="reports-680"
												></path>
												<text
													x={"299.56"}
													y={"20"}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key="reports-681"
												>
													{ui.text("reports-682", "53")}
												</text>
											</g>
											{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
										</svg>
									</div>
									<div
										className={ui.className("reports-728", "rc-table")}
										hidden={true}
										data-native-key="reports-728"
									>
										<table data-native-key="reports-729">
											<thead data-native-key="reports-730">
												<tr
													data-native-key="reports-731"
													onClick={(event) => ui.activate("reports-731", event)}
												>
													<th
														className={ui.className("reports-732", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Stage reached"}
														aria-sort={"none"}
														data-native-key="reports-732"
														onClick={(event) => ui.activate("reports-732", event)}
													>
														{ui.text("reports-733", "Stage reached")}
													</th>
													<th
														className={ui.className("reports-734", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Leads"}
														aria-sort={"none"}
														data-native-key="reports-734"
														onClick={(event) => ui.activate("reports-734", event)}
													>
														{ui.text("reports-735", "Leads")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-736">
												{ui.rows(
													"reports-736",
													<>
														{__rows9.map((__r) => __tpl9[__r[0]](ui, __r))}
														{ui.visible("reports-757") && (
															<tr
																data-native-key="reports-757"
																onClick={(event) => ui.activate("reports-757", event)}
															>
																<td data-native-key="reports-758">
																	{ui.text("reports-759", "Proposal & negotiation")}
																</td>
																<td data-native-key="reports-760">{ui.text("reports-761", "28")}</td>
															</tr>
														)}
														{ui.visible("reports-762") && (
															<tr
																data-native-key="reports-762"
																onClick={(event) => ui.activate("reports-762", event)}
															>
																<td data-native-key="reports-763">{ui.text("reports-764", "Won")}</td>
																<td data-native-key="reports-765">{ui.text("reports-766", "11")}</td>
															</tr>
														)}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-767", "\n  ")}
							</div>
							{ui.text("reports-768", "\n\n  ")}
							<div className={ui.className("reports-769", "rc-sec v11box")} data-native-key="reports-769">
								<h3
									className={ui.className("reports-770", "v11h")}
									aria-expanded={"true"}
									tabIndex={"0"}
									data-native-key="reports-770"
									onClick={(event) => ui.fold("reports-770", event)}
								>
									{ui.text("reports-771", "Where the leads come from")}
									<button
										type={"button"}
										className={ui.className("reports-772", "v11chev")}
										aria-label={"Fold or open this box"}
										tabIndex={"-1"}
										data-native-key="reports-772"
										onClick={(event) => ui.activate("reports-772", event)}
									></button>
								</h3>
								<span data-native-key="reports-773">
									{ui.text("reports-774", "Fuel, plant type and source")}
								</span>
							</div>
							{ui.text("reports-775", "\n  ")}
							<div className={ui.className("reports-776", "rc-grid")} data-native-key="reports-776">
								{ui.text("reports-777", "\n    ")}
								<div
									className={ui.className("reports-778", "rc-card v11box")}
									data-chart={"fuel"}
									style={{}}
									data-native-key="reports-778"
									onClick={(event) => ui.activate("reports-778", event)}
								>
									{ui.text("reports-779", "\n  ")}
									<div
										className={ui.className("reports-780", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-780"
										onClick={(event) => ui.fold("reports-780", event)}
									>
										<div data-native-key="reports-781">
											<h4 data-native-key="reports-782" onClick={(event) => ui.fold("reports-782", event)}>
												{ui.text("reports-783", "Leads by current fuel")}
												<span className={ui.className("reports-784", "mk")} data-native-key="reports-784">
													{ui.text("reports-785", "4")}
												</span>
											</h4>
											<div className={ui.className("reports-786", "sub")} data-native-key="reports-786">
												{ui.text("reports-787", "Tells sales which fuel switch is most common")}
											</div>
										</div>
										{ui.text("reports-788", "\n    ")}
										<div className={ui.className("reports-789", "rc-tools")} data-native-key="reports-789">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-790", "on")}
												data-native-key="reports-790"
												onClick={(event) => ui.activate("reports-790", event)}
											>
												{ui.text("reports-791", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-792"
												onClick={(event) => ui.activate("reports-792", event)}
											>
												{ui.text("reports-793", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-794"
												onClick={(event) => ui.activate("reports-794", event)}
											>
												{ui.text("reports-795", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-796", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-796"
											onClick={(event) => ui.activate("reports-796", event)}
										></button>
									</div>
									{ui.text("reports-797", "\n  ")}
									<div className={ui.className("reports-798", "rc-plot")} data-native-key="reports-798">
										<svg
											viewBox={"0 0 560 216"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-799"
											onClick={(event) => ui.activate("reports-799", event)}
										>
											{__rows10.map((__r) => __tpl10[__r[0]](ui, __r))}
										</svg>
									</div>
									<div
										className={ui.className("reports-849", "rc-table")}
										hidden={true}
										data-native-key="reports-849"
									>
										<table data-native-key="reports-850">
											<thead data-native-key="reports-851">
												<tr
													data-native-key="reports-852"
													onClick={(event) => ui.activate("reports-852", event)}
												>
													<th
														className={ui.className("reports-853", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Current fuel"}
														aria-sort={"none"}
														data-native-key="reports-853"
														onClick={(event) => ui.activate("reports-853", event)}
													>
														{ui.text("reports-854", "Current fuel")}
													</th>
													<th
														className={ui.className("reports-855", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Leads"}
														aria-sort={"none"}
														data-native-key="reports-855"
														onClick={(event) => ui.activate("reports-855", event)}
													>
														{ui.text("reports-856", "Leads")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-857">
												{ui.rows(
													"reports-857",
													<>
														{__rows11.map((__r) => __tpl11[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-893", "\n    ")}
								<div
									className={ui.className("reports-894", "rc-card v11box")}
									data-chart={"plant"}
									style={{}}
									data-native-key="reports-894"
									onClick={(event) => ui.activate("reports-894", event)}
								>
									{ui.text("reports-895", "\n  ")}
									<div
										className={ui.className("reports-896", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-896"
										onClick={(event) => ui.fold("reports-896", event)}
									>
										<div data-native-key="reports-897">
											<h4 data-native-key="reports-898" onClick={(event) => ui.fold("reports-898", event)}>
												{ui.text("reports-899", "Leads by plant type")}
												<span className={ui.className("reports-900", "mk")} data-native-key="reports-900">
													{ui.text("reports-901", "4")}
												</span>
											</h4>
											<div className={ui.className("reports-902", "sub")} data-native-key="reports-902">
												{ui.text("reports-903", "From the plant-type master")}
											</div>
										</div>
										{ui.text("reports-904", "\n    ")}
										<div className={ui.className("reports-905", "rc-tools")} data-native-key="reports-905">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-906", "on")}
												data-native-key="reports-906"
												onClick={(event) => ui.activate("reports-906", event)}
											>
												{ui.text("reports-907", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-908"
												onClick={(event) => ui.activate("reports-908", event)}
											>
												{ui.text("reports-909", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-910"
												onClick={(event) => ui.activate("reports-910", event)}
											>
												{ui.text("reports-911", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-912", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-912"
											onClick={(event) => ui.activate("reports-912", event)}
										></button>
									</div>
									{ui.text("reports-913", "\n  ")}
									<div className={ui.className("reports-914", "rc-plot")} data-native-key="reports-914">
										<svg
											viewBox={"0 0 560 276"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-915"
											onClick={(event) => ui.activate("reports-915", event)}
										>
											{__rows12.map((__r) => __tpl12[__r[0]](ui, __r))}
										</svg>
									</div>
									<div
										className={ui.className("reports-979", "rc-table")}
										hidden={true}
										data-native-key="reports-979"
									>
										<table data-native-key="reports-980">
											<thead data-native-key="reports-981">
												<tr
													data-native-key="reports-982"
													onClick={(event) => ui.activate("reports-982", event)}
												>
													<th
														className={ui.className("reports-983", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Plant type"}
														aria-sort={"none"}
														data-native-key="reports-983"
														onClick={(event) => ui.activate("reports-983", event)}
													>
														{ui.text("reports-984", "Plant type")}
													</th>
													<th
														className={ui.className("reports-985", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Leads"}
														aria-sort={"none"}
														data-native-key="reports-985"
														onClick={(event) => ui.activate("reports-985", event)}
													>
														{ui.text("reports-986", "Leads")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-987">
												{ui.rows(
													"reports-987",
													<>
														{__rows13.map((__r) => __tpl13[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-1033", "\n  ")}
							</div>
							{ui.text("reports-1034", "\n  ")}
							<div className={ui.className("reports-1035", "rc-grid one")} data-native-key="reports-1035">
								{ui.text("reports-1036", "\n    ")}
								<div
									className={ui.className("reports-1037", "rc-card v11box")}
									data-chart={"source"}
									style={{}}
									data-native-key="reports-1037"
									onClick={(event) => ui.activate("reports-1037", event)}
								>
									{ui.text("reports-1038", "\n  ")}
									<div
										className={ui.className("reports-1039", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-1039"
										onClick={(event) => ui.fold("reports-1039", event)}
									>
										<div data-native-key="reports-1040">
											<h4 data-native-key="reports-1041" onClick={(event) => ui.fold("reports-1041", event)}>
												{ui.text("reports-1042", "Leads by source")}
												<span className={ui.className("reports-1043", "mk")} data-native-key="reports-1043">
													{ui.text("reports-1044", "4")}
												</span>
											</h4>
											<div className={ui.className("reports-1045", "sub")} data-native-key="reports-1045">
												{ui.text("reports-1046", "Share of all leads created in the range")}
											</div>
										</div>
										{ui.text("reports-1047", "\n    ")}
										<div className={ui.className("reports-1048", "rc-tools")} data-native-key="reports-1048">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-1049", "on")}
												data-native-key="reports-1049"
												onClick={(event) => ui.activate("reports-1049", event)}
											>
												{ui.text("reports-1050", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-1051"
												onClick={(event) => ui.activate("reports-1051", event)}
											>
												{ui.text("reports-1052", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-1053"
												onClick={(event) => ui.activate("reports-1053", event)}
											>
												{ui.text("reports-1054", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-1055", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-1055"
											onClick={(event) => ui.activate("reports-1055", event)}
										></button>
									</div>
									{ui.text("reports-1056", "\n  ")}
									<div className={ui.className("reports-1057", "rc-plot")} data-native-key="reports-1057">
										<div className={ui.className("reports-1058", "rc-legend")} data-native-key="reports-1058">
											{__rows14.map((__r) => __tpl14[__r[0]](ui, __r))}
										</div>
										<svg
											viewBox={"0 0 1000 62"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-1074"
											onClick={(event) => ui.activate("reports-1074", event)}
										>
											{__rows15.map((__r) => __tpl15[__r[0]](ui, __r))}
										</svg>
									</div>
									<div
										className={ui.className("reports-1099", "rc-table")}
										hidden={true}
										data-native-key="reports-1099"
									>
										<table data-native-key="reports-1100">
											<thead data-native-key="reports-1101">
												<tr
													data-native-key="reports-1102"
													onClick={(event) => ui.activate("reports-1102", event)}
												>
													<th
														className={ui.className("reports-1103", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Lead source"}
														aria-sort={"none"}
														data-native-key="reports-1103"
														onClick={(event) => ui.activate("reports-1103", event)}
													>
														{ui.text("reports-1104", "Lead source")}
													</th>
													<th
														className={ui.className("reports-1105", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Leads"}
														aria-sort={"none"}
														data-native-key="reports-1105"
														onClick={(event) => ui.activate("reports-1105", event)}
													>
														{ui.text("reports-1106", "Leads")}
													</th>
													<th
														className={ui.className("reports-1107", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Share"}
														aria-sort={"none"}
														data-native-key="reports-1107"
														onClick={(event) => ui.activate("reports-1107", event)}
													>
														{ui.text("reports-1108", "Share")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-1109">
												{ui.rows(
													"reports-1109",
													<>
														{__rows16.map((__r) => __tpl16[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-1145", "\n  ")}
							</div>
							{ui.text("reports-1146", "\n\n  ")}
							<div className={ui.className("reports-1147", "rc-sec v11box")} data-native-key="reports-1147">
								<h3
									className={ui.className("reports-1148", "v11h")}
									aria-expanded={"true"}
									tabIndex={"0"}
									data-native-key="reports-1148"
									onClick={(event) => ui.fold("reports-1148", event)}
								>
									{ui.text("reports-1149", "Savings & impact")}
									<button
										type={"button"}
										className={ui.className("reports-1150", "v11chev")}
										aria-label={"Fold or open this box"}
										tabIndex={"-1"}
										data-native-key="reports-1150"
										onClick={(event) => ui.activate("reports-1150", event)}
									></button>
								</h3>
								<span data-native-key="reports-1151">
									{ui.text("reports-1152", "What the pipeline is worth to the customer")}
								</span>
							</div>
							{ui.text("reports-1153", "\n  ")}
							<div className={ui.className("reports-1154", "rc-grid")} data-native-key="reports-1154">
								{ui.text("reports-1155", "\n    ")}
								<div
									className={ui.className("reports-1156", "rc-card v11box")}
									data-chart={"saveStage"}
									style={{}}
									data-native-key="reports-1156"
									onClick={(event) => ui.activate("reports-1156", event)}
								>
									{ui.text("reports-1157", "\n  ")}
									<div
										className={ui.className("reports-1158", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-1158"
										onClick={(event) => ui.fold("reports-1158", event)}
									>
										<div data-native-key="reports-1159">
											<h4 data-native-key="reports-1160" onClick={(event) => ui.fold("reports-1160", event)}>
												{ui.text("reports-1161", "Customer saving by stage")}
												<span className={ui.className("reports-1162", "mk")} data-native-key="reports-1162">
													{ui.text("reports-1163", "5")}
												</span>
											</h4>
											<div className={ui.className("reports-1164", "sub")} data-native-key="reports-1164">
												{ui.text(
													"reports-1165",
													"Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
												)}
											</div>
										</div>
										{ui.text("reports-1166", "\n    ")}
										<div className={ui.className("reports-1167", "rc-tools")} data-native-key="reports-1167">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-1168", "on")}
												data-native-key="reports-1168"
												onClick={(event) => ui.activate("reports-1168", event)}
											>
												{ui.text("reports-1169", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-1170"
												onClick={(event) => ui.activate("reports-1170", event)}
											>
												{ui.text("reports-1171", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-1172"
												onClick={(event) => ui.activate("reports-1172", event)}
											>
												{ui.text("reports-1173", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-1174", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-1174"
											onClick={(event) => ui.activate("reports-1174", event)}
										></button>
									</div>
									{ui.text("reports-1175", "\n  ")}
									<div className={ui.className("reports-1176", "rc-plot")} data-native-key="reports-1176">
										<svg
											viewBox={"0 0 560 224"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-1177"
											onClick={(event) => ui.activate("reports-1177", event)}
										>
											{__rows17.map((__r) => __tpl17[__r[0]](ui, __r))}
										</svg>
									</div>
									<div
										className={ui.className("reports-1227", "rc-table")}
										hidden={true}
										data-native-key="reports-1227"
									>
										<table data-native-key="reports-1228">
											<thead data-native-key="reports-1229">
												<tr
													data-native-key="reports-1230"
													onClick={(event) => ui.activate("reports-1230", event)}
												>
													<th
														className={ui.className("reports-1231", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Stage today"}
														aria-sort={"none"}
														data-native-key="reports-1231"
														onClick={(event) => ui.activate("reports-1231", event)}
													>
														{ui.text("reports-1232", "Stage today")}
													</th>
													<th
														className={ui.className("reports-1233", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Saving ₹ Cr / year"}
														aria-sort={"none"}
														data-native-key="reports-1233"
														onClick={(event) => ui.activate("reports-1233", event)}
													>
														{ui.text("reports-1234", "Saving ₹ Cr / year")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-1235">
												{ui.rows(
													"reports-1235",
													<>
														{__rows18.map((__r) => __tpl18[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-1266", "\n    ")}
								<div
									className={ui.className("reports-1267", "rc-card v11box")}
									data-chart={"lpg"}
									style={{}}
									data-native-key="reports-1267"
									onClick={(event) => ui.activate("reports-1267", event)}
								>
									{ui.text("reports-1268", "\n  ")}
									<div
										className={ui.className("reports-1269", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-1269"
										onClick={(event) => ui.fold("reports-1269", event)}
									>
										<div data-native-key="reports-1270">
											<h4 data-native-key="reports-1271" onClick={(event) => ui.fold("reports-1271", event)}>
												{ui.text("reports-1272", "LPG volume committed by won leads")}
												<span className={ui.className("reports-1273", "mk")} data-native-key="reports-1273">
													{ui.text("reports-1274", "5")}
												</span>
											</h4>
											<div className={ui.className("reports-1275", "sub")} data-native-key="reports-1275">
												{ui.text(
													"reports-1276",
													"Cumulative, tonnes per month · industrial bulk and retail cylinders",
												)}
											</div>
										</div>
										{ui.text("reports-1277", "\n    ")}
										<div className={ui.className("reports-1278", "rc-tools")} data-native-key="reports-1278">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-1279", "on")}
												data-native-key="reports-1279"
												onClick={(event) => ui.activate("reports-1279", event)}
											>
												{ui.text("reports-1280", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-1281"
												onClick={(event) => ui.activate("reports-1281", event)}
											>
												{ui.text("reports-1282", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-1283"
												onClick={(event) => ui.activate("reports-1283", event)}
											>
												{ui.text("reports-1284", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-1285", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-1285"
											onClick={(event) => ui.activate("reports-1285", event)}
										></button>
									</div>
									{ui.text("reports-1286", "\n  ")}
									<div className={ui.className("reports-1287", "rc-plot")} data-native-key="reports-1287">
										<svg
											viewBox={"0 0 560 236"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-1288"
											onClick={(event) => ui.activate("reports-1288", event)}
										>
											{__rows19.map((__r) => __tpl19[__r[0]](ui, __r))}
											<polygon
												points={
													"38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
												}
												fill={"#1B5E3F"}
												opacity={".1"}
												data-native-key="reports-1316"
											></polygon>
											<polyline
												points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
												fill={"none"}
												stroke={"#1B5E3F"}
												strokeWidth={"2"}
												strokeLinejoin={"round"}
												strokeLinecap={"round"}
												data-native-key="reports-1317"
											></polyline>
											<circle
												cx={"502"}
												cy={"93.152"}
												r={"4"}
												fill={"#1B5E3F"}
												stroke={"#FFFFFF"}
												strokeWidth={"2"}
												data-native-key="reports-1318"
											></circle>
											<text
												x={"511"}
												y={"97.152"}
												fontSize={"11"}
												fill={"#1F2421"}
												textAnchor={"start"}
												fontWeight={"600"}
												data-native-key="reports-1319"
											>
												{ui.text("reports-1320", "296")}
											</text>
											<line
												className={ui.className("reports-1321", "xh")}
												x1={"0"}
												x2={"0"}
												y1={"14"}
												y2={"208"}
												stroke={"#8A847C"}
												strokeWidth={"1"}
												style={{ display: "none" }}
												data-native-key="reports-1321"
											></line>
											<g className={ui.className("reports-1322", "xd")} data-native-key="reports-1322"></g>
											<rect
												className={ui.className("reports-1323", "xhit")}
												x={"38"}
												y={"14"}
												width={"464"}
												height={"194"}
												fill={"transparent"}
												data-native-key="reports-1323"
											></rect>
										</svg>
									</div>
									<div
										className={ui.className("reports-1324", "rc-table")}
										hidden={true}
										data-native-key="reports-1324"
									>
										<table data-native-key="reports-1325">
											<thead data-native-key="reports-1326">
												<tr
													data-native-key="reports-1327"
													onClick={(event) => ui.activate("reports-1327", event)}
												>
													<th
														className={ui.className("reports-1328", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Month"}
														aria-sort={"none"}
														data-native-key="reports-1328"
														onClick={(event) => ui.activate("reports-1328", event)}
													>
														{ui.text("reports-1329", "Month")}
													</th>
													<th
														className={ui.className("reports-1330", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Committed LPG, tonnes / month (cumulative)"}
														aria-sort={"none"}
														data-native-key="reports-1330"
														onClick={(event) => ui.activate("reports-1330", event)}
													>
														{ui.text("reports-1331", "Committed LPG, tonnes / month (cumulative)")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-1332">
												{ui.rows(
													"reports-1332",
													<>
														{__rows20.map((__r) => __tpl20[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-1363", "\n  ")}
							</div>
							<div className={ui.className("reports-1364", "card v7pbr")} data-native-key="reports-1364">
								<div
									className={ui.className("reports-1365", "rc-h")}
									data-native-key="reports-1365"
									onClick={(event) => ui.fold("reports-1365", event)}
								>
									<div data-native-key="reports-1366">
										<h4 data-native-key="reports-1367" onClick={(event) => ui.fold("reports-1367", event)}>
											{ui.text("reports-1368", "Price basis used by these reports")}
											<span className={ui.className("reports-1369", "mk")} data-native-key="reports-1369">
												{ui.text("reports-1370", "5")}
											</span>
										</h4>
										<div className={ui.className("reports-1371", "sub")} data-native-key="reports-1371">
											{ui.text(
												"reports-1372",
												"Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
											)}
										</div>
									</div>
									<div className={ui.className("reports-1373", "rc-tools")} data-native-key="reports-1373">
										<button
											type={"button"}
											className={ui.className("reports-1374", "v7pbgo")}
											data-native-key="reports-1374"
											onClick={(event) => ui.activate("reports-1374", event)}
										>
											{ui.text("reports-1375", "Open price history")}
										</button>
									</div>
								</div>
								<div className={ui.className("reports-1376", "tablewrap")} data-native-key="reports-1376">
									<table className={ui.className("reports-1377", "v7pbt")} data-native-key="reports-1377">
										<thead data-native-key="reports-1378">
											<tr
												data-native-key="reports-1379"
												onClick={(event) => ui.activate("reports-1379", event)}
											>
												<th
													className={ui.className("reports-1380", "gs-h")}
													tabIndex={"0"}
													title={"Sort by Month"}
													aria-sort={"none"}
													data-native-key="reports-1380"
													onClick={(event) => ui.activate("reports-1380", event)}
												>
													{ui.text("reports-1381", "Month")}
												</th>
												<th
													className={ui.className("reports-1382", "r gs-h")}
													tabIndex={"0"}
													title={"Sort by LPG ₹/kg"}
													aria-sort={"none"}
													data-native-key="reports-1382"
													onClick={(event) => ui.activate("reports-1382", event)}
												>
													{ui.text("reports-1383", "LPG ₹/kg")}
												</th>
												<th
													style={{ width: "28%" }}
													data-native-key="reports-1384"
													onClick={(event) => ui.activate("reports-1384", event)}
												></th>
												{__rows21.map((__r) => __tpl21[__r[0]](ui, __r))}
											</tr>
										</thead>
										<tbody data-native-key="reports-1393">
											{ui.rows(
												"reports-1393",
												<>
													{__rows22.map((__r) => __tpl22[__r[0]](ui, __r))}
													{ui.visible("reports-1458") && (
														<tr
															data-native-key="reports-1458"
															onClick={(event) => ui.activate("reports-1458", event)}
														>
															<td
																className={ui.className("reports-1459", "nowrap")}
																data-native-key="reports-1459"
															>
																<b data-native-key="reports-1460">{ui.text("reports-1461", "Nov-2026")}</b>
															</td>
															<td
																className={ui.className("reports-1462", "r mono")}
																data-native-key="reports-1462"
															>
																{ui.text("reports-1463", "131.85")}
															</td>
															<td data-native-key="reports-1464">
																<span
																	className={ui.className("reports-1465", "v7bar")}
																	style={{ width: "63%" }}
																	data-native-key="reports-1465"
																></span>
															</td>
															<td
																className={ui.className("reports-1466", "r mono")}
																data-native-key="reports-1466"
															>
																<s
																	className={ui.className("reports-1467", "muted")}
																	data-native-key="reports-1467"
																>
																	{ui.text("reports-1468", "109.00")}
																</s>
																{ui.text("reports-1469", " 111.50")}
															</td>
															<td
																className={ui.className("reports-1470", "r mono")}
																data-native-key="reports-1470"
															>
																{ui.text("reports-1471", "74.40")}
															</td>
															<td
																className={ui.className("reports-1472", "r mono")}
																data-native-key="reports-1472"
															>
																{ui.text("reports-1473", "96.40")}
															</td>
															<td data-native-key="reports-1474">
																{ui.text("reports-1475", "2 records ")}
																<span
																	className={ui.className("reports-1476", "pill warn")}
																	data-native-key="reports-1476"
																>
																	{ui.text("reports-1477", "changed 16-Nov")}
																</span>
															</td>
														</tr>
													)}
													{ui.visible("reports-1478") && (
														<tr
															data-native-key="reports-1478"
															onClick={(event) => ui.activate("reports-1478", event)}
														>
															<td
																className={ui.className("reports-1479", "nowrap")}
																data-native-key="reports-1479"
															>
																<b data-native-key="reports-1480">{ui.text("reports-1481", "Dec-2026")}</b>
															</td>
															<td
																className={ui.className("reports-1482", "r mono")}
																data-native-key="reports-1482"
															>
																{ui.text("reports-1483", "129.70")}
															</td>
															<td data-native-key="reports-1484">
																<span
																	className={ui.className("reports-1485", "v7bar")}
																	style={{ width: "38%" }}
																	data-native-key="reports-1485"
																></span>
															</td>
															<td
																className={ui.className("reports-1486", "r mono")}
																data-native-key="reports-1486"
															>
																{ui.text("reports-1487", "111.50")}
															</td>
															<td
																className={ui.className("reports-1488", "r mono")}
																data-native-key="reports-1488"
															>
																{ui.text("reports-1489", "74.80")}
															</td>
															<td
																className={ui.className("reports-1490", "r mono")}
																data-native-key="reports-1490"
															>
																{ui.text("reports-1491", "96.90")}
															</td>
															<td data-native-key="reports-1492">{ui.text("reports-1493", "1 record")}</td>
														</tr>
													)}
												</>,
											)}
										</tbody>
									</table>
								</div>
							</div>
							{ui.text("reports-1494", "\n\n  ")}
							<div className={ui.className("reports-1495", "rc-sec v11box")} data-native-key="reports-1495">
								<h3
									className={ui.className("reports-1496", "v11h")}
									aria-expanded={"true"}
									tabIndex={"0"}
									data-native-key="reports-1496"
									onClick={(event) => ui.fold("reports-1496", event)}
								>
									{ui.text("reports-1497", "Field activity")}
									<button
										type={"button"}
										className={ui.className("reports-1498", "v11chev")}
										aria-label={"Fold or open this box"}
										tabIndex={"-1"}
										data-native-key="reports-1498"
										onClick={(event) => ui.activate("reports-1498", event)}
									></button>
								</h3>
								<span data-native-key="reports-1499">
									{ui.text("reports-1500", "Site visits from check-in / check-out")}
								</span>
							</div>
							{ui.text("reports-1501", "\n  ")}
							<div className={ui.className("reports-1502", "rc-grid")} data-native-key="reports-1502">
								{ui.text("reports-1503", "\n    ")}
								<div
									className={ui.className("reports-1504", "rc-card v11box")}
									data-chart={"visits"}
									style={{}}
									data-native-key="reports-1504"
									onClick={(event) => ui.activate("reports-1504", event)}
								>
									{ui.text("reports-1505", "\n  ")}
									<div
										className={ui.className("reports-1506", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-1506"
										onClick={(event) => ui.fold("reports-1506", event)}
									>
										<div data-native-key="reports-1507">
											<h4 data-native-key="reports-1508" onClick={(event) => ui.fold("reports-1508", event)}>
												{ui.text("reports-1509", "Visits per month")}
												<span className={ui.className("reports-1510", "mk")} data-native-key="reports-1510">
													{ui.text("reports-1511", "6")}
												</span>
											</h4>
											<div className={ui.className("reports-1512", "sub")} data-native-key="reports-1512">
												{ui.text(
													"reports-1513",
													"Site visits and online meetings recorded in Field Activity",
												)}
											</div>
										</div>
										{ui.text("reports-1514", "\n    ")}
										<div className={ui.className("reports-1515", "rc-tools")} data-native-key="reports-1515">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-1516", "on")}
												data-native-key="reports-1516"
												onClick={(event) => ui.activate("reports-1516", event)}
											>
												{ui.text("reports-1517", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-1518"
												onClick={(event) => ui.activate("reports-1518", event)}
											>
												{ui.text("reports-1519", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-1520"
												onClick={(event) => ui.activate("reports-1520", event)}
											>
												{ui.text("reports-1521", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-1522", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-1522"
											onClick={(event) => ui.activate("reports-1522", event)}
										></button>
									</div>
									{ui.text("reports-1523", "\n  ")}
									<div className={ui.className("reports-1524", "rc-plot")} data-native-key="reports-1524">
										<svg
											viewBox={"0 0 560 224"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-1525"
											onClick={(event) => ui.activate("reports-1525", event)}
										>
											{__rows23.map((__r) => __tpl23[__r[0]](ui, __r))}
											<g
												className={ui.className("reports-1563", "mk")}
												tabIndex={"0"}
												data-tv={"474"}
												data-tn={"visits recorded in Field Activity"}
												data-tt={"Oct 26"}
												data-tc={"#1B5E3F"}
												data-native-key="reports-1563"
												onClick={(event) => ui.activate("reports-1563", event)}
											>
												<rect
													x={"380"}
													y={"22"}
													width={"85"}
													height={"202"}
													fill={"transparent"}
													data-native-key="reports-1564"
												></rect>
												<path
													d={
														"M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
													}
													fill={"#1B5E3F"}
													data-native-key="reports-1565"
												></path>
											</g>
											<text
												x={"422.5"}
												y={"216"}
												fontSize={"10.5"}
												fill={"#8A847C"}
												textAnchor={"middle"}
												data-native-key="reports-1566"
											>
												{ui.text("reports-1567", "Oct 26")}
											</text>
											<g
												className={ui.className("reports-1568", "mk")}
												tabIndex={"0"}
												data-tv={"457"}
												data-tn={"visits recorded in Field Activity"}
												data-tt={"Nov 26"}
												data-tc={"#1B5E3F"}
												data-native-key="reports-1568"
												onClick={(event) => ui.activate("reports-1568", event)}
											>
												<rect
													x={"465"}
													y={"22"}
													width={"85"}
													height={"202"}
													fill={"transparent"}
													data-native-key="reports-1569"
												></rect>
												<path
													d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
													fill={"#1B5E3F"}
													data-native-key="reports-1570"
												></path>
											</g>
											<text
												x={"507.5"}
												y={"111.568"}
												fontSize={"11"}
												fill={"#1F2421"}
												textAnchor={"middle"}
												fontWeight={"600"}
												data-native-key="reports-1571"
											>
												{ui.text("reports-1572", "457")}
											</text>
											<text
												x={"507.5"}
												y={"216"}
												fontSize={"10.5"}
												fill={"#8A847C"}
												textAnchor={"middle"}
												data-native-key="reports-1573"
											>
												{ui.text("reports-1574", "Nov 26")}
											</text>
										</svg>
									</div>
									<div
										className={ui.className("reports-1575", "rc-table")}
										hidden={true}
										data-native-key="reports-1575"
									>
										<table data-native-key="reports-1576">
											<thead data-native-key="reports-1577">
												<tr
													data-native-key="reports-1578"
													onClick={(event) => ui.activate("reports-1578", event)}
												>
													<th
														className={ui.className("reports-1579", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Month"}
														aria-sort={"none"}
														data-native-key="reports-1579"
														onClick={(event) => ui.activate("reports-1579", event)}
													>
														{ui.text("reports-1580", "Month")}
													</th>
													<th
														className={ui.className("reports-1581", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Visits"}
														aria-sort={"none"}
														data-native-key="reports-1581"
														onClick={(event) => ui.activate("reports-1581", event)}
													>
														{ui.text("reports-1582", "Visits")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-1583">
												{ui.rows(
													"reports-1583",
													<>
														{__rows24.map((__r) => __tpl24[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-1614", "\n    ")}
								<div
									className={ui.className("reports-1615", "rc-card v11box")}
									data-chart={"outcome"}
									style={{}}
									data-native-key="reports-1615"
									onClick={(event) => ui.activate("reports-1615", event)}
								>
									{ui.text("reports-1616", "\n  ")}
									<div
										className={ui.className("reports-1617", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-1617"
										onClick={(event) => ui.fold("reports-1617", event)}
									>
										<div data-native-key="reports-1618">
											<h4 data-native-key="reports-1619" onClick={(event) => ui.fold("reports-1619", event)}>
												{ui.text("reports-1620", "Visit outcomes")}
												<span className={ui.className("reports-1621", "mk")} data-native-key="reports-1621">
													{ui.text("reports-1622", "6")}
												</span>
											</h4>
											<div className={ui.className("reports-1623", "sub")} data-native-key="reports-1623">
												{ui.text("reports-1624", "What engineers recorded at check-out")}
											</div>
										</div>
										{ui.text("reports-1625", "\n    ")}
										<div className={ui.className("reports-1626", "rc-tools")} data-native-key="reports-1626">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-1627", "on")}
												data-native-key="reports-1627"
												onClick={(event) => ui.activate("reports-1627", event)}
											>
												{ui.text("reports-1628", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-1629"
												onClick={(event) => ui.activate("reports-1629", event)}
											>
												{ui.text("reports-1630", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-1631"
												onClick={(event) => ui.activate("reports-1631", event)}
											>
												{ui.text("reports-1632", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-1633", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-1633"
											onClick={(event) => ui.activate("reports-1633", event)}
										></button>
									</div>
									{ui.text("reports-1634", "\n  ")}
									<div className={ui.className("reports-1635", "rc-plot")} data-native-key="reports-1635">
										<svg
											viewBox={"0 0 560 336"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-1636"
											onClick={(event) => ui.activate("reports-1636", event)}
										>
											{__rows25.map((__r) => __tpl25[__r[0]](ui, __r))}
										</svg>
									</div>
									<div
										className={ui.className("reports-1714", "rc-table")}
										hidden={true}
										data-native-key="reports-1714"
									>
										<table data-native-key="reports-1715">
											<thead data-native-key="reports-1716">
												<tr
													data-native-key="reports-1717"
													onClick={(event) => ui.activate("reports-1717", event)}
												>
													<th
														className={ui.className("reports-1718", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Visit outcome"}
														aria-sort={"none"}
														data-native-key="reports-1718"
														onClick={(event) => ui.activate("reports-1718", event)}
													>
														{ui.text("reports-1719", "Visit outcome")}
													</th>
													<th
														className={ui.className("reports-1720", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Visits"}
														aria-sort={"none"}
														data-native-key="reports-1720"
														onClick={(event) => ui.activate("reports-1720", event)}
													>
														{ui.text("reports-1721", "Visits")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-1722">
												{ui.rows(
													"reports-1722",
													<>
														{__rows26.map((__r) => __tpl26[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-1778", "\n    ")}
								<div
									className={ui.className("reports-1779", "rc-card v11box")}
									data-chart={"engineer"}
									style={{}}
									data-native-key="reports-1779"
									onClick={(event) => ui.activate("reports-1779", event)}
								>
									{ui.text("reports-1780", "\n  ")}
									<div
										className={ui.className("reports-1781", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-1781"
										onClick={(event) => ui.fold("reports-1781", event)}
									>
										<div data-native-key="reports-1782">
											<h4 data-native-key="reports-1783" onClick={(event) => ui.fold("reports-1783", event)}>
												{ui.text("reports-1784", "Visits by engineer")}
												<span className={ui.className("reports-1785", "mk")} data-native-key="reports-1785">
													{ui.text("reports-1786", "6")}
												</span>
											</h4>
											<div className={ui.className("reports-1787", "sub")} data-native-key="reports-1787">
												{ui.text(
													"reports-1788",
													"With the share of check-ins made inside the 200 m site radius",
												)}
											</div>
										</div>
										{ui.text("reports-1789", "\n    ")}
										<div className={ui.className("reports-1790", "rc-tools")} data-native-key="reports-1790">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-1791", "on")}
												data-native-key="reports-1791"
												onClick={(event) => ui.activate("reports-1791", event)}
											>
												{ui.text("reports-1792", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-1793"
												onClick={(event) => ui.activate("reports-1793", event)}
											>
												{ui.text("reports-1794", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-1795"
												onClick={(event) => ui.activate("reports-1795", event)}
											>
												{ui.text("reports-1796", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-1797", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-1797"
											onClick={(event) => ui.activate("reports-1797", event)}
										></button>
									</div>
									{ui.text("reports-1798", "\n  ")}
									<div className={ui.className("reports-1799", "rc-plot")} data-native-key="reports-1799">
										<svg
											viewBox={"0 0 560 186"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-1800"
											onClick={(event) => ui.activate("reports-1800", event)}
										>
											{__rows27.map((__r) => __tpl27[__r[0]](ui, __r))}
										</svg>
									</div>
									<div
										className={ui.className("reports-1855", "rc-table")}
										hidden={true}
										data-native-key="reports-1855"
									>
										<table data-native-key="reports-1856">
											<thead data-native-key="reports-1857">
												<tr
													data-native-key="reports-1858"
													onClick={(event) => ui.activate("reports-1858", event)}
												>
													<th
														className={ui.className("reports-1859", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Engineer"}
														aria-sort={"none"}
														data-native-key="reports-1859"
														onClick={(event) => ui.activate("reports-1859", event)}
													>
														{ui.text("reports-1860", "Engineer")}
													</th>
													<th
														className={ui.className("reports-1861", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Visits"}
														aria-sort={"none"}
														data-native-key="reports-1861"
														onClick={(event) => ui.activate("reports-1861", event)}
													>
														{ui.text("reports-1862", "Visits")}
													</th>
													<th
														className={ui.className("reports-1863", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Site check-ins inside 200 m"}
														aria-sort={"none"}
														data-native-key="reports-1863"
														onClick={(event) => ui.activate("reports-1863", event)}
													>
														{ui.text("reports-1864", "Site check-ins inside 200 m")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-1865">
												{ui.rows(
													"reports-1865",
													<>
														{__rows28.map((__r) => __tpl28[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-1908", "\n    ")}
								<div
									className={ui.className("reports-1909", "rc-card v11box")}
									data-chart={"heat"}
									style={{}}
									data-native-key="reports-1909"
									onClick={(event) => ui.activate("reports-1909", event)}
								>
									{ui.text("reports-1910", "\n  ")}
									<div
										className={ui.className("reports-1911", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-1911"
										onClick={(event) => ui.fold("reports-1911", event)}
									>
										<div data-native-key="reports-1912">
											<h4 data-native-key="reports-1913" onClick={(event) => ui.fold("reports-1913", event)}>
												{ui.text("reports-1914", "When visits happen")}
												<span className={ui.className("reports-1915", "mk")} data-native-key="reports-1915">
													{ui.text("reports-1916", "6")}
												</span>
											</h4>
											<div className={ui.className("reports-1917", "sub")} data-native-key="reports-1917">
												{ui.text("reports-1918", "Visits by weekday and time of day")}
											</div>
										</div>
										{ui.text("reports-1919", "\n    ")}
										<div className={ui.className("reports-1920", "rc-tools")} data-native-key="reports-1920">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-1921", "on")}
												data-native-key="reports-1921"
												onClick={(event) => ui.activate("reports-1921", event)}
											>
												{ui.text("reports-1922", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-1923"
												onClick={(event) => ui.activate("reports-1923", event)}
											>
												{ui.text("reports-1924", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-1925"
												onClick={(event) => ui.activate("reports-1925", event)}
											>
												{ui.text("reports-1926", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-1927", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-1927"
											onClick={(event) => ui.activate("reports-1927", event)}
										></button>
									</div>
									{ui.text("reports-1928", "\n  ")}
									<div className={ui.className("reports-1929", "rc-plot")} data-native-key="reports-1929">
										<svg
											viewBox={"0 0 560 220"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-1930"
											onClick={(event) => ui.activate("reports-1930", event)}
										>
											{__rows29.map((__r) => __tpl29[__r[0]](ui, __r))}
										</svg>
										<div className={ui.className("reports-2073", "rc-scale")} data-native-key="reports-2073">
											{__rows30.map((__r) => __tpl30[__r[0]](ui, __r))}
										</div>
									</div>
									<div
										className={ui.className("reports-2085", "rc-table")}
										hidden={true}
										data-native-key="reports-2085"
									>
										<table data-native-key="reports-2086">
											<thead data-native-key="reports-2087">
												<tr
													data-native-key="reports-2088"
													onClick={(event) => ui.activate("reports-2088", event)}
												>
													{__rows31.map((__r) => __tpl31[__r[0]](ui, __r))}
												</tr>
											</thead>
											<tbody data-native-key="reports-2101">
												{ui.rows(
													"reports-2101",
													<>
														{__rows32.map((__r) => __tpl32[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-2180", "\n  ")}
							</div>
							{ui.text("reports-2181", "\n\n  ")}
							<div className={ui.className("reports-2182", "rc-sec v11box")} data-native-key="reports-2182">
								<h3
									className={ui.className("reports-2183", "v11h")}
									aria-expanded={"true"}
									tabIndex={"0"}
									data-native-key="reports-2183"
									onClick={(event) => ui.fold("reports-2183", event)}
								>
									{ui.text("reports-2184", "Vendors & procurement")}
									<button
										type={"button"}
										className={ui.className("reports-2185", "v11chev")}
										aria-label={"Fold or open this box"}
										tabIndex={"-1"}
										data-native-key="reports-2185"
										onClick={(event) => ui.activate("reports-2185", event)}
									></button>
								</h3>
								<span data-native-key="reports-2186">{ui.text("reports-2187", "The Vendors module")}</span>
							</div>
							{ui.text("reports-2188", "\n  ")}
							<div className={ui.className("reports-2189", "rc-grid")} data-native-key="reports-2189">
								{ui.text("reports-2190", "\n    ")}
								<div
									className={ui.className("reports-2191", "rc-card v11box")}
									data-chart={"vcat"}
									style={{}}
									data-native-key="reports-2191"
									onClick={(event) => ui.activate("reports-2191", event)}
								>
									{ui.text("reports-2192", "\n  ")}
									<div
										className={ui.className("reports-2193", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-2193"
										onClick={(event) => ui.fold("reports-2193", event)}
									>
										<div data-native-key="reports-2194">
											<h4 data-native-key="reports-2195" onClick={(event) => ui.fold("reports-2195", event)}>
												{ui.text("reports-2196", "Vendors by item category")}
												<span className={ui.className("reports-2197", "mk")} data-native-key="reports-2197">
													{ui.text("reports-2198", "7")}
												</span>
											</h4>
											<div className={ui.className("reports-2199", "sub")} data-native-key="reports-2199">
												{ui.text("reports-2200", "Active vendors that supply each category — top 10")}
											</div>
										</div>
										{ui.text("reports-2201", "\n    ")}
										<div className={ui.className("reports-2202", "rc-tools")} data-native-key="reports-2202">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-2203", "on")}
												data-native-key="reports-2203"
												onClick={(event) => ui.activate("reports-2203", event)}
											>
												{ui.text("reports-2204", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-2205"
												onClick={(event) => ui.activate("reports-2205", event)}
											>
												{ui.text("reports-2206", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-2207"
												onClick={(event) => ui.activate("reports-2207", event)}
											>
												{ui.text("reports-2208", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-2209", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-2209"
											onClick={(event) => ui.activate("reports-2209", event)}
										></button>
									</div>
									{ui.text("reports-2210", "\n  ")}
									<div className={ui.className("reports-2211", "rc-plot")} data-native-key="reports-2211">
										<svg
											viewBox={"0 0 560 306"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-2212"
											onClick={(event) => ui.activate("reports-2212", event)}
										>
											<g
												className={ui.className("reports-2213", "mk")}
												tabIndex={"0"}
												data-tv={"4"}
												data-tn={"active vendors supplying this category"}
												data-tt={"Pipes & fittings"}
												data-tc={"#1B5E3F"}
												data-native-key="reports-2213"
												onClick={(event) => ui.activate("reports-2213", event)}
											>
												<rect
													x={"0"}
													y={"3"}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key="reports-2214"
												></rect>
												<text
													x={"0"}
													y={"20"}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key="reports-2215"
												>
													{ui.text("reports-2216", "Pipes & fittings")}
												</text>
												<path
													d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
													fill={"#1B5E3F"}
													data-native-key="reports-2217"
												></path>
												<text
													x={"422.4"}
													y={"20"}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key="reports-2218"
												>
													{ui.text("reports-2219", "4")}
												</text>
											</g>
											<g
												className={ui.className("reports-2220", "mk")}
												tabIndex={"0"}
												data-tv={"3"}
												data-tn={"active vendors supplying this category"}
												data-tt={"Valves"}
												data-tc={"#1B5E3F"}
												data-native-key="reports-2220"
												onClick={(event) => ui.activate("reports-2220", event)}
											>
												<rect
													x={"0"}
													y={"33"}
													width={"560"}
													height={"30"}
													fill={"transparent"}
													data-native-key="reports-2221"
												></rect>
												<text
													x={"0"}
													y={"50"}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key="reports-2222"
												>
													{ui.text("reports-2223", "Valves")}
												</text>
												<path
													d={
														"M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
													}
													fill={"#1B5E3F"}
													data-native-key="reports-2224"
												></path>
												<text
													x={"360.79999999999995"}
													y={"50"}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key="reports-2225"
												>
													{ui.text("reports-2226", "3")}
												</text>
											</g>
											{__rows33.map((__r) => __tpl33[__r[0]](ui, __r))}
										</svg>
									</div>
									<div
										className={ui.className("reports-2283", "rc-table")}
										hidden={true}
										data-native-key="reports-2283"
									>
										<table data-native-key="reports-2284">
											<thead data-native-key="reports-2285">
												<tr
													data-native-key="reports-2286"
													onClick={(event) => ui.activate("reports-2286", event)}
												>
													<th
														className={ui.className("reports-2287", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Category"}
														aria-sort={"none"}
														data-native-key="reports-2287"
														onClick={(event) => ui.activate("reports-2287", event)}
													>
														{ui.text("reports-2288", "Category")}
													</th>
													<th
														className={ui.className("reports-2289", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Vendors"}
														aria-sort={"none"}
														data-native-key="reports-2289"
														onClick={(event) => ui.activate("reports-2289", event)}
													>
														{ui.text("reports-2290", "Vendors")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-2291">
												{ui.rows(
													"reports-2291",
													<>
														{__rows34.map((__r) => __tpl34[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-2342", "\n    ")}
								<div
									className={ui.className("reports-2343", "rc-card v11box")}
									data-chart={"cover"}
									style={{}}
									data-native-key="reports-2343"
									onClick={(event) => ui.activate("reports-2343", event)}
								>
									{ui.text("reports-2344", "\n  ")}
									<div
										className={ui.className("reports-2345", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-2345"
										onClick={(event) => ui.fold("reports-2345", event)}
									>
										<div data-native-key="reports-2346">
											<h4 data-native-key="reports-2347" onClick={(event) => ui.fold("reports-2347", event)}>
												{ui.text("reports-2348", "BOQ coverage")}
												<span className={ui.className("reports-2349", "mk")} data-native-key="reports-2349">
													{ui.text("reports-2350", "7")}
												</span>
											</h4>
											<div className={ui.className("reports-2351", "sub")} data-native-key="reports-2351">
												{ui.text(
													"reports-2352",
													"Heads of the standard installation BOQ that have an active vendor",
												)}
											</div>
										</div>
										{ui.text("reports-2353", "\n    ")}
										<div className={ui.className("reports-2354", "rc-tools")} data-native-key="reports-2354">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-2355", "on")}
												data-native-key="reports-2355"
												onClick={(event) => ui.activate("reports-2355", event)}
											>
												{ui.text("reports-2356", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-2357"
												onClick={(event) => ui.activate("reports-2357", event)}
											>
												{ui.text("reports-2358", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-2359"
												onClick={(event) => ui.activate("reports-2359", event)}
											>
												{ui.text("reports-2360", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-2361", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-2361"
											onClick={(event) => ui.activate("reports-2361", event)}
										></button>
									</div>
									{ui.text("reports-2362", "\n  ")}
									<div className={ui.className("reports-2363", "rc-plot")} data-native-key="reports-2363">
										<div className={ui.className("reports-2364", "rc-meter")} data-native-key="reports-2364">
											<div className={ui.className("reports-2365", "m-top")} data-native-key="reports-2365">
												<b data-native-key="reports-2366">{ui.text("reports-2367", "9 of 13")}</b>
												{ui.text("reports-2368", " heads have an active vendor")}
												<span data-native-key="reports-2369">{ui.text("reports-2370", "69 %")}</span>
											</div>
											<div className={ui.className("reports-2371", "m-track")} data-native-key="reports-2371">
												<i style={{ width: "69.23076923076923%" }} data-native-key="reports-2372"></i>
											</div>
											<div className={ui.className("reports-2373", "m-note")} data-native-key="reports-2373">
												{ui.text(
													"reports-2374",
													"Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
												)}
											</div>
										</div>
									</div>
									<div
										className={ui.className("reports-2375", "rc-table")}
										hidden={true}
										data-native-key="reports-2375"
									>
										<table data-native-key="reports-2376">
											<thead data-native-key="reports-2377">
												<tr
													data-native-key="reports-2378"
													onClick={(event) => ui.activate("reports-2378", event)}
												>
													<th
														className={ui.className("reports-2379", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Measure"}
														aria-sort={"none"}
														data-native-key="reports-2379"
														onClick={(event) => ui.activate("reports-2379", event)}
													>
														{ui.text("reports-2380", "Measure")}
													</th>
													<th
														className={ui.className("reports-2381", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Value"}
														aria-sort={"none"}
														data-native-key="reports-2381"
														onClick={(event) => ui.activate("reports-2381", event)}
													>
														{ui.text("reports-2382", "Value")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="reports-2383">
												{ui.rows(
													"reports-2383",
													<>
														{ui.visible("reports-2384") && (
															<tr
																data-native-key="reports-2384"
																onClick={(event) => ui.activate("reports-2384", event)}
															>
																<td data-native-key="reports-2385">
																	{ui.text("reports-2386", "Heads with an active vendor")}
																</td>
																<td data-native-key="reports-2387">{ui.text("reports-2388", "9")}</td>
															</tr>
														)}
														{ui.visible("reports-2389") && (
															<tr
																data-native-key="reports-2389"
																onClick={(event) => ui.activate("reports-2389", event)}
															>
																<td data-native-key="reports-2390">
																	{ui.text("reports-2391", "Heads in the BOQ")}
																</td>
																<td data-native-key="reports-2392">{ui.text("reports-2393", "13")}</td>
															</tr>
														)}
														{ui.visible("reports-2394") && (
															<tr
																data-native-key="reports-2394"
																onClick={(event) => ui.activate("reports-2394", event)}
															>
																<td data-native-key="reports-2395">{ui.text("reports-2396", "Coverage")}</td>
																<td data-native-key="reports-2397">{ui.text("reports-2398", "69 %")}</td>
															</tr>
														)}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-2399", "\n  ")}
							</div>
							{ui.text("reports-2400", "\n  ")}
							<div className={ui.className("reports-2401", "rc-grid one")} data-native-key="reports-2401">
								{ui.text("reports-2402", "\n    ")}
								<div
									className={ui.className("reports-2403", "rc-card v11box")}
									data-chart={"spread"}
									style={{}}
									data-native-key="reports-2403"
									onClick={(event) => ui.activate("reports-2403", event)}
								>
									{ui.text("reports-2404", "\n  ")}
									<div
										className={ui.className("reports-2405", "rc-h v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="reports-2405"
										onClick={(event) => ui.fold("reports-2405", event)}
									>
										<div data-native-key="reports-2406">
											<h4 data-native-key="reports-2407" onClick={(event) => ui.fold("reports-2407", event)}>
												{ui.text("reports-2408", "Price spread between quotes")}
												<span className={ui.className("reports-2409", "mk")} data-native-key="reports-2409">
													{ui.text("reports-2410", "7")}
												</span>
											</h4>
											<div className={ui.className("reports-2411", "sub")} data-native-key="reports-2411">
												{ui.text(
													"reports-2412",
													"How far the highest quote sits above L1 — the saving from picking L1",
												)}
											</div>
										</div>
										{ui.text("reports-2413", "\n    ")}
										<div className={ui.className("reports-2414", "rc-tools")} data-native-key="reports-2414">
											<button
												type={"button"}
												data-view={"chart"}
												className={ui.className("reports-2415", "on")}
												data-native-key="reports-2415"
												onClick={(event) => ui.activate("reports-2415", event)}
											>
												{ui.text("reports-2416", "Chart")}
											</button>
											<button
												type={"button"}
												data-view={"table"}
												data-native-key="reports-2417"
												onClick={(event) => ui.activate("reports-2417", event)}
											>
												{ui.text("reports-2418", "Table")}
											</button>
											<button
												type={"button"}
												data-csv={""}
												title={"Download this chart's data as CSV"}
												data-native-key="reports-2419"
												onClick={(event) => ui.activate("reports-2419", event)}
											>
												{ui.text("reports-2420", "CSV")}
											</button>
										</div>
										<button
											type={"button"}
											className={ui.className("reports-2421", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="reports-2421"
											onClick={(event) => ui.activate("reports-2421", event)}
										></button>
									</div>
									{ui.text("reports-2422", "\n  ")}
									<div className={ui.className("reports-2423", "rc-plot")} data-native-key="reports-2423">
										<div className={ui.className("reports-2424", "rc-legend")} data-native-key="reports-2424">
											<span data-native-key="reports-2425">
												<i style={{ background: "#1B5E3F" }} data-native-key="reports-2426"></i>
												{ui.text("reports-2427", "L1 (lowest quote)")}
											</span>
											<span data-native-key="reports-2428">
												<i style={{ background: "#86b59c" }} data-native-key="reports-2429"></i>
												{ui.text("reports-2430", "Highest quote")}
											</span>
										</div>
										<svg
											viewBox={"0 0 1000 234"}
											width={"100%"}
											role={"img"}
											style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
											data-native-key="reports-2431"
											onClick={(event) => ui.activate("reports-2431", event)}
										>
											{__rows35.map((__r) => __tpl35[__r[0]](ui, __r))}
											<g
												className={ui.className("reports-2486", "mk")}
												tabIndex={"0"}
												data-tv={"+24 % above L1"}
												data-tn={"L1 ₹268 · highest ₹331"}
												data-tt={"MS pipe 1"}
												c={""}
												data-tc={"#1B5E3F"}
												data-native-key="reports-2486"
												onClick={(event) => ui.activate("reports-2486", event)}
											>
												<rect
													x={"0"}
													y={"154"}
													width={"1000"}
													height={"34"}
													fill={"transparent"}
													data-native-key="reports-2487"
												></rect>
												<text
													x={"0"}
													y={"174"}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key="reports-2488"
												>
													{ui.text("reports-2489", 'MS pipe 1" C class (per m)')}
												</text>
												<line
													x1={"230"}
													x2={"518"}
													y1={"170"}
													y2={"170"}
													stroke={"#86b59c"}
													strokeWidth={"2"}
													data-native-key="reports-2490"
												></line>
												<circle
													cx={"230"}
													cy={"170"}
													r={"5"}
													fill={"#1B5E3F"}
													stroke={"#fff"}
													strokeWidth={"2"}
													data-native-key="reports-2491"
												></circle>
												<circle
													cx={"518"}
													cy={"170"}
													r={"5"}
													fill={"#86b59c"}
													stroke={"#fff"}
													strokeWidth={"2"}
													data-native-key="reports-2492"
												></circle>
												<text
													x={"530"}
													y={"174"}
													fontSize={"11"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key="reports-2493"
												>
													{ui.text("reports-2494", "₹63 saved / unit")}
												</text>
											</g>
											<g
												className={ui.className("reports-2495", "mk")}
												tabIndex={"0"}
												data-tv={"+18 % above L1"}
												data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
												data-tt={"Vaporiser 150 kg/hr"}
												data-tc={"#1B5E3F"}
												data-native-key="reports-2495"
												onClick={(event) => ui.activate("reports-2495", event)}
											>
												<rect
													x={"0"}
													y={"188"}
													width={"1000"}
													height={"34"}
													fill={"transparent"}
													data-native-key="reports-2496"
												></rect>
												<text
													x={"0"}
													y={"208"}
													fontSize={"11.5"}
													fill={"#1F2421"}
													textAnchor={"start"}
													data-native-key="reports-2497"
												>
													{ui.text("reports-2498", "Vaporiser 150 kg/hr")}
												</text>
												<line
													x1={"230"}
													x2={"446"}
													y1={"204"}
													y2={"204"}
													stroke={"#86b59c"}
													strokeWidth={"2"}
													data-native-key="reports-2499"
												></line>
												<circle
													cx={"230"}
													cy={"204"}
													r={"5"}
													fill={"#1B5E3F"}
													stroke={"#fff"}
													strokeWidth={"2"}
													data-native-key="reports-2500"
												></circle>
												<circle
													cx={"446"}
													cy={"204"}
													r={"5"}
													fill={"#86b59c"}
													stroke={"#fff"}
													strokeWidth={"2"}
													data-native-key="reports-2501"
												></circle>
												<text
													x={"458"}
													y={"208"}
													fontSize={"11"}
													fill={"#1F2421"}
													textAnchor={"start"}
													fontWeight={"600"}
													data-native-key="reports-2502"
												>
													{ui.text("reports-2503", "₹63,000 saved / unit")}
												</text>
											</g>
										</svg>
									</div>
									<div
										className={ui.className("reports-2504", "rc-table")}
										hidden={true}
										data-native-key="reports-2504"
									>
										<table data-native-key="reports-2505">
											<thead data-native-key="reports-2506">
												<tr
													data-native-key="reports-2507"
													onClick={(event) => ui.activate("reports-2507", event)}
												>
													{__rows36.map((__r) => __tpl36[__r[0]](ui, __r))}
												</tr>
											</thead>
											<tbody data-native-key="reports-2516">
												{ui.rows(
													"reports-2516",
													<>
														{__rows37.map((__r) => __tpl37[__r[0]](ui, __r))}
														{ui.visible("reports-2553") && (
															<tr
																data-native-key="reports-2553"
																onClick={(event) => ui.activate("reports-2553", event)}
															>
																<td data-native-key="reports-2554">
																	{ui.text("reports-2555", 'MS pipe 1" C class (per m)')}
																</td>
																<td data-native-key="reports-2556">{ui.text("reports-2557", "268")}</td>
																<td data-native-key="reports-2558">{ui.text("reports-2559", "331")}</td>
																<td data-native-key="reports-2560">{ui.text("reports-2561", "+24 %")}</td>
															</tr>
														)}
														{ui.visible("reports-2562") && (
															<tr
																data-native-key="reports-2562"
																onClick={(event) => ui.activate("reports-2562", event)}
															>
																<td data-native-key="reports-2563">
																	{ui.text("reports-2564", "Vaporiser 150 kg/hr")}
																</td>
																<td data-native-key="reports-2565">{ui.text("reports-2566", "3,42,000")}</td>
																<td data-native-key="reports-2567">{ui.text("reports-2568", "4,05,000")}</td>
																<td data-native-key="reports-2569">{ui.text("reports-2570", "+18 %")}</td>
															</tr>
														)}
													</>,
												)}
											</tbody>
										</table>
									</div>
								</div>
								{ui.text("reports-2571", "\n  ")}
							</div>
							{ui.text("reports-2572", "\n")}
							<div
								className={ui.className("reports-2573", "rv")}
								hidden={true}
								data-native-key="reports-2573"
							></div>
						</div>
					</div>
				</div>
				{ui.text("reports-2575", "\n")}
				<div
					className={ui.className("reports-2576", "rc-tip")}
					hidden={true}
					data-native-key="reports-2576"
				></div>
			</section>
		</div>
	);
}
