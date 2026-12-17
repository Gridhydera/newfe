
const __tpl0 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"tasks-cal-" + __r[1]}></rect>)
]
const __rows0 = [
[0,16,"3","3"],
[0,17,"14","3"],
[0,18,"3","14"],
[0,19,"14","14"]
]
const __tpl1 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"tasks-cal-" + __r[1]}>{ui.text("tasks-cal-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows1 = [
[0,221,"Any time"],
[0,223,"Overdue"],
[0,225,"Due today"],
[0,227,"Due this week"],
[0,229,"Next 7 days"],
[0,231,"This month"],
[0,233,"Custom range"]
]
const __tpl2 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"tasks-cal-" + __r[1]}>{ui.text("tasks-cal-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows2 = [
[0,239,"Any age"],
[0,241,"0 – 7 days"],
[0,243,"8 – 15 days"],
[0,245,"16 – 30 days"]
]
const __tpl3 = [
(ui, __r) => (<button key={__r[1]}
									className={ui.className("tasks-cal-" + __r[1], "pc")}
									data-pri={__r[2]}
									type={"button"}
									data-native-key={"tasks-cal-" + __r[1]}
									onClick={(event) => ui.activate("tasks-cal-" + __r[1], event)}
								>
									<i style={{ background: __r[3] }} data-native-key={"tasks-cal-" + (__r[1] + 1)}></i>
									{ui.text("tasks-cal-" + (__r[1] + 2), __r[4])}
								</button>)
]
const __rows3 = [
[0,264,"Urgent","#B5472B","Urgent"],
[0,267,"High","#C9A14A","High"],
[0,270,"Medium","#2F5D8A","Medium"],
[0,273,"Low","#9AA19C","Low"]
]
const __tpl4 = [
(ui, __r) => (<div key={__r[1]} className={ui.className("tasks-cal-" + __r[1], "v4cw")} data-native-key={"tasks-cal-" + __r[1]}>
								{ui.text("tasks-cal-" + (__r[1] + 1), __r[2])}
							</div>),
(ui, __r) => (<div key={__r[1]} className={ui.className("tasks-cal-" + __r[1], "v4cd x")} data-native-key={"tasks-cal-" + __r[1]}></div>),
(ui, __r) => (<div key={__r[1]} className={ui.className("tasks-cal-" + __r[1], "v4cd")} data-native-key={"tasks-cal-" + __r[1]}>
								<b data-native-key={"tasks-cal-" + (__r[1] + 1)}>{ui.text("tasks-cal-" + (__r[1] + 2), __r[2])}</b>
								<a
									href={"#"}
									className={ui.className("tasks-cal-" + (__r[1] + 3), __r[3])}
									data-topen={__r[4]}
									title={__r[5]}
									data-native-key={"tasks-cal-" + (__r[1] + 3)}
									onClick={(event) => ui.activate("tasks-cal-" + (__r[1] + 3), event)}
								>
									{ui.text("tasks-cal-" + (__r[1] + 4), __r[6])}
								</a>
								<a
									href={"#"}
									className={ui.className("tasks-cal-" + (__r[1] + 5), __r[7])}
									data-topen={__r[8]}
									title={__r[9]}
									data-native-key={"tasks-cal-" + (__r[1] + 5)}
									onClick={(event) => ui.activate("tasks-cal-" + (__r[1] + 5), event)}
								>
									{ui.text("tasks-cal-" + (__r[1] + 6), __r[10])}
								</a>
								<a
									href={"#"}
									className={ui.className("tasks-cal-" + (__r[1] + 7), __r[11])}
									data-topen={__r[12]}
									title={__r[13]}
									data-native-key={"tasks-cal-" + (__r[1] + 7)}
									onClick={(event) => ui.activate("tasks-cal-" + (__r[1] + 7), event)}
								>
									{ui.text("tasks-cal-" + (__r[1] + 8), __r[14])}
								</a>
							</div>),
(ui, __r) => (<div key={__r[1]} className={ui.className("tasks-cal-" + __r[1], __r[2])} data-native-key={"tasks-cal-" + __r[1]}>
								<b data-native-key={"tasks-cal-" + (__r[1] + 1)}>{ui.text("tasks-cal-" + (__r[1] + 2), __r[3])}</b>
								<a
									href={"#"}
									className={ui.className("tasks-cal-" + (__r[1] + 3), "v4ce ")}
									data-topen={__r[4]}
									title={__r[5]}
									data-native-key={"tasks-cal-" + (__r[1] + 3)}
									onClick={(event) => ui.activate("tasks-cal-" + (__r[1] + 3), event)}
								>
									{ui.text("tasks-cal-" + (__r[1] + 4), __r[6])}
								</a>
								<a
									href={"#"}
									className={ui.className("tasks-cal-" + (__r[1] + 5), "v4ce ")}
									data-topen={__r[7]}
									title={__r[8]}
									data-native-key={"tasks-cal-" + (__r[1] + 5)}
									onClick={(event) => ui.activate("tasks-cal-" + (__r[1] + 5), event)}
								>
									{ui.text("tasks-cal-" + (__r[1] + 6), __r[9])}
								</a>
								<a
									href={"#"}
									className={ui.className("tasks-cal-" + (__r[1] + 7), "v4ce ")}
									data-topen={__r[10]}
									title={__r[11]}
									data-native-key={"tasks-cal-" + (__r[1] + 7)}
									onClick={(event) => ui.activate("tasks-cal-" + (__r[1] + 7), event)}
								>
									{ui.text("tasks-cal-" + (__r[1] + 8), __r[12])}
								</a>
								<a
									href={"#"}
									className={ui.className("tasks-cal-" + (__r[1] + 9), "v4more")}
									data-tlist={__r[13]}
									data-native-key={"tasks-cal-" + (__r[1] + 9)}
									onClick={(event) => ui.activate("tasks-cal-" + (__r[1] + 9), event)}
								>
									{ui.text("tasks-cal-" + (__r[1] + 10), __r[14])}
								</a>
							</div>)
]
const __rows4 = [
[0,293,"Mon"],
[0,295,"Tue"],
[0,297,"Wed"],
[0,299,"Thu"],
[0,301,"Fri"],
[0,303,"Sat"],
[0,305,"Sun"],
[1,307],
[2,308,"1","v4ce over","TSK-1899","Sri Balaji Family Dhaba – first cylinder delivery · Akshay","Sri Balaji Family Dhaba – first cylinder delivery","v4ce over","TSK-1906","Follow up · Bharat Polymers · Ravi Kumar","Follow up · Bharat Polymers","v4ce over","TSK-1907","Follow up · Cuttack Agro Oils Ltd · Bijay Nayak","Follow up · Cuttack Agro Oils Ltd"],
[2,317,"2","v4ce over","TSK-1851","Annapurna Rice Mills – burner trial report · Anil","Annapurna Rice Mills – burner trial report","v4ce over","TSK-1908","Follow up · KNR Constructions Ltd · Sneha Verma","Follow up · KNR Constructions Ltd","v4ce over","TSK-1909","Follow up · Nellore Aqua Feeds Ltd · Naveen Kumar S","Follow up · Nellore Aqua Feeds Ltd"],
[3,326,"v4cd today","3","TSK-1866","Site survey – Bharat Polymers, Jeedimetla · Ravi Kumar","Site survey – Bharat Polymers, Jeedimetla","TSK-1910","Follow up · Kakatiya Foods · Ravi Kumar","Follow up · Kakatiya Foods","TSK-1911","Follow up · SLMI Infra Projects Pvt Ltd · Sneha Verma","Follow up · SLMI Infra Projects Pvt Ltd","2026-12-03","+2 more"],
[3,337,"v4cd","4","TSK-1873","Send revised quote to MRK Castings · Sneha Verma","Send revised quote to MRK Castings","TSK-1797","Maryadha Ramana – cylinder bank sizing · Naveen Kumar S","Maryadha Ramana – cylinder bank sizing","TSK-1887","Sri Venkateswara Industries – share site photos with design · Anil","Sri Venkateswara Industries – share site photos with design","2026-12-04","+4 more"],
[3,348,"v4cd","5","TSK-1903","Sangam Dhaba – commercial LPG pitch · Sneha Verma","Sangam Dhaba – commercial LPG pitch","TSK-1884","Prepare LPG conversion proposal – Deccan Alloys · Sneha Verma","Prepare LPG conversion proposal – Deccan Alloys","TSK-1915","Assign an owner · Raghava Constructions (India) Pvt Ltd · Dhiraj","Assign an owner · Raghava Constructions (India) Pvt Ltd","2026-12-05","+6 more"],
[3,359,"v4cd","6","TSK-1881","Collect GST certificate from Kakatiya Foods · Ravi Kumar","Collect GST certificate from Kakatiya Foods","TSK-1858","Hotel Minerva – 47.5 kg cylinder trial follow-up · Akshay","Hotel Minerva – 47.5 kg cylinder trial follow-up","TSK-1920","Follow up · Sri Venkateswara Industries · Anil","Follow up · Sri Venkateswara Industries","2026-12-06","+3 more"],
[2,370,"7","v4ce ","TSK-1923","Follow up · Rourkela Steel Re-Rolling Mills Ltd · Bijay Nayak","Follow up · Rourkela Steel Re-Rolling Mills Ltd","v4ce ","TSK-1924","Follow up · Nashik Bio Pharma Ltd · Amit Patil","Follow up · Nashik Bio Pharma Ltd","v4ce ","TSK-1938","Krishna Galvanisers – first call with the plant manager · Bijay Nayak","Krishna Galvanisers – first call with the plant manager"],
[3,379,"v4cd","8","TSK-1702","Krupa Tiffin Centre – manifold installation · Naveen Kumar S","Krupa Tiffin Centre – manifold installation","TSK-1925","Follow up · Venus Polymers · Akshay","Follow up · Venus Polymers","TSK-1926","Assign an owner · Ciro Pharma Pvt Ltd · Dhiraj","Assign an owner · Ciro Pharma Pvt Ltd","2026-12-08","+2 more"]
]
const __tpl5 = [
(ui, __r) => (<div key={__r[1]} className={ui.className("tasks-cal-" + __r[1], "v4cd")} data-native-key={"tasks-cal-" + __r[1]}>
								<b data-native-key={"tasks-cal-" + (__r[1] + 1)}>{ui.text("tasks-cal-" + (__r[1] + 2), __r[2])}</b>
							</div>),
(ui, __r) => (<div key={__r[1]} className={ui.className("tasks-cal-" + __r[1], "v4cd")} data-native-key={"tasks-cal-" + __r[1]}>
								<b data-native-key={"tasks-cal-" + (__r[1] + 1)}>{ui.text("tasks-cal-" + (__r[1] + 2), "15")}</b>
								<a
									href={"#"}
									className={ui.className("tasks-cal-" + (__r[1] + 3), "v4ce ")}
									data-topen={"TSK-1840"}
									title={"Renew PESO licence documents · Swapnil Rawal"}
									data-native-key={"tasks-cal-" + (__r[1] + 3)}
									onClick={(event) => ui.activate("tasks-cal-" + (__r[1] + 3), event)}
								>
									{ui.text("tasks-cal-" + (__r[1] + 4), "Renew PESO licence documents")}
								</a>
								<a
									href={"#"}
									className={ui.className("tasks-cal-" + (__r[1] + 5), "v4ce ")}
									data-topen={"TSK-1930"}
									title={"Follow up · SAPL Industries · Dhiraj"}
									data-native-key={"tasks-cal-" + (__r[1] + 5)}
									onClick={(event) => ui.activate("tasks-cal-" + (__r[1] + 5), event)}
								>
									{ui.text("tasks-cal-" + (__r[1] + 6), "Follow up · SAPL Industries")}
								</a>
							</div>),
(ui, __r) => (<div key={__r[1]} className={ui.className("tasks-cal-" + __r[1], "v4cd x")} data-native-key={"tasks-cal-" + __r[1]}></div>)
]
const __rows5 = [
[0,412,"13"],
[0,415,"14"],
[1,418],
[0,425,"16"],
[0,428,"17"],
[0,431,"18"],
[0,434,"19"],
[0,437,"20"],
[0,440,"21"],
[0,443,"22"],
[0,446,"23"],
[0,449,"24"],
[0,452,"25"],
[0,455,"26"],
[0,458,"27"],
[0,461,"28"],
[0,464,"29"],
[0,467,"30"],
[0,470,"31"],
[2,473],
[2,474],
[2,475]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksCalScreen({ ui, shell = false }) {
	if (shell) return <TasksCalContent ui={ui} />;
	return (
		<div className="native-document native-shared" data-native-screen="tasks-cal">
			<aside className={ui.className("tasks-cal-1", "side")} data-native-key="tasks-cal-1">
				{ui.text("tasks-cal-2", "\n  ")}
				<div className={ui.className("tasks-cal-3", "brand")} data-native-key="tasks-cal-3">
					<img
						className={ui.className("tasks-cal-4", "v11lock")}
						alt={"Clear Energy · Grid"}
						src={"/assets/89cf749235ef1a9bbc.png"}
						data-native-key="tasks-cal-4"
					/>
				</div>
				{ui.text("tasks-cal-5", "\n  ")}
				<nav
					className={ui.className("tasks-cal-6", "nav")}
					id={"nav"}
					aria-label={"Grid menu"}
					data-native-key="tasks-cal-6"
				>
					<a
						href={"#"}
						data-v4={"today"}
						data-r={"today"}
						title={"Opens the Today tab"}
						data-native-key="tasks-cal-7"
						onClick={(event) => ui.activate("tasks-cal-7", event)}
					>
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
							data-native-key="tasks-cal-8"
						>
							<circle cx={"12"} cy={"12"} r={"10"} data-native-key="tasks-cal-9"></circle>
							<path d={"M12 6v6l4 2"} data-native-key="tasks-cal-10"></path>
						</svg>
						{ui.text("tasks-cal-11", "Today")}
						<span className={ui.className("tasks-cal-12", "nw")} data-native-key="tasks-cal-12">
							{ui.text("tasks-cal-13", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"dashboard"}
						data-r={"dash"}
						title={"Opens the Dashboard tab"}
						data-native-key="tasks-cal-14"
						onClick={(event) => ui.activate("tasks-cal-14", event)}
					>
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
							data-native-key="tasks-cal-15"
						>
							{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
						</svg>
						{ui.text("tasks-cal-20", "Dashboard")}
						<span className={ui.className("tasks-cal-21", "nw")} data-native-key="tasks-cal-21">
							{ui.text("tasks-cal-22", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"task-filters"}
						data-r={"tasks"}
						className={ui.className("tasks-cal-23", "on")}
						aria-current={"page"}
						title={"Opens the Tasks tab"}
						data-native-key="tasks-cal-23"
						onClick={(event) => ui.activate("tasks-cal-23", event)}
					>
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
							data-native-key="tasks-cal-24"
						>
							<rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="tasks-cal-25"></rect>
							<path d={"M9 11l2 2 4-4"} data-native-key="tasks-cal-26"></path>
						</svg>
						{ui.text("tasks-cal-27", "Tasks")}
						<span
							className={ui.className("tasks-cal-28", "cnt")}
							data-v6cnt={"task-filters"}
							data-native-key="tasks-cal-28"
							onClick={(event) => ui.activate("tasks-cal-28", event)}
						>
							{ui.text("tasks-cal-29", "50")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leads"}
						data-r={""}
						title={"Opens the Leads tab"}
						data-native-key="tasks-cal-30"
						onClick={(event) => ui.activate("tasks-cal-30", event)}
					>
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
							data-native-key="tasks-cal-31"
						>
							<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="tasks-cal-32"></path>
						</svg>
						{ui.text("tasks-cal-33", "Leads")}
						<span
							className={ui.className("tasks-cal-34", "cnt")}
							data-v6cnt={"leads"}
							data-native-key="tasks-cal-34"
							onClick={(event) => ui.activate("tasks-cal-34", event)}
						>
							{ui.text("tasks-cal-35", "26")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"vendors"}
						data-r={""}
						title={"Opens the Vendors tab"}
						data-native-key="tasks-cal-36"
						onClick={(event) => ui.activate("tasks-cal-36", event)}
					>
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
							data-native-key="tasks-cal-37"
						>
							<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="tasks-cal-38"></path>
							<circle cx={"7"} cy={"17"} r={"2"} data-native-key="tasks-cal-39"></circle>
							<circle cx={"17"} cy={"17"} r={"2"} data-native-key="tasks-cal-40"></circle>
						</svg>
						{ui.text("tasks-cal-41", "Vendors")}
						<span
							className={ui.className("tasks-cal-42", "cnt")}
							data-v6cnt={"vendors"}
							data-native-key="tasks-cal-42"
							onClick={(event) => ui.activate("tasks-cal-42", event)}
						>
							{ui.text("tasks-cal-43", "8")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"inventory"}
						data-r={""}
						title={"Opens the Inventory tab"}
						data-native-key="tasks-cal-44"
						onClick={(event) => ui.activate("tasks-cal-44", event)}
					>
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
							data-native-key="tasks-cal-45"
						>
							<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="tasks-cal-46"></path>
							<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="tasks-cal-47"></path>
						</svg>
						{ui.text("tasks-cal-48", "Inventory")}
						<span className={ui.className("tasks-cal-49", "nw")} data-native-key="tasks-cal-49">
							{ui.text("tasks-cal-50", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"people"}
						data-r={"people"}
						title={"Opens the People tab"}
						data-native-key="tasks-cal-51"
						onClick={(event) => ui.activate("tasks-cal-51", event)}
					>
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
							data-native-key="tasks-cal-52"
						>
							<circle cx={"9"} cy={"7"} r={"4"} data-native-key="tasks-cal-53"></circle>
							<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="tasks-cal-54"></path>
						</svg>
						{ui.text("tasks-cal-55", "People")}
						<span className={ui.className("tasks-cal-56", "nw")} data-native-key="tasks-cal-56">
							{ui.text("tasks-cal-57", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leave-appeals"}
						data-r={"leave"}
						title={"Opens the Leave tab"}
						data-native-key="tasks-cal-58"
						onClick={(event) => ui.activate("tasks-cal-58", event)}
					>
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
							data-native-key="tasks-cal-59"
						>
							<rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="tasks-cal-60"></rect>
							<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="tasks-cal-61"></path>
						</svg>
						{ui.text("tasks-cal-62", "Leave")}
						<span className={ui.className("tasks-cal-63", "nw")} data-native-key="tasks-cal-63">
							{ui.text("tasks-cal-64", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"field-activity"}
						data-r={""}
						title={"Opens the Field Activity tab"}
						data-native-key="tasks-cal-65"
						onClick={(event) => ui.activate("tasks-cal-65", event)}
					>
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
							data-native-key="tasks-cal-66"
						>
							<circle cx={"12"} cy={"10"} r={"3"} data-native-key="tasks-cal-67"></circle>
							<path
								d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
								data-native-key="tasks-cal-68"
							></path>
						</svg>
						{ui.text("tasks-cal-69", "Field Activity")}
					</a>
					<a
						href={"#"}
						data-v4={"announcements"}
						data-r={"ann"}
						title={"Opens the Announcements tab"}
						data-native-key="tasks-cal-70"
						onClick={(event) => ui.activate("tasks-cal-70", event)}
					>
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
							data-native-key="tasks-cal-71"
						>
							<path
								d={
									"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
								}
								data-native-key="tasks-cal-72"
							></path>
						</svg>
						{ui.text("tasks-cal-73", "Announcements")}
						<span className={ui.className("tasks-cal-74", "nw")} data-native-key="tasks-cal-74">
							{ui.text("tasks-cal-75", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reports"}
						data-r={""}
						title={"Opens the Reports tab"}
						data-native-key="tasks-cal-76"
						onClick={(event) => ui.activate("tasks-cal-76", event)}
					>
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
							data-native-key="tasks-cal-77"
						>
							<path d={"M3 3v18h18"} data-native-key="tasks-cal-78"></path>
							<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="tasks-cal-79"></rect>
							<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="tasks-cal-80"></rect>
							<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="tasks-cal-81"></rect>
						</svg>
						{ui.text("tasks-cal-82", "Reports")}
					</a>
					<h6 data-native-key="tasks-cal-83">{ui.text("tasks-cal-84", "Admin")}</h6>
					<a
						href={"#"}
						data-v4={"priority"}
						data-r={""}
						title={"Opens the Priority parameters tab"}
						data-native-key="tasks-cal-85"
						onClick={(event) => ui.activate("tasks-cal-85", event)}
					>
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
							data-native-key="tasks-cal-86"
						>
							<path
								d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
								data-native-key="tasks-cal-87"
							></path>
						</svg>
						{ui.text("tasks-cal-88", "Priority parameters")}
					</a>
					<a
						href={"#"}
						data-v4={"masters"}
						data-r={""}
						title={"Opens the Masters tab"}
						data-native-key="tasks-cal-89"
						onClick={(event) => ui.activate("tasks-cal-89", event)}
					>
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
							data-native-key="tasks-cal-90"
						>
							<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="tasks-cal-91"></ellipse>
							<path
								d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
								data-native-key="tasks-cal-92"
							></path>
						</svg>
						{ui.text("tasks-cal-93", "Masters")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:roles"}
						data-r={"settings"}
						title={"Opens the Users & permissions tab"}
						data-native-key="tasks-cal-94"
						onClick={(event) => ui.activate("tasks-cal-94", event)}
					>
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
							data-native-key="tasks-cal-95"
						>
							<path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="tasks-cal-96"></path>
							<path d={"M9 12l2 2 4-4"} data-native-key="tasks-cal-97"></path>
						</svg>
						{ui.text("tasks-cal-98", "Users & permissions")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:offices"}
						data-r={"settings"}
						title={"Opens the Offices tab"}
						data-native-key="tasks-cal-99"
						onClick={(event) => ui.activate("tasks-cal-99", event)}
					>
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
							data-native-key="tasks-cal-100"
						>
							<path
								d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
								data-native-key="tasks-cal-101"
							></path>
						</svg>
						{ui.text("tasks-cal-102", "Offices")}
					</a>
					<a
						href={"#"}
						data-v4={"system-activity"}
						data-r={""}
						title={"Opens the System activity tab"}
						data-native-key="tasks-cal-103"
						onClick={(event) => ui.activate("tasks-cal-103", event)}
					>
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
							data-native-key="tasks-cal-104"
						>
							<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="tasks-cal-105"></path>
						</svg>
						{ui.text("tasks-cal-106", "System activity")}
						<span className={ui.className("tasks-cal-107", "nw")} data-native-key="tasks-cal-107">
							{ui.text("tasks-cal-108", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:timings"}
						data-r={"settings"}
						title={"Opens the Reporting timings tab"}
						data-native-key="tasks-cal-109"
						onClick={(event) => ui.activate("tasks-cal-109", event)}
					>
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
							data-native-key="tasks-cal-110"
						>
							<circle cx={"12"} cy={"13"} r={"8"} data-native-key="tasks-cal-111"></circle>
							<path d={"M12 9v4l2 2M10 2h4"} data-native-key="tasks-cal-112"></path>
						</svg>
						{ui.text("tasks-cal-113", "Reporting timings")}
						<span className={ui.className("tasks-cal-114", "nw")} data-native-key="tasks-cal-114">
							{ui.text("tasks-cal-115", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:general"}
						data-r={"settings"}
						title={"Opens the Settings tab"}
						data-native-key="tasks-cal-116"
						onClick={(event) => ui.activate("tasks-cal-116", event)}
					>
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
							data-native-key="tasks-cal-117"
						>
							<circle cx={"12"} cy={"12"} r={"3"} data-native-key="tasks-cal-118"></circle>
							<path
								d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
								data-native-key="tasks-cal-119"
							></path>
						</svg>
						{ui.text("tasks-cal-120", "Settings")}
					</a>
					<a
						href={"#"}
						data-v4={"task-filters:trash"}
						data-r={"tasks"}
						title={"Opens the Trash tab"}
						data-native-key="tasks-cal-121"
						onClick={(event) => ui.activate("tasks-cal-121", event)}
					>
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
							data-native-key="tasks-cal-122"
						>
							<path
								d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
								data-native-key="tasks-cal-123"
							></path>
						</svg>
						{ui.text("tasks-cal-124", "Trash")}
						<span className={ui.className("tasks-cal-125", "nw")} data-native-key="tasks-cal-125">
							{ui.text("tasks-cal-126", "new")}
						</span>
					</a>
				</nav>
				{ui.text("tasks-cal-127", "\n  ")}
				<div
					className={ui.className("tasks-cal-128", "side-foot")}
					id={"sfoot"}
					role={"button"}
					tabIndex={"0"}
					title={"Account · profile, help, sign out"}
					data-native-key="tasks-cal-128"
					onClick={(event) => ui.account(event)}
				>
					<div
						className={ui.className("tasks-cal-129", "av")}
						style={{
							background: "#C8183A",
							color: "#fff",
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							fontWeight: "700",
						}}
						data-native-key="tasks-cal-129"
					>
						{ui.identity("initials")}
					</div>
					<div data-native-key="tasks-cal-131">
						<div className={ui.className("tasks-cal-132", "ws-name")} data-native-key="tasks-cal-132">
							{ui.identity("name")}
						</div>
						<div className={ui.className("tasks-cal-134", "ws-meta")} data-native-key="tasks-cal-134">
							{ui.identity("meta")}
						</div>
					</div>
				</div>
				{ui.text("tasks-cal-136", "\n")}
			</aside>
			{ui.text("tasks-cal-137", "\n")}
			<div className={ui.className("tasks-cal-138", "main")} data-native-key="tasks-cal-138">
				{ui.text("tasks-cal-139", "\n  ")}
				<header className={ui.className("tasks-cal-140", "top")} data-native-key="tasks-cal-140">
					{ui.text("tasks-cal-141", "\n    ")}
					<div
						className={ui.className("tasks-cal-142", "crumb")}
						id={"crumb"}
						data-native-key="tasks-cal-142"
					>
						{ui.text("tasks-cal-143", "Workspace › ")}
						<b data-native-key="tasks-cal-144">{ui.text("tasks-cal-145", "Tasks")}</b>
					</div>
					{ui.text("tasks-cal-146", "\n    ")}
					<div
						className={ui.className("tasks-cal-147", "gsearch")}
						role={"button"}
						tabIndex={"0"}
						title={"Search · ⌘K"}
						data-native-key="tasks-cal-147"
						onClick={(event) => ui.activate("tasks-cal-147", event)}
					>
						<svg
							width={"14"}
							height={"14"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"currentColor"}
							strokeWidth={"2"}
							data-native-key="tasks-cal-148"
						>
							<circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-cal-149"></circle>
							<path d={"m20 20-3.5-3.5"} data-native-key="tasks-cal-150"></path>
						</svg>
						{ui.text("tasks-cal-151", "Search tasks, leads, people…")}
					</div>
					{ui.text("tasks-cal-152", "\n    ")}
					{ui.text("tasks-cal-153", "\n    ")}
					<div
						className={ui.className("tasks-cal-154", "me")}
						id={"me"}
						role={"button"}
						tabIndex={"0"}
						title={"Account · profile, help, sign out"}
						data-native-key="tasks-cal-154"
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
							data-native-key="tasks-cal-155"
						>
							<path
								d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
								data-native-key="tasks-cal-156"
							></path>
						</svg>
						<span
							className={ui.className("tasks-cal-157", "avt")}
							title={"Rajender Reddy"}
							style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
							data-native-key="tasks-cal-157"
						>
							{ui.identity("initials")}
						</span>
						<div data-native-key="tasks-cal-159">
							<b data-native-key="tasks-cal-160">{ui.identity("name")}</b>
							<small data-native-key="tasks-cal-162">{ui.identity("role")}</small>
						</div>
					</div>
					{ui.text("tasks-cal-164", "\n  ")}
				</header>
				{ui.text("tasks-cal-165", "\n  ")}
				<TasksCalContent ui={ui} />
				{ui.text("tasks-cal-476", "\n")}
			</div>
			{ui.text("tasks-cal-477", "\n")}
			<div
				className={ui.className("tasks-cal-478", "toast")}
				id={"toast"}
				data-native-key="tasks-cal-478"
			></div>
			{ui.text("tasks-cal-479", "\n\n\n\n")}
		</div>
	);
}
function TasksCalContent({ ui }) {
	return (
				<div className={ui.className("tasks-cal-166", "wrap")} id={"view"} data-native-key="tasks-cal-166">
					<button
						className={ui.className("tasks-cal-167", "back")}
						id={"tback"}
						type={"button"}
						data-native-key="tasks-cal-167"
						onClick={(event) => ui.activate("tasks-cal-167", event)}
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
							data-native-key="tasks-cal-168"
						>
							<path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-cal-169"></path>
						</svg>
						{ui.text("tasks-cal-170", " Back to Today")}
					</button>
					<div className={ui.className("tasks-cal-171", "vt")} data-native-key="tasks-cal-171">
						<button
							data-v={"board"}
							type={"button"}
							data-native-key="tasks-cal-172"
							onClick={(event) => ui.activate("tasks-cal-172", event)}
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
								data-native-key="tasks-cal-173"
							>
								<rect
									x={"3"}
									y={"4"}
									width={"5"}
									height={"16"}
									rx={"1"}
									data-native-key="tasks-cal-174"
								></rect>
								<rect
									x={"10"}
									y={"4"}
									width={"5"}
									height={"11"}
									rx={"1"}
									data-native-key="tasks-cal-175"
								></rect>
								<rect
									x={"17"}
									y={"4"}
									width={"4"}
									height={"7"}
									rx={"1"}
									data-native-key="tasks-cal-176"
								></rect>
							</svg>
							{ui.text("tasks-cal-177", "Board")}
						</button>
						<button
							data-v={"list"}
							type={"button"}
							data-native-key="tasks-cal-178"
							onClick={(event) => ui.activate("tasks-cal-178", event)}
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
								data-native-key="tasks-cal-179"
							>
								<path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="tasks-cal-180"></path>
							</svg>
							{ui.text("tasks-cal-181", "List")}
						</button>
						<button
							data-v={"cal"}
							className={ui.className("tasks-cal-182", "on")}
							type={"button"}
							data-native-key="tasks-cal-182"
							onClick={(event) => ui.activate("tasks-cal-182", event)}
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
								data-native-key="tasks-cal-183"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="tasks-cal-184"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="tasks-cal-185"></path>
							</svg>
							{ui.text("tasks-cal-186", "Calendar")}
						</button>
						<button
							data-v={"tl"}
							type={"button"}
							data-native-key="tasks-cal-187"
							onClick={(event) => ui.activate("tasks-cal-187", event)}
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
								data-native-key="tasks-cal-188"
							>
								<path d={"M4 20V10M10 20V4M16 20v-7M22 20H2"} data-native-key="tasks-cal-189"></path>
							</svg>
							{ui.text("tasks-cal-190", "Timeline")}
						</button>
						<div className={ui.className("tasks-cal-191", "r")} data-native-key="tasks-cal-191">
							<button
								className={ui.className("tasks-cal-192", "btn ghost")}
								id={"ttrash"}
								type={"button"}
								data-native-key="tasks-cal-192"
								onClick={(event) => ui.activate("tasks-cal-192", event)}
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
									data-native-key="tasks-cal-193"
								>
									<path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-cal-194"></path>
								</svg>
								{ui.text("tasks-cal-195", "Trash · 1")}
							</button>
							<button
								className={ui.className("tasks-cal-196", "btn pri")}
								id={"tnew"}
								type={"button"}
								data-native-key="tasks-cal-196"
								onClick={(event) => ui.activate("tasks-cal-196", event)}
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
									data-native-key="tasks-cal-197"
								>
									<path d={"M12 5v14M5 12h14"} data-native-key="tasks-cal-198"></path>
								</svg>
								{ui.text("tasks-cal-199", "New task")}
							</button>
						</div>
					</div>
					<div className={ui.className("tasks-cal-200", "fbar")} data-native-key="tasks-cal-200">
						<div className={ui.className("tasks-cal-201", "fl")} data-native-key="tasks-cal-201">
							<label data-native-key="tasks-cal-202">{ui.text("tasks-cal-203", "Search")}</label>
							<label
								className={ui.className("tasks-cal-204", "pill")}
								style={{ padding: "6px 12px" }}
								data-native-key="tasks-cal-204"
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
									data-native-key="tasks-cal-205"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-cal-206"></circle>
									<path d={"m20 20-3.5-3.5"} data-native-key="tasks-cal-207"></path>
								</svg>
								<input
									id={"tq"}
									placeholder={"Task or customer"}
									style={{ width: "150px" }}
									data-native-key="tasks-cal-208"
									value={ui.value("tasks-cal-208", "")}
									onChange={(event) => ui.change("tasks-cal-208", event.target.value, event)}
								/>
							</label>
						</div>
						<div className={ui.className("tasks-cal-209", "fl")} data-native-key="tasks-cal-209">
							<label data-native-key="tasks-cal-210">{ui.text("tasks-cal-211", "Date")}</label>
							<div className={ui.className("tasks-cal-212", "grp")} data-native-key="tasks-cal-212">
								<select
									className={ui.className("tasks-cal-213", "sel")}
									id={"tfield"}
									data-native-key="tasks-cal-213"
									value={ui.value("tasks-cal-213", "due")}
									onChange={(event) => ui.change("tasks-cal-213", event.target.value, event)}
								>
									<option data-native-key="tasks-cal-214">{ui.text("tasks-cal-215", "Due date")}</option>
									<option data-native-key="tasks-cal-216">{ui.text("tasks-cal-217", "Created date")}</option>
									<option data-native-key="tasks-cal-218">{ui.text("tasks-cal-219", "Last modified")}</option>
								</select>
								<select
									className={ui.className("tasks-cal-220", "sel")}
									id={"tdate"}
									data-native-key="tasks-cal-220"
									value={ui.value("tasks-cal-220", "any")}
									onChange={(event) => ui.change("tasks-cal-220", event.target.value, event)}
								>
									{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
								</select>
							</div>
						</div>
						<div className={ui.className("tasks-cal-235", "fl")} data-native-key="tasks-cal-235">
							<label title={"Days since the task was created"} data-native-key="tasks-cal-236">
								{ui.text("tasks-cal-237", "Age · days open")}
							</label>
							<select
								className={ui.className("tasks-cal-238", "sel")}
								id={"tage"}
								data-native-key="tasks-cal-238"
								value={ui.value("tasks-cal-238", "any")}
								onChange={(event) => ui.change("tasks-cal-238", event.target.value, event)}
							>
								{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
								<option data-native-key="tasks-cal-247">
									{ui.text("tasks-cal-248", "More than 30 days")}
								</option>
							</select>
						</div>
						<div className={ui.className("tasks-cal-249", "fl")} data-native-key="tasks-cal-249">
							<label data-native-key="tasks-cal-250">{ui.text("tasks-cal-251", "Member name")}</label>
							<div className={ui.className("tasks-cal-252", "mdd")} data-native-key="tasks-cal-252">
								<button
									className={ui.className("tasks-cal-253", "mbtn")}
									id={"tmem"}
									type={"button"}
									data-native-key="tasks-cal-253"
									onClick={(event) => ui.activate("tasks-cal-253", event)}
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
										data-native-key="tasks-cal-254"
									>
										<circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="tasks-cal-255"></circle>
										<path
											d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
											data-native-key="tasks-cal-256"
										></path>
									</svg>
									{ui.text("tasks-cal-257", "All members")}
									<svg
										width={"13"}
										height={"13"}
										viewBox={"0 0 24 24"}
										fill={"none"}
										stroke={"currentColor"}
										strokeWidth={"1.8"}
										strokeLinecap={"round"}
										strokeLinejoin={"round"}
										data-native-key="tasks-cal-258"
									>
										<path d={"m6 9 6 6 6-6"} data-native-key="tasks-cal-259"></path>
									</svg>
								</button>
							</div>
						</div>
						<div className={ui.className("tasks-cal-260", "fl")} data-native-key="tasks-cal-260">
							<label data-native-key="tasks-cal-261">{ui.text("tasks-cal-262", "Priority")}</label>
							<div className={ui.className("tasks-cal-263", "grp")} data-native-key="tasks-cal-263">
								{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
							</div>
						</div>
					</div>
					<div id={"tres"} data-native-key="tasks-cal-276">
						<div className={ui.className("tasks-cal-277", "afl")} data-native-key="tasks-cal-277">
							<span data-native-key="tasks-cal-278">
								{ui.text("tasks-cal-279", "Showing ")}
								<b style={{ color: "var(--ink)" }} data-native-key="tasks-cal-280">
									{ui.text("tasks-cal-281", String(ui.taskCalendar?.filteredCount ?? 0))}
								</b>
								{ui.text("tasks-cal-282", ` of ${ui.taskCalendar?.totalCount ?? 0} tasks`)}
							</span>
						</div>
						<div className={ui.className("tasks-cal-283", "fbar v4fb")} data-native-key="tasks-cal-283">
							<button
								className={ui.className("tasks-cal-284", "btn sm")}
								data-tcm={"-1"}
								aria-label={"Previous month"}
								type={"button"}
								data-native-key="tasks-cal-284"
								onClick={(event) => ui.activate("tasks-cal-284", event)}
							>
								{ui.text("tasks-cal-285", "‹")}
							</button>
							<b style={{ minWidth: "130px", textAlign: "center" }} data-native-key="tasks-cal-286">
								{ui.text("tasks-cal-287", ui.taskCalendar?.monthLabel || "Calendar")}
							</b>
							<button
								className={ui.className("tasks-cal-288", "btn sm")}
								data-tcm={"1"}
								aria-label={"Next month"}
								type={"button"}
								data-native-key="tasks-cal-288"
								onClick={(event) => ui.activate("tasks-cal-288", event)}
							>
								{ui.text("tasks-cal-289", "›")}
							</button>
							<span className={ui.className("tasks-cal-290", "note")} data-native-key="tasks-cal-290">
								{ui.text("tasks-cal-291", "Tasks placed on their due date")}
							</span>
						</div>
						<div className="v4cal tasks-calendar-live">
							{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <div className="v4cw" key={day}>{day}</div>)}
							{(ui.taskCalendar?.cells || []).map((cell) => (
								<div className={`v4cd${cell.inMonth ? '' : ' x'}${cell.date === ui.taskCalendar?.today ? ' today' : ''}`} key={cell.date}>
									<b>{cell.day}</b>
									{cell.tasks.slice(0, 3).map((task) => (
										<a href="#" className={`v4ce${task.done ? ' done' : ''}`} key={task.id} title={`${task.displayTitle} · ${task.priority || 'No priority'}${task.assigneeNames ? ` · ${task.assigneeNames}` : ''}`} onClick={(event) => { event.preventDefault(); ui.openTask(task.id) }}>{task.displayTitle}</a>
									))}
									{cell.tasks.length > 3 && <span className="v4more" title={cell.tasks.slice(3).map((task) => task.displayTitle).join('\n')}>+{cell.tasks.length - 3} more</span>}
								</div>
							))}
						</div>
						<div className="tasks-calendar-static" aria-hidden="true">
						<div className={ui.className("tasks-cal-292", "v4cal")} data-native-key="tasks-cal-292">
							{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
							<div className={ui.className("tasks-cal-390", "v4cd")} data-native-key="tasks-cal-390">
								<b data-native-key="tasks-cal-391">{ui.text("tasks-cal-392", "9")}</b>
								<a
									href={"#"}
									className={ui.className("tasks-cal-393", "v4ce ")}
									data-topen={"TSK-1928"}
									title={"Follow up · Hubli Textile Processors · Ravi Teja"}
									data-native-key="tasks-cal-393"
									onClick={(event) => ui.activate("tasks-cal-393", event)}
								>
									{ui.text("tasks-cal-394", "Follow up · Hubli Textile Processors")}
								</a>
								<a
									href={"#"}
									className={ui.className("tasks-cal-395", "v4ce ")}
									data-topen={"TSK-1933"}
									title={
										"Hyderabad Food Court Co. – site visit at the Hitec City food court · Naveen Kumar S"
									}
									data-native-key="tasks-cal-395"
									onClick={(event) => ui.activate("tasks-cal-395", event)}
								>
									{ui.text(
										"tasks-cal-396",
										"Hyderabad Food Court Co. – site visit at the Hitec City food court",
									)}
								</a>
							</div>
							<div className={ui.className("tasks-cal-397", "v4cd")} data-native-key="tasks-cal-397">
								<b data-native-key="tasks-cal-398">{ui.text("tasks-cal-399", "10")}</b>
								<a
									href={"#"}
									className={ui.className("tasks-cal-400", "v4ce ")}
									data-topen={"TSK-1904"}
									title={"Khadyam Tiffins – collect KYC documents · Sneha Verma"}
									data-native-key="tasks-cal-400"
									onClick={(event) => ui.activate("tasks-cal-400", event)}
								>
									{ui.text("tasks-cal-401", "Khadyam Tiffins – collect KYC documents")}
								</a>
								<a
									href={"#"}
									className={ui.className("tasks-cal-402", "v4ce ")}
									data-topen={"TSK-1929"}
									title={"Follow up · Utkal Dairy Cooperative · Bijay Nayak"}
									data-native-key="tasks-cal-402"
									onClick={(event) => ui.activate("tasks-cal-402", event)}
								>
									{ui.text("tasks-cal-403", "Follow up · Utkal Dairy Cooperative")}
								</a>
							</div>
							<div className={ui.className("tasks-cal-404", "v4cd")} data-native-key="tasks-cal-404">
								<b data-native-key="tasks-cal-405">{ui.text("tasks-cal-406", "11")}</b>
							</div>
							<div className={ui.className("tasks-cal-407", "v4cd")} data-native-key="tasks-cal-407">
								<b data-native-key="tasks-cal-408">{ui.text("tasks-cal-409", "12")}</b>
								<a
									href={"#"}
									className={ui.className("tasks-cal-410", "v4ce ")}
									data-topen={"TSK-1879"}
									title={"Vendor KYC – Shree Gas Equipments · Swapnil Rawal"}
									data-native-key="tasks-cal-410"
									onClick={(event) => ui.activate("tasks-cal-410", event)}
								>
									{ui.text("tasks-cal-411", "Vendor KYC – Shree Gas Equipments")}
								</a>
							</div>
							{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
						</div>
						</div>
					</div>
				</div>
	);
}
