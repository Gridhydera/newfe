
const __tpl0 = [
(ui, __r) => (<th key={__r[1]}
														data-native-key={"settings-leave-" + __r[1]}
														onClick={(event) => ui.activate("settings-leave-" + __r[1], event)}
													>
														{ui.text("settings-leave-" + (__r[1] + 1), __r[2])}
													</th>)
]
const __rows0 = [
[0,219,"Leave type"],
[0,221,"Days a year"],
[0,223,"Credited"],
[0,225,"Carry forward (max)"],
[0,227,"Notice (days)"],
[0,229,"Most days at a time"],
[0,231,"Proof after (days · 0 = never)"],
[0,233,"Half day"]
]
const __tpl1 = [
(ui, __r) => (ui.visible("settings-leave-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-leave-" + __r[1]}
														onClick={(event) => ui.activate("settings-leave-" + __r[1], event)}
													>
														<td data-native-key={"settings-leave-" + (__r[1] + 1)}>
															<b data-native-key={"settings-leave-" + (__r[1] + 2)}>
																{ui.text("settings-leave-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 4)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 5), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"60"}
																data-num={"1"}
																data-k={__r[3]}
																data-native-key={"settings-leave-" + (__r[1] + 5)}
																value={ui.value("settings-leave-" + (__r[1] + 5), __r[4])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 5), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 6)}>
															<select
																className={ui.className("settings-leave-" + (__r[1] + 7), "sel")}
																data-k={__r[5]}
																data-native-key={"settings-leave-" + (__r[1] + 7)}
																value={ui.value("settings-leave-" + (__r[1] + 7), __r[6])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 7), event.target.value, event)
																}
															>
																<option data-native-key={"settings-leave-" + (__r[1] + 8)}>
																	{ui.text("settings-leave-" + (__r[1] + 9), "Yearly, up front")}
																</option>
																<option data-native-key={"settings-leave-" + (__r[1] + 10)}>
																	{ui.text("settings-leave-" + (__r[1] + 11), "Monthly")}
																</option>
																<option data-native-key={"settings-leave-" + (__r[1] + 12)}>
																	{ui.text("settings-leave-" + (__r[1] + 13), "Quarterly")}
																</option>
															</select>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 14)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 15), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"60"}
																data-num={"1"}
																data-k={__r[7]}
																data-native-key={"settings-leave-" + (__r[1] + 15)}
																value={ui.value("settings-leave-" + (__r[1] + 15), __r[8])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 15), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 16)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 17), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"30"}
																data-num={"1"}
																data-k={__r[9]}
																data-native-key={"settings-leave-" + (__r[1] + 17)}
																value={ui.value("settings-leave-" + (__r[1] + 17), __r[10])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 17), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 18)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 19), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"60"}
																data-num={"1"}
																data-k={__r[11]}
																data-native-key={"settings-leave-" + (__r[1] + 19)}
																value={ui.value("settings-leave-" + (__r[1] + 19), __r[12])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 19), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 20)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 21), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"30"}
																data-num={"1"}
																data-k={__r[13]}
																data-native-key={"settings-leave-" + (__r[1] + 21)}
																value={ui.value("settings-leave-" + (__r[1] + 21), __r[14])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 21), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 22)}>
															<button
																type={"button"}
																className={ui.className("settings-leave-" + (__r[1] + 23), __r[15])}
																data-k={__r[16]}
																data-sw={"1"}
																role={"switch"}
																aria-label={__r[17]}
																data-native-key={"settings-leave-" + (__r[1] + 23)}
																onClick={(event) => ui.activate("settings-leave-" + (__r[1] + 23), event)}
															></button>
														</td>
													</tr>
												))
]
const __rows1 = [
[0,235,"Casual Leave","leave.t.Casual.q","6","leave.t.Casual.acc","Yearly, up front","leave.t.Casual.cf","0","leave.t.Casual.notice","1","leave.t.Casual.max","3","leave.t.Casual.proof","0","v4sw on","leave.t.Casual.half","Casual Leave half day"],
[0,259,"Sick Leave","leave.t.Sick.q","6","leave.t.Sick.acc","Yearly, up front","leave.t.Sick.cf","0","leave.t.Sick.notice","0","leave.t.Sick.max","5","leave.t.Sick.proof","2","v4sw on","leave.t.Sick.half","Sick Leave half day"],
[0,283,"Earned Leave","leave.t.Earned.q","12","leave.t.Earned.acc","Monthly","leave.t.Earned.cf","6","leave.t.Earned.notice","7","leave.t.Earned.max","10","leave.t.Earned.proof","0","v4sw on","leave.t.Earned.half","Earned Leave half day"],
[0,307,"Work From Home","leave.t.WFH.q","1","leave.t.WFH.acc","Yearly, up front","leave.t.WFH.cf","0","leave.t.WFH.notice","1","leave.t.WFH.max","1","leave.t.WFH.proof","0","v4sw","leave.t.WFH.half","Work From Home half day"],
[0,331,"Emergency","leave.t.Emergency.q","0","leave.t.Emergency.acc","Yearly, up front","leave.t.Emergency.cf","0","leave.t.Emergency.notice","0","leave.t.Emergency.max","2","leave.t.Emergency.proof","0","v4sw on","leave.t.Emergency.half","Emergency half day"],
[0,355,"Comp-off","leave.t.CompOff.q","0","leave.t.CompOff.acc","Yearly, up front","leave.t.CompOff.cf","0","leave.t.CompOff.notice","1","leave.t.CompOff.max","2","leave.t.CompOff.proof","0","v4sw on","leave.t.CompOff.half","Comp-off half day"]
]
const __tpl2 = [
(ui, __r) => (ui.visible("settings-leave-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-leave-" + __r[1]}
														onClick={(event) => ui.activate("settings-leave-" + __r[1], event)}
													>
														<td data-native-key={"settings-leave-" + (__r[1] + 1)}>
															<b data-native-key={"settings-leave-" + (__r[1] + 2)}>
																{ui.text("settings-leave-" + (__r[1] + 3), __r[2])}
															</b>
															<small data-native-key={"settings-leave-" + (__r[1] + 4)}>
																{ui.text("settings-leave-" + (__r[1] + 5), __r[3])}
															</small>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 6)}>
															{ui.text("settings-leave-" + (__r[1] + 7), __r[4])}
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 8)}>
															{ui.text("settings-leave-" + (__r[1] + 9), "All offices")}
														</td>
														<td style={{ textAlign: "right" }} data-native-key={"settings-leave-" + (__r[1] + 10)}>
															<button
																className={ui.className("settings-leave-" + (__r[1] + 11), "btn sm")}
																data-holdel={__r[5]}
																type={"button"}
																data-native-key={"settings-leave-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-leave-" + (__r[1] + 11), event)}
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
																	data-native-key={"settings-leave-" + (__r[1] + 12)}
																>
																	<path
																		d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
																		data-native-key={"settings-leave-" + (__r[1] + 13)}
																	></path>
																</svg>
																{ui.text("settings-leave-" + (__r[1] + 14), "Remove")}
															</button>
														</td>
													</tr>
												))
]
const __rows2 = [
[0,457,"26 Jan 2027","Tuesday","Republic Day","2027-01-26|Republic Day"],
[0,472,"01 May 2027","Saturday","May Day","2027-05-01|May Day"],
[0,487,"02 Jun 2027","Wednesday","Telangana Formation Day","2027-06-02|Telangana Formation Day"],
[0,502,"15 Aug 2027","Sunday","Independence Day","2027-08-15|Independence Day"],
[0,517,"02 Oct 2027","Saturday","Gandhi Jayanti","2027-10-02|Gandhi Jayanti"],
[0,532,"25 Dec 2027","Saturday","Christmas","2027-12-25|Christmas"]
]
const __tpl3 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"settings-leave-" + __r[1]}></rect>)
]
const __rows3 = [
[0,16,"3","3"],
[0,17,"14","3"],
[0,18,"3","14"],
[0,19,"14","14"]
]
const __tpl4 = [
(ui, __r) => (<th key={__r[1]}
														data-native-key={"settings-leave-" + __r[1]}
														onClick={(event) => ui.activate("settings-leave-" + __r[1], event)}
													>
														{ui.text("settings-leave-" + (__r[1] + 1), __r[2])}
													</th>)
]
const __rows4 = [
[0,219,"Leave type"],
[0,221,"Days a year"],
[0,223,"Credited"],
[0,225,"Carry forward (max)"],
[0,227,"Notice (days)"],
[0,229,"Most days at a time"],
[0,231,"Proof after (days · 0 = never)"],
[0,233,"Half day"]
]
const __tpl5 = [
(ui, __r) => (ui.visible("settings-leave-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-leave-" + __r[1]}
														onClick={(event) => ui.activate("settings-leave-" + __r[1], event)}
													>
														<td data-native-key={"settings-leave-" + (__r[1] + 1)}>
															<b data-native-key={"settings-leave-" + (__r[1] + 2)}>
																{ui.text("settings-leave-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 4)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 5), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"60"}
																data-num={"1"}
																data-k={__r[3]}
																data-native-key={"settings-leave-" + (__r[1] + 5)}
																value={ui.value("settings-leave-" + (__r[1] + 5), __r[4])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 5), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 6)}>
															<select
																className={ui.className("settings-leave-" + (__r[1] + 7), "sel")}
																data-k={__r[5]}
																data-native-key={"settings-leave-" + (__r[1] + 7)}
																value={ui.value("settings-leave-" + (__r[1] + 7), __r[6])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 7), event.target.value, event)
																}
															>
																<option data-native-key={"settings-leave-" + (__r[1] + 8)}>
																	{ui.text("settings-leave-" + (__r[1] + 9), "Yearly, up front")}
																</option>
																<option data-native-key={"settings-leave-" + (__r[1] + 10)}>
																	{ui.text("settings-leave-" + (__r[1] + 11), "Monthly")}
																</option>
																<option data-native-key={"settings-leave-" + (__r[1] + 12)}>
																	{ui.text("settings-leave-" + (__r[1] + 13), "Quarterly")}
																</option>
															</select>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 14)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 15), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"60"}
																data-num={"1"}
																data-k={__r[7]}
																data-native-key={"settings-leave-" + (__r[1] + 15)}
																value={ui.value("settings-leave-" + (__r[1] + 15), __r[8])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 15), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 16)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 17), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"30"}
																data-num={"1"}
																data-k={__r[9]}
																data-native-key={"settings-leave-" + (__r[1] + 17)}
																value={ui.value("settings-leave-" + (__r[1] + 17), __r[10])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 17), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 18)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 19), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"60"}
																data-num={"1"}
																data-k={__r[11]}
																data-native-key={"settings-leave-" + (__r[1] + 19)}
																value={ui.value("settings-leave-" + (__r[1] + 19), __r[12])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 19), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 20)}>
															<input
																className={ui.className("settings-leave-" + (__r[1] + 21), "inp v4sm")}
																type={"number"}
																min={"0"}
																max={"30"}
																data-num={"1"}
																data-k={__r[13]}
																data-native-key={"settings-leave-" + (__r[1] + 21)}
																value={ui.value("settings-leave-" + (__r[1] + 21), __r[14])}
																onChange={(event) =>
																	ui.change("settings-leave-" + (__r[1] + 21), event.target.value, event)
																}
															/>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 22)}>
															<button
																type={"button"}
																className={ui.className("settings-leave-" + (__r[1] + 23), __r[15])}
																data-k={__r[16]}
																data-sw={"1"}
																role={"switch"}
																aria-label={__r[17]}
																data-native-key={"settings-leave-" + (__r[1] + 23)}
																onClick={(event) => ui.activate("settings-leave-" + (__r[1] + 23), event)}
															></button>
														</td>
													</tr>
												))
]
const __rows5 = [
[0,235,"Casual Leave","leave.t.Casual.q","6","leave.t.Casual.acc","Yearly, up front","leave.t.Casual.cf","0","leave.t.Casual.notice","1","leave.t.Casual.max","3","leave.t.Casual.proof","0","v4sw on","leave.t.Casual.half","Casual Leave half day"],
[0,259,"Sick Leave","leave.t.Sick.q","6","leave.t.Sick.acc","Yearly, up front","leave.t.Sick.cf","0","leave.t.Sick.notice","0","leave.t.Sick.max","5","leave.t.Sick.proof","2","v4sw on","leave.t.Sick.half","Sick Leave half day"],
[0,283,"Earned Leave","leave.t.Earned.q","12","leave.t.Earned.acc","Monthly","leave.t.Earned.cf","6","leave.t.Earned.notice","7","leave.t.Earned.max","10","leave.t.Earned.proof","0","v4sw on","leave.t.Earned.half","Earned Leave half day"],
[0,307,"Work From Home","leave.t.WFH.q","1","leave.t.WFH.acc","Yearly, up front","leave.t.WFH.cf","0","leave.t.WFH.notice","1","leave.t.WFH.max","1","leave.t.WFH.proof","0","v4sw","leave.t.WFH.half","Work From Home half day"],
[0,331,"Emergency","leave.t.Emergency.q","0","leave.t.Emergency.acc","Yearly, up front","leave.t.Emergency.cf","0","leave.t.Emergency.notice","0","leave.t.Emergency.max","2","leave.t.Emergency.proof","0","v4sw on","leave.t.Emergency.half","Emergency half day"],
[0,355,"Comp-off","leave.t.CompOff.q","0","leave.t.CompOff.acc","Yearly, up front","leave.t.CompOff.cf","0","leave.t.CompOff.notice","1","leave.t.CompOff.max","2","leave.t.CompOff.proof","0","v4sw on","leave.t.CompOff.half","Comp-off half day"]
]
const __tpl6 = [
(ui, __r) => (ui.visible("settings-leave-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-leave-" + __r[1]}
														onClick={(event) => ui.activate("settings-leave-" + __r[1], event)}
													>
														<td data-native-key={"settings-leave-" + (__r[1] + 1)}>
															<b data-native-key={"settings-leave-" + (__r[1] + 2)}>
																{ui.text("settings-leave-" + (__r[1] + 3), __r[2])}
															</b>
															<small data-native-key={"settings-leave-" + (__r[1] + 4)}>
																{ui.text("settings-leave-" + (__r[1] + 5), __r[3])}
															</small>
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 6)}>
															{ui.text("settings-leave-" + (__r[1] + 7), __r[4])}
														</td>
														<td data-native-key={"settings-leave-" + (__r[1] + 8)}>
															{ui.text("settings-leave-" + (__r[1] + 9), "All offices")}
														</td>
														<td style={{ textAlign: "right" }} data-native-key={"settings-leave-" + (__r[1] + 10)}>
															<button
																className={ui.className("settings-leave-" + (__r[1] + 11), "btn sm")}
																data-holdel={__r[5]}
																type={"button"}
																data-native-key={"settings-leave-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-leave-" + (__r[1] + 11), event)}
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
																	data-native-key={"settings-leave-" + (__r[1] + 12)}
																>
																	<path
																		d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
																		data-native-key={"settings-leave-" + (__r[1] + 13)}
																	></path>
																</svg>
																{ui.text("settings-leave-" + (__r[1] + 14), "Remove")}
															</button>
														</td>
													</tr>
												))
]
const __rows6 = [
[0,457,"26 Jan 2027","Tuesday","Republic Day","2027-01-26|Republic Day"],
[0,472,"01 May 2027","Saturday","May Day","2027-05-01|May Day"],
[0,487,"02 Jun 2027","Wednesday","Telangana Formation Day","2027-06-02|Telangana Formation Day"],
[0,502,"15 Aug 2027","Sunday","Independence Day","2027-08-15|Independence Day"],
[0,517,"02 Oct 2027","Saturday","Gandhi Jayanti","2027-10-02|Gandhi Jayanti"],
[0,532,"25 Dec 2027","Saturday","Christmas","2027-12-25|Christmas"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SettingsLeaveScreen({ ui, shell = false }) {
	if (shell) return (
<div
					className={ui.className("settings-leave-166", "wrap")}
					id={"view"}
					data-native-key="settings-leave-166"
				>
					<div className={ui.className("settings-leave-167", "hd")} data-native-key="settings-leave-167">
						<div data-native-key="settings-leave-168">
							<h1 data-native-key="settings-leave-169">
								{ui.heading("settings-leave-170", "Set")}
								<em data-native-key="settings-leave-171">{ui.text("settings-leave-172", "tings.")}</em>
							</h1>
							<div className={ui.className("settings-leave-173", "sub")} data-native-key="settings-leave-173">
								{ui.text(
									"settings-leave-174",
									"Company-wide settings for Grid. Changes are recorded in System Activity.",
								)}
							</div>
						</div>
					</div>
					<nav className={ui.className("settings-leave-175", "snav")} data-native-key="settings-leave-175">
						<a
							data-st={"general"}
							data-native-key="settings-leave-176"
							onClick={(event) => ui.activate("settings-leave-176", event)}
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
								data-native-key="settings-leave-177"
							>
								<circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-leave-178"></circle>
								<path
									d={
										"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
									}
									data-native-key="settings-leave-179"
								></path>
							</svg>
							{ui.text("settings-leave-180", "General")}
						</a>
						<a
							data-st={"roles"}
							data-native-key="settings-leave-181"
							onClick={(event) => ui.activate("settings-leave-181", event)}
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
								data-native-key="settings-leave-182"
							>
								<path
									d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
									data-native-key="settings-leave-183"
								></path>
							</svg>
							{ui.text("settings-leave-184", "Roles & permissions")}
						</a>
						<a
							data-st={"timings"}
							data-native-key="settings-leave-185"
							onClick={(event) => ui.activate("settings-leave-185", event)}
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
								data-native-key="settings-leave-186"
							>
								<circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-leave-187"></circle>
								<path d={"M12 7v5l3 2"} data-native-key="settings-leave-188"></path>
							</svg>
							{ui.text("settings-leave-189", "Reporting timings")}
						</a>
						<a
							data-st={"leave"}
							className={ui.className("settings-leave-190", "on")}
							data-native-key="settings-leave-190"
							onClick={(event) => ui.activate("settings-leave-190", event)}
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
								data-native-key="settings-leave-191"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="settings-leave-192"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-leave-193"></path>
							</svg>
							{ui.text("settings-leave-194", "Leave policy")}
						</a>
						<a
							data-st={"notif"}
							data-native-key="settings-leave-195"
							onClick={(event) => ui.activate("settings-leave-195", event)}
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
								data-native-key="settings-leave-196"
							>
								<path
									d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
									data-native-key="settings-leave-197"
								></path>
							</svg>
							{ui.text("settings-leave-198", "Notifications")}
						</a>
						<a
							data-st={"channels"}
							data-native-key="settings-leave-199"
							onClick={(event) => ui.activate("settings-leave-199", event)}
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
								data-native-key="settings-leave-200"
							>
								<path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-leave-201"></path>
								<path
									d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
									data-native-key="settings-leave-202"
								></path>
							</svg>
							{ui.text("settings-leave-203", "Email & WhatsApp")}
						</a>
						<a
							data-st={"offices"}
							data-native-key="settings-leave-204"
							onClick={(event) => ui.activate("settings-leave-204", event)}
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
								data-native-key="settings-leave-205"
							>
								<rect
									x={"5"}
									y={"3"}
									width={"14"}
									height={"18"}
									rx={"1"}
									data-native-key="settings-leave-206"
								></rect>
								<path
									d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
									data-native-key="settings-leave-207"
								></path>
							</svg>
							{ui.text("settings-leave-208", "Offices")}
						</a>
					</nav>
					<div
						data-v4set={"leave"}
						data-native-key="settings-leave-209"
						onClick={(event) => ui.activate("settings-leave-209", event)}
					>
						<div
							className={ui.className("settings-leave-210", "panel v4p")}
							data-native-key="settings-leave-210"
						>
							<h3
								data-native-key="settings-leave-211"
								onClick={(event) => ui.fold("settings-leave-211", event)}
							>
								{ui.text("settings-leave-212", "Leave types")}
							</h3>
							<div
								className={ui.className("settings-leave-213", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-leave-213"
							>
								{ui.text(
									"settings-leave-214",
									"Balances on the Leave page use these numbers from the next leave year. Sick leave needs a doctor’s note after the days set here.",
								)}
							</div>
							<div className={ui.className("settings-leave-215", "tw")} data-native-key="settings-leave-215">
								<table
									className={ui.className("settings-leave-216", "at")}
									data-native-key="settings-leave-216"
								>
									<tbody data-native-key="settings-leave-217">
										{ui.rows(
											"settings-leave-217",
											<>
												<tr
													data-native-key="settings-leave-218"
													onClick={(event) => ui.activate("settings-leave-218", event)}
												>
													{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
												</tr>
												{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
											</>,
										)}
									</tbody>
								</table>
							</div>
						</div>
						<div
							className={ui.className("settings-leave-379", "v4cols")}
							data-native-key="settings-leave-379"
						>
							<div
								className={ui.className("settings-leave-380", "panel v4p")}
								data-native-key="settings-leave-380"
							>
								<h3
									data-native-key="settings-leave-381"
									onClick={(event) => ui.fold("settings-leave-381", event)}
								>
									{ui.text("settings-leave-382", "Approvals")}
								</h3>
								<div
									className={ui.className("settings-leave-383", "fl")}
									data-native-key="settings-leave-383"
								>
									<label data-native-key="settings-leave-384">
										{ui.text("settings-leave-385", "Leave year")}
									</label>
									<select
										className={ui.className("settings-leave-386", "sel")}
										data-k={"leave.year"}
										data-native-key="settings-leave-386"
										value={ui.value("settings-leave-386", "January – December")}
										onChange={(event) => ui.change("settings-leave-386", event.target.value, event)}
									>
										<option data-native-key="settings-leave-387">
											{ui.text("settings-leave-388", "January – December")}
										</option>
										<option data-native-key="settings-leave-389">
											{ui.text("settings-leave-390", "April – March")}
										</option>
									</select>
								</div>
								<div
									className={ui.className("settings-leave-391", "fl")}
									data-native-key="settings-leave-391"
								>
									<label data-native-key="settings-leave-392">
										{ui.text("settings-leave-393", "Who approves")}
									</label>
									<select
										className={ui.className("settings-leave-394", "sel")}
										data-k={"leave.appr"}
										data-native-key="settings-leave-394"
										value={ui.value("settings-leave-394", "Reporting manager")}
										onChange={(event) => ui.change("settings-leave-394", event.target.value, event)}
									>
										<option data-native-key="settings-leave-395">
											{ui.text("settings-leave-396", "Reporting manager")}
										</option>
										<option data-native-key="settings-leave-397">
											{ui.text("settings-leave-398", "Reporting manager, then an admin")}
										</option>
										<option data-native-key="settings-leave-399">
											{ui.text("settings-leave-400", "Any admin")}
										</option>
									</select>
								</div>
								<div
									className={ui.className("settings-leave-401", "fl")}
									data-native-key="settings-leave-401"
								>
									<label data-native-key="settings-leave-402">
										{ui.text("settings-leave-403", "Remind the approver after")}
									</label>
									<span
										className={ui.className("settings-leave-404", "v4num")}
										data-native-key="settings-leave-404"
									>
										<input
											className={ui.className("settings-leave-405", "inp")}
											type={"number"}
											data-k={"leave.esc"}
											data-num={"1"}
											min={"1"}
											max={"10"}
											data-native-key="settings-leave-405"
											value={ui.value("settings-leave-405", "2")}
											onChange={(event) => ui.change("settings-leave-405", event.target.value, event)}
										/>
										<small data-native-key="settings-leave-406">
											{ui.text("settings-leave-407", "days without a decision")}
										</small>
									</span>
								</div>
								<div
									className={ui.className("settings-leave-408", "v4tg")}
									data-native-key="settings-leave-408"
								>
									<div data-native-key="settings-leave-409">
										<b data-native-key="settings-leave-410">
											{ui.text("settings-leave-411", "Approve one-day Work From Home automatically")}
										</b>
										<small data-native-key="settings-leave-412">
											{ui.text("settings-leave-413", "The manager is told; no approval needed")}
										</small>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-leave-414", "v4sw on")}
										data-k={"leave.wfh"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Approve one-day Work From Home automatically"}
										data-native-key="settings-leave-414"
										onClick={(event) => ui.activate("settings-leave-414", event)}
									></button>
								</div>
							</div>
							<div
								className={ui.className("settings-leave-415", "panel v4p")}
								data-native-key="settings-leave-415"
							>
								<h3
									data-native-key="settings-leave-416"
									onClick={(event) => ui.fold("settings-leave-416", event)}
								>
									{ui.text("settings-leave-417", "Appeals")}
								</h3>
								<div
									className={ui.className("settings-leave-418", "note")}
									style={{ margin: "-4px 0 12px" }}
									data-native-key="settings-leave-418"
								>
									{ui.text(
										"settings-leave-419",
										"A rejected leave can be appealed and re-approved — tab 18 · Leave appeals.",
									)}
								</div>
								<div
									className={ui.className("settings-leave-420", "v4tg")}
									data-native-key="settings-leave-420"
								>
									<div data-native-key="settings-leave-421">
										<b data-native-key="settings-leave-422">
											{ui.text("settings-leave-423", "Allow appeals against a rejected leave")}
										</b>
										<small data-native-key="settings-leave-424">
											{ui.text("settings-leave-425", "The approver, their manager or an admin decides")}
										</small>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-leave-426", "v4sw on")}
										data-k={"leave.appeal"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Allow appeals against a rejected leave"}
										data-native-key="settings-leave-426"
										onClick={(event) => ui.activate("settings-leave-426", event)}
									></button>
								</div>
								<div
									className={ui.className("settings-leave-427", "fl")}
									data-native-key="settings-leave-427"
								>
									<label data-native-key="settings-leave-428">
										{ui.text("settings-leave-429", "Appeal within")}
									</label>
									<span
										className={ui.className("settings-leave-430", "v4num")}
										data-native-key="settings-leave-430"
									>
										<input
											className={ui.className("settings-leave-431", "inp")}
											type={"number"}
											data-k={"leave.adays"}
											data-num={"1"}
											min={"1"}
											max={"30"}
											data-native-key="settings-leave-431"
											value={ui.value("settings-leave-431", "7")}
											onChange={(event) => ui.change("settings-leave-431", event.target.value, event)}
										/>
										<small data-native-key="settings-leave-432">
											{ui.text("settings-leave-433", "days of the rejection")}
										</small>
									</span>
								</div>
								<div
									className={ui.className("settings-leave-434", "fl")}
									data-native-key="settings-leave-434"
								>
									<label data-native-key="settings-leave-435">
										{ui.text("settings-leave-436", "Appeals per leave")}
									</label>
									<span
										className={ui.className("settings-leave-437", "v4num")}
										data-native-key="settings-leave-437"
									>
										<input
											className={ui.className("settings-leave-438", "inp")}
											type={"number"}
											data-k={"leave.atimes"}
											data-num={"1"}
											min={"1"}
											max={"3"}
											data-native-key="settings-leave-438"
											value={ui.value("settings-leave-438", "1")}
											onChange={(event) => ui.change("settings-leave-438", event.target.value, event)}
										/>
										<small data-native-key="settings-leave-439">
											{ui.text("settings-leave-440", "times")}
										</small>
									</span>
								</div>
							</div>
						</div>
						<div
							className={ui.className("settings-leave-441", "panel v4p")}
							data-native-key="settings-leave-441"
						>
							<h3
								data-native-key="settings-leave-442"
								onClick={(event) => ui.fold("settings-leave-442", event)}
							>
								{ui.text("settings-leave-443", "Holidays · 2027")}
							</h3>
							<div
								className={ui.className("settings-leave-444", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-leave-444"
							>
								{ui.text(
									"settings-leave-445",
									"Holidays don’t count as leave days and nobody is marked absent.",
								)}
							</div>
							<div className={ui.className("settings-leave-446", "tw")} data-native-key="settings-leave-446">
								<table
									className={ui.className("settings-leave-447", "at")}
									data-native-key="settings-leave-447"
								>
									<tbody data-native-key="settings-leave-448">
										{ui.rows(
											"settings-leave-448",
											<>
												<tr
													data-native-key="settings-leave-449"
													onClick={(event) => ui.activate("settings-leave-449", event)}
												>
													<th
														data-native-key="settings-leave-450"
														onClick={(event) => ui.activate("settings-leave-450", event)}
													>
														{ui.text("settings-leave-451", "Date")}
													</th>
													<th
														data-native-key="settings-leave-452"
														onClick={(event) => ui.activate("settings-leave-452", event)}
													>
														{ui.text("settings-leave-453", "Holiday")}
													</th>
													<th
														data-native-key="settings-leave-454"
														onClick={(event) => ui.activate("settings-leave-454", event)}
													>
														{ui.text("settings-leave-455", "Applies to")}
													</th>
													<th
														data-native-key="settings-leave-456"
														onClick={(event) => ui.activate("settings-leave-456", event)}
													></th>
												</tr>
												{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
											</>,
										)}
									</tbody>
								</table>
							</div>
							<button
								className={ui.className("settings-leave-547", "btn sm")}
								id={"v4hnew"}
								style={{ marginTop: "10px" }}
								type={"button"}
								data-native-key="settings-leave-547"
								onClick={(event) => ui.activate("settings-leave-547", event)}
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
									data-native-key="settings-leave-548"
								>
									<path d={"M12 5v14M5 12h14"} data-native-key="settings-leave-549"></path>
								</svg>
								{ui.text("settings-leave-550", "Add a holiday")}
							</button>
						</div>
						<div
							className={ui.className("settings-leave-551", "panel v4p")}
							data-native-key="settings-leave-551"
						>
							<h3
								data-native-key="settings-leave-552"
								onClick={(event) => ui.fold("settings-leave-552", event)}
							>
								{ui.text("settings-leave-553", "Change history")}
							</h3>
							<div
								className={ui.className("settings-leave-554", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-leave-554"
							>
								{ui.text("settings-leave-555", "Every change here is also written to System Activity.")}
							</div>
							<div
								className={ui.className("settings-leave-556", "hist")}
								data-native-key="settings-leave-556"
							>
								<div
									className={ui.className("settings-leave-557", "hi")}
									data-native-key="settings-leave-557"
								>
									<span
										className={ui.className("settings-leave-558", "bi")}
										style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
										data-native-key="settings-leave-558"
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
											data-native-key="settings-leave-559"
										>
											<path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-leave-560"></path>
										</svg>
									</span>
									<div data-native-key="settings-leave-561">
										<b data-native-key="settings-leave-562">
											{ui.text("settings-leave-563", "Naveen Kumar S")}
										</b>
										{ui.text("settings-leave-564", " · Appeal window: 5 → 7 days")}
										<small data-native-key="settings-leave-565">
											{ui.text("settings-leave-566", "20 Nov 2026, 11:40 am")}
										</small>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div
						className={ui.className("settings-leave-567", "v4bar")}
						id={"v4bar"}
						data-native-key="settings-leave-567"
					>
						<span data-native-key="settings-leave-568">
							{ui.text("settings-leave-569", "All changes saved")}
						</span>
						<span
							className={ui.className("settings-leave-570", "err")}
							id={"v4err"}
							data-native-key="settings-leave-570"
						></span>
						<span style={{ flex: "1" }} data-native-key="settings-leave-571"></span>
						<button
							className={ui.className("settings-leave-572", "btn sm")}
							id={"v4disc"}
							disabled={ui.disabled("settings-leave-572", true)}
							type={"button"}
							data-native-key="settings-leave-572"
							onClick={(event) => ui.activate("settings-leave-572", event)}
						>
							{ui.text("settings-leave-573", "Discard")}
						</button>
						<button
							className={ui.className("settings-leave-574", "btn pri sm")}
							id={"v4save"}
							disabled={ui.disabled("settings-leave-574", true)}
							type={"button"}
							data-native-key="settings-leave-574"
							onClick={(event) => ui.activate("settings-leave-574", event)}
						>
							{ui.text("settings-leave-575", "Save changes")}
						</button>
					</div>
				</div>
	);
	return (
		<div className="native-document native-shared" data-native-screen="settings-leave">
			<aside className={ui.className("settings-leave-1", "side")} data-native-key="settings-leave-1">
				{ui.text("settings-leave-2", "\n  ")}
				<div className={ui.className("settings-leave-3", "brand")} data-native-key="settings-leave-3">
					<img
						className={ui.className("settings-leave-4", "v11lock")}
						alt={"Clear Energy · Grid"}
						src={"/assets/89cf749235ef1a9bbc.png"}
						data-native-key="settings-leave-4"
					/>
				</div>
				{ui.text("settings-leave-5", "\n  ")}
				<nav
					className={ui.className("settings-leave-6", "nav")}
					id={"nav"}
					aria-label={"Grid menu"}
					data-native-key="settings-leave-6"
				>
					<a
						href={"#"}
						data-v4={"today"}
						data-r={"today"}
						title={"Opens the Today tab"}
						data-native-key="settings-leave-7"
						onClick={(event) => ui.activate("settings-leave-7", event)}
					>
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
							data-native-key="settings-leave-8"
						>
							<circle cx={"12"} cy={"12"} r={"10"} data-native-key="settings-leave-9"></circle>
							<path d={"M12 6v6l4 2"} data-native-key="settings-leave-10"></path>
						</svg>
						{ui.text("settings-leave-11", "Today")}
						<span className={ui.className("settings-leave-12", "nw")} data-native-key="settings-leave-12">
							{ui.text("settings-leave-13", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"dashboard"}
						data-r={"dash"}
						title={"Opens the Dashboard tab"}
						data-native-key="settings-leave-14"
						onClick={(event) => ui.activate("settings-leave-14", event)}
					>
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
							data-native-key="settings-leave-15"
						>
							{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
						</svg>
						{ui.text("settings-leave-20", "Dashboard")}
						<span className={ui.className("settings-leave-21", "nw")} data-native-key="settings-leave-21">
							{ui.text("settings-leave-22", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"task-filters"}
						data-r={"tasks"}
						title={"Opens the Tasks tab"}
						data-native-key="settings-leave-23"
						onClick={(event) => ui.activate("settings-leave-23", event)}
					>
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
							data-native-key="settings-leave-24"
						>
							<rect
								x={"3"}
								y={"3"}
								width={"18"}
								height={"18"}
								rx={"2"}
								data-native-key="settings-leave-25"
							></rect>
							<path d={"M9 11l2 2 4-4"} data-native-key="settings-leave-26"></path>
						</svg>
						{ui.text("settings-leave-27", "Tasks")}
						<span
							className={ui.className("settings-leave-28", "cnt")}
							data-v6cnt={"task-filters"}
							data-native-key="settings-leave-28"
							onClick={(event) => ui.activate("settings-leave-28", event)}
						>
							{ui.text("settings-leave-29", "50")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leads"}
						data-r={""}
						title={"Opens the Leads tab"}
						data-native-key="settings-leave-30"
						onClick={(event) => ui.activate("settings-leave-30", event)}
					>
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
							data-native-key="settings-leave-31"
						>
							<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="settings-leave-32"></path>
						</svg>
						{ui.text("settings-leave-33", "Leads")}
						<span
							className={ui.className("settings-leave-34", "cnt")}
							data-v6cnt={"leads"}
							data-native-key="settings-leave-34"
							onClick={(event) => ui.activate("settings-leave-34", event)}
						>
							{ui.text("settings-leave-35", "26")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"vendors"}
						data-r={""}
						title={"Opens the Vendors tab"}
						data-native-key="settings-leave-36"
						onClick={(event) => ui.activate("settings-leave-36", event)}
					>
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
							data-native-key="settings-leave-37"
						>
							<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="settings-leave-38"></path>
							<circle cx={"7"} cy={"17"} r={"2"} data-native-key="settings-leave-39"></circle>
							<circle cx={"17"} cy={"17"} r={"2"} data-native-key="settings-leave-40"></circle>
						</svg>
						{ui.text("settings-leave-41", "Vendors")}
						<span
							className={ui.className("settings-leave-42", "cnt")}
							data-v6cnt={"vendors"}
							data-native-key="settings-leave-42"
							onClick={(event) => ui.activate("settings-leave-42", event)}
						>
							{ui.text("settings-leave-43", "8")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"inventory"}
						data-r={""}
						title={"Opens the Inventory tab"}
						data-native-key="settings-leave-44"
						onClick={(event) => ui.activate("settings-leave-44", event)}
					>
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
							data-native-key="settings-leave-45"
						>
							<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="settings-leave-46"></path>
							<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="settings-leave-47"></path>
						</svg>
						{ui.text("settings-leave-48", "Inventory")}
						<span className={ui.className("settings-leave-49", "nw")} data-native-key="settings-leave-49">
							{ui.text("settings-leave-50", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"people"}
						data-r={"people"}
						title={"Opens the People tab"}
						data-native-key="settings-leave-51"
						onClick={(event) => ui.activate("settings-leave-51", event)}
					>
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
							data-native-key="settings-leave-52"
						>
							<circle cx={"9"} cy={"7"} r={"4"} data-native-key="settings-leave-53"></circle>
							<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="settings-leave-54"></path>
						</svg>
						{ui.text("settings-leave-55", "People")}
						<span className={ui.className("settings-leave-56", "nw")} data-native-key="settings-leave-56">
							{ui.text("settings-leave-57", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leave-appeals"}
						data-r={"leave"}
						title={"Opens the Leave tab"}
						data-native-key="settings-leave-58"
						onClick={(event) => ui.activate("settings-leave-58", event)}
					>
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
							data-native-key="settings-leave-59"
						>
							<rect
								x={"3"}
								y={"5"}
								width={"18"}
								height={"16"}
								rx={"2"}
								data-native-key="settings-leave-60"
							></rect>
							<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="settings-leave-61"></path>
						</svg>
						{ui.text("settings-leave-62", "Leave")}
						<span className={ui.className("settings-leave-63", "nw")} data-native-key="settings-leave-63">
							{ui.text("settings-leave-64", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"field-activity"}
						data-r={""}
						title={"Opens the Field Activity tab"}
						data-native-key="settings-leave-65"
						onClick={(event) => ui.activate("settings-leave-65", event)}
					>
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
							data-native-key="settings-leave-66"
						>
							<circle cx={"12"} cy={"10"} r={"3"} data-native-key="settings-leave-67"></circle>
							<path
								d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
								data-native-key="settings-leave-68"
							></path>
						</svg>
						{ui.text("settings-leave-69", "Field Activity")}
					</a>
					<a
						href={"#"}
						data-v4={"announcements"}
						data-r={"ann"}
						title={"Opens the Announcements tab"}
						data-native-key="settings-leave-70"
						onClick={(event) => ui.activate("settings-leave-70", event)}
					>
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
							data-native-key="settings-leave-71"
						>
							<path
								d={
									"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
								}
								data-native-key="settings-leave-72"
							></path>
						</svg>
						{ui.text("settings-leave-73", "Announcements")}
						<span className={ui.className("settings-leave-74", "nw")} data-native-key="settings-leave-74">
							{ui.text("settings-leave-75", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reports"}
						data-r={""}
						title={"Opens the Reports tab"}
						data-native-key="settings-leave-76"
						onClick={(event) => ui.activate("settings-leave-76", event)}
					>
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
							data-native-key="settings-leave-77"
						>
							<path d={"M3 3v18h18"} data-native-key="settings-leave-78"></path>
							<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="settings-leave-79"></rect>
							<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="settings-leave-80"></rect>
							<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="settings-leave-81"></rect>
						</svg>
						{ui.text("settings-leave-82", "Reports")}
					</a>
					<h6 data-native-key="settings-leave-83">{ui.text("settings-leave-84", "Admin")}</h6>
					<a
						href={"#"}
						data-v4={"priority"}
						data-r={""}
						title={"Opens the Priority parameters tab"}
						data-native-key="settings-leave-85"
						onClick={(event) => ui.activate("settings-leave-85", event)}
					>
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
							data-native-key="settings-leave-86"
						>
							<path
								d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
								data-native-key="settings-leave-87"
							></path>
						</svg>
						{ui.text("settings-leave-88", "Priority parameters")}
					</a>
					<a
						href={"#"}
						data-v4={"masters"}
						data-r={""}
						title={"Opens the Masters tab"}
						data-native-key="settings-leave-89"
						onClick={(event) => ui.activate("settings-leave-89", event)}
					>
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
							data-native-key="settings-leave-90"
						>
							<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="settings-leave-91"></ellipse>
							<path
								d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
								data-native-key="settings-leave-92"
							></path>
						</svg>
						{ui.text("settings-leave-93", "Masters")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:roles"}
						data-r={"settings"}
						title={"Opens the Users & permissions tab"}
						data-native-key="settings-leave-94"
						onClick={(event) => ui.activate("settings-leave-94", event)}
					>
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
							data-native-key="settings-leave-95"
						>
							<path
								d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
								data-native-key="settings-leave-96"
							></path>
							<path d={"M9 12l2 2 4-4"} data-native-key="settings-leave-97"></path>
						</svg>
						{ui.text("settings-leave-98", "Users & permissions")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:offices"}
						data-r={"settings"}
						title={"Opens the Offices tab"}
						data-native-key="settings-leave-99"
						onClick={(event) => ui.activate("settings-leave-99", event)}
					>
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
							data-native-key="settings-leave-100"
						>
							<path
								d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
								data-native-key="settings-leave-101"
							></path>
						</svg>
						{ui.text("settings-leave-102", "Offices")}
					</a>
					<a
						href={"#"}
						data-v4={"system-activity"}
						data-r={""}
						title={"Opens the System activity tab"}
						data-native-key="settings-leave-103"
						onClick={(event) => ui.activate("settings-leave-103", event)}
					>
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
							data-native-key="settings-leave-104"
						>
							<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="settings-leave-105"></path>
						</svg>
						{ui.text("settings-leave-106", "System activity")}
						<span className={ui.className("settings-leave-107", "nw")} data-native-key="settings-leave-107">
							{ui.text("settings-leave-108", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:timings"}
						data-r={"settings"}
						title={"Opens the Reporting timings tab"}
						data-native-key="settings-leave-109"
						onClick={(event) => ui.activate("settings-leave-109", event)}
					>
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
							data-native-key="settings-leave-110"
						>
							<circle cx={"12"} cy={"13"} r={"8"} data-native-key="settings-leave-111"></circle>
							<path d={"M12 9v4l2 2M10 2h4"} data-native-key="settings-leave-112"></path>
						</svg>
						{ui.text("settings-leave-113", "Reporting timings")}
						<span className={ui.className("settings-leave-114", "nw")} data-native-key="settings-leave-114">
							{ui.text("settings-leave-115", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:general"}
						data-r={"settings"}
						className={ui.className("settings-leave-116", "on")}
						aria-current={"page"}
						title={"Opens the Settings tab"}
						data-native-key="settings-leave-116"
						onClick={(event) => ui.activate("settings-leave-116", event)}
					>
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
							data-native-key="settings-leave-117"
						>
							<circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-leave-118"></circle>
							<path
								d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
								data-native-key="settings-leave-119"
							></path>
						</svg>
						{ui.text("settings-leave-120", "Settings")}
					</a>
					<a
						href={"#"}
						data-v4={"task-filters:trash"}
						data-r={"tasks"}
						title={"Opens the Trash tab"}
						data-native-key="settings-leave-121"
						onClick={(event) => ui.activate("settings-leave-121", event)}
					>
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
							data-native-key="settings-leave-122"
						>
							<path
								d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
								data-native-key="settings-leave-123"
							></path>
						</svg>
						{ui.text("settings-leave-124", "Trash")}
						<span className={ui.className("settings-leave-125", "nw")} data-native-key="settings-leave-125">
							{ui.text("settings-leave-126", "new")}
						</span>
					</a>
				</nav>
				{ui.text("settings-leave-127", "\n  ")}
				<div
					className={ui.className("settings-leave-128", "side-foot")}
					id={"sfoot"}
					role={"button"}
					tabIndex={"0"}
					title={"Account · profile, help, sign out"}
					data-native-key="settings-leave-128"
					onClick={(event) => ui.account(event)}
				>
					<div
						className={ui.className("settings-leave-129", "av")}
						style={{
							background: "#C8183A",
							color: "#fff",
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							fontWeight: "700",
						}}
						data-native-key="settings-leave-129"
					>
						{ui.identity("initials")}
					</div>
					<div data-native-key="settings-leave-131">
						<div
							className={ui.className("settings-leave-132", "ws-name")}
							data-native-key="settings-leave-132"
						>
							{ui.identity("name")}
						</div>
						<div
							className={ui.className("settings-leave-134", "ws-meta")}
							data-native-key="settings-leave-134"
						>
							{ui.identity("meta")}
						</div>
					</div>
				</div>
				{ui.text("settings-leave-136", "\n")}
			</aside>
			{ui.text("settings-leave-137", "\n")}
			<div className={ui.className("settings-leave-138", "main")} data-native-key="settings-leave-138">
				{ui.text("settings-leave-139", "\n  ")}
				<header className={ui.className("settings-leave-140", "top")} data-native-key="settings-leave-140">
					{ui.text("settings-leave-141", "\n    ")}
					<div
						className={ui.className("settings-leave-142", "crumb")}
						id={"crumb"}
						data-native-key="settings-leave-142"
					>
						{ui.text("settings-leave-143", "Workspace › ")}
						<b data-native-key="settings-leave-144">{ui.text("settings-leave-145", "Settings")}</b>
					</div>
					{ui.text("settings-leave-146", "\n    ")}
					<div
						className={ui.className("settings-leave-147", "gsearch")}
						role={"button"}
						tabIndex={"0"}
						title={"Search · ⌘K"}
						data-native-key="settings-leave-147"
						onClick={(event) => ui.activate("settings-leave-147", event)}
					>
						<svg
							width={"14"}
							height={"14"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"currentColor"}
							strokeWidth={"2"}
							data-native-key="settings-leave-148"
						>
							<circle cx={"11"} cy={"11"} r={"7"} data-native-key="settings-leave-149"></circle>
							<path d={"m20 20-3.5-3.5"} data-native-key="settings-leave-150"></path>
						</svg>
						{ui.text("settings-leave-151", "Search tasks, leads, people…")}
					</div>
					{ui.text("settings-leave-152", "\n    ")}
					{ui.text("settings-leave-153", "\n    ")}
					<div
						className={ui.className("settings-leave-154", "me")}
						id={"me"}
						role={"button"}
						tabIndex={"0"}
						title={"Account · profile, help, sign out"}
						data-native-key="settings-leave-154"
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
							data-native-key="settings-leave-155"
						>
							<path
								d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
								data-native-key="settings-leave-156"
							></path>
						</svg>
						<span
							className={ui.className("settings-leave-157", "avt")}
							title={"Rajender Reddy"}
							style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
							data-native-key="settings-leave-157"
						>
							{ui.identity("initials")}
						</span>
						<div data-native-key="settings-leave-159">
							<b data-native-key="settings-leave-160">{ui.identity("name")}</b>
							<small data-native-key="settings-leave-162">{ui.identity("role")}</small>
						</div>
					</div>
					{ui.text("settings-leave-164", "\n  ")}
				</header>
				{ui.text("settings-leave-165", "\n  ")}
				<div
					className={ui.className("settings-leave-166", "wrap")}
					id={"view"}
					data-native-key="settings-leave-166"
				>
					<div className={ui.className("settings-leave-167", "hd")} data-native-key="settings-leave-167">
						<div data-native-key="settings-leave-168">
							<h1 data-native-key="settings-leave-169">
								{ui.heading("settings-leave-170", "Set")}
								<em data-native-key="settings-leave-171">{ui.text("settings-leave-172", "tings.")}</em>
							</h1>
							<div className={ui.className("settings-leave-173", "sub")} data-native-key="settings-leave-173">
								{ui.text(
									"settings-leave-174",
									"Company-wide settings for Grid. Changes are recorded in System Activity.",
								)}
							</div>
						</div>
					</div>
					<nav className={ui.className("settings-leave-175", "snav")} data-native-key="settings-leave-175">
						<a
							data-st={"general"}
							data-native-key="settings-leave-176"
							onClick={(event) => ui.activate("settings-leave-176", event)}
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
								data-native-key="settings-leave-177"
							>
								<circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-leave-178"></circle>
								<path
									d={
										"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
									}
									data-native-key="settings-leave-179"
								></path>
							</svg>
							{ui.text("settings-leave-180", "General")}
						</a>
						<a
							data-st={"roles"}
							data-native-key="settings-leave-181"
							onClick={(event) => ui.activate("settings-leave-181", event)}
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
								data-native-key="settings-leave-182"
							>
								<path
									d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
									data-native-key="settings-leave-183"
								></path>
							</svg>
							{ui.text("settings-leave-184", "Roles & permissions")}
						</a>
						<a
							data-st={"timings"}
							data-native-key="settings-leave-185"
							onClick={(event) => ui.activate("settings-leave-185", event)}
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
								data-native-key="settings-leave-186"
							>
								<circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-leave-187"></circle>
								<path d={"M12 7v5l3 2"} data-native-key="settings-leave-188"></path>
							</svg>
							{ui.text("settings-leave-189", "Reporting timings")}
						</a>
						<a
							data-st={"leave"}
							className={ui.className("settings-leave-190", "on")}
							data-native-key="settings-leave-190"
							onClick={(event) => ui.activate("settings-leave-190", event)}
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
								data-native-key="settings-leave-191"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="settings-leave-192"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-leave-193"></path>
							</svg>
							{ui.text("settings-leave-194", "Leave policy")}
						</a>
						<a
							data-st={"notif"}
							data-native-key="settings-leave-195"
							onClick={(event) => ui.activate("settings-leave-195", event)}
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
								data-native-key="settings-leave-196"
							>
								<path
									d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
									data-native-key="settings-leave-197"
								></path>
							</svg>
							{ui.text("settings-leave-198", "Notifications")}
						</a>
						<a
							data-st={"channels"}
							data-native-key="settings-leave-199"
							onClick={(event) => ui.activate("settings-leave-199", event)}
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
								data-native-key="settings-leave-200"
							>
								<path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-leave-201"></path>
								<path
									d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
									data-native-key="settings-leave-202"
								></path>
							</svg>
							{ui.text("settings-leave-203", "Email & WhatsApp")}
						</a>
						<a
							data-st={"offices"}
							data-native-key="settings-leave-204"
							onClick={(event) => ui.activate("settings-leave-204", event)}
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
								data-native-key="settings-leave-205"
							>
								<rect
									x={"5"}
									y={"3"}
									width={"14"}
									height={"18"}
									rx={"1"}
									data-native-key="settings-leave-206"
								></rect>
								<path
									d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
									data-native-key="settings-leave-207"
								></path>
							</svg>
							{ui.text("settings-leave-208", "Offices")}
						</a>
					</nav>
					<div
						data-v4set={"leave"}
						data-native-key="settings-leave-209"
						onClick={(event) => ui.activate("settings-leave-209", event)}
					>
						<div
							className={ui.className("settings-leave-210", "panel v4p")}
							data-native-key="settings-leave-210"
						>
							<h3
								data-native-key="settings-leave-211"
								onClick={(event) => ui.fold("settings-leave-211", event)}
							>
								{ui.text("settings-leave-212", "Leave types")}
							</h3>
							<div
								className={ui.className("settings-leave-213", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-leave-213"
							>
								{ui.text(
									"settings-leave-214",
									"Balances on the Leave page use these numbers from the next leave year. Sick leave needs a doctor’s note after the days set here.",
								)}
							</div>
							<div className={ui.className("settings-leave-215", "tw")} data-native-key="settings-leave-215">
								<table
									className={ui.className("settings-leave-216", "at")}
									data-native-key="settings-leave-216"
								>
									<tbody data-native-key="settings-leave-217">
										{ui.rows(
											"settings-leave-217",
											<>
												<tr
													data-native-key="settings-leave-218"
													onClick={(event) => ui.activate("settings-leave-218", event)}
												>
													{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
												</tr>
												{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
											</>,
										)}
									</tbody>
								</table>
							</div>
						</div>
						<div
							className={ui.className("settings-leave-379", "v4cols")}
							data-native-key="settings-leave-379"
						>
							<div
								className={ui.className("settings-leave-380", "panel v4p")}
								data-native-key="settings-leave-380"
							>
								<h3
									data-native-key="settings-leave-381"
									onClick={(event) => ui.fold("settings-leave-381", event)}
								>
									{ui.text("settings-leave-382", "Approvals")}
								</h3>
								<div
									className={ui.className("settings-leave-383", "fl")}
									data-native-key="settings-leave-383"
								>
									<label data-native-key="settings-leave-384">
										{ui.text("settings-leave-385", "Leave year")}
									</label>
									<select
										className={ui.className("settings-leave-386", "sel")}
										data-k={"leave.year"}
										data-native-key="settings-leave-386"
										value={ui.value("settings-leave-386", "January – December")}
										onChange={(event) => ui.change("settings-leave-386", event.target.value, event)}
									>
										<option data-native-key="settings-leave-387">
											{ui.text("settings-leave-388", "January – December")}
										</option>
										<option data-native-key="settings-leave-389">
											{ui.text("settings-leave-390", "April – March")}
										</option>
									</select>
								</div>
								<div
									className={ui.className("settings-leave-391", "fl")}
									data-native-key="settings-leave-391"
								>
									<label data-native-key="settings-leave-392">
										{ui.text("settings-leave-393", "Who approves")}
									</label>
									<select
										className={ui.className("settings-leave-394", "sel")}
										data-k={"leave.appr"}
										data-native-key="settings-leave-394"
										value={ui.value("settings-leave-394", "Reporting manager")}
										onChange={(event) => ui.change("settings-leave-394", event.target.value, event)}
									>
										<option data-native-key="settings-leave-395">
											{ui.text("settings-leave-396", "Reporting manager")}
										</option>
										<option data-native-key="settings-leave-397">
											{ui.text("settings-leave-398", "Reporting manager, then an admin")}
										</option>
										<option data-native-key="settings-leave-399">
											{ui.text("settings-leave-400", "Any admin")}
										</option>
									</select>
								</div>
								<div
									className={ui.className("settings-leave-401", "fl")}
									data-native-key="settings-leave-401"
								>
									<label data-native-key="settings-leave-402">
										{ui.text("settings-leave-403", "Remind the approver after")}
									</label>
									<span
										className={ui.className("settings-leave-404", "v4num")}
										data-native-key="settings-leave-404"
									>
										<input
											className={ui.className("settings-leave-405", "inp")}
											type={"number"}
											data-k={"leave.esc"}
											data-num={"1"}
											min={"1"}
											max={"10"}
											data-native-key="settings-leave-405"
											value={ui.value("settings-leave-405", "2")}
											onChange={(event) => ui.change("settings-leave-405", event.target.value, event)}
										/>
										<small data-native-key="settings-leave-406">
											{ui.text("settings-leave-407", "days without a decision")}
										</small>
									</span>
								</div>
								<div
									className={ui.className("settings-leave-408", "v4tg")}
									data-native-key="settings-leave-408"
								>
									<div data-native-key="settings-leave-409">
										<b data-native-key="settings-leave-410">
											{ui.text("settings-leave-411", "Approve one-day Work From Home automatically")}
										</b>
										<small data-native-key="settings-leave-412">
											{ui.text("settings-leave-413", "The manager is told; no approval needed")}
										</small>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-leave-414", "v4sw on")}
										data-k={"leave.wfh"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Approve one-day Work From Home automatically"}
										data-native-key="settings-leave-414"
										onClick={(event) => ui.activate("settings-leave-414", event)}
									></button>
								</div>
							</div>
							<div
								className={ui.className("settings-leave-415", "panel v4p")}
								data-native-key="settings-leave-415"
							>
								<h3
									data-native-key="settings-leave-416"
									onClick={(event) => ui.fold("settings-leave-416", event)}
								>
									{ui.text("settings-leave-417", "Appeals")}
								</h3>
								<div
									className={ui.className("settings-leave-418", "note")}
									style={{ margin: "-4px 0 12px" }}
									data-native-key="settings-leave-418"
								>
									{ui.text(
										"settings-leave-419",
										"A rejected leave can be appealed and re-approved — tab 18 · Leave appeals.",
									)}
								</div>
								<div
									className={ui.className("settings-leave-420", "v4tg")}
									data-native-key="settings-leave-420"
								>
									<div data-native-key="settings-leave-421">
										<b data-native-key="settings-leave-422">
											{ui.text("settings-leave-423", "Allow appeals against a rejected leave")}
										</b>
										<small data-native-key="settings-leave-424">
											{ui.text("settings-leave-425", "The approver, their manager or an admin decides")}
										</small>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-leave-426", "v4sw on")}
										data-k={"leave.appeal"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Allow appeals against a rejected leave"}
										data-native-key="settings-leave-426"
										onClick={(event) => ui.activate("settings-leave-426", event)}
									></button>
								</div>
								<div
									className={ui.className("settings-leave-427", "fl")}
									data-native-key="settings-leave-427"
								>
									<label data-native-key="settings-leave-428">
										{ui.text("settings-leave-429", "Appeal within")}
									</label>
									<span
										className={ui.className("settings-leave-430", "v4num")}
										data-native-key="settings-leave-430"
									>
										<input
											className={ui.className("settings-leave-431", "inp")}
											type={"number"}
											data-k={"leave.adays"}
											data-num={"1"}
											min={"1"}
											max={"30"}
											data-native-key="settings-leave-431"
											value={ui.value("settings-leave-431", "7")}
											onChange={(event) => ui.change("settings-leave-431", event.target.value, event)}
										/>
										<small data-native-key="settings-leave-432">
											{ui.text("settings-leave-433", "days of the rejection")}
										</small>
									</span>
								</div>
								<div
									className={ui.className("settings-leave-434", "fl")}
									data-native-key="settings-leave-434"
								>
									<label data-native-key="settings-leave-435">
										{ui.text("settings-leave-436", "Appeals per leave")}
									</label>
									<span
										className={ui.className("settings-leave-437", "v4num")}
										data-native-key="settings-leave-437"
									>
										<input
											className={ui.className("settings-leave-438", "inp")}
											type={"number"}
											data-k={"leave.atimes"}
											data-num={"1"}
											min={"1"}
											max={"3"}
											data-native-key="settings-leave-438"
											value={ui.value("settings-leave-438", "1")}
											onChange={(event) => ui.change("settings-leave-438", event.target.value, event)}
										/>
										<small data-native-key="settings-leave-439">
											{ui.text("settings-leave-440", "times")}
										</small>
									</span>
								</div>
							</div>
						</div>
						<div
							className={ui.className("settings-leave-441", "panel v4p")}
							data-native-key="settings-leave-441"
						>
							<h3
								data-native-key="settings-leave-442"
								onClick={(event) => ui.fold("settings-leave-442", event)}
							>
								{ui.text("settings-leave-443", "Holidays · 2027")}
							</h3>
							<div
								className={ui.className("settings-leave-444", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-leave-444"
							>
								{ui.text(
									"settings-leave-445",
									"Holidays don’t count as leave days and nobody is marked absent.",
								)}
							</div>
							<div className={ui.className("settings-leave-446", "tw")} data-native-key="settings-leave-446">
								<table
									className={ui.className("settings-leave-447", "at")}
									data-native-key="settings-leave-447"
								>
									<tbody data-native-key="settings-leave-448">
										{ui.rows(
											"settings-leave-448",
											<>
												<tr
													data-native-key="settings-leave-449"
													onClick={(event) => ui.activate("settings-leave-449", event)}
												>
													<th
														data-native-key="settings-leave-450"
														onClick={(event) => ui.activate("settings-leave-450", event)}
													>
														{ui.text("settings-leave-451", "Date")}
													</th>
													<th
														data-native-key="settings-leave-452"
														onClick={(event) => ui.activate("settings-leave-452", event)}
													>
														{ui.text("settings-leave-453", "Holiday")}
													</th>
													<th
														data-native-key="settings-leave-454"
														onClick={(event) => ui.activate("settings-leave-454", event)}
													>
														{ui.text("settings-leave-455", "Applies to")}
													</th>
													<th
														data-native-key="settings-leave-456"
														onClick={(event) => ui.activate("settings-leave-456", event)}
													></th>
												</tr>
												{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
											</>,
										)}
									</tbody>
								</table>
							</div>
							<button
								className={ui.className("settings-leave-547", "btn sm")}
								id={"v4hnew"}
								style={{ marginTop: "10px" }}
								type={"button"}
								data-native-key="settings-leave-547"
								onClick={(event) => ui.activate("settings-leave-547", event)}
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
									data-native-key="settings-leave-548"
								>
									<path d={"M12 5v14M5 12h14"} data-native-key="settings-leave-549"></path>
								</svg>
								{ui.text("settings-leave-550", "Add a holiday")}
							</button>
						</div>
						<div
							className={ui.className("settings-leave-551", "panel v4p")}
							data-native-key="settings-leave-551"
						>
							<h3
								data-native-key="settings-leave-552"
								onClick={(event) => ui.fold("settings-leave-552", event)}
							>
								{ui.text("settings-leave-553", "Change history")}
							</h3>
							<div
								className={ui.className("settings-leave-554", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-leave-554"
							>
								{ui.text("settings-leave-555", "Every change here is also written to System Activity.")}
							</div>
							<div
								className={ui.className("settings-leave-556", "hist")}
								data-native-key="settings-leave-556"
							>
								<div
									className={ui.className("settings-leave-557", "hi")}
									data-native-key="settings-leave-557"
								>
									<span
										className={ui.className("settings-leave-558", "bi")}
										style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
										data-native-key="settings-leave-558"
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
											data-native-key="settings-leave-559"
										>
											<path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-leave-560"></path>
										</svg>
									</span>
									<div data-native-key="settings-leave-561">
										<b data-native-key="settings-leave-562">
											{ui.text("settings-leave-563", "Naveen Kumar S")}
										</b>
										{ui.text("settings-leave-564", " · Appeal window: 5 → 7 days")}
										<small data-native-key="settings-leave-565">
											{ui.text("settings-leave-566", "20 Nov 2026, 11:40 am")}
										</small>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div
						className={ui.className("settings-leave-567", "v4bar")}
						id={"v4bar"}
						data-native-key="settings-leave-567"
					>
						<span data-native-key="settings-leave-568">
							{ui.text("settings-leave-569", "All changes saved")}
						</span>
						<span
							className={ui.className("settings-leave-570", "err")}
							id={"v4err"}
							data-native-key="settings-leave-570"
						></span>
						<span style={{ flex: "1" }} data-native-key="settings-leave-571"></span>
						<button
							className={ui.className("settings-leave-572", "btn sm")}
							id={"v4disc"}
							disabled={ui.disabled("settings-leave-572", true)}
							type={"button"}
							data-native-key="settings-leave-572"
							onClick={(event) => ui.activate("settings-leave-572", event)}
						>
							{ui.text("settings-leave-573", "Discard")}
						</button>
						<button
							className={ui.className("settings-leave-574", "btn pri sm")}
							id={"v4save"}
							disabled={ui.disabled("settings-leave-574", true)}
							type={"button"}
							data-native-key="settings-leave-574"
							onClick={(event) => ui.activate("settings-leave-574", event)}
						>
							{ui.text("settings-leave-575", "Save changes")}
						</button>
					</div>
				</div>
				{ui.text("settings-leave-576", "\n")}
			</div>
			{ui.text("settings-leave-577", "\n")}
			<div
				className={ui.className("settings-leave-578", "toast")}
				id={"toast"}
				data-native-key="settings-leave-578"
			></div>
			{ui.text("settings-leave-579", "\n\n\n\n")}
		</div>
	);
}
