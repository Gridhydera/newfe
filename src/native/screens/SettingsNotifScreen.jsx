
const __tpl0 = [
(ui, __r) => (<th key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														{ui.text("settings-notif-" + (__r[1] + 1), __r[2])}
													</th>),
(ui, __r) => (<th key={__r[1]}
														style={{ textAlign: "center" }}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														{ui.text("settings-notif-" + (__r[1] + 1), __r[2])}
													</th>)
]
const __rows0 = [
[0,219,"Event"],
[0,221,"Who gets it"],
[1,223,"App"],
[1,225,"Email"],
[1,227,"WhatsApp"]
]
const __tpl1 = [
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("settings-notif-" + __r[1], "v4gh")}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td colSpan={"5"} data-native-key={"settings-notif-" + (__r[1] + 1)}>
															{ui.text("settings-notif-" + (__r[1] + 2), __r[2])}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td data-native-key={"settings-notif-" + (__r[1] + 1)}>
															<b data-native-key={"settings-notif-" + (__r[1] + 2)}>
																{ui.text("settings-notif-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("settings-notif-" + (__r[1] + 4), "note")}
															data-native-key={"settings-notif-" + (__r[1] + 4)}
														>
															{ui.text("settings-notif-" + (__r[1] + 5), __r[3])}
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 6)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 7), "v4ck on")}
																data-k={__r[4]}
																data-sw={"1"}
																aria-label={__r[5]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 7)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 7), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 8)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 9)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 10)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 11), "v4ck on")}
																data-k={__r[6]}
																data-sw={"1"}
																aria-label={__r[7]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 11), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 12)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 13)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 14)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 15), "v4ck")}
																data-k={__r[8]}
																data-sw={"1"}
																aria-label={__r[9]}
																aria-pressed={"false"}
																data-native-key={"settings-notif-" + (__r[1] + 15)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 15), event)}
															></button>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td data-native-key={"settings-notif-" + (__r[1] + 1)}>
															<b data-native-key={"settings-notif-" + (__r[1] + 2)}>
																{ui.text("settings-notif-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("settings-notif-" + (__r[1] + 4), "note")}
															data-native-key={"settings-notif-" + (__r[1] + 4)}
														>
															{ui.text("settings-notif-" + (__r[1] + 5), __r[3])}
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 6)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 7), "v4ck on")}
																data-k={__r[4]}
																data-sw={"1"}
																aria-label={__r[5]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 7)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 7), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 8)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 9)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 10)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 11), "v4ck")}
																data-k={__r[6]}
																data-sw={"1"}
																aria-label={__r[7]}
																aria-pressed={"false"}
																data-native-key={"settings-notif-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 11), event)}
															></button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 12)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 13), "v4ck on")}
																data-k={__r[8]}
																data-sw={"1"}
																aria-label={__r[9]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 13)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 13), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 14)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 15)}></path>
																</svg>
															</button>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td data-native-key={"settings-notif-" + (__r[1] + 1)}>
															<b data-native-key={"settings-notif-" + (__r[1] + 2)}>
																{ui.text("settings-notif-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("settings-notif-" + (__r[1] + 4), "note")}
															data-native-key={"settings-notif-" + (__r[1] + 4)}
														>
															{ui.text("settings-notif-" + (__r[1] + 5), __r[3])}
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 6)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 7), "v4ck on")}
																data-k={__r[4]}
																data-sw={"1"}
																aria-label={__r[5]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 7)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 7), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 8)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 9)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 10)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 11), "v4ck")}
																data-k={__r[6]}
																data-sw={"1"}
																aria-label={__r[7]}
																aria-pressed={"false"}
																data-native-key={"settings-notif-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 11), event)}
															></button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 12)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 13), "v4ck")}
																data-k={__r[8]}
																data-sw={"1"}
																aria-label={__r[9]}
																aria-pressed={"false"}
																data-native-key={"settings-notif-" + (__r[1] + 13)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 13), event)}
															></button>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td data-native-key={"settings-notif-" + (__r[1] + 1)}>
															<b data-native-key={"settings-notif-" + (__r[1] + 2)}>
																{ui.text("settings-notif-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("settings-notif-" + (__r[1] + 4), "note")}
															data-native-key={"settings-notif-" + (__r[1] + 4)}
														>
															{ui.text("settings-notif-" + (__r[1] + 5), __r[3])}
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 6)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 7), "v4ck on")}
																data-k={__r[4]}
																data-sw={"1"}
																aria-label={__r[5]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 7)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 7), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 8)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 9)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 10)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 11), "v4ck on")}
																data-k={__r[6]}
																data-sw={"1"}
																aria-label={__r[7]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 11), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 12)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 13)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 14)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 15), "v4ck on")}
																data-k={__r[8]}
																data-sw={"1"}
																aria-label={__r[9]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 15)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 15), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 16)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 17)}></path>
																</svg>
															</button>
														</td>
													</tr>
												))
]
const __rows1 = [
[0,229,"Tasks"],
[1,232,"Task assigned to you","The assignee","notif.e.t_assign.App","Task assigned to you by App","notif.e.t_assign.Email","Task assigned to you by Email","notif.e.t_assign.WhatsApp","Task assigned to you by WhatsApp"],
[2,248,"Reminder sent by a manager","The person reminded","notif.e.t_remind.App","Reminder sent by a manager by App","notif.e.t_remind.Email","Reminder sent by a manager by Email","notif.e.t_remind.WhatsApp","Reminder sent by a manager by WhatsApp"],
[3,264,"Task due today","The assignee","notif.e.t_due.App","Task due today by App","notif.e.t_due.Email","Task due today by Email","notif.e.t_due.WhatsApp","Task due today by WhatsApp"],
[1,278,"Task overdue","The assignee and their manager","notif.e.t_over.App","Task overdue by App","notif.e.t_over.Email","Task overdue by Email","notif.e.t_over.WhatsApp","Task overdue by WhatsApp"],
[1,294,"@mention in a comment","The person mentioned","notif.e.t_ment.App","@mention in a comment by App","notif.e.t_ment.Email","@mention in a comment by Email","notif.e.t_ment.WhatsApp","@mention in a comment by WhatsApp"],
[0,310,"Leads"],
[1,313,"Lead assigned to you","The sales engineer","notif.e.l_assign.App","Lead assigned to you by App","notif.e.l_assign.Email","Lead assigned to you by Email","notif.e.l_assign.WhatsApp","Lead assigned to you by WhatsApp"],
[2,329,"Follow-up due","The lead owner","notif.e.l_fu.App","Follow-up due by App","notif.e.l_fu.Email","Follow-up due by Email","notif.e.l_fu.WhatsApp","Follow-up due by WhatsApp"],
[3,345,"Lead stage changed","The lead owner’s manager","notif.e.l_stage.App","Lead stage changed by App","notif.e.l_stage.Email","Lead stage changed by Email","notif.e.l_stage.WhatsApp","Lead stage changed by WhatsApp"],
[0,359,"Leave"],
[1,362,"Leave applied","The approver","notif.e.v_apply.App","Leave applied by App","notif.e.v_apply.Email","Leave applied by Email","notif.e.v_apply.WhatsApp","Leave applied by WhatsApp"],
[4,378,"Leave approved or rejected","The member","notif.e.v_dec.App","Leave approved or rejected by App","notif.e.v_dec.Email","Leave approved or rejected by Email","notif.e.v_dec.WhatsApp","Leave approved or rejected by WhatsApp"],
[1,396,"Appeal against a rejected leave","The approver and admins","notif.e.v_app.App","Appeal against a rejected leave by App","notif.e.v_app.Email","Appeal against a rejected leave by Email","notif.e.v_app.WhatsApp","Appeal against a rejected leave by WhatsApp"],
[0,412,"Attendance & field"],
[3,415,"Late check-in","The person’s manager","notif.e.a_late.App","Late check-in by App","notif.e.a_late.Email","Late check-in by Email","notif.e.a_late.WhatsApp","Late check-in by WhatsApp"],
[2,429,"No location for 30 min while on duty","The person’s manager","notif.e.a_sig.App","No location for 30 min while on duty by App","notif.e.a_sig.Email","No location for 30 min while on duty by Email","notif.e.a_sig.WhatsApp","No location for 30 min while on duty by WhatsApp"],
[3,445,"Unplanned stop over 20 min","The person’s manager","notif.e.a_stop.App","Unplanned stop over 20 min by App","notif.e.a_stop.Email","Unplanned stop over 20 min by Email","notif.e.a_stop.WhatsApp","Unplanned stop over 20 min by WhatsApp"],
[0,459,"Announcements"],
[4,462,"New announcement","Everyone in the audience","notif.e.n_new.App","New announcement by App","notif.e.n_new.Email","New announcement by Email","notif.e.n_new.WhatsApp","New announcement by WhatsApp"],
[2,480,"Still unread after 24 h","People who haven’t read it","notif.e.n_unread.App","Still unread after 24 h by App","notif.e.n_unread.Email","Still unread after 24 h by Email","notif.e.n_unread.WhatsApp","Still unread after 24 h by WhatsApp"]
]
const __tpl2 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"settings-notif-" + __r[1]}></rect>)
]
const __rows2 = [
[0,16,"3","3"],
[0,17,"14","3"],
[0,18,"3","14"],
[0,19,"14","14"]
]
const __tpl3 = [
(ui, __r) => (<th key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														{ui.text("settings-notif-" + (__r[1] + 1), __r[2])}
													</th>),
(ui, __r) => (<th key={__r[1]}
														style={{ textAlign: "center" }}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														{ui.text("settings-notif-" + (__r[1] + 1), __r[2])}
													</th>)
]
const __rows3 = [
[0,219,"Event"],
[0,221,"Who gets it"],
[1,223,"App"],
[1,225,"Email"],
[1,227,"WhatsApp"]
]
const __tpl4 = [
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														className={ui.className("settings-notif-" + __r[1], "v4gh")}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td colSpan={"5"} data-native-key={"settings-notif-" + (__r[1] + 1)}>
															{ui.text("settings-notif-" + (__r[1] + 2), __r[2])}
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td data-native-key={"settings-notif-" + (__r[1] + 1)}>
															<b data-native-key={"settings-notif-" + (__r[1] + 2)}>
																{ui.text("settings-notif-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("settings-notif-" + (__r[1] + 4), "note")}
															data-native-key={"settings-notif-" + (__r[1] + 4)}
														>
															{ui.text("settings-notif-" + (__r[1] + 5), __r[3])}
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 6)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 7), "v4ck on")}
																data-k={__r[4]}
																data-sw={"1"}
																aria-label={__r[5]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 7)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 7), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 8)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 9)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 10)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 11), "v4ck on")}
																data-k={__r[6]}
																data-sw={"1"}
																aria-label={__r[7]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 11), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 12)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 13)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 14)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 15), "v4ck")}
																data-k={__r[8]}
																data-sw={"1"}
																aria-label={__r[9]}
																aria-pressed={"false"}
																data-native-key={"settings-notif-" + (__r[1] + 15)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 15), event)}
															></button>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td data-native-key={"settings-notif-" + (__r[1] + 1)}>
															<b data-native-key={"settings-notif-" + (__r[1] + 2)}>
																{ui.text("settings-notif-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("settings-notif-" + (__r[1] + 4), "note")}
															data-native-key={"settings-notif-" + (__r[1] + 4)}
														>
															{ui.text("settings-notif-" + (__r[1] + 5), __r[3])}
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 6)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 7), "v4ck on")}
																data-k={__r[4]}
																data-sw={"1"}
																aria-label={__r[5]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 7)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 7), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 8)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 9)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 10)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 11), "v4ck")}
																data-k={__r[6]}
																data-sw={"1"}
																aria-label={__r[7]}
																aria-pressed={"false"}
																data-native-key={"settings-notif-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 11), event)}
															></button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 12)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 13), "v4ck on")}
																data-k={__r[8]}
																data-sw={"1"}
																aria-label={__r[9]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 13)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 13), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 14)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 15)}></path>
																</svg>
															</button>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td data-native-key={"settings-notif-" + (__r[1] + 1)}>
															<b data-native-key={"settings-notif-" + (__r[1] + 2)}>
																{ui.text("settings-notif-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("settings-notif-" + (__r[1] + 4), "note")}
															data-native-key={"settings-notif-" + (__r[1] + 4)}
														>
															{ui.text("settings-notif-" + (__r[1] + 5), __r[3])}
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 6)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 7), "v4ck on")}
																data-k={__r[4]}
																data-sw={"1"}
																aria-label={__r[5]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 7)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 7), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 8)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 9)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 10)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 11), "v4ck")}
																data-k={__r[6]}
																data-sw={"1"}
																aria-label={__r[7]}
																aria-pressed={"false"}
																data-native-key={"settings-notif-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 11), event)}
															></button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 12)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 13), "v4ck")}
																data-k={__r[8]}
																data-sw={"1"}
																aria-label={__r[9]}
																aria-pressed={"false"}
																data-native-key={"settings-notif-" + (__r[1] + 13)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 13), event)}
															></button>
														</td>
													</tr>
												)),
