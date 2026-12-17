
const __tpl0 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"priority-" + __r[1]}></rect>)
]
const __rows0 = [
[0,20,"3","3"],
[0,21,"14","3"],
[0,22,"3","14"],
[0,23,"14","14"]
]
const __tpl1 = [
(ui, __r) => (ui.visible("priority-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"priority-" + __r[1]}
																onClick={(event) => ui.activate("priority-" + __r[1], event)}
															>
																<td data-native-key={"priority-" + (__r[1] + 1)}>{ui.text("priority-" + (__r[1] + 2), __r[2])}</td>
																<td
																	className={ui.className("priority-" + (__r[1] + 3), "r")}
																	data-native-key={"priority-" + (__r[1] + 3)}
																>
																	{ui.text("priority-" + (__r[1] + 4), __r[3])}
																</td>
																<td data-native-key={"priority-" + (__r[1] + 5)}>
																	{ui.text(
																		"priority-" + (__r[1] + 6),
																		__r[4],
																	)}
																</td>
															</tr>
														)),
(ui, __r) => (ui.visible("priority-" + __r[1]) && (
															<tr key={__r[1]}
																data-native-key={"priority-" + __r[1]}
																onClick={(event) => ui.activate("priority-" + __r[1], event)}
															>
																<td data-native-key={"priority-" + (__r[1] + 1)}>
																	{ui.text("priority-" + (__r[1] + 2), __r[2])}
																</td>
																<td
																	className={ui.className("priority-" + (__r[1] + 3), "r")}
																	data-native-key={"priority-" + (__r[1] + 3)}
																>
																	{ui.text("priority-" + (__r[1] + 4), __r[3])}
																</td>
																<td data-native-key={"priority-" + (__r[1] + 5)}>
																	{ui.text(
																		"priority-" + (__r[1] + 6),
																		__r[4],
																	)}
																</td>
															</tr>
														))
]
const __rows1 = [
[0,216,"Volume","30","LPG kg/month: ≥ 75,000 = 30 · ≥ 50,000 = 25 · ≥ 25,000 = 18 · ≥ 10,000 = 10 · any = 4 · unknown = 0"],
[1,224,"Customer saving","20","₹/month at current prices: ≥ 5 L = 20 · ≥ 3 L = 16 · ≥ 1.5 L = 12 · ≥ 50 k = 7 · positive = 3 · negative = 0"],
[0,232,"Fuel fit","15","Tyre oil 15 · FO 13 · LDO 12 · HSD / SKO 10 · coal / biomass 5 · unknown 3 · already gas 0"],
[1,240,"Contact quality","15","Decision-maker 8 / manager or engineer 5 / unknown 2 · +4 mobile on file · +3 email on file"],
[0,248,"Stage","20","New 2 · Contacted 5 · Qualified 8 · Site Survey 12 · Proposal Sent 15 · Negotiation 18 · Won 20 · On Hold 3 · Lost 0"]
]
const __tpl2 = [
(ui, __r) => (<th key={__r[1]}
															className={ui.className("priority-" + __r[1], "gs-h")}
															tabIndex={"0"}
															title={__r[2]}
															aria-sort={"none"}
															data-native-key={"priority-" + __r[1]}
															onClick={(event) => ui.activate("priority-" + __r[1], event)}
														>
															{ui.text("priority-" + (__r[1] + 1), __r[3])}
														</th>)
]
const __rows2 = [
[0,321,"Sort by Fuel","Fuel"],
[0,323,"Sort by Unit","Unit"],
[0,325,"Sort by kg LPG / unit","kg LPG / unit"],
[0,327,"Sort by Benchmark ₹/unit","Benchmark ₹/unit"],
[0,329,"Sort by Adder ₹/unit","Adder ₹/unit"],
[0,331,"Sort by CO₂ kg / unit","CO₂ kg / unit"]
]
const __tpl3 = [
(ui, __r) => (ui.visible("priority-" + __r[1]) && (
																<tr key={__r[1]}
																	data-native-key={"priority-" + __r[1]}
																	onClick={(event) => ui.activate("priority-" + __r[1], event)}
																>
																	<td data-native-key={"priority-" + (__r[1] + 1)}>
																		<b data-native-key={"priority-" + (__r[1] + 2)}>
																			{ui.text("priority-" + (__r[1] + 3), __r[2])}
																		</b>
																		{ui.text("priority-" + (__r[1] + 4), " ")}
																		<span
																			className={ui.className("priority-" + (__r[1] + 5), "muted")}
																			data-native-key={"priority-" + (__r[1] + 5)}
																		>
																			{ui.text("priority-" + (__r[1] + 6), __r[3])}
																		</span>
																	</td>
																	<td
																		className={ui.className("priority-" + (__r[1] + 7), "mono")}
																		data-native-key={"priority-" + (__r[1] + 7)}
																	>
																		{ui.text("priority-" + (__r[1] + 8), __r[4])}
																	</td>
																	<td
																		className={ui.className("priority-" + (__r[1] + 9), "mono")}
																		data-native-key={"priority-" + (__r[1] + 9)}
																	>
																		{ui.text("priority-" + (__r[1] + 10), __r[5])}
																	</td>
																	<td data-native-key={"priority-" + (__r[1] + 11)}>
																		<input
																			data-native-key={"priority-" + (__r[1] + 12)}
																			value={ui.value("priority-" + (__r[1] + 12), __r[6])}
																			onChange={(event) =>
																				ui.change("priority-" + (__r[1] + 12), event.target.value, event)
																			}
																		/>
																	</td>
																	<td data-native-key={"priority-" + (__r[1] + 13)}>
																		<input
																			data-native-key={"priority-" + (__r[1] + 14)}
																			value={ui.value("priority-" + (__r[1] + 14), __r[7])}
																			onChange={(event) =>
																				ui.change("priority-" + (__r[1] + 14), event.target.value, event)
																			}
																		/>
																	</td>
																	<td
																		className={ui.className("priority-" + (__r[1] + 15), "mono")}
																		data-native-key={"priority-" + (__r[1] + 15)}
																	>
																		{ui.text("priority-" + (__r[1] + 16), __r[8])}
																	</td>
																</tr>
															)),
(ui, __r) => (ui.visible("priority-" + __r[1]) && (
																<tr key={__r[1]}
																	data-native-key={"priority-" + __r[1]}
																	onClick={(event) => ui.activate("priority-" + __r[1], event)}
																>
																	<td data-native-key={"priority-" + (__r[1] + 1)}>
																		<b data-native-key={"priority-" + (__r[1] + 2)}>{ui.text("priority-" + (__r[1] + 3), __r[2])}</b>
																		{ui.text("priority-" + (__r[1] + 4), " ")}
																		<span
																			className={ui.className("priority-" + (__r[1] + 5), "muted")}
																			data-native-key={"priority-" + (__r[1] + 5)}
																		>
																			{ui.text("priority-" + (__r[1] + 6), __r[3])}
																		</span>
																	</td>
																	<td
																		className={ui.className("priority-" + (__r[1] + 7), "mono")}
																		data-native-key={"priority-" + (__r[1] + 7)}
																	>
																		{ui.text("priority-" + (__r[1] + 8), __r[4])}
																	</td>
																	<td
																		className={ui.className("priority-" + (__r[1] + 9), "mono")}
																		data-native-key={"priority-" + (__r[1] + 9)}
																	>
																		{ui.text("priority-" + (__r[1] + 10), __r[5])}
																	</td>
																	<td data-native-key={"priority-" + (__r[1] + 11)}>
																		<input
																			data-native-key={"priority-" + (__r[1] + 12)}
																			value={ui.value("priority-" + (__r[1] + 12), __r[6])}
																			onChange={(event) =>
																				ui.change("priority-" + (__r[1] + 12), event.target.value, event)
																			}
																		/>
																	</td>
																	<td data-native-key={"priority-" + (__r[1] + 13)}>
																		<input
																			data-native-key={"priority-" + (__r[1] + 14)}
																			value={ui.value("priority-" + (__r[1] + 14), __r[7])}
																			onChange={(event) =>
																				ui.change("priority-" + (__r[1] + 14), event.target.value, event)
																			}
																		/>
																	</td>
																	<td
																		className={ui.className("priority-" + (__r[1] + 15), "mono")}
																		data-native-key={"priority-" + (__r[1] + 15)}
																	>
																		{ui.text("priority-" + (__r[1] + 16), __r[8])}
																	</td>
																</tr>
															))
]
const __rows3 = [
[0,335,"Furnace oil (FO)","Liquid","L","0.600","73.30","2","3.100"],
[0,352,"LSHS (low-sulphur heavy stock)","Liquid","L","0.642","70.00","2","3.000"],
[0,369,"Light diesel oil (LDO)","Liquid","L","0.680","107.00","2","2.676"],
[0,386,"HSD / diesel","Liquid","L","0.650","95.65","0","2.676"],
[0,403,"SKO / kerosene","Liquid","L","0.650","80.00","0","2.520"],
[0,420,"Tyre pyrolysis oil (sold as LDO)","Liquid","L","0.500","58.00","2","2.676"],
[0,437,"Plastic pyrolysis oil","Liquid","L","0.587","50.00","2","2.700"],
[0,454,"Used / waste lube oil","Liquid","L","0.603","40.00","2","2.900"],
[0,471,"Biodiesel (B100)","Liquid","L","0.620","90.00","0","biogenic"],
[1,488,"Naphtha","Liquid","L","0.582","75.00","0","2.300"],
[0,505,"Spent solvent (co-fired)","Liquid","L","0.471","10.00","0","2.000"],
[0,522,"Indian coal (G-grade)","Solid","kg","0.242","9.00","1","1.610"],
[0,539,"Imported coal","Solid","kg","0.363","13.00","1","2.370"],
[1,556,"Lignite","Solid","kg","0.168","4.00","1","1.270"],
[0,573,"Pet coke","Solid","kg","0.522","14.00","1","3.270"],
[0,590,"Met / foundry coke","Solid","kg","0.363","35.00","0.5","2.910"],
[0,607,"Firewood","Solid","kg","0.154","6.00","0.5","biogenic"],
[0,624,"Biomass briquettes / pellets","Solid","kg","0.230","8.00","0.5","biogenic"],
[0,641,"Rice husk","Solid","kg","0.179","4.00","0.5","biogenic"],
[1,658,"Bagasse","Solid","kg","0.123","2.50","0.5","biogenic"],
[0,675,"Saw dust / wood chips","Solid","kg","0.168","4.00","0.5","biogenic"],
[0,692,"Groundnut / coconut shell","Solid","kg","0.224","6.00","0.5","biogenic"],
[0,709,"Agro-waste (mustard husk, cotton stalk)","Solid","kg","0.196","3.50","0.5","biogenic"],
[0,726,"Charcoal","Solid","kg","0.363","30.00","0.5","biogenic"],
[0,743,"Cow-dung cake","Solid","kg","0.093","3.00","0.5","biogenic"],
[0,760,"RDF / MSW pellets","Solid","kg","0.168","2.00","1","0.900"]
]
const __tpl4 = [
(ui, __r) => (<td key={__r[1]}
																		className={ui.className("priority-" + __r[1], "mono")}
																		data-native-key={"priority-" + __r[1]}
																	>
																		{ui.text("priority-" + (__r[1] + 1), __r[2])}
																	</td>),
(ui, __r) => (<td key={__r[1]} data-native-key={"priority-" + __r[1]}>
																		<input
																			data-native-key={"priority-" + (__r[1] + 1)}
																			value={ui.value("priority-" + (__r[1] + 1), __r[2])}
																			onChange={(event) =>
																				ui.change("priority-" + (__r[1] + 1), event.target.value, event)
																			}
																		/>
																	</td>)
]
const __rows4 = [
[0,784,"kWh"],
[0,786,"0.076"],
[1,788,"8.50"],
[1,790,"0"],
[0,792,"0.716"]
]
const __tpl5 = [
(ui, __r) => (<th key={__r[1]}
														className={ui.className("priority-" + __r[1], __r[2])}
														tabIndex={"0"}
														title={__r[3]}
														aria-sort={"none"}
														data-native-key={"priority-" + __r[1]}
														onClick={(event) => ui.activate("priority-" + __r[1], event)}
													>
														{ui.text("priority-" + (__r[1] + 1), __r[4])}
													</th>)
]
const __rows5 = [
[0,867,"gs-h","Sort by Cylinder","Cylinder"],
[0,869,"r gs-h","Sort by Our price ₹ incl. GST","Our price ₹ incl. GST"],
[0,871,"r gs-h","Sort by Our margin ₹ / cylinder","Our margin ₹ / cylinder"],
[0,873,"r gs-h","Sort by Leads","Leads"]
]
const __tpl6 = [
(ui, __r) => (ui.visible("priority-" + __r[1]) && (
															<tr key={__r[1]}
																data-c={__r[2]}
																data-native-key={"priority-" + __r[1]}
																onClick={(event) => ui.activate("priority-" + __r[1], event)}
															>
																<td data-native-key={"priority-" + (__r[1] + 1)}>
																	<b data-native-key={"priority-" + (__r[1] + 2)}>{ui.text("priority-" + (__r[1] + 3), __r[3])}</b>
																</td>
																<td
																	className={ui.className("priority-" + (__r[1] + 4), "r")}
																	data-native-key={"priority-" + (__r[1] + 4)}
																>
																	<input
																		className={ui.className("priority-" + (__r[1] + 5), "input mono")}
																		data-k={"0"}
																		data-native-key={"priority-" + (__r[1] + 5)}
																		value={ui.value("priority-" + (__r[1] + 5), __r[4])}
																		onChange={(event) => ui.change("priority-" + (__r[1] + 5), event.target.value, event)}
																	/>
																</td>
																<td
																	className={ui.className("priority-" + (__r[1] + 6), "r")}
																	data-native-key={"priority-" + (__r[1] + 6)}
																>
																	<input
																		className={ui.className("priority-" + (__r[1] + 7), "input mono")}
																		data-k={"1"}
																		data-native-key={"priority-" + (__r[1] + 7)}
																		value={ui.value("priority-" + (__r[1] + 7), __r[5])}
																		onChange={(event) => ui.change("priority-" + (__r[1] + 7), event.target.value, event)}
																	/>
																</td>
																<td
																	className={ui.className("priority-" + (__r[1] + 8), "r mono")}
																	data-n={""}
																	data-native-key={"priority-" + (__r[1] + 8)}
																	onClick={(event) => ui.activate("priority-" + (__r[1] + 8), event)}
																>
																	{ui.text("priority-" + (__r[1] + 9), __r[6])}
																</td>
															</tr>
														))
]
const __rows6 = [
[0,876,"17 kg","17 kg","1480","150","0"],
[0,886,"19 kg","19 kg","1690","165","13"],
[0,896,"21 kg","21 kg","1860","180","0"],
[0,906,"33 kg","33 kg","2920","260","0"],
[0,916,"35 kg","35 kg","3090","275","0"],
[0,926,"47.5 kg","47.5 kg","4190","370","9"]
]
const __tpl7 = [
(ui, __r) => (<th key={__r[1]}
													className={ui.className("priority-" + __r[1], __r[2])}
													tabIndex={"0"}
													title={__r[3]}
													aria-sort={"none"}
													data-native-key={"priority-" + __r[1]}
													onClick={(event) => ui.activate("priority-" + __r[1], event)}
												>
													{ui.text("priority-" + (__r[1] + 1), __r[4])}
												</th>)
]
const __rows7 = [
[0,1026,"gs-h","Sort by Applies","Applies"],
[0,1028,"gs-h","Sort by Month","Month"],
[0,1030,"r gs-h","Sort by LPG ₹/kg","LPG ₹/kg"],
[0,1032,"r gs-h","Sort by LDO ₹/L","LDO ₹/L"],
[0,1034,"r gs-h","Sort by FO ₹/L","FO ₹/L"],
[0,1036,"r gs-h","Sort by HSD ₹/L","HSD ₹/L"],
[0,1038,"r gs-h","Sort by Tyre oil ₹/L","Tyre oil ₹/L"],
[0,1040,"r gs-h","Sort by Coal ₹/kg","Coal ₹/kg"],
[0,1042,"r gs-h","Sort by Transport","Transport"],
[0,1044,"gs-h","Sort by Why","Why"],
[0,1046,"gs-h","Sort by By","By"]
]
const __tpl8 = [
(ui, __r) => (<td key={__r[1]}
																className={ui.className("priority-" + __r[1], __r[2])}
																data-native-key={"priority-" + __r[1]}
															>
																{ui.text("priority-" + (__r[1] + 1), __r[3])}
															</td>)
]
const __rows8 = [
[0,1066,"nowrap","Dec-2026"],
[0,1068,"r mono","129.70"],
[0,1070,"r mono","111.50"],
[0,1072,"r mono","74.80"],
[0,1074,"r mono","96.90"],
[0,1076,"r mono","59.00"],
[0,1078,"r mono","9.20"],
[0,1080,"r mono","2.40"],
[0,1082,"v7pbwhy","Monthly · HPCL notified price"]
]
const __tpl9 = [
(ui, __r) => (<td key={__r[1]}
																className={ui.className("priority-" + __r[1], __r[2])}
																data-native-key={"priority-" + __r[1]}
															>
																{ui.text("priority-" + (__r[1] + 1), __r[3])}
															</td>)
]
const __rows9 = [
[0,1102,"nowrap","Nov-2026"],
[0,1104,"r mono","131.85"],
[0,1106,"r mono","111.50"],
[0,1108,"r mono","74.40"],
[0,1110,"r mono","96.40"],
[0,1112,"r mono","59.00"],
[0,1114,"r mono","9.20"],
[0,1116,"r mono","2.40"]
]
const __tpl10 = [
(ui, __r) => (<td key={__r[1]}
																className={ui.className("priority-" + __r[1], __r[2])}
																data-native-key={"priority-" + __r[1]}
															>
																{ui.text("priority-" + (__r[1] + 1), __r[3])}
															</td>)
]
const __rows10 = [
[0,1138,"nowrap","Nov-2026"],
[0,1140,"r mono","131.85"],
[0,1142,"r mono","109.00"],
[0,1144,"r mono","74.40"],
[0,1146,"r mono","96.40"],
[0,1148,"r mono","59.00"],
[0,1150,"r mono","9.20"],
[0,1152,"r mono","2.40"],
[0,1154,"v7pbwhy","Monthly · HPCL notified price"]
]
const __tpl11 = [
(ui, __r) => (<td key={__r[1]}
																className={ui.className("priority-" + __r[1], __r[2])}
																data-native-key={"priority-" + __r[1]}
															>
																{ui.text("priority-" + (__r[1] + 1), __r[3])}
															</td>)
]
const __rows11 = [
[0,1174,"nowrap","Oct-2026"],
[0,1176,"r mono","135.10"],
[0,1178,"r mono","108.20"],
[0,1180,"r mono","73.90"],
[0,1182,"r mono","96.10"],
[0,1184,"r mono","58.00"],
[0,1186,"r mono","9.00"],
[0,1188,"r mono","2.36"],
[0,1190,"v7pbwhy","Monthly · HPCL notified price"]
]
const __tpl12 = [
(ui, __r) => (<td key={__r[1]}
																className={ui.className("priority-" + __r[1], __r[2])}
																data-native-key={"priority-" + __r[1]}
															>
																{ui.text("priority-" + (__r[1] + 1), __r[3])}
															</td>)
]
const __rows12 = [
[0,1210,"nowrap","Sep-2026"],
[0,1212,"r mono","133.63"],
[0,1214,"r mono","107.00"],
[0,1216,"r mono","73.30"],
[0,1218,"r mono","95.65"],
[0,1220,"r mono","58.00"],
[0,1222,"r mono","9.00"],
[0,1224,"r mono","2.36"],
[0,1226,"v7pbwhy","Monthly · HPCL notified price"]
]
const __tpl13 = [
(ui, __r) => (<td key={__r[1]}
																className={ui.className("priority-" + __r[1], __r[2])}
																data-native-key={"priority-" + __r[1]}
															>
																{ui.text("priority-" + (__r[1] + 1), __r[3])}
															</td>)
]
const __rows13 = [
[0,1246,"nowrap","Aug-2026"],
[0,1248,"r mono","130.15"],
[0,1250,"r mono","105.80"],
[0,1252,"r mono","72.00"],
[0,1254,"r mono","94.60"],
[0,1256,"r mono","57.00"],
[0,1258,"r mono","8.80"],
[0,1260,"r mono","2.30"],
[0,1262,"v7pbwhy","Monthly · HPCL notified price"]
]
const __tpl14 = [
(ui, __r) => (<td key={__r[1]}
																className={ui.className("priority-" + __r[1], __r[2])}
																data-native-key={"priority-" + __r[1]}
															>
																{ui.text("priority-" + (__r[1] + 1), __r[3])}
															</td>)
]
const __rows14 = [
[0,1282,"nowrap","Jul-2026"],
[0,1284,"r mono","128.40"],
[0,1286,"r mono","104.50"],
[0,1288,"r mono","71.20"],
[0,1290,"r mono","94.10"],
[0,1292,"r mono","56.00"],
[0,1294,"r mono","8.80"],
[0,1296,"r mono","2.30"],
[0,1298,"v7pbwhy","Monthly · HPCL notified price"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PriorityScreen({ ui }) {
	return (
		<div className="native-document native-outer" data-native-screen="priority">
			<section
				className={ui.className("priority-1", "mockup-section active")}
				id={"priority"}
				data-native-key="priority-1"
			>
				<div className={ui.className("priority-2", "app-shell")} data-native-key="priority-2">
					<aside className={ui.className("priority-3", "app-side")} data-native-key="priority-3">
						{ui.text("priority-4", "\n  ")}
						<a
							className={ui.className("priority-5", "brand")}
							href={"#overview"}
							title={"Back to the overview"}
							data-native-key="priority-5"
							onClick={(event) => ui.activate("priority-5", event)}
						>
							<span
								className={ui.className("priority-6", "brand-logo")}
								role={"img"}
								aria-label={"Clear Energy"}
								data-native-key="priority-6"
								onClick={(event) => ui.activate("priority-6", event)}
							></span>
						</a>
						{ui.text("priority-7", "\n  ")}
						<nav className={ui.className("priority-8", "app-nav")} data-native-key="priority-8">
							{ui.text("priority-9", "\n    ")}
							<div className={ui.className("priority-10", "nav-group")} data-native-key="priority-10">
								<a
									className={ui.className("priority-11", "nav-item")}
									href={"#today"}
									data-v4tab={"today"}
									title={"Opens web tab 21 · Today"}
									data-native-key="priority-11"
									onClick={(event) => ui.activate("priority-11", event)}
								>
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
										data-native-key="priority-12"
									>
										<circle cx={"12"} cy={"12"} r={"10"} data-native-key="priority-13"></circle>
										<path d={"M12 6v6l4 2"} data-native-key="priority-14"></path>
									</svg>
									{ui.text("priority-15", "Today ")}
									<span
										className={ui.className("priority-16", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="priority-16"
									>
										{ui.text("priority-17", "new")}
									</span>
								</a>
								<a
									className={ui.className("priority-18", "nav-item")}
									href={"#dashboard"}
									data-v4tab={"dashboard"}
									title={"Opens web tab 22 · Dashboard"}
									data-native-key="priority-18"
									onClick={(event) => ui.activate("priority-18", event)}
								>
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
										data-native-key="priority-19"
									>
										{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
									</svg>
									{ui.text("priority-24", "Dashboard ")}
									<span
										className={ui.className("priority-25", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="priority-25"
									>
										{ui.text("priority-26", "new")}
									</span>
								</a>
								<a
									className={ui.className("priority-27", "nav-item")}
									href={"#task-filters"}
									data-v4tab={"task-filters"}
									title={"Opens web tab 15 · Task filters"}
									data-native-key="priority-27"
									onClick={(event) => ui.activate("priority-27", event)}
								>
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
										data-native-key="priority-28"
									>
										<rect
											x={"3"}
											y={"3"}
											width={"18"}
											height={"18"}
											rx={"2"}
											data-native-key="priority-29"
										></rect>
										<path d={"M9 11l2 2 4-4"} data-native-key="priority-30"></path>
									</svg>
									{ui.text("priority-31", "Tasks")}
									<span
										className={ui.className("priority-32", "cnt")}
										data-v6cnt={"task-filters"}
										data-native-key="priority-32"
										onClick={(event) => ui.activate("priority-32", event)}
									>
										{ui.text("priority-33", "11")}
									</span>
								</a>
								<a
									className={ui.className("priority-34", "nav-item")}
									href={"#leads"}
									data-v4tab={"leads"}
									title={"Opens web tab 1 · Leads grid"}
									data-native-key="priority-34"
									onClick={(event) => ui.activate("priority-34", event)}
								>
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
										data-native-key="priority-35"
									>
										<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="priority-36"></path>
									</svg>
									{ui.text("priority-37", "Leads")}
									<span
										className={ui.className("priority-38", "cnt")}
										data-v6cnt={"leads"}
										data-native-key="priority-38"
										onClick={(event) => ui.activate("priority-38", event)}
									>
										{ui.text("priority-39", "26")}
									</span>
								</a>
								<a
									className={ui.className("priority-40", "nav-item")}
									href={"#vendors"}
									data-v4tab={"vendors"}
									title={"Opens web tab 4 · Vendors"}
									data-native-key="priority-40"
									onClick={(event) => ui.activate("priority-40", event)}
								>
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
										data-native-key="priority-41"
									>
										<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="priority-42"></path>
										<circle cx={"7"} cy={"17"} r={"2"} data-native-key="priority-43"></circle>
										<circle cx={"17"} cy={"17"} r={"2"} data-native-key="priority-44"></circle>
									</svg>
									{ui.text("priority-45", "Vendors")}
									<span
										className={ui.className("priority-46", "cnt")}
										data-v6cnt={"vendors"}
										data-native-key="priority-46"
										onClick={(event) => ui.activate("priority-46", event)}
									>
										{ui.text("priority-47", "11")}
									</span>
								</a>
								<a
									className={ui.className("priority-48", "nav-item")}
									href={"#inventory"}
									data-v4tab={"inventory"}
									title={"Opens web tab 24 · Inventory"}
									data-native-key="priority-48"
									onClick={(event) => ui.activate("priority-48", event)}
								>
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
										data-native-key="priority-49"
									>
										<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="priority-50"></path>
										<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="priority-51"></path>
									</svg>
									{ui.text("priority-52", "Inventory ")}
									<span
										className={ui.className("priority-53", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="priority-53"
									>
										{ui.text("priority-54", "new")}
									</span>
								</a>
								<a
									className={ui.className("priority-55", "nav-item")}
									href={"#people"}
									data-v4tab={"people"}
									title={"Opens web tab 23 · People"}
									data-native-key="priority-55"
									onClick={(event) => ui.activate("priority-55", event)}
								>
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
										data-native-key="priority-56"
									>
										<circle cx={"9"} cy={"7"} r={"4"} data-native-key="priority-57"></circle>
										<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="priority-58"></path>
									</svg>
									{ui.text("priority-59", "People ")}
									<span
										className={ui.className("priority-60", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="priority-60"
									>
										{ui.text("priority-61", "new")}
									</span>
								</a>
								<a
									className={ui.className("priority-62", "nav-item")}
									href={"#leave-appeals"}
									data-v4tab={"leave-appeals"}
									title={"Opens web tab 18 · Leave appeals"}
									data-native-key="priority-62"
									onClick={(event) => ui.activate("priority-62", event)}
								>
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
										data-native-key="priority-63"
									>
										<rect
											x={"3"}
											y={"5"}
											width={"18"}
											height={"16"}
											rx={"2"}
											data-native-key="priority-64"
										></rect>
										<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="priority-65"></path>
									</svg>
									{ui.text("priority-66", "Leave ")}
									<span
										className={ui.className("priority-67", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="priority-67"
									>
										{ui.text("priority-68", "new")}
									</span>
								</a>
								<a
									className={ui.className("priority-69", "nav-item")}
									href={"#field-activity"}
									data-v4tab={"field-activity"}
									title={"Opens tab 13 · Field Activity"}
									data-native-key="priority-69"
									onClick={(event) => ui.activate("priority-69", event)}
								>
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
										data-native-key="priority-70"
									>
										<circle cx={"12"} cy={"10"} r={"3"} data-native-key="priority-71"></circle>
										<path
											d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
											data-native-key="priority-72"
										></path>
									</svg>
									{ui.text("priority-73", "Field Activity")}
								</a>
								<a
									className={ui.className("priority-74", "nav-item")}
									href={"#announcements"}
									data-v4tab={"announcements"}
									title={"Opens web tab 19 · Announcements"}
									data-native-key="priority-74"
									onClick={(event) => ui.activate("priority-74", event)}
								>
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
										data-native-key="priority-75"
									>
										<path
											d={
												"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
											}
											data-native-key="priority-76"
										></path>
									</svg>
									{ui.text("priority-77", "Announcements ")}
									<span
										className={ui.className("priority-78", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="priority-78"
									>
										{ui.text("priority-79", "new")}
									</span>
								</a>
								<a
									className={ui.className("priority-80", "nav-item")}
									href={"#reports"}
									data-v4tab={"reports"}
									title={"Opens web tab 10 · Reports & analytics"}
									data-native-key="priority-80"
									onClick={(event) => ui.activate("priority-80", event)}
								>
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
										data-native-key="priority-81"
									>
										<path d={"M3 3v18h18"} data-native-key="priority-82"></path>
										<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="priority-83"></rect>
										<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="priority-84"></rect>
										<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="priority-85"></rect>
									</svg>
									{ui.text("priority-86", "Reports")}
								</a>
							</div>
							{ui.text("priority-87", "\n    ")}
							<div className={ui.className("priority-88", "nav-group")} data-native-key="priority-88">
								<h6 data-native-key="priority-89">{ui.text("priority-90", "Admin")}</h6>
								<a
									className={ui.className("priority-91", "nav-item active")}
									href={"#priority"}
									data-v4tab={"priority"}
									title={"Opens web tab 9 · Priority parameters"}
									data-native-key="priority-91"
									onClick={(event) => ui.activate("priority-91", event)}
								>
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
										data-native-key="priority-92"
									>
										<path
											d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
											data-native-key="priority-93"
										></path>
									</svg>
									{ui.text("priority-94", "Priority parameters")}
								</a>
								<a
									className={ui.className("priority-95", "nav-item")}
									href={"#masters"}
									data-v4tab={"masters"}
									title={"Opens web tab 11 · Masters"}
									data-native-key="priority-95"
									onClick={(event) => ui.activate("priority-95", event)}
								>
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
										data-native-key="priority-96"
									>
										<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="priority-97"></ellipse>
										<path
											d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
											data-native-key="priority-98"
										></path>
									</svg>
									{ui.text("priority-99", "Masters")}
									<span
										className={ui.className("priority-100", "cnt v10cnt")}
										title={"2 new items waiting for approval"}
										data-native-key="priority-100"
									>
										{ui.text("priority-101", "2")}
									</span>
								</a>
								<a
									className={ui.className("priority-102", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:roles"}
									title={"Opens web tab 20 · Settings › Roles & permissions"}
									data-native-key="priority-102"
									onClick={(event) => ui.activate("priority-102", event)}
								>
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
										data-native-key="priority-103"
									>
										<path
											d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
											data-native-key="priority-104"
										></path>
										<path d={"M9 12l2 2 4-4"} data-native-key="priority-105"></path>
									</svg>
									{ui.text("priority-106", "Users & permissions")}
								</a>
								<a
									className={ui.className("priority-107", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:offices"}
									title={"Opens web tab 20 · Settings › Offices"}
									data-native-key="priority-107"
									onClick={(event) => ui.activate("priority-107", event)}
								>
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
										data-native-key="priority-108"
									>
										<path
											d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
											data-native-key="priority-109"
										></path>
									</svg>
									{ui.text("priority-110", "Offices")}
								</a>
								<a
									className={ui.className("priority-111", "nav-item")}
									href={"#system-activity"}
									data-v4tab={"system-activity"}
									title={"Opens web tab 14 · System Activity"}
									data-native-key="priority-111"
									onClick={(event) => ui.activate("priority-111", event)}
								>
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
										data-native-key="priority-112"
									>
										<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="priority-113"></path>
									</svg>
									{ui.text("priority-114", "System activity ")}
									<span
										className={ui.className("priority-115", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="priority-115"
									>
										{ui.text("priority-116", "new")}
									</span>
								</a>
								<a
									className={ui.className("priority-117", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:timings"}
									title={"Opens web tab 20 · Settings › Reporting timings"}
									data-native-key="priority-117"
									onClick={(event) => ui.activate("priority-117", event)}
								>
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
										data-native-key="priority-118"
									>
										<circle cx={"12"} cy={"13"} r={"8"} data-native-key="priority-119"></circle>
										<path d={"M12 9v4l2 2M10 2h4"} data-native-key="priority-120"></path>
									</svg>
									{ui.text("priority-121", "Reporting timings ")}
									<span
										className={ui.className("priority-122", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="priority-122"
									>
										{ui.text("priority-123", "new")}
									</span>
								</a>
								<a
									className={ui.className("priority-124", "nav-item")}
									href={"#reporting-timings"}
									data-v4tab={"reporting-timings:general"}
									title={"Opens web tab 20 · Settings › General"}
									data-native-key="priority-124"
									onClick={(event) => ui.activate("priority-124", event)}
								>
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
										data-native-key="priority-125"
									>
										<circle cx={"12"} cy={"12"} r={"3"} data-native-key="priority-126"></circle>
										<path
											d={
												"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
											}
											data-native-key="priority-127"
										></path>
									</svg>
									{ui.text("priority-128", "Settings")}
								</a>
								<a
									className={ui.className("priority-129", "nav-item")}
									href={"#task-filters"}
									data-v4tab={"task-filters:trash"}
									title={"Opens web tab 15 · Admin › Trash"}
									data-native-key="priority-129"
									onClick={(event) => ui.activate("priority-129", event)}
								>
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
										data-native-key="priority-130"
									>
										<path
											d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
											data-native-key="priority-131"
										></path>
									</svg>
									{ui.text("priority-132", "Trash ")}
									<span
										className={ui.className("priority-133", "badge new")}
										style={{ marginLeft: "6px" }}
										data-native-key="priority-133"
									>
										{ui.text("priority-134", "new")}
									</span>
								</a>
							</div>
							{ui.text("priority-135", "\n  ")}
						</nav>
						{ui.text("priority-136", "\n  ")}
						<div
							className={ui.className("priority-137", "side-foot v5me")}
							role={"button"}
							tabIndex={"0"}
							aria-haspopup={"menu"}
							title={"Account · profile, help, sign out"}
							data-native-key="priority-137"
							onClick={(event) => ui.account(event)}
						>
							<div className={ui.className("priority-138", "avatar")} data-native-key="priority-138">
								{ui.identity("initials")}
							</div>
							<div data-native-key="priority-140">
								<div className={ui.className("priority-141", "ws-name")} data-native-key="priority-141">
									{ui.identity("name")}
								</div>
								<div className={ui.className("priority-143", "ws-meta")} data-native-key="priority-143">
									{ui.identity("meta")}
								</div>
							</div>
						</div>
						{ui.text("priority-145", "\n")}
					</aside>
					<div className={ui.className("priority-146", "app-main")} data-native-key="priority-146">
						<div className={ui.className("priority-147", "topbar")} data-native-key="priority-147">
							<div data-native-key="priority-148">
								<div className={ui.className("priority-149", "crumb")} data-native-key="priority-149">
									<a
										href={"#priority"}
										className={ui.className("priority-150", "v7cl")}
										data-native-key="priority-150"
										onClick={(event) => ui.activate("priority-150", event)}
									>
										{ui.text("priority-151", "Admin")}
									</a>
									{ui.text("priority-152", " ")}
									<i className={ui.className("priority-153", "v7cs")} data-native-key="priority-153">
										{ui.text("priority-154", "›")}
									</i>
									{ui.text("priority-155", " ")}
									<b data-native-key="priority-156">{ui.text("priority-157", "Priority parameters")}</b>
								</div>
								<h1 data-native-key="priority-158">{ui.heading("priority-159", "Priority parameters")}</h1>
							</div>
							<span
								className={ui.className("priority-160", "badge cr")}
								style={{ marginLeft: "12px" }}
								data-native-key="priority-160"
							>
								{ui.text("priority-161", "CR-24")}
							</span>
							<div
								className={ui.className("priority-162", "cmdk")}
								title={"Search · ⌘K"}
								data-native-key="priority-162"
							>
								<svg
									width={"16"}
									height={"16"}
									viewBox={"0 0 24 24"}
									fill={"none"}
									stroke={"currentColor"}
									strokeWidth={"1.8"}
									strokeLinecap={"round"}
									strokeLinejoin={"round"}
									data-native-key="priority-163"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="priority-164"></circle>
									<path d={"M20 20l-3.5-3.5"} data-native-key="priority-165"></path>
								</svg>
								<input
									type={"search"}
									aria-label={"Search priority parameters"}
									placeholder={"Search fuels, cylinders, cadence…"}
									value={ui.value("priority-search", "")}
									onChange={(event) => ui.change("priority-search", event.target.value, event)}
									onKeyDown={(event) => { if (event.key === "Escape") ui.change("priority-search", "", event) }}
								/>
								{ui.value("priority-search", "") ? (
									<button type={"button"} aria-label={"Clear search"} onClick={(event) => ui.change("priority-search", "", event)} style={{ border: 0, background: "transparent", cursor: "pointer", color: "var(--muted)", font: "inherit", padding: "0 4px" }}>×</button>
								) : null}
								<kbd data-native-key="priority-167">{ui.text("priority-168", "⌘K")}</kbd>
							</div>
						</div>
						{ui.text("priority-169", "\n")}
						<div className={ui.className("priority-170", "content")} data-native-key="priority-170">
							{ui.text("priority-171", "\n  ")}
							<div className={ui.className("priority-172", "tiers")} data-native-key="priority-172">
								{ui.text("priority-173", "\n    ")}
								<div className={ui.className("priority-174", "tier hot")} data-native-key="priority-174">
									<b data-native-key="priority-175">{ui.text("priority-176", "High · score ≥ 70")}</b>
									{ui.text("priority-177", "Work daily. Site survey or proposal within the week.")}
									<span className={ui.className("priority-178", "mk")} data-native-key="priority-178">
										{ui.text("priority-179", "1")}
									</span>
								</div>
								{ui.text("priority-180", "\n    ")}
								<div className={ui.className("priority-181", "tier warm")} data-native-key="priority-181">
									<b data-native-key="priority-182">{ui.text("priority-183", "Medium · 45–69")}</b>
									{ui.text("priority-184", "Weekly cadence; qualify consumption and decision-maker.")}
								</div>
								{ui.text("priority-185", "\n    ")}
								<div className={ui.className("priority-186", "tier cold")} data-native-key="priority-186">
									<b data-native-key="priority-187">{ui.text("priority-188", "Low · < 45")}</b>
									{ui.text("priority-189", "Nurture monthly or park On Hold.")}
								</div>
								{ui.text("priority-190", "\n  ")}
							</div>
							{ui.text("priority-191", "\n  ")}
							<div
								className={ui.className("priority-192", "grid2")}
								style={{ alignItems: "start" }}
								data-native-key="priority-192"
							>
								{ui.text("priority-193", "\n    ")}
								<div className={ui.className("priority-194", "card v11box")} data-native-key="priority-194">
									<h3
										className={ui.className("priority-195", "v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="priority-195"
										onClick={(event) => ui.fold("priority-195", event)}
									>
										{ui.text("priority-196", "Score rubric ")}
										<small data-native-key="priority-197">{ui.text("priority-198", "100 points")}</small>
										<span className={ui.className("priority-199", "mk")} data-native-key="priority-199">
											{ui.text("priority-200", "2")}
										</span>
										<button
											type={"button"}
											className={ui.className("priority-201", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="priority-201"
											onClick={(event) => ui.activate("priority-201", event)}
										></button>
									</h3>
									{ui.text("priority-202", "\n      ")}
									<div
										className={ui.className("priority-203", "tablewrap")}
										style={{ border: "0" }}
										data-native-key="priority-203"
									>
										<table
											className={ui.className("priority-204", "rubric")}
											style={{ minWidth: "0" }}
											data-native-key="priority-204"
										>
											<thead data-native-key="priority-206">
												<tr
													data-native-key="priority-207"
													onClick={(event) => ui.activate("priority-207", event)}
												>
													<th
														className={ui.className("priority-208", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Factor"}
														aria-sort={"none"}
														data-native-key="priority-208"
														onClick={(event) => ui.activate("priority-208", event)}
													>
														{ui.text("priority-209", "Factor")}
													</th>
													<th
														className={ui.className("priority-210", "r gs-h")}
														tabIndex={"0"}
														title={"Sort by Max"}
														aria-sort={"none"}
														data-native-key="priority-210"
														onClick={(event) => ui.activate("priority-210", event)}
													>
														{ui.text("priority-211", "Max")}
													</th>
													<th
														className={ui.className("priority-212", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Rule"}
														aria-sort={"none"}
														data-native-key="priority-212"
														onClick={(event) => ui.activate("priority-212", event)}
													>
														{ui.text("priority-213", "Rule")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="priority-214">
												{ui.rows(
													"priority-214",
													<>
														{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
									{ui.text("priority-256", "\n      ")}
									<div
										className={ui.className("priority-257", "note")}
										style={{ marginTop: "8px" }}
										data-native-key="priority-257"
									>
										{ui.text(
											"priority-258",
											"Thresholds and points are editable here by Admin; every lead is re-scored on save. ",
										)}
										<b data-native-key="priority-259">{ui.text("priority-260", "Retail Business")}</b>
										{ui.text("priority-261", " and ")}
										<b data-native-key="priority-262">{ui.text("priority-263", "SAAS / TEaaS")}</b>
										{ui.text("priority-264", " leads are scored by the cards below.")}
									</div>
									{ui.text("priority-265", "\n    ")}
								</div>
								{ui.text("priority-266", "\n    ")}
								<div className={ui.className("priority-267", "stack")} data-native-key="priority-267">
									{ui.text("priority-268", "\n      ")}
									<div className={ui.className("priority-269", "card v11box")} data-native-key="priority-269">
										<h3
											className={ui.className("priority-270", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="priority-270"
											onClick={(event) => ui.fold("priority-270", event)}
										>
											{ui.text("priority-271", "Price basis ")}
											<small data-native-key="priority-272">
												{ui.text("priority-273", "drives every estimate")}
											</small>
											<span className={ui.className("priority-274", "mk")} data-native-key="priority-274">
												{ui.text("priority-275", "3")}
											</span>
											<button
												type={"button"}
												className={ui.className("priority-276", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="priority-276"
												onClick={(event) => ui.activate("priority-276", event)}
											></button>
										</h3>
										{ui.text("priority-277", "\n        ")}
										<div className={ui.className("priority-278", "grid2")} data-native-key="priority-278">
											{ui.text("priority-279", "\n          ")}
											<div className={ui.className("priority-280", "field")} data-native-key="priority-280">
												<label data-native-key="priority-281">
													{ui.text("priority-282", "HPCL LPG price before GST (₹/kg)")}
												</label>
												<input
													className={ui.className("priority-283", "input mono")}
													data-native-key="priority-283"
													value={ui.value("priority-283", "133.63")}
													onChange={(event) => ui.change("priority-283", event.target.value, event)}
												/>
												<span className={ui.className("priority-284", "hint")} data-native-key="priority-284">
													{ui.text("priority-285", "Notified monthly — update on the 1st")}
												</span>
											</div>
											{ui.text("priority-286", "\n          ")}
											<div className={ui.className("priority-287", "field")} data-native-key="priority-287">
												<label data-native-key="priority-288">
													{ui.text("priority-289", "Prices as of")}
												</label>
												<input
													className={ui.className("priority-290", "input mono")}
													data-native-key="priority-290"
													value={ui.value("priority-290", "Sep-2026")}
													onChange={(event) => ui.change("priority-290", event.target.value, event)}
												/>
											</div>
											{ui.text("priority-291", "\n          ")}
											<div className={ui.className("priority-292", "field")} data-native-key="priority-292">
												<label data-native-key="priority-293">
													{ui.text("priority-294", "Internal net-off (₹/kg)")}
												</label>
												<input
													className={ui.className("priority-295", "input mono")}
													data-native-key="priority-295"
													value={ui.value("priority-295", "12.00")}
													onChange={(event) => ui.change("priority-295", event.target.value, event)}
												/>
												<span className={ui.className("priority-296", "hint")} data-native-key="priority-296">
													{ui.text(
														"priority-297",
														"Used in the maths only · never in downloads or proposals",
													)}
													<span className={ui.className("priority-298", "mk")} data-native-key="priority-298">
														{ui.text("priority-299", "4")}
													</span>
												</span>
											</div>
											{ui.text("priority-300", "\n          ")}
											<div className={ui.className("priority-301", "field")} data-native-key="priority-301">
												<label data-native-key="priority-302">
													{ui.text("priority-303", "Transport, liquid fuel (₹/L incl. GST)")}
												</label>
												<input
													className={ui.className("priority-304", "input mono")}
													data-native-key="priority-304"
													value={ui.value("priority-304", "2.36")}
													onChange={(event) => ui.change("priority-304", event.target.value, event)}
												/>
											</div>
											{ui.text("priority-305", "\n          ")}
											<div className={ui.className("priority-306", "field")} data-native-key="priority-306">
												<label data-native-key="priority-307">
													{ui.text("priority-308", "Maintenance loading (% of fuel cost)")}
												</label>
												<input
													className={ui.className("priority-309", "input mono")}
													data-native-key="priority-309"
													value={ui.value("priority-309", "1")}
													onChange={(event) => ui.change("priority-309", event.target.value, event)}
												/>
											</div>
											{ui.text("priority-310", "\n          ")}
											<div className={ui.className("priority-311", "field")} data-native-key="priority-311">
												<label data-native-key="priority-312">
													{ui.text("priority-313", "Standard BOQ funded (₹)")}
												</label>
												<input
													className={ui.className("priority-314", "input mono")}
													data-native-key="priority-314"
													value={ui.value("priority-314", "89,84,534.54")}
													onChange={(event) => ui.change("priority-314", event.target.value, event)}
												/>
											</div>
											{ui.text("priority-315", "\n        ")}
										</div>
										{ui.text("priority-316", "\n        ")}
										<div
											className={ui.className("priority-317", "tablewrap")}
											style={{ border: "0", marginTop: "12px" }}
											data-native-key="priority-317"
										>
											<table
												className={ui.className("priority-318", "pricetable")}
												style={{ minWidth: "0" }}
												data-native-key="priority-318"
											>
												<thead data-native-key="priority-319">
													<tr
														data-native-key="priority-320"
														onClick={(event) => ui.activate("priority-320", event)}
													>
														{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
													</tr>
												</thead>
												<tbody data-native-key="priority-333">
													{ui.rows(
														"priority-333",
														<>
															{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
															{ui.visible("priority-777") && (
																<tr
																	data-native-key="priority-777"
																	onClick={(event) => ui.activate("priority-777", event)}
																>
																	<td data-native-key="priority-778">
																		<b data-native-key="priority-779">
																			{ui.text(
																				"priority-780",
																				"Electricity (resistance / induction heating)",
																			)}
																		</b>
																		{ui.text("priority-781", " ")}
																		<span
																			className={ui.className("priority-782", "muted")}
																			data-native-key="priority-782"
																		>
																			{ui.text("priority-783", "Electric")}
																		</span>
																	</td>
																	{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
																</tr>
															)}
														</>,
													)}
												</tbody>
											</table>
										</div>
										{ui.text("priority-795", "\n        ")}
										<div
											className={ui.className("priority-796", "note")}
											style={{ marginTop: "8px" }}
											data-native-key="priority-796"
										>
											{ui.text(
												"priority-797",
												"Liquids per litre, solids per kg, electricity per kWh. FO ₹73.30 and tyre oil ₹58 are the Sep-2026 proposal figures; LDO ₹107 reproduces the KNR / K2 per-tonne numbers; every other benchmark is a placeholder for Admin to confirm from supplier invoices. Factors and NCVs are maintained in ",
											)}
											<b data-native-key="priority-798">{ui.text("priority-799", "Masters")}</b>
											{ui.text("priority-800", ". LPG CO₂ 2.9816 kg/kg (GHG Protocol / IPCC 2006).")}
										</div>
										{ui.text("priority-801", "\n      ")}
									</div>
									{ui.text("priority-802", "\n      ")}
									<div className={ui.className("priority-803", "card v11box")} data-native-key="priority-803">
										<h3
											className={ui.className("priority-804", "v11h")}
											aria-expanded={"true"}
											tabIndex={"0"}
											data-native-key="priority-804"
											onClick={(event) => ui.fold("priority-804", event)}
										>
											{ui.text("priority-805", "Follow-up cadence ")}
											<small data-native-key="priority-806">
												{ui.text("priority-807", "auto-suggested dates")}
											</small>
											<span className={ui.className("priority-808", "mk")} data-native-key="priority-808">
												{ui.text("priority-809", "5")}
											</span>
											<button
												type={"button"}
												className={ui.className("priority-810", "v11chev")}
												aria-label={"Fold or open this box"}
												tabIndex={"-1"}
												data-native-key="priority-810"
												onClick={(event) => ui.activate("priority-810", event)}
											></button>
										</h3>
										{ui.text("priority-811", "\n        ")}
										<div
											className={ui.className("priority-812", "checks")}
											style={{ gridTemplateColumns: "1fr 1fr 1fr" }}
											data-native-key="priority-812"
										>
											<div data-native-key="priority-813">
												<b data-native-key="priority-814">{ui.text("priority-815", "New")}</b>
												{ui.text("priority-816", " +2 d")}
											</div>
											<div data-native-key="priority-817">
												<b data-native-key="priority-818">{ui.text("priority-819", "Contacted")}</b>
												{ui.text("priority-820", " +3 d")}
											</div>
											<div data-native-key="priority-821">
												<b data-native-key="priority-822">{ui.text("priority-823", "Qualified")}</b>
												{ui.text("priority-824", " +7 d")}
											</div>
											<div data-native-key="priority-825">
												<b data-native-key="priority-826">{ui.text("priority-827", "Site Survey")}</b>
												{ui.text("priority-828", " +7 d")}
											</div>
											<div data-native-key="priority-829">
												<b data-native-key="priority-830">{ui.text("priority-831", "Proposal Sent")}</b>
												{ui.text("priority-832", " +3 d")}
											</div>
											<div data-native-key="priority-833">
												<b data-native-key="priority-834">{ui.text("priority-835", "Negotiation")}</b>
												{ui.text("priority-836", " +2 d")}
											</div>
											<div data-native-key="priority-837">
												<b data-native-key="priority-838">{ui.text("priority-839", "On Hold")}</b>
												{ui.text("priority-840", " +30 d")}
											</div>
										</div>
										{ui.text("priority-841", "\n      ")}
									</div>
									{ui.text("priority-842", "\n      ")}
									<div className={ui.className("priority-843", "toolbar")} data-native-key="priority-843">
										<button
											className={ui.className("priority-844", "btn primary")}
											type={"button"}
											data-native-key="priority-844"
											onClick={(event) => ui.activate("priority-844", event)}
										>
											{ui.text("priority-845", "Save parameters")}
										</button>
										<button
											className={ui.className("priority-846", "btn")}
											type={"button"}
											data-native-key="priority-846"
											onClick={(event) => ui.activate("priority-846", event)}
										>
											{ui.text("priority-847", "Reset to proposal defaults")}
										</button>
										<span className={ui.className("priority-848", "count")} data-native-key="priority-848">
											{ui.text("priority-849", "Saved by Admin · re-scores 8 leads")}
										</span>
									</div>
									{ui.text("priority-850", "\n    ")}
								</div>
								{ui.text("priority-851", "\n  ")}
							</div>
							<div
								className={ui.className("priority-852", "grid2")}
								style={{ alignItems: "start", marginTop: "16px" }}
								data-native-key="priority-852"
							>
								<div className={ui.className("priority-853", "card v11box")} data-native-key="priority-853">
									<h3
										className={ui.className("priority-854", "v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="priority-854"
										onClick={(event) => ui.fold("priority-854", event)}
									>
										{ui.text("priority-855", "Retail Business — price list & margin ")}
										<small data-native-key="priority-856">
											{ui.text("priority-857", "₹ per cylinder · Admin updates monthly")}
										</small>
										<button
											type={"button"}
											className={ui.className("priority-858", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="priority-858"
											onClick={(event) => ui.activate("priority-858", event)}
										></button>
									</h3>
									<div
										className={ui.className("priority-859", "field")}
										style={{ maxWidth: "220px" }}
										data-native-key="priority-859"
									>
										<label data-native-key="priority-860">{ui.text("priority-861", "Prices as of")}</label>
										<input
											className={ui.className("priority-862", "input mono")}
											id={"v12rpm"}
											data-native-key="priority-862"
											value={ui.value("priority-862", "Dec-2026")}
											onChange={(event) => ui.change("priority-862", event.target.value, event)}
										/>
									</div>
									<div
										className={ui.className("priority-863", "tablewrap")}
										style={{ border: "0", marginTop: "8px" }}
										data-native-key="priority-863"
									>
										<table className={ui.className("priority-864", "v12rp")} data-native-key="priority-864">
											<thead data-native-key="priority-865">
												<tr
													data-native-key="priority-866"
													onClick={(event) => ui.activate("priority-866", event)}
												>
													{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
												</tr>
											</thead>
											<tbody data-native-key="priority-875">
												{ui.rows(
													"priority-875",
													<>
														{__rows6.map((__r) => __tpl6[__r[0]](ui, __r))}
													</>,
												)}
											</tbody>
										</table>
									</div>
									<div
										className={ui.className("priority-936", "grid2")}
										style={{ marginTop: "12px" }}
										data-native-key="priority-936"
									>
										<div className={ui.className("priority-937", "field")} data-native-key="priority-937">
											<label data-native-key="priority-938">
												{ui.text("priority-939", "Score 0 at margin / month (₹)")}
											</label>
											<input
												className={ui.className("priority-940", "input mono")}
												id={"v12lo"}
												data-native-key="priority-940"
												value={ui.value("priority-940", "10000")}
												onChange={(event) => ui.change("priority-940", event.target.value, event)}
											/>
										</div>
										<div className={ui.className("priority-941", "field")} data-native-key="priority-941">
											<label data-native-key="priority-942">
												{ui.text("priority-943", "Score 100 at margin / month (₹)")}
											</label>
											<input
												className={ui.className("priority-944", "input mono")}
												id={"v12hi"}
												data-native-key="priority-944"
												value={ui.value("priority-944", "500000")}
												onChange={(event) => ui.change("priority-944", event.target.value, event)}
											/>
										</div>
									</div>
									<div
										className={ui.className("priority-945", "note")}
										style={{ marginTop: "8px" }}
										data-native-key="priority-945"
									>
										{ui.text(
											"priority-946",
											"Margin = cylinders/month × (our margin − discount we offer). Score is a straight line between the two values above; High ≥ 70 · Medium 45–69 · Low < 45. Our price fills each new cylinder line; the engineer can change it on the lead. Deal value = cylinders/month × our price × 12. ",
										)}
										<span id={"v12rps"} data-native-key="priority-947"></span>
									</div>
								</div>
								<div className={ui.className("priority-948", "card v11box")} data-native-key="priority-948">
									<h3
										className={ui.className("priority-949", "v11h")}
										aria-expanded={"true"}
										tabIndex={"0"}
										data-native-key="priority-949"
										onClick={(event) => ui.fold("priority-949", event)}
									>
										{ui.text("priority-950", "SAAS / TEaaS — score rubric ")}
										<small data-native-key="priority-951">
											{ui.text("priority-952", "100 points · Industrial rubric on the heat load")}
										</small>
										<button
											type={"button"}
											className={ui.className("priority-953", "v11chev")}
											aria-label={"Fold or open this box"}
											tabIndex={"-1"}
											data-native-key="priority-953"
											onClick={(event) => ui.activate("priority-953", event)}
										></button>
									</h3>
									<div
										className={ui.className("priority-954", "tablewrap")}
										style={{ border: "0" }}
										data-native-key="priority-954"
									>
										<table
											className={ui.className("priority-955", "rubric")}
											style={{ minWidth: "0" }}
											data-native-key="priority-955"
										>
											<thead data-native-key="priority-956">
												<tr
													data-native-key="priority-957"
													onClick={(event) => ui.activate("priority-957", event)}
												>
													<th
														className={ui.className("priority-958", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Factor"}
														aria-sort={"none"}
														data-native-key="priority-958"
														onClick={(event) => ui.activate("priority-958", event)}
													>
														{ui.text("priority-959", "Factor")}
													</th>
													<th
														className={ui.className("priority-960", "r gs-h")}
														tabIndex={"0"}
														title={"Sort by Max"}
														aria-sort={"none"}
														data-native-key="priority-960"
														onClick={(event) => ui.activate("priority-960", event)}
													>
														{ui.text("priority-961", "Max")}
													</th>
													<th
														className={ui.className("priority-962", "gs-h")}
														tabIndex={"0"}
														title={"Sort by Rule"}
														aria-sort={"none"}
														data-native-key="priority-962"
														onClick={(event) => ui.activate("priority-962", event)}
													>
														{ui.text("priority-963", "Rule")}
													</th>
												</tr>
											</thead>
											<tbody data-native-key="priority-964">
												{ui.rows(
													"priority-964",
													<>
														{ui.visible("priority-965") && (
															<tr
																data-native-key="priority-965"
																onClick={(event) => ui.activate("priority-965", event)}
															>
																<td data-native-key="priority-966">{ui.text("priority-967", "Heat load")}</td>
																<td
																	className={ui.className("priority-968", "r")}
																	data-native-key="priority-968"
																>
																	{ui.text("priority-969", "30")}
																</td>
																<td data-native-key="priority-970">
																	{ui.text(
																		"priority-971",
																		"kcal/hr (boiler = steam kg/hr × 600): ≥ 30 L = 30 · ≥ 15 L = 25 · ≥ 7.5 L = 18 · ≥ 3 L = 10 · any = 4 · unknown = 0",
																	)}
																</td>
															</tr>
														)}
														{ui.visible("priority-972") && (
															<tr
																data-native-key="priority-972"
																onClick={(event) => ui.activate("priority-972", event)}
															>
																<td data-native-key="priority-973">
																	{ui.text("priority-974", "Customer saving")}
																</td>
																<td
																	className={ui.className("priority-975", "r")}
																	data-native-key="priority-975"
																>
																	{ui.text("priority-976", "20")}
																</td>
																<td data-native-key="priority-977">
																	{ui.text(
																		"priority-978",
																		"fuel bill today − TEaaS bill, ₹/month: ≥ 5 L = 20 · ≥ 3 L = 16 · ≥ 1.5 L = 12 · ≥ 50 k = 7 · positive = 3 · negative or unknown = 0",
																	)}
																</td>
															</tr>
														)}
														{ui.visible("priority-979") && (
															<tr
																data-native-key="priority-979"
																onClick={(event) => ui.activate("priority-979", event)}
															>
																<td data-native-key="priority-980">
																	{ui.text("priority-981", "Fuel today")}
																</td>
																<td
																	className={ui.className("priority-982", "r")}
																	data-native-key="priority-982"
																>
																	{ui.text("priority-983", "15")}
																</td>
																<td data-native-key="priority-984">
																	{ui.text(
																		"priority-985",
																		"Tyre oil 15 · FO / LSHS 13 · LDO 12 · HSD / SKO 10 · coal / biomass 5 · unknown 3 · already gas 0",
																	)}
																</td>
															</tr>
														)}
														{ui.visible("priority-986") && (
															<tr
																data-native-key="priority-986"
																onClick={(event) => ui.activate("priority-986", event)}
															>
																<td data-native-key="priority-987">
																	{ui.text("priority-988", "Contact quality")}
																</td>
																<td
																	className={ui.className("priority-989", "r")}
																	data-native-key="priority-989"
																>
																	{ui.text("priority-990", "15")}
																</td>
																<td data-native-key="priority-991">
																	{ui.text(
																		"priority-992",
																		"Decision-maker 8 / manager or engineer 5 / unknown 2 · +4 contact on file · +3 email on file",
																	)}
																</td>
															</tr>
														)}
														{ui.visible("priority-993") && (
															<tr
																data-native-key="priority-993"
																onClick={(event) => ui.activate("priority-993", event)}
															>
																<td data-native-key="priority-994">{ui.text("priority-995", "Stage")}</td>
																<td
																	className={ui.className("priority-996", "r")}
																	data-native-key="priority-996"
																>
																	{ui.text("priority-997", "20")}
																</td>
																<td data-native-key="priority-998">
																	{ui.text("priority-999", "Same as Industrial")}
																</td>
															</tr>
														)}
													</>,
												)}
											</tbody>
										</table>
									</div>
									<div
										className={ui.className("priority-1000", "note")}
										style={{ marginTop: "8px" }}
										data-native-key="priority-1000"
									>
										{ui.text(
											"priority-1001",
											"Tariffs (₹ per tonne of steam, ₹ per 1,000 kcal) and the contract tenure are entered on each lead.",
										)}
									</div>
								</div>
							</div>
							<div
								className={ui.className("priority-1002", "card v7pb v11box")}
								style={{ marginTop: "16px" }}
								data-native-key="priority-1002"
							>
								<h3
									className={ui.className("priority-1003", "v11h")}
									aria-expanded={"true"}
									tabIndex={"0"}
									data-native-key="priority-1003"
									onClick={(event) => ui.fold("priority-1003", event)}
								>
									{ui.text("priority-1004", "Price basis history ")}
									<small data-native-key="priority-1005">
										{ui.text("priority-1006", "7 records · used by every report")}
									</small>
									<button
										type={"button"}
										className={ui.className("priority-1007", "v11chev")}
										aria-label={"Fold or open this box"}
										tabIndex={"-1"}
										data-native-key="priority-1007"
										onClick={(event) => ui.activate("priority-1007", event)}
									></button>
								</h3>
								<div
									className={ui.className("priority-1008", "note")}
									style={{ margin: "0 0 10px" }}
									data-native-key="priority-1008"
								>
									{ui.text(
										"priority-1009",
										"A record is kept on the 1st of every month and whenever an admin changes a price. Each record applies ",
									)}
									<b data-native-key="priority-1010">{ui.text("priority-1011", "from")}</b>
									{ui.text("priority-1012", " its start date ")}
									<b data-native-key="priority-1013">{ui.text("priority-1014", "until")}</b>
									{ui.text(
										"priority-1015",
										" the date you set — or, if none, until the next record starts. Estimates, scores and every report use the record in force on that date. Next monthly record: ",
									)}
									<b data-native-key="priority-1016">{ui.text("priority-1017", "01-Jan-2027")}</b>
									{ui.text("priority-1018", ".")}
								</div>
								<div className={ui.className("priority-1019", "tablewrap")} data-native-key="priority-1019">
									<table className={ui.className("priority-1020", "v7pbt")} data-native-key="priority-1020">
										<thead data-native-key="priority-1021">
											<tr
												data-native-key="priority-1022"
												onClick={(event) => ui.activate("priority-1022", event)}
											>
												<th
													className={ui.className("priority-1023", "sno")}
													data-native-key="priority-1023"
													onClick={(event) => ui.activate("priority-1023", event)}
												>
													{ui.text("priority-1024", "S.No")}
												</th>
												<th
													data-native-key="priority-1025"
													onClick={(event) => ui.activate("priority-1025", event)}
												></th>
												{__rows7.map((__r) => __tpl7[__r[0]](ui, __r))}
											</tr>
										</thead>
										<tbody data-native-key="priority-1048">
											{ui.rows(
												"priority-1048",
												<>
													{ui.visible("priority-1049") && (
														<tr
															data-pbid={"PB-013"}
															className={ui.className("priority-1049", "on")}
															data-native-key="priority-1049"
															onClick={(event) => ui.activate("priority-1049", event)}
														>
															<td
																className={ui.className("priority-1050", "sno")}
																data-native-key="priority-1050"
															>
																{ui.text("priority-1051", "1")}
															</td>
															<td
																className={ui.className("priority-1052", "nowrap")}
																data-native-key="priority-1052"
															>
																<button
																	type={"button"}
																	className={ui.className("priority-1053", "btn sm")}
																	data-pbedit={"PB-013"}
																	data-native-key="priority-1053"
																	onClick={(event) => ui.activate("priority-1053", event)}
																>
																	{ui.text("priority-1054", "Edit")}
																</button>
															</td>
															<td
																className={ui.className("priority-1055", "nowrap")}
																data-native-key="priority-1055"
															>
																<b data-native-key="priority-1056">
																	{ui.text("priority-1057", "01-Dec-2026")}
																</b>
																{ui.text("priority-1058", " → ")}
																<span
																	className={ui.className("priority-1059", "muted")}
																	data-native-key="priority-1059"
																>
																	{ui.text("priority-1060", "until changed")}
																</span>
																{ui.text("priority-1061", " ")}
																<span
																	className={ui.className("priority-1062", "pill active")}
																	data-native-key="priority-1062"
																>
																	{ui.text("priority-1063", "in force")}
																</span>
																<small
																	className={ui.className("priority-1064", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1064"
																>
																	{ui.text("priority-1065", "PB-013")}
																</small>
															</td>
															{__rows8.map((__r) => __tpl8[__r[0]](ui, __r))}
															<td
																className={ui.className("priority-1084", "nowrap")}
																data-native-key="priority-1084"
															>
																{ui.text("priority-1085", "Rajender Reddy")}
																<small
																	className={ui.className("priority-1086", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1086"
																>
																	{ui.text("priority-1087", "2026-12-01 09:55")}
																</small>
															</td>
														</tr>
													)}
													{ui.visible("priority-1088") && (
														<tr
															data-pbid={"PB-012"}
															className={ui.className("priority-1088", "")}
															data-native-key="priority-1088"
															onClick={(event) => ui.activate("priority-1088", event)}
														>
															<td
																className={ui.className("priority-1089", "sno")}
																data-native-key="priority-1089"
															>
																{ui.text("priority-1090", "2")}
															</td>
															<td
																className={ui.className("priority-1091", "nowrap")}
																data-native-key="priority-1091"
															>
																<button
																	type={"button"}
																	className={ui.className("priority-1092", "btn sm")}
																	data-pbedit={"PB-012"}
																	data-native-key="priority-1092"
																	onClick={(event) => ui.activate("priority-1092", event)}
																>
																	{ui.text("priority-1093", "Edit")}
																</button>
															</td>
															<td
																className={ui.className("priority-1094", "nowrap")}
																data-native-key="priority-1094"
															>
																<b data-native-key="priority-1095">
																	{ui.text("priority-1096", "16-Nov-2026")}
																</b>
																{ui.text("priority-1097", " → ")}
																<span
																	className={ui.className("priority-1098", "muted")}
																	data-native-key="priority-1098"
																>
																	{ui.text("priority-1099", "30-Nov-2026")}
																</span>
																<small
																	className={ui.className("priority-1100", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1100"
																>
																	{ui.text("priority-1101", "PB-012")}
																</small>
															</td>
															{__rows9.map((__r) => __tpl9[__r[0]](ui, __r))}
															<td
																className={ui.className("priority-1118", "v7pbwhy")}
																data-native-key="priority-1118"
															>
																{ui.text(
																	"priority-1119",
																	"Changed by admin · LDO up ₹2.50/L after the refinery revision",
																)}
															</td>
															<td
																className={ui.className("priority-1120", "nowrap")}
																data-native-key="priority-1120"
															>
																{ui.text("priority-1121", "Rajender Reddy")}
																<small
																	className={ui.className("priority-1122", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1122"
																>
																	{ui.text("priority-1123", "2026-11-16 15:30")}
																</small>
															</td>
														</tr>
													)}
													{ui.visible("priority-1124") && (
														<tr
															data-pbid={"PB-011"}
															className={ui.className("priority-1124", "")}
															data-native-key="priority-1124"
															onClick={(event) => ui.activate("priority-1124", event)}
														>
															<td
																className={ui.className("priority-1125", "sno")}
																data-native-key="priority-1125"
															>
																{ui.text("priority-1126", "3")}
															</td>
															<td
																className={ui.className("priority-1127", "nowrap")}
																data-native-key="priority-1127"
															>
																<button
																	type={"button"}
																	className={ui.className("priority-1128", "btn sm")}
																	data-pbedit={"PB-011"}
																	data-native-key="priority-1128"
																	onClick={(event) => ui.activate("priority-1128", event)}
																>
																	{ui.text("priority-1129", "Edit")}
																</button>
															</td>
															<td
																className={ui.className("priority-1130", "nowrap")}
																data-native-key="priority-1130"
															>
																<b data-native-key="priority-1131">
																	{ui.text("priority-1132", "01-Nov-2026")}
																</b>
																{ui.text("priority-1133", " → ")}
																<span
																	className={ui.className("priority-1134", "muted")}
																	data-native-key="priority-1134"
																>
																	{ui.text("priority-1135", "15-Nov-2026")}
																</span>
																<small
																	className={ui.className("priority-1136", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1136"
																>
																	{ui.text("priority-1137", "PB-011")}
																</small>
															</td>
															{__rows10.map((__r) => __tpl10[__r[0]](ui, __r))}
															<td
																className={ui.className("priority-1156", "nowrap")}
																data-native-key="priority-1156"
															>
																{ui.text("priority-1157", "Rajender Reddy")}
																<small
																	className={ui.className("priority-1158", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1158"
																>
																	{ui.text("priority-1159", "2026-11-01 10:10")}
																</small>
															</td>
														</tr>
													)}
													{ui.visible("priority-1160") && (
														<tr
															data-pbid={"PB-010"}
															className={ui.className("priority-1160", "")}
															data-native-key="priority-1160"
															onClick={(event) => ui.activate("priority-1160", event)}
														>
															<td
																className={ui.className("priority-1161", "sno")}
																data-native-key="priority-1161"
															>
																{ui.text("priority-1162", "4")}
															</td>
															<td
																className={ui.className("priority-1163", "nowrap")}
																data-native-key="priority-1163"
															>
																<button
																	type={"button"}
																	className={ui.className("priority-1164", "btn sm")}
																	data-pbedit={"PB-010"}
																	data-native-key="priority-1164"
																	onClick={(event) => ui.activate("priority-1164", event)}
																>
																	{ui.text("priority-1165", "Edit")}
																</button>
															</td>
															<td
																className={ui.className("priority-1166", "nowrap")}
																data-native-key="priority-1166"
															>
																<b data-native-key="priority-1167">
																	{ui.text("priority-1168", "01-Oct-2026")}
																</b>
																{ui.text("priority-1169", " → ")}
																<span
																	className={ui.className("priority-1170", "muted")}
																	data-native-key="priority-1170"
																>
																	{ui.text("priority-1171", "31-Oct-2026")}
																</span>
																<small
																	className={ui.className("priority-1172", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1172"
																>
																	{ui.text("priority-1173", "PB-010")}
																</small>
															</td>
															{__rows11.map((__r) => __tpl11[__r[0]](ui, __r))}
															<td
																className={ui.className("priority-1192", "nowrap")}
																data-native-key="priority-1192"
															>
																{ui.text("priority-1193", "Rajender Reddy")}
																<small
																	className={ui.className("priority-1194", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1194"
																>
																	{ui.text("priority-1195", "2026-10-01 09:40")}
																</small>
															</td>
														</tr>
													)}
													{ui.visible("priority-1196") && (
														<tr
															data-pbid={"PB-009"}
															className={ui.className("priority-1196", "")}
															data-native-key="priority-1196"
															onClick={(event) => ui.activate("priority-1196", event)}
														>
															<td
																className={ui.className("priority-1197", "sno")}
																data-native-key="priority-1197"
															>
																{ui.text("priority-1198", "5")}
															</td>
															<td
																className={ui.className("priority-1199", "nowrap")}
																data-native-key="priority-1199"
															>
																<button
																	type={"button"}
																	className={ui.className("priority-1200", "btn sm")}
																	data-pbedit={"PB-009"}
																	data-native-key="priority-1200"
																	onClick={(event) => ui.activate("priority-1200", event)}
																>
																	{ui.text("priority-1201", "Edit")}
																</button>
															</td>
															<td
																className={ui.className("priority-1202", "nowrap")}
																data-native-key="priority-1202"
															>
																<b data-native-key="priority-1203">
																	{ui.text("priority-1204", "01-Sep-2026")}
																</b>
																{ui.text("priority-1205", " → ")}
																<span
																	className={ui.className("priority-1206", "muted")}
																	data-native-key="priority-1206"
																>
																	{ui.text("priority-1207", "30-Sep-2026")}
																</span>
																<small
																	className={ui.className("priority-1208", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1208"
																>
																	{ui.text("priority-1209", "PB-009")}
																</small>
															</td>
															{__rows12.map((__r) => __tpl12[__r[0]](ui, __r))}
															<td
																className={ui.className("priority-1228", "nowrap")}
																data-native-key="priority-1228"
															>
																{ui.text("priority-1229", "Rajender Reddy")}
																<small
																	className={ui.className("priority-1230", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1230"
																>
																	{ui.text("priority-1231", "2026-09-01 10:20")}
																</small>
															</td>
														</tr>
													)}
													{ui.visible("priority-1232") && (
														<tr
															data-pbid={"PB-008"}
															className={ui.className("priority-1232", "")}
															data-native-key="priority-1232"
															onClick={(event) => ui.activate("priority-1232", event)}
														>
															<td
																className={ui.className("priority-1233", "sno")}
																data-native-key="priority-1233"
															>
																{ui.text("priority-1234", "6")}
															</td>
															<td
																className={ui.className("priority-1235", "nowrap")}
																data-native-key="priority-1235"
															>
																<button
																	type={"button"}
																	className={ui.className("priority-1236", "btn sm")}
																	data-pbedit={"PB-008"}
																	data-native-key="priority-1236"
																	onClick={(event) => ui.activate("priority-1236", event)}
																>
																	{ui.text("priority-1237", "Edit")}
																</button>
															</td>
															<td
																className={ui.className("priority-1238", "nowrap")}
																data-native-key="priority-1238"
															>
																<b data-native-key="priority-1239">
																	{ui.text("priority-1240", "01-Aug-2026")}
																</b>
																{ui.text("priority-1241", " → ")}
																<span
																	className={ui.className("priority-1242", "muted")}
																	data-native-key="priority-1242"
																>
																	{ui.text("priority-1243", "31-Aug-2026")}
																</span>
																<small
																	className={ui.className("priority-1244", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1244"
																>
																	{ui.text("priority-1245", "PB-008")}
																</small>
															</td>
															{__rows13.map((__r) => __tpl13[__r[0]](ui, __r))}
															<td
																className={ui.className("priority-1264", "nowrap")}
																data-native-key="priority-1264"
															>
																{ui.text("priority-1265", "Rajender Reddy")}
																<small
																	className={ui.className("priority-1266", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1266"
																>
																	{ui.text("priority-1267", "2026-08-01 09:50")}
																</small>
															</td>
														</tr>
													)}
													{ui.visible("priority-1268") && (
														<tr
															data-pbid={"PB-007"}
															className={ui.className("priority-1268", "")}
															data-native-key="priority-1268"
															onClick={(event) => ui.activate("priority-1268", event)}
														>
															<td
																className={ui.className("priority-1269", "sno")}
																data-native-key="priority-1269"
															>
																{ui.text("priority-1270", "7")}
															</td>
															<td
																className={ui.className("priority-1271", "nowrap")}
																data-native-key="priority-1271"
															>
																<button
																	type={"button"}
																	className={ui.className("priority-1272", "btn sm")}
																	data-pbedit={"PB-007"}
																	data-native-key="priority-1272"
																	onClick={(event) => ui.activate("priority-1272", event)}
																>
																	{ui.text("priority-1273", "Edit")}
																</button>
															</td>
															<td
																className={ui.className("priority-1274", "nowrap")}
																data-native-key="priority-1274"
															>
																<b data-native-key="priority-1275">
																	{ui.text("priority-1276", "01-Jul-2026")}
																</b>
																{ui.text("priority-1277", " → ")}
																<span
																	className={ui.className("priority-1278", "muted")}
																	data-native-key="priority-1278"
																>
																	{ui.text("priority-1279", "31-Jul-2026")}
																</span>
																<small
																	className={ui.className("priority-1280", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1280"
																>
																	{ui.text("priority-1281", "PB-007")}
																</small>
															</td>
															{__rows14.map((__r) => __tpl14[__r[0]](ui, __r))}
															<td
																className={ui.className("priority-1300", "nowrap")}
																data-native-key="priority-1300"
															>
																{ui.text("priority-1301", "Rajender Reddy")}
																<small
																	className={ui.className("priority-1302", "muted")}
																	style={{ display: "block" }}
																	data-native-key="priority-1302"
																>
																	{ui.text("priority-1303", "2026-07-01 10:05")}
																</small>
															</td>
														</tr>
													)}
												</>,
											)}
										</tbody>
									</table>
								</div>
								<div
									className={ui.className("priority-1304", "toolbar")}
									style={{ marginTop: "10px", display: "flex", gap: "8px", flexWrap: "wrap" }}
									data-native-key="priority-1304"
								>
									<button
										type={"button"}
										className={ui.className("priority-1305", "btn v7pbm")}
										data-native-key="priority-1305"
										onClick={(event) => ui.activate("priority-1305", event)}
									>
										{ui.text("priority-1306", "+ New record (choose dates)")}
									</button>
									<button
										type={"button"}
										className={ui.className("priority-1307", "btn v7pbc")}
										data-native-key="priority-1307"
										onClick={(event) => ui.activate("priority-1307", event)}
									>
										{ui.text("priority-1308", "Download history (CSV)")}
									</button>
									<span
										className={ui.className("priority-1309", "muted")}
										style={{ fontSize: "12px", alignSelf: "center" }}
										data-native-key="priority-1309"
									>
										{ui.text("priority-1310", "Changing a price above and pressing ")}
										<b data-native-key="priority-1311">{ui.text("priority-1312", "Save parameters")}</b>
										{ui.text("priority-1313", " also adds a record, from today.")}
									</span>
								</div>
							</div>
							{ui.text("priority-1314", "\n")}
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