(ui, __r) => (ui.visible("settings-notif-" + __r[1]) && (
													<tr key={__r[1]}
														data-native-key={"settings-notif-" + __r[1]}
														onClick={(event) => ui.activate("settings-notif-" + __r[1], event)}
													>
														<td data-native-key={"settings-notif-" + (__r[1] + 1)}>
															<b data-native-key={"settings-notif-" + (__r[1] + 2)}>
																{ui.text("settings-notif-" + (__r[1] + 3), __r[2])}
															</b>
														</td>
														<td
															className={ui.className("settings-notif-" + (__r[1] + 4), "note")}
															data-native-key={"settings-notif-" + (__r[1] + 4)}
														>
															{ui.text("settings-notif-" + (__r[1] + 5), __r[3])}
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 6)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 7), "v4ck on")}
																data-k={__r[4]}
																data-sw={"1"}
																aria-label={__r[5]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 7)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 7), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 8)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 9)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 10)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 11), "v4ck on")}
																data-k={__r[6]}
																data-sw={"1"}
																aria-label={__r[7]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 11)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 11), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 12)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 13)}></path>
																</svg>
															</button>
														</td>
														<td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (__r[1] + 14)}>
															<button
																type={"button"}
																className={ui.className("settings-notif-" + (__r[1] + 15), "v4ck on")}
																data-k={__r[8]}
																data-sw={"1"}
																aria-label={__r[9]}
																aria-pressed={"true"}
																data-native-key={"settings-notif-" + (__r[1] + 15)}
																onClick={(event) => ui.activate("settings-notif-" + (__r[1] + 15), event)}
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
																	data-native-key={"settings-notif-" + (__r[1] + 16)}
																>
																	<path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (__r[1] + 17)}></path>
																</svg>
															</button>
														</td>
													</tr>
												))
]
const __rows4 = [
[0,229,"Tasks"],
[1,232,"Task assigned to you","The assignee","notif.e.t_assign.App","Task assigned to you by App","notif.e.t_assign.Email","Task assigned to you by Email","notif.e.t_assign.WhatsApp","Task assigned to you by WhatsApp"],
[2,248,"Reminder sent by a manager","The person reminded","notif.e.t_remind.App","Reminder sent by a manager by App","notif.e.t_remind.Email","Reminder sent by a manager by Email","notif.e.t_remind.WhatsApp","Reminder sent by a manager by WhatsApp"],
[3,264,"Task due today","The assignee","notif.e.t_due.App","Task due today by App","notif.e.t_due.Email","Task due today by Email","notif.e.t_due.WhatsApp","Task due today by WhatsApp"],
[1,278,"Task overdue","The assignee and their manager","notif.e.t_over.App","Task overdue by App","notif.e.t_over.Email","Task overdue by Email","notif.e.t_over.WhatsApp","Task overdue by WhatsApp"],
[1,294,"@mention in a comment","The person mentioned","notif.e.t_ment.App","@mention in a comment by App","notif.e.t_ment.Email","@mention in a comment by Email","notif.e.t_ment.WhatsApp","@mention in a comment by WhatsApp"],
[0,310,"Leads"],
[1,313,"Lead assigned to you","The sales engineer","notif.e.l_assign.App","Lead assigned to you by App","notif.e.l_assign.Email","Lead assigned to you by Email","notif.e.l_assign.WhatsApp","Lead assigned to you by WhatsApp"],
[2,329,"Follow-up due","The lead owner","notif.e.l_fu.App","Follow-up due by App","notif.e.l_fu.Email","Follow-up due by Email","notif.e.l_fu.WhatsApp","Follow-up due by WhatsApp"],
[3,345,"Lead stage changed","The lead owner’s manager","notif.e.l_stage.App","Lead stage changed by App","notif.e.l_stage.Email","Lead stage changed by Email","notif.e.l_stage.WhatsApp","Lead stage changed by WhatsApp"],
[0,359,"Leave"],
[1,362,"Leave applied","The approver","notif.e.v_apply.App","Leave applied by App","notif.e.v_apply.Email","Leave applied by Email","notif.e.v_apply.WhatsApp","Leave applied by WhatsApp"],
[4,378,"Leave approved or rejected","The member","notif.e.v_dec.App","Leave approved or rejected by App","notif.e.v_dec.Email","Leave approved or rejected by Email","notif.e.v_dec.WhatsApp","Leave approved or rejected by WhatsApp"],
[1,396,"Appeal against a rejected leave","The approver and admins","notif.e.v_app.App","Appeal against a rejected leave by App","notif.e.v_app.Email","Appeal against a rejected leave by Email","notif.e.v_app.WhatsApp","Appeal against a rejected leave by WhatsApp"],
[0,412,"Attendance & field"],
[3,415,"Late check-in","The person’s manager","notif.e.a_late.App","Late check-in by App","notif.e.a_late.Email","Late check-in by Email","notif.e.a_late.WhatsApp","Late check-in by WhatsApp"],
[2,429,"No location for 30 min while on duty","The person’s manager","notif.e.a_sig.App","No location for 30 min while on duty by App","notif.e.a_sig.Email","No location for 30 min while on duty by Email","notif.e.a_sig.WhatsApp","No location for 30 min while on duty by WhatsApp"],
[3,445,"Unplanned stop over 20 min","The person’s manager","notif.e.a_stop.App","Unplanned stop over 20 min by App","notif.e.a_stop.Email","Unplanned stop over 20 min by Email","notif.e.a_stop.WhatsApp","Unplanned stop over 20 min by WhatsApp"],
[0,459,"Announcements"],
[4,462,"New announcement","Everyone in the audience","notif.e.n_new.App","New announcement by App","notif.e.n_new.Email","New announcement by Email","notif.e.n_new.WhatsApp","New announcement by WhatsApp"],
[2,480,"Still unread after 24 h","People who haven’t read it","notif.e.n_unread.App","Still unread after 24 h by App","notif.e.n_unread.Email","Still unread after 24 h by Email","notif.e.n_unread.WhatsApp","Still unread after 24 h by WhatsApp"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SettingsNotifScreen({ ui, shell = false }) {
	if (shell) return (
<div
					className={ui.className("settings-notif-166", "wrap")}
					id={"view"}
					data-native-key="settings-notif-166"
				>
					<div className={ui.className("settings-notif-167", "hd")} data-native-key="settings-notif-167">
						<div data-native-key="settings-notif-168">
							<h1 data-native-key="settings-notif-169">
								{ui.heading("settings-notif-170", "Set")}
								<em data-native-key="settings-notif-171">{ui.text("settings-notif-172", "tings.")}</em>
							</h1>
							<div className={ui.className("settings-notif-173", "sub")} data-native-key="settings-notif-173">
								{ui.text(
									"settings-notif-174",
									"Company-wide settings for Grid. Changes are recorded in System Activity.",
								)}
							</div>
						</div>
					</div>
					<nav className={ui.className("settings-notif-175", "snav")} data-native-key="settings-notif-175">
						<a
							data-st={"general"}
							data-native-key="settings-notif-176"
							onClick={(event) => ui.activate("settings-notif-176", event)}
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
								data-native-key="settings-notif-177"
							>
								<circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-notif-178"></circle>
								<path
									d={
										"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
									}
									data-native-key="settings-notif-179"
								></path>
							</svg>
							{ui.text("settings-notif-180", "General")}
						</a>
						<a
							data-st={"roles"}
							data-native-key="settings-notif-181"
							onClick={(event) => ui.activate("settings-notif-181", event)}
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
								data-native-key="settings-notif-182"
							>
								<path
									d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
									data-native-key="settings-notif-183"
								></path>
							</svg>
							{ui.text("settings-notif-184", "Roles & permissions")}
						</a>
						<a
							data-st={"timings"}
							data-native-key="settings-notif-185"
							onClick={(event) => ui.activate("settings-notif-185", event)}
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
								data-native-key="settings-notif-186"
							>
								<circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-notif-187"></circle>
								<path d={"M12 7v5l3 2"} data-native-key="settings-notif-188"></path>
							</svg>
							{ui.text("settings-notif-189", "Reporting timings")}
						</a>
						<a
							data-st={"leave"}
							data-native-key="settings-notif-190"
							onClick={(event) => ui.activate("settings-notif-190", event)}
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
								data-native-key="settings-notif-191"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="settings-notif-192"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-notif-193"></path>
							</svg>
							{ui.text("settings-notif-194", "Leave policy")}
						</a>
						<a
							data-st={"notif"}
							className={ui.className("settings-notif-195", "on")}
							data-native-key="settings-notif-195"
							onClick={(event) => ui.activate("settings-notif-195", event)}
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
								data-native-key="settings-notif-196"
							>
								<path
									d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
									data-native-key="settings-notif-197"
								></path>
							</svg>
							{ui.text("settings-notif-198", "Notifications")}
						</a>
						<a
							data-st={"channels"}
							data-native-key="settings-notif-199"
							onClick={(event) => ui.activate("settings-notif-199", event)}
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
								data-native-key="settings-notif-200"
							>
								<path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-notif-201"></path>
								<path
									d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
									data-native-key="settings-notif-202"
								></path>
							</svg>
							{ui.text("settings-notif-203", "Email & WhatsApp")}
						</a>
						<a
							data-st={"offices"}
							data-native-key="settings-notif-204"
							onClick={(event) => ui.activate("settings-notif-204", event)}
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
								data-native-key="settings-notif-205"
							>
								<rect
									x={"5"}
									y={"3"}
									width={"14"}
									height={"18"}
									rx={"1"}
									data-native-key="settings-notif-206"
								></rect>
								<path
									d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
									data-native-key="settings-notif-207"
								></path>
							</svg>
							{ui.text("settings-notif-208", "Offices")}
						</a>
					</nav>
					<div
						data-v4set={"notif"}
						data-native-key="settings-notif-209"
						onClick={(event) => ui.activate("settings-notif-209", event)}
					>
						<div
							className={ui.className("settings-notif-210", "panel v4p")}
							data-native-key="settings-notif-210"
						>
							<h3
								data-native-key="settings-notif-211"
								onClick={(event) => ui.fold("settings-notif-211", event)}
							>
								{ui.text("settings-notif-212", "Who gets what, and where")}
							</h3>
							<div
								className={ui.className("settings-notif-213", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-notif-213"
							>
								{ui.text(
									"settings-notif-214",
									"Tick the channels for each event. WhatsApp goes only to people who haven’t opted out, using the approved templates in Email & WhatsApp.",
								)}
							</div>
							<div className={ui.className("settings-notif-215", "tw")} data-native-key="settings-notif-215">
								<table
									className={ui.className("settings-notif-216", "at v4mx")}
									data-native-key="settings-notif-216"
								>
									<tbody data-native-key="settings-notif-217">
										{ui.rows(
											"settings-notif-217",
											<>
												<tr
													data-native-key="settings-notif-218"
													onClick={(event) => ui.activate("settings-notif-218", event)}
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
							className={ui.className("settings-notif-496", "v4cols")}
							data-native-key="settings-notif-496"
						>
							<div
								className={ui.className("settings-notif-497", "panel v4p")}
								data-native-key="settings-notif-497"
							>
								<h3
									data-native-key="settings-notif-498"
									onClick={(event) => ui.fold("settings-notif-498", event)}
								>
									{ui.text("settings-notif-499", "Quiet hours")}
								</h3>
								<div
									className={ui.className("settings-notif-500", "note")}
									style={{ margin: "-4px 0 12px" }}
									data-native-key="settings-notif-500"
								>
									{ui.text(
										"settings-notif-501",
										"No app pushes or WhatsApp messages in these hours. Emails still arrive.",
									)}
								</div>
								<div
									className={ui.className("settings-notif-502", "v4tg")}
									data-native-key="settings-notif-502"
								>
									<div data-native-key="settings-notif-503">
										<b data-native-key="settings-notif-504">
											{ui.text("settings-notif-505", "Quiet hours on")}
										</b>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-notif-506", "v4sw on")}
										data-k={"notif.quiet"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Quiet hours on"}
										data-native-key="settings-notif-506"
										onClick={(event) => ui.activate("settings-notif-506", event)}
									></button>
								</div>
								<div
									className={ui.className("settings-notif-507", "v4grid")}
									data-native-key="settings-notif-507"
								>
									<div
										className={ui.className("settings-notif-508", "fl")}
										data-native-key="settings-notif-508"
									>
										<label data-native-key="settings-notif-509">
											{ui.text("settings-notif-510", "From")}
										</label>
										<input
											type={"time"}
											className={ui.className("settings-notif-511", "inp")}
											data-k={"notif.qf"}
											data-native-key="settings-notif-511"
											value={ui.value("settings-notif-511", "21:00")}
											onChange={(event) => ui.change("settings-notif-511", event.target.value, event)}
										/>
									</div>
									<div
										className={ui.className("settings-notif-512", "fl")}
										data-native-key="settings-notif-512"
									>
										<label data-native-key="settings-notif-513">{ui.text("settings-notif-514", "To")}</label>
										<input
											type={"time"}
											className={ui.className("settings-notif-515", "inp")}
											data-k={"notif.qt"}
											data-native-key="settings-notif-515"
											value={ui.value("settings-notif-515", "08:00")}
											onChange={(event) => ui.change("settings-notif-515", event.target.value, event)}
										/>
									</div>
								</div>
								<div
									className={ui.className("settings-notif-516", "v4tg")}
									data-native-key="settings-notif-516"
								>
									<div data-native-key="settings-notif-517">
										<b data-native-key="settings-notif-518">
											{ui.text("settings-notif-519", "Let urgent tasks through")}
										</b>
										<small data-native-key="settings-notif-520">
											{ui.text("settings-notif-521", "Tasks marked Urgent are still pushed")}
										</small>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-notif-522", "v4sw on")}
										data-k={"notif.urgent"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Let urgent tasks through"}
										data-native-key="settings-notif-522"
										onClick={(event) => ui.activate("settings-notif-522", event)}
									></button>
								</div>
							</div>
							<div
								className={ui.className("settings-notif-523", "panel v4p")}
								data-native-key="settings-notif-523"
							>
								<h3
									data-native-key="settings-notif-524"
									onClick={(event) => ui.fold("settings-notif-524", event)}
								>
									{ui.text("settings-notif-525", "Morning digest")}
								</h3>
								<div
									className={ui.className("settings-notif-526", "note")}
									style={{ margin: "-4px 0 12px" }}
									data-native-key="settings-notif-526"
								>
									{ui.text(
										"settings-notif-527",
										"One message with the day’s tasks, follow-ups and leave decisions.",
									)}
								</div>
								<div
									className={ui.className("settings-notif-528", "v4tg")}
									data-native-key="settings-notif-528"
								>
									<div data-native-key="settings-notif-529">
										<b data-native-key="settings-notif-530">
											{ui.text("settings-notif-531", "Send the morning digest")}
										</b>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-notif-532", "v4sw on")}
										data-k={"notif.dig"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Send the morning digest"}
										data-native-key="settings-notif-532"
										onClick={(event) => ui.activate("settings-notif-532", event)}
									></button>
								</div>
								<div
									className={ui.className("settings-notif-533", "fl")}
									style={{ maxWidth: "180px" }}
									data-native-key="settings-notif-533"
								>
									<label data-native-key="settings-notif-534">
										{ui.text("settings-notif-535", "Send at")}
									</label>
									<input
										type={"time"}
										className={ui.className("settings-notif-536", "inp")}
										data-k={"notif.dt"}
										data-native-key="settings-notif-536"
										value={ui.value("settings-notif-536", "08:30")}
										onChange={(event) => ui.change("settings-notif-536", event.target.value, event)}
									/>
								</div>
							</div>
						</div>
						<div
							className={ui.className("settings-notif-537", "panel v4p")}
							data-native-key="settings-notif-537"
						>
							<h3
								data-native-key="settings-notif-538"
								onClick={(event) => ui.fold("settings-notif-538", event)}
							>
								{ui.text("settings-notif-539", "Change history")}
							</h3>
							<div
								className={ui.className("settings-notif-540", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-notif-540"
							>
								{ui.text("settings-notif-541", "Every change here is also written to System Activity.")}
							</div>
							<div
								className={ui.className("settings-notif-542", "hist")}
								data-native-key="settings-notif-542"
							>
								<div
									className={ui.className("settings-notif-543", "hi")}
									data-native-key="settings-notif-543"
								>
									<span
										className={ui.className("settings-notif-544", "bi")}
										style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
										data-native-key="settings-notif-544"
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
											data-native-key="settings-notif-545"
										>
											<path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-notif-546"></path>
										</svg>
									</span>
									<div data-native-key="settings-notif-547">
										<b data-native-key="settings-notif-548">
											{ui.text("settings-notif-549", "Rajender Reddy")}
										</b>
										{ui.text("settings-notif-550", " · Follow-up due · WhatsApp: Off → On")}
										<small data-native-key="settings-notif-551">
											{ui.text("settings-notif-552", "14 Nov 2026, 09:05 am")}
										</small>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div
						className={ui.className("settings-notif-553", "v4bar")}
						id={"v4bar"}
						data-native-key="settings-notif-553"
					>
						<span data-native-key="settings-notif-554">
							{ui.text("settings-notif-555", "All changes saved")}
						</span>
						<span
							className={ui.className("settings-notif-556", "err")}
							id={"v4err"}
							data-native-key="settings-notif-556"
						></span>
						<span style={{ flex: "1" }} data-native-key="settings-notif-557"></span>
						<button
							className={ui.className("settings-notif-558", "btn sm")}
							id={"v4disc"}
							disabled={ui.disabled("settings-notif-558", true)}
							type={"button"}
							data-native-key="settings-notif-558"
							onClick={(event) => ui.activate("settings-notif-558", event)}
						>
							{ui.text("settings-notif-559", "Discard")}
						</button>
						<button
							className={ui.className("settings-notif-560", "btn pri sm")}
							id={"v4save"}
							disabled={ui.disabled("settings-notif-560", true)}
							type={"button"}
							data-native-key="settings-notif-560"
							onClick={(event) => ui.activate("settings-notif-560", event)}
						>
							{ui.text("settings-notif-561", "Save changes")}
						</button>
					</div>
				</div>
	);
	return (
		<div className="native-document native-shared" data-native-screen="settings-notif">
			<aside className={ui.className("settings-notif-1", "side")} data-native-key="settings-notif-1">
				{ui.text("settings-notif-2", "\n  ")}
				<div className={ui.className("settings-notif-3", "brand")} data-native-key="settings-notif-3">
					<img
						className={ui.className("settings-notif-4", "v11lock")}
						alt={"Clear Energy · Grid"}
						src={"/assets/89cf749235ef1a9bbc.png"}
						data-native-key="settings-notif-4"
					/>
				</div>
				{ui.text("settings-notif-5", "\n  ")}
				<nav
					className={ui.className("settings-notif-6", "nav")}
					id={"nav"}
					aria-label={"Grid menu"}
					data-native-key="settings-notif-6"
				>
					<a
						href={"#"}
						data-v4={"today"}
						data-r={"today"}
						title={"Opens the Today tab"}
						data-native-key="settings-notif-7"
						onClick={(event) => ui.activate("settings-notif-7", event)}
					>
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
							data-native-key="settings-notif-8"
						>
							<circle cx={"12"} cy={"12"} r={"10"} data-native-key="settings-notif-9"></circle>
							<path d={"M12 6v6l4 2"} data-native-key="settings-notif-10"></path>
						</svg>
						{ui.text("settings-notif-11", "Today")}
						<span className={ui.className("settings-notif-12", "nw")} data-native-key="settings-notif-12">
							{ui.text("settings-notif-13", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"dashboard"}
						data-r={"dash"}
						title={"Opens the Dashboard tab"}
						data-native-key="settings-notif-14"
						onClick={(event) => ui.activate("settings-notif-14", event)}
					>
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
							data-native-key="settings-notif-15"
						>
							{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
						</svg>
						{ui.text("settings-notif-20", "Dashboard")}
						<span className={ui.className("settings-notif-21", "nw")} data-native-key="settings-notif-21">
							{ui.text("settings-notif-22", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"task-filters"}
						data-r={"tasks"}
						title={"Opens the Tasks tab"}
						data-native-key="settings-notif-23"
						onClick={(event) => ui.activate("settings-notif-23", event)}
					>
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
							data-native-key="settings-notif-24"
						>
							<rect
								x={"3"}
								y={"3"}
								width={"18"}
								height={"18"}
								rx={"2"}
								data-native-key="settings-notif-25"
							></rect>
							<path d={"M9 11l2 2 4-4"} data-native-key="settings-notif-26"></path>
						</svg>
						{ui.text("settings-notif-27", "Tasks")}
						<span
							className={ui.className("settings-notif-28", "cnt")}
							data-v6cnt={"task-filters"}
							data-native-key="settings-notif-28"
							onClick={(event) => ui.activate("settings-notif-28", event)}
						>
							{ui.text("settings-notif-29", "50")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leads"}
						data-r={""}
						title={"Opens the Leads tab"}
						data-native-key="settings-notif-30"
						onClick={(event) => ui.activate("settings-notif-30", event)}
					>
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
							data-native-key="settings-notif-31"
						>
							<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="settings-notif-32"></path>
						</svg>
						{ui.text("settings-notif-33", "Leads")}
						<span
							className={ui.className("settings-notif-34", "cnt")}
							data-v6cnt={"leads"}
							data-native-key="settings-notif-34"
							onClick={(event) => ui.activate("settings-notif-34", event)}
						>
							{ui.text("settings-notif-35", "26")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"vendors"}
						data-r={""}
						title={"Opens the Vendors tab"}
						data-native-key="settings-notif-36"
						onClick={(event) => ui.activate("settings-notif-36", event)}
					>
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
							data-native-key="settings-notif-37"
						>
							<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="settings-notif-38"></path>
							<circle cx={"7"} cy={"17"} r={"2"} data-native-key="settings-notif-39"></circle>
							<circle cx={"17"} cy={"17"} r={"2"} data-native-key="settings-notif-40"></circle>
						</svg>
						{ui.text("settings-notif-41", "Vendors")}
						<span
							className={ui.className("settings-notif-42", "cnt")}
							data-v6cnt={"vendors"}
							data-native-key="settings-notif-42"
							onClick={(event) => ui.activate("settings-notif-42", event)}
						>
							{ui.text("settings-notif-43", "8")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"inventory"}
						data-r={""}
						title={"Opens the Inventory tab"}
						data-native-key="settings-notif-44"
						onClick={(event) => ui.activate("settings-notif-44", event)}
					>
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
							data-native-key="settings-notif-45"
						>
							<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="settings-notif-46"></path>
							<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="settings-notif-47"></path>
						</svg>
						{ui.text("settings-notif-48", "Inventory")}
						<span className={ui.className("settings-notif-49", "nw")} data-native-key="settings-notif-49">
							{ui.text("settings-notif-50", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"people"}
						data-r={"people"}
						title={"Opens the People tab"}
						data-native-key="settings-notif-51"
						onClick={(event) => ui.activate("settings-notif-51", event)}
					>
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
							data-native-key="settings-notif-52"
						>
							<circle cx={"9"} cy={"7"} r={"4"} data-native-key="settings-notif-53"></circle>
							<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="settings-notif-54"></path>
						</svg>
						{ui.text("settings-notif-55", "People")}
						<span className={ui.className("settings-notif-56", "nw")} data-native-key="settings-notif-56">
							{ui.text("settings-notif-57", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leave-appeals"}
						data-r={"leave"}
						title={"Opens the Leave tab"}
						data-native-key="settings-notif-58"
						onClick={(event) => ui.activate("settings-notif-58", event)}
					>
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
							data-native-key="settings-notif-59"
						>
							<rect
								x={"3"}
								y={"5"}
								width={"18"}
								height={"16"}
								rx={"2"}
								data-native-key="settings-notif-60"
							></rect>
							<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="settings-notif-61"></path>
						</svg>
						{ui.text("settings-notif-62", "Leave")}
						<span className={ui.className("settings-notif-63", "nw")} data-native-key="settings-notif-63">
							{ui.text("settings-notif-64", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"field-activity"}
						data-r={""}
						title={"Opens the Field Activity tab"}
						data-native-key="settings-notif-65"
						onClick={(event) => ui.activate("settings-notif-65", event)}
					>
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
							data-native-key="settings-notif-66"
						>
							<circle cx={"12"} cy={"10"} r={"3"} data-native-key="settings-notif-67"></circle>
							<path
								d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
								data-native-key="settings-notif-68"
							></path>
						</svg>
						{ui.text("settings-notif-69", "Field Activity")}
					</a>
					<a
						href={"#"}
						data-v4={"announcements"}
						data-r={"ann"}
						title={"Opens the Announcements tab"}
						data-native-key="settings-notif-70"
						onClick={(event) => ui.activate("settings-notif-70", event)}
					>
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
							data-native-key="settings-notif-71"
						>
							<path
								d={
									"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
								}
								data-native-key="settings-notif-72"
							></path>
						</svg>
						{ui.text("settings-notif-73", "Announcements")}
						<span className={ui.className("settings-notif-74", "nw")} data-native-key="settings-notif-74">
							{ui.text("settings-notif-75", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reports"}
						data-r={""}
						title={"Opens the Reports tab"}
						data-native-key="settings-notif-76"
						onClick={(event) => ui.activate("settings-notif-76", event)}
					>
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
							data-native-key="settings-notif-77"
						>
							<path d={"M3 3v18h18"} data-native-key="settings-notif-78"></path>
							<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="settings-notif-79"></rect>
							<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="settings-notif-80"></rect>
							<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="settings-notif-81"></rect>
						</svg>
						{ui.text("settings-notif-82", "Reports")}
					</a>
					<h6 data-native-key="settings-notif-83">{ui.text("settings-notif-84", "Admin")}</h6>
					<a
						href={"#"}
						data-v4={"priority"}
						data-r={""}
						title={"Opens the Priority parameters tab"}
						data-native-key="settings-notif-85"
						onClick={(event) => ui.activate("settings-notif-85", event)}
					>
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
							data-native-key="settings-notif-86"
						>
							<path
								d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
								data-native-key="settings-notif-87"
							></path>
						</svg>
						{ui.text("settings-notif-88", "Priority parameters")}
					</a>
					<a
						href={"#"}
						data-v4={"masters"}
						data-r={""}
						title={"Opens the Masters tab"}
						data-native-key="settings-notif-89"
						onClick={(event) => ui.activate("settings-notif-89", event)}
					>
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
							data-native-key="settings-notif-90"
						>
							<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="settings-notif-91"></ellipse>
							<path
								d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
								data-native-key="settings-notif-92"
							></path>
						</svg>
						{ui.text("settings-notif-93", "Masters")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:roles"}
						data-r={"settings"}
						title={"Opens the Users & permissions tab"}
						data-native-key="settings-notif-94"
						onClick={(event) => ui.activate("settings-notif-94", event)}
					>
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
							data-native-key="settings-notif-95"
						>
							<path
								d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
								data-native-key="settings-notif-96"
							></path>
							<path d={"M9 12l2 2 4-4"} data-native-key="settings-notif-97"></path>
						</svg>
						{ui.text("settings-notif-98", "Users & permissions")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:offices"}
						data-r={"settings"}
						title={"Opens the Offices tab"}
						data-native-key="settings-notif-99"
						onClick={(event) => ui.activate("settings-notif-99", event)}
					>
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
							data-native-key="settings-notif-100"
						>
							<path
								d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
								data-native-key="settings-notif-101"
							></path>
						</svg>
						{ui.text("settings-notif-102", "Offices")}
					</a>
					<a
						href={"#"}
						data-v4={"system-activity"}
						data-r={""}
						title={"Opens the System activity tab"}
						data-native-key="settings-notif-103"
						onClick={(event) => ui.activate("settings-notif-103", event)}
					>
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
							data-native-key="settings-notif-104"
						>
							<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="settings-notif-105"></path>
						</svg>
						{ui.text("settings-notif-106", "System activity")}
						<span className={ui.className("settings-notif-107", "nw")} data-native-key="settings-notif-107">
							{ui.text("settings-notif-108", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:timings"}
						data-r={"settings"}
						title={"Opens the Reporting timings tab"}
						data-native-key="settings-notif-109"
						onClick={(event) => ui.activate("settings-notif-109", event)}
					>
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
							data-native-key="settings-notif-110"
						>
							<circle cx={"12"} cy={"13"} r={"8"} data-native-key="settings-notif-111"></circle>
							<path d={"M12 9v4l2 2M10 2h4"} data-native-key="settings-notif-112"></path>
						</svg>
						{ui.text("settings-notif-113", "Reporting timings")}
						<span className={ui.className("settings-notif-114", "nw")} data-native-key="settings-notif-114">
							{ui.text("settings-notif-115", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:general"}
						data-r={"settings"}
						className={ui.className("settings-notif-116", "on")}
						aria-current={"page"}
						title={"Opens the Settings tab"}
						data-native-key="settings-notif-116"
						onClick={(event) => ui.activate("settings-notif-116", event)}
					>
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
							data-native-key="settings-notif-117"
						>
							<circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-notif-118"></circle>
							<path
								d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
								data-native-key="settings-notif-119"
							></path>
						</svg>
						{ui.text("settings-notif-120", "Settings")}
					</a>
					<a
						href={"#"}
						data-v4={"task-filters:trash"}
						data-r={"tasks"}
						title={"Opens the Trash tab"}
						data-native-key="settings-notif-121"
						onClick={(event) => ui.activate("settings-notif-121", event)}
					>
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
							data-native-key="settings-notif-122"
						>
							<path
								d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
								data-native-key="settings-notif-123"
							></path>
						</svg>
						{ui.text("settings-notif-124", "Trash")}
						<span className={ui.className("settings-notif-125", "nw")} data-native-key="settings-notif-125">
							{ui.text("settings-notif-126", "new")}
						</span>
					</a>
				</nav>
				{ui.text("settings-notif-127", "\n  ")}
				<div
					className={ui.className("settings-notif-128", "side-foot")}
					id={"sfoot"}
					role={"button"}
					tabIndex={"0"}
					title={"Account · profile, help, sign out"}
					data-native-key="settings-notif-128"
					onClick={(event) => ui.account(event)}
				>
					<div
						className={ui.className("settings-notif-129", "av")}
						style={{
							background: "#C8183A",
							color: "#fff",
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							fontWeight: "700",
						}}
						data-native-key="settings-notif-129"
					>
						{ui.identity("initials")}
					</div>
					<div data-native-key="settings-notif-131">
						<div
							className={ui.className("settings-notif-132", "ws-name")}
							data-native-key="settings-notif-132"
						>
							{ui.identity("name")}
						</div>
						<div
							className={ui.className("settings-notif-134", "ws-meta")}
							data-native-key="settings-notif-134"
						>
							{ui.identity("meta")}
						</div>
					</div>
				</div>
				{ui.text("settings-notif-136", "\n")}
			</aside>
			{ui.text("settings-notif-137", "\n")}
			<div className={ui.className("settings-notif-138", "main")} data-native-key="settings-notif-138">
				{ui.text("settings-notif-139", "\n  ")}
				<header className={ui.className("settings-notif-140", "top")} data-native-key="settings-notif-140">
					{ui.text("settings-notif-141", "\n    ")}
					<div
						className={ui.className("settings-notif-142", "crumb")}
						id={"crumb"}
						data-native-key="settings-notif-142"
					>
						{ui.text("settings-notif-143", "Workspace › ")}
						<b data-native-key="settings-notif-144">{ui.text("settings-notif-145", "Settings")}</b>
					</div>
					{ui.text("settings-notif-146", "\n    ")}
					<div
						className={ui.className("settings-notif-147", "gsearch")}
						role={"button"}
						tabIndex={"0"}
						title={"Search · ⌘K"}
						data-native-key="settings-notif-147"
						onClick={(event) => ui.activate("settings-notif-147", event)}
					>
						<svg
							width={"14"}
							height={"14"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"currentColor"}
							strokeWidth={"2"}
							data-native-key="settings-notif-148"
						>
							<circle cx={"11"} cy={"11"} r={"7"} data-native-key="settings-notif-149"></circle>
							<path d={"m20 20-3.5-3.5"} data-native-key="settings-notif-150"></path>
						</svg>
						{ui.text("settings-notif-151", "Search tasks, leads, people…")}
					</div>
					{ui.text("settings-notif-152", "\n    ")}
					{ui.text("settings-notif-153", "\n    ")}
					<div
						className={ui.className("settings-notif-154", "me")}
						id={"me"}
						role={"button"}
						tabIndex={"0"}
						title={"Account · profile, help, sign out"}
						data-native-key="settings-notif-154"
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
							data-native-key="settings-notif-155"
						>
							<path
								d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
								data-native-key="settings-notif-156"
							></path>
						</svg>
						<span
							className={ui.className("settings-notif-157", "avt")}
							title={"Rajender Reddy"}
							style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
							data-native-key="settings-notif-157"
						>
							{ui.identity("initials")}
						</span>
						<div data-native-key="settings-notif-159">
							<b data-native-key="settings-notif-160">{ui.identity("name")}</b>
							<small data-native-key="settings-notif-162">{ui.identity("role")}</small>
						</div>
					</div>
					{ui.text("settings-notif-164", "\n  ")}
				</header>
				{ui.text("settings-notif-165", "\n  ")}
				<div
					className={ui.className("settings-notif-166", "wrap")}
					id={"view"}
					data-native-key="settings-notif-166"
				>
					<div className={ui.className("settings-notif-167", "hd")} data-native-key="settings-notif-167">
						<div data-native-key="settings-notif-168">
							<h1 data-native-key="settings-notif-169">
								{ui.heading("settings-notif-170", "Set")}
								<em data-native-key="settings-notif-171">{ui.text("settings-notif-172", "tings.")}</em>
							</h1>
							<div className={ui.className("settings-notif-173", "sub")} data-native-key="settings-notif-173">
								{ui.text(
									"settings-notif-174",
									"Company-wide settings for Grid. Changes are recorded in System Activity.",
								)}
							</div>
						</div>
					</div>
					<nav className={ui.className("settings-notif-175", "snav")} data-native-key="settings-notif-175">
						<a
							data-st={"general"}
							data-native-key="settings-notif-176"
							onClick={(event) => ui.activate("settings-notif-176", event)}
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
								data-native-key="settings-notif-177"
							>
								<circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-notif-178"></circle>
								<path
									d={
										"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
									}
									data-native-key="settings-notif-179"
								></path>
							</svg>
							{ui.text("settings-notif-180", "General")}
						</a>
						<a
							data-st={"roles"}
							data-native-key="settings-notif-181"
							onClick={(event) => ui.activate("settings-notif-181", event)}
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
								data-native-key="settings-notif-182"
							>
								<path
									d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
									data-native-key="settings-notif-183"
								></path>
							</svg>
							{ui.text("settings-notif-184", "Roles & permissions")}
						</a>
						<a
							data-st={"timings"}
							data-native-key="settings-notif-185"
							onClick={(event) => ui.activate("settings-notif-185", event)}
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
								data-native-key="settings-notif-186"
							>
								<circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-notif-187"></circle>
								<path d={"M12 7v5l3 2"} data-native-key="settings-notif-188"></path>
							</svg>
							{ui.text("settings-notif-189", "Reporting timings")}
						</a>
						<a
							data-st={"leave"}
							data-native-key="settings-notif-190"
							onClick={(event) => ui.activate("settings-notif-190", event)}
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
								data-native-key="settings-notif-191"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="settings-notif-192"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-notif-193"></path>
							</svg>
							{ui.text("settings-notif-194", "Leave policy")}
						</a>
						<a
							data-st={"notif"}
							className={ui.className("settings-notif-195", "on")}
							data-native-key="settings-notif-195"
							onClick={(event) => ui.activate("settings-notif-195", event)}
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
								data-native-key="settings-notif-196"
							>
								<path
									d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
									data-native-key="settings-notif-197"
								></path>
							</svg>
							{ui.text("settings-notif-198", "Notifications")}
						</a>
						<a
							data-st={"channels"}
							data-native-key="settings-notif-199"
							onClick={(event) => ui.activate("settings-notif-199", event)}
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
								data-native-key="settings-notif-200"
							>
								<path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-notif-201"></path>
								<path
									d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
									data-native-key="settings-notif-202"
								></path>
							</svg>
							{ui.text("settings-notif-203", "Email & WhatsApp")}
						</a>
						<a
							data-st={"offices"}
							data-native-key="settings-notif-204"
							onClick={(event) => ui.activate("settings-notif-204", event)}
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
								data-native-key="settings-notif-205"
							>
								<rect
									x={"5"}
									y={"3"}
									width={"14"}
									height={"18"}
									rx={"1"}
									data-native-key="settings-notif-206"
								></rect>
								<path
									d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
									data-native-key="settings-notif-207"
								></path>
							</svg>
							{ui.text("settings-notif-208", "Offices")}
						</a>
					</nav>
					<div
						data-v4set={"notif"}
						data-native-key="settings-notif-209"
						onClick={(event) => ui.activate("settings-notif-209", event)}
					>
						<div
							className={ui.className("settings-notif-210", "panel v4p")}
							data-native-key="settings-notif-210"
						>
							<h3
								data-native-key="settings-notif-211"
								onClick={(event) => ui.fold("settings-notif-211", event)}
							>
								{ui.text("settings-notif-212", "Who gets what, and where")}
							</h3>
							<div
								className={ui.className("settings-notif-213", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-notif-213"
							>
								{ui.text(
									"settings-notif-214",
									"Tick the channels for each event. WhatsApp goes only to people who haven’t opted out, using the approved templates in Email & WhatsApp.",
								)}
							</div>
							<div className={ui.className("settings-notif-215", "tw")} data-native-key="settings-notif-215">
								<table
									className={ui.className("settings-notif-216", "at v4mx")}
									data-native-key="settings-notif-216"
								>
									<tbody data-native-key="settings-notif-217">
										{ui.rows(
											"settings-notif-217",
											<>
												<tr
													data-native-key="settings-notif-218"
													onClick={(event) => ui.activate("settings-notif-218", event)}
												>
													{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
												</tr>
												{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
											</>,
										)}
									</tbody>
								</table>
							</div>
						</div>
						<div
							className={ui.className("settings-notif-496", "v4cols")}
							data-native-key="settings-notif-496"
						>
							<div
								className={ui.className("settings-notif-497", "panel v4p")}
								data-native-key="settings-notif-497"
							>
								<h3
									data-native-key="settings-notif-498"
									onClick={(event) => ui.fold("settings-notif-498", event)}
								>
									{ui.text("settings-notif-499", "Quiet hours")}
								</h3>
								<div
									className={ui.className("settings-notif-500", "note")}
									style={{ margin: "-4px 0 12px" }}
									data-native-key="settings-notif-500"
								>
									{ui.text(
										"settings-notif-501",
										"No app pushes or WhatsApp messages in these hours. Emails still arrive.",
									)}
								</div>
								<div
									className={ui.className("settings-notif-502", "v4tg")}
									data-native-key="settings-notif-502"
								>
									<div data-native-key="settings-notif-503">
										<b data-native-key="settings-notif-504">
											{ui.text("settings-notif-505", "Quiet hours on")}
										</b>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-notif-506", "v4sw on")}
										data-k={"notif.quiet"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Quiet hours on"}
										data-native-key="settings-notif-506"
										onClick={(event) => ui.activate("settings-notif-506", event)}
									></button>
								</div>
								<div
									className={ui.className("settings-notif-507", "v4grid")}
									data-native-key="settings-notif-507"
								>
									<div
										className={ui.className("settings-notif-508", "fl")}
										data-native-key="settings-notif-508"
									>
										<label data-native-key="settings-notif-509">
											{ui.text("settings-notif-510", "From")}
										</label>
										<input
											type={"time"}
											className={ui.className("settings-notif-511", "inp")}
											data-k={"notif.qf"}
											data-native-key="settings-notif-511"
											value={ui.value("settings-notif-511", "21:00")}
											onChange={(event) => ui.change("settings-notif-511", event.target.value, event)}
										/>
									</div>
									<div
										className={ui.className("settings-notif-512", "fl")}
										data-native-key="settings-notif-512"
									>
										<label data-native-key="settings-notif-513">{ui.text("settings-notif-514", "To")}</label>
										<input
											type={"time"}
											className={ui.className("settings-notif-515", "inp")}
											data-k={"notif.qt"}
											data-native-key="settings-notif-515"
											value={ui.value("settings-notif-515", "08:00")}
											onChange={(event) => ui.change("settings-notif-515", event.target.value, event)}
										/>
									</div>
								</div>
								<div
									className={ui.className("settings-notif-516", "v4tg")}
									data-native-key="settings-notif-516"
								>
									<div data-native-key="settings-notif-517">
										<b data-native-key="settings-notif-518">
											{ui.text("settings-notif-519", "Let urgent tasks through")}
										</b>
										<small data-native-key="settings-notif-520">
											{ui.text("settings-notif-521", "Tasks marked Urgent are still pushed")}
										</small>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-notif-522", "v4sw on")}
										data-k={"notif.urgent"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Let urgent tasks through"}
										data-native-key="settings-notif-522"
										onClick={(event) => ui.activate("settings-notif-522", event)}
									></button>
								</div>
							</div>
							<div
								className={ui.className("settings-notif-523", "panel v4p")}
								data-native-key="settings-notif-523"
							>
								<h3
									data-native-key="settings-notif-524"
									onClick={(event) => ui.fold("settings-notif-524", event)}
								>
									{ui.text("settings-notif-525", "Morning digest")}
								</h3>
								<div
									className={ui.className("settings-notif-526", "note")}
									style={{ margin: "-4px 0 12px" }}
									data-native-key="settings-notif-526"
								>
									{ui.text(
										"settings-notif-527",
										"One message with the day’s tasks, follow-ups and leave decisions.",
									)}
								</div>
								<div
									className={ui.className("settings-notif-528", "v4tg")}
									data-native-key="settings-notif-528"
								>
									<div data-native-key="settings-notif-529">
										<b data-native-key="settings-notif-530">
											{ui.text("settings-notif-531", "Send the morning digest")}
										</b>
									</div>
									<button
										type={"button"}
										className={ui.className("settings-notif-532", "v4sw on")}
										data-k={"notif.dig"}
										data-sw={"1"}
										role={"switch"}
										aria-checked={"true"}
										aria-label={"Send the morning digest"}
										data-native-key="settings-notif-532"
										onClick={(event) => ui.activate("settings-notif-532", event)}
									></button>
								</div>
								<div
									className={ui.className("settings-notif-533", "fl")}
									style={{ maxWidth: "180px" }}
									data-native-key="settings-notif-533"
								>
									<label data-native-key="settings-notif-534">
										{ui.text("settings-notif-535", "Send at")}
									</label>
									<input
										type={"time"}
										className={ui.className("settings-notif-536", "inp")}
										data-k={"notif.dt"}
										data-native-key="settings-notif-536"
										value={ui.value("settings-notif-536", "08:30")}
										onChange={(event) => ui.change("settings-notif-536", event.target.value, event)}
									/>
								</div>
							</div>
						</div>
						<div
							className={ui.className("settings-notif-537", "panel v4p")}
							data-native-key="settings-notif-537"
						>
							<h3
								data-native-key="settings-notif-538"
								onClick={(event) => ui.fold("settings-notif-538", event)}
							>
								{ui.text("settings-notif-539", "Change history")}
							</h3>
							<div
								className={ui.className("settings-notif-540", "note")}
								style={{ margin: "-4px 0 12px" }}
								data-native-key="settings-notif-540"
							>
								{ui.text("settings-notif-541", "Every change here is also written to System Activity.")}
							</div>
							<div
								className={ui.className("settings-notif-542", "hist")}
								data-native-key="settings-notif-542"
							>
								<div
									className={ui.className("settings-notif-543", "hi")}
									data-native-key="settings-notif-543"
								>
									<span
										className={ui.className("settings-notif-544", "bi")}
										style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
										data-native-key="settings-notif-544"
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
											data-native-key="settings-notif-545"
										>
											<path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-notif-546"></path>
										</svg>
									</span>
									<div data-native-key="settings-notif-547">
										<b data-native-key="settings-notif-548">
											{ui.text("settings-notif-549", "Rajender Reddy")}
										</b>
										{ui.text("settings-notif-550", " · Follow-up due · WhatsApp: Off → On")}
										<small data-native-key="settings-notif-551">
											{ui.text("settings-notif-552", "14 Nov 2026, 09:05 am")}
										</small>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div
						className={ui.className("settings-notif-553", "v4bar")}
						id={"v4bar"}
						data-native-key="settings-notif-553"
					>
						<span data-native-key="settings-notif-554">
							{ui.text("settings-notif-555", "All changes saved")}
						</span>
						<span
							className={ui.className("settings-notif-556", "err")}
							id={"v4err"}
							data-native-key="settings-notif-556"
						></span>
						<span style={{ flex: "1" }} data-native-key="settings-notif-557"></span>
						<button
							className={ui.className("settings-notif-558", "btn sm")}
							id={"v4disc"}
							disabled={ui.disabled("settings-notif-558", true)}
							type={"button"}
							data-native-key="settings-notif-558"
							onClick={(event) => ui.activate("settings-notif-558", event)}
						>
							{ui.text("settings-notif-559", "Discard")}
						</button>
						<button
							className={ui.className("settings-notif-560", "btn pri sm")}
							id={"v4save"}
							disabled={ui.disabled("settings-notif-560", true)}
							type={"button"}
							data-native-key="settings-notif-560"
							onClick={(event) => ui.activate("settings-notif-560", event)}
						>
							{ui.text("settings-notif-561", "Save changes")}
						</button>
					</div>
				</div>
				{ui.text("settings-notif-562", "\n")}
			</div>
			{ui.text("settings-notif-563", "\n")}
			<div
				className={ui.className("settings-notif-564", "toast")}
				id={"toast"}
				data-native-key="settings-notif-564"
			></div>
			{ui.text("settings-notif-565", "\n\n\n\n")}
		</div>
	);
}
