
const __tpl0 = [
(ui, __r) => (<rect key={__r[1]} x={__r[2]} y={__r[3]} width={"7"} height={"7"} data-native-key={"tasks-tl-" + __r[1]}></rect>)
]
const __rows0 = [
[0,16,"3","3"],
[0,17,"14","3"],
[0,18,"3","14"],
[0,19,"14","14"]
]
const __tpl1 = [
(ui, __r) => (<option key={__r[1]} data-native-key={"tasks-tl-" + __r[1]}>{ui.text("tasks-tl-" + (__r[1] + 1), __r[2])}</option>)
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
(ui, __r) => (<option key={__r[1]} data-native-key={"tasks-tl-" + __r[1]}>{ui.text("tasks-tl-" + (__r[1] + 1), __r[2])}</option>)
]
const __rows2 = [
[0,239,"Any age"],
[0,241,"0 – 7 days"],
[0,243,"8 – 15 days"],
[0,245,"16 – 30 days"],
[0,247,"More than 30 days"]
]
const __tpl3 = [
(ui, __r) => (<button key={__r[1]}
									className={ui.className("tasks-tl-" + __r[1], "pc")}
									data-pri={__r[2]}
									type={"button"}
									data-native-key={"tasks-tl-" + __r[1]}
									onClick={(event) => ui.activate("tasks-tl-" + __r[1], event)}
								>
									<i style={{ background: __r[3] }} data-native-key={"tasks-tl-" + (__r[1] + 1)}></i>
									{ui.text("tasks-tl-" + (__r[1] + 2), __r[4])}
								</button>)
]
const __rows3 = [
[0,264,"Urgent","#B5472B","Urgent"],
[0,267,"High","#C9A14A","High"],
[0,270,"Medium","#2F5D8A","Medium"],
[0,273,"Low","#9AA19C","Low"]
]
const __tpl4 = [
(ui, __r) => (<span key={__r[1]} style={{ left: __r[2] }} data-native-key={"tasks-tl-" + __r[1]}>
										{ui.text("tasks-tl-" + (__r[1] + 1), __r[3])}
									</span>)
]
const __rows4 = [
[0,289,"0","1 Nov"],
[0,291,"22.950819672131146%","15 Nov"],
[0,293,"49.18032786885246%","1 Dec"],
[0,295,"72.1311475409836%","15 Dec"]
]
const __tpl5 = [
(ui, __r) => (<a key={__r[1]}
								href={"#"}
								className={ui.className("tasks-tl-" + __r[1], "v4tlr")}
								data-topen={__r[2]}
								data-native-key={"tasks-tl-" + __r[1]}
								onClick={(event) => ui.activate("tasks-tl-" + __r[1], event)}
							>
								<span data-native-key={"tasks-tl-" + (__r[1] + 1)}>
									<b data-native-key={"tasks-tl-" + (__r[1] + 2)}>
										{ui.text("tasks-tl-" + (__r[1] + 3), __r[3])}
									</b>
									<small data-native-key={"tasks-tl-" + (__r[1] + 4)}>
										{ui.text("tasks-tl-" + (__r[1] + 5), __r[4])}
									</small>
								</span>
								<div data-native-key={"tasks-tl-" + (__r[1] + 6)}>
									<i
										className={ui.className("tasks-tl-" + (__r[1] + 7), __r[5])}
										style={{ left: __r[6], width: __r[7] }}
										data-native-key={"tasks-tl-" + (__r[1] + 7)}
									></i>
									<em
										className={ui.className("tasks-tl-" + (__r[1] + 8), "v4now")}
										style={{ left: "52.459016393442624%" }}
										data-native-key={"tasks-tl-" + (__r[1] + 8)}
									></em>
								</div>
							</a>),
(ui, __r) => (<a key={__r[1]}
								href={"#"}
								className={ui.className("tasks-tl-" + __r[1], "v4tlr")}
								data-topen={__r[2]}
								data-native-key={"tasks-tl-" + __r[1]}
								onClick={(event) => ui.activate("tasks-tl-" + __r[1], event)}
							>
								<span data-native-key={"tasks-tl-" + (__r[1] + 1)}>
									<b data-native-key={"tasks-tl-" + (__r[1] + 2)}>
										{ui.text("tasks-tl-" + (__r[1] + 3), __r[3])}
									</b>
									<small data-native-key={"tasks-tl-" + (__r[1] + 4)}>{ui.text("tasks-tl-" + (__r[1] + 5), __r[4])}</small>
								</span>
								<div data-native-key={"tasks-tl-" + (__r[1] + 6)}>
									<i
										className={ui.className("tasks-tl-" + (__r[1] + 7), __r[5])}
										style={{ left: __r[6], width: __r[7] }}
										data-native-key={"tasks-tl-" + (__r[1] + 7)}
									></i>
									<em
										className={ui.className("tasks-tl-" + (__r[1] + 8), "v4now")}
										style={{ left: "52.459016393442624%" }}
										data-native-key={"tasks-tl-" + (__r[1] + 8)}
									></em>
								</div>
							</a>),
(ui, __r) => (<a key={__r[1]}
								href={"#"}
								className={ui.className("tasks-tl-" + __r[1], "v4tlr")}
								data-topen={__r[2]}
								data-native-key={"tasks-tl-" + __r[1]}
								onClick={(event) => ui.activate("tasks-tl-" + __r[1], event)}
							>
								<span data-native-key={"tasks-tl-" + (__r[1] + 1)}>
									<b data-native-key={"tasks-tl-" + (__r[1] + 2)}>
										{ui.text(
											"tasks-tl-" + (__r[1] + 3),
											__r[3],
										)}
									</b>
									<small data-native-key={"tasks-tl-" + (__r[1] + 4)}>
										{ui.text("tasks-tl-" + (__r[1] + 5), __r[4])}
									</small>
								</span>
								<div data-native-key={"tasks-tl-" + (__r[1] + 6)}>
									<i
										className={ui.className("tasks-tl-" + (__r[1] + 7), "")}
										style={{ left: __r[5], width: __r[6] }}
										data-native-key={"tasks-tl-" + (__r[1] + 7)}
									></i>
									<em
										className={ui.className("tasks-tl-" + (__r[1] + 8), "v4now")}
										style={{ left: "52.459016393442624%" }}
										data-native-key={"tasks-tl-" + (__r[1] + 8)}
									></em>
								</div>
							</a>)
]
const __rows5 = [
[0,298,"TSK-1902","Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial","Sneha Verma · High","over","0%","44.26229508196721%"],
[1,307,"TSK-1905","Follow up · Hyderabad Forgings","Akshay · Medium","over","39.34426229508197%","6.5573770491803245%"],
[1,316,"TSK-1849","Venus Polymers – energy audit data","Akshay · High","done","18.0327868852459%","29.508196721311474%"],
[1,325,"TSK-1899","Sri Balaji Family Dhaba – first cylinder delivery","Akshay · Medium","over","0%","49.18032786885246%"],
[0,334,"TSK-1906","Follow up · Bharat Polymers","Ravi Kumar · Medium","over","44.26229508196721%","4.918032786885249%"],
[0,343,"TSK-1907","Follow up · Cuttack Agro Oils Ltd","Bijay Nayak · High","over","44.26229508196721%","4.918032786885249%"],
[1,352,"TSK-1851","Annapurna Rice Mills – burner trial report","Anil · Urgent","over","14.754098360655737%","36.0655737704918%"],
[0,361,"TSK-1908","Follow up · KNR Constructions Ltd","Sneha Verma · High","over","45.90163934426229%","4.918032786885249%"],
[0,370,"TSK-1909","Follow up · Nellore Aqua Feeds Ltd","Naveen Kumar S · Low","over","47.540983606557376%","3.278688524590166%"],
[1,379,"TSK-1866","Site survey – Bharat Polymers, Jeedimetla","Ravi Kumar · High","","31.147540983606557%","21.311475409836067%"],
[1,388,"TSK-1910","Follow up · Kakatiya Foods","Ravi Kumar · High","","52.459016393442624%","1.5%"],
[0,397,"TSK-1911","Follow up · SLMI Infra Projects Pvt Ltd","Sneha Verma · High","","47.540983606557376%","4.918032786885249%"],
[0,406,"TSK-1912","Follow up · Paradip Agro Chemicals Pvt Ltd","Bijay Nayak · Medium","","47.540983606557376%","4.918032786885249%"],
[0,415,"TSK-1937","Godavari Rice Industries – call back after the harvest week","Naveen Kumar S · Medium","","45.90163934426229%","6.557377049180332%"],
[0,424,"TSK-1873","Send revised quote to MRK Castings","Sneha Verma · Urgent","","42.62295081967213%","11.47540983606558%"],
[0,433,"TSK-1797","Maryadha Ramana – cylinder bank sizing","Naveen Kumar S · Medium","","0%","54.09836065573771%"],
[1,442,"TSK-1887","Sri Venkateswara Industries – share site photos with design","Anil · Low","","52.459016393442624%","1.639344262295083%"],
[0,451,"TSK-1913","Follow up · K2 Infragen Ltd","Sneha Verma · High","","50.81967213114754%","3.278688524590166%"],
[0,460,"TSK-1914","Follow up · Deccan Pharma canteen","Ravi Kumar · Medium","","49.18032786885246%","4.918032786885249%"],
[1,469,"TSK-1932","Sunrise Hospitals – central kitchen – close the rate contract","Akshay · High","","49.18032786885246%","4.918032786885249%"],
[1,478,"TSK-1936","Medchal Pharma Labs Pvt Ltd – follow up on the TEaaS proposal","Akshay · High","","42.62295081967213%","11.47540983606558%"],
[0,487,"TSK-1903","Sangam Dhaba – commercial LPG pitch","Sneha Verma · Medium","","0%","55.73770491803278%"],
[0,496,"TSK-1884","Prepare LPG conversion proposal – Deccan Alloys","Sneha Verma · High","","52.459016393442624%","3.2786885245901587%"],
[1,505,"TSK-1915","Assign an owner · Raghava Constructions (India) Pvt Ltd","Dhiraj · Low","","52.459016393442624%","3.2786885245901587%"],
[1,514,"TSK-1916","Follow up · Hotel Minerva Grand","Akshay · Medium","","50.81967213114754%","4.918032786885242%"],
[0,523,"TSK-1917","Follow up · City Care Clinic","Ravi Kumar · Medium","","52.459016393442624%","3.2786885245901587%"],
[0,532,"TSK-1918","Follow up · Jharsuguda Alu Products Pvt Ltd","Bijay Nayak · High","","44.26229508196721%","11.475409836065573%"],
[1,541,"TSK-1919","Follow up · Peenya Forge Works","Ravi Teja · High","","52.459016393442624%","3.2786885245901587%"],
[0,550,"TSK-1931","Annapurna Caterers – send the revised price for 47.5 kg","Sneha Verma · Medium","","44.26229508196721%","11.475409836065573%"],
[0,559,"TSK-1939","Nizam Biscuits Pvt Ltd – agree the ₹/1000 kcal tariff","Sneha Verma · High","","50.81967213114754%","4.918032786885242%"],
[0,568,"TSK-1881","Collect GST certificate from Kakatiya Foods","Ravi Kumar · Medium","","52.459016393442624%","4.918032786885242%"],
[1,577,"TSK-1858","Hotel Minerva – 47.5 kg cylinder trial follow-up","Akshay · Medium","","27.86885245901639%","29.508196721311474%"],
[1,586,"TSK-1920","Follow up · Sri Venkateswara Industries","Anil · Medium","","52.459016393442624%","4.918032786885242%"],
[1,595,"TSK-1921","Assign an owner · Vintage Coffee and Beverages Ltd","Dhiraj · Low","","52.459016393442624%","4.918032786885242%"],
[0,604,"TSK-1922","Follow up · Vizag Hot Mix Infra Pvt Ltd","Naveen Kumar S · High","","52.459016393442624%","4.918032786885242%"],
[2,613,"TSK-1934","Sri Lakshmi Dairy Products Pvt Ltd – share the site-survey report","Sneha Verma · High","47.540983606557376%","9.83606557377049%"],
[0,622,"TSK-1923","Follow up · Rourkela Steel Re-Rolling Mills Ltd","Bijay Nayak · High","","47.540983606557376%","11.475409836065573%"],
[0,631,"TSK-1924","Follow up · Nashik Bio Pharma Ltd","Amit Patil · Medium","","54.09836065573771%","4.918032786885242%"],
[0,640,"TSK-1938","Krishna Galvanisers – first call with the plant manager","Bijay Nayak · Medium","","50.81967213114754%","8.196721311475407%"],
[0,649,"TSK-1702","Krupa Tiffin Centre – manifold installation","Naveen Kumar S · High","","0%","60.65573770491803%"],
[1,658,"TSK-1925","Follow up · Venus Polymers","Akshay · High","","47.540983606557376%","13.114754098360656%"],
[1,667,"TSK-1926","Assign an owner · Ciro Pharma Pvt Ltd","Dhiraj · Low","","57.377049180327866%","3.278688524590166%"],
[0,676,"TSK-1927","Follow up · Guntur Spices & Foods","Naveen Kumar S · Medium","","49.18032786885246%","11.475409836065573%"],
[0,685,"TSK-1935","Mahaveer Textile Processors – send TEaaS tariff options","Amit Patil · Medium","","49.18032786885246%","11.475409836065573%"],
[1,694,"TSK-1928","Follow up · Hubli Textile Processors","Ravi Teja · High","","50.81967213114754%","11.475409836065573%"],
[2,703,"TSK-1933","Hyderabad Food Court Co. – site visit at the Hitec City food court","Naveen Kumar S · Medium","50.81967213114754%","11.475409836065573%"],
[1,712,"TSK-1904","Khadyam Tiffins – collect KYC documents","Sneha Verma · Low","","0%","63.934426229508205%"],
[1,721,"TSK-1929","Follow up · Utkal Dairy Cooperative","Bijay Nayak · Low","","60.65573770491803%","3.278688524590173%"],
[0,730,"TSK-1879","Vendor KYC – Shree Gas Equipments","Swapnil Rawal · Low","","39.34426229508197%","27.868852459016388%"],
[0,739,"TSK-1840","Renew PESO licence documents","Swapnil Rawal · High","","1.639344262295082%","70.49180327868852%"],
[1,748,"TSK-1930","Follow up · SAPL Industries","Dhiraj · Medium","","22.950819672131146%","49.18032786885246%"]
]
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksTlScreen({ ui, shell = false }) {
	if (shell) return <TasksTlContent ui={ui} />;
	return (
		<div className="native-document native-shared" data-native-screen="tasks-tl">
			<aside className={ui.className("tasks-tl-1", "side")} data-native-key="tasks-tl-1">
				{ui.text("tasks-tl-2", "\n  ")}
				<div className={ui.className("tasks-tl-3", "brand")} data-native-key="tasks-tl-3">
					<img
						className={ui.className("tasks-tl-4", "v11lock")}
						alt={"Clear Energy · Grid"}
						src={"/assets/89cf749235ef1a9bbc.png"}
						data-native-key="tasks-tl-4"
					/>
				</div>
				{ui.text("tasks-tl-5", "\n  ")}
				<nav
					className={ui.className("tasks-tl-6", "nav")}
					id={"nav"}
					aria-label={"Grid menu"}
					data-native-key="tasks-tl-6"
				>
					<a
						href={"#"}
						data-v4={"today"}
						data-r={"today"}
						title={"Opens the Today tab"}
						data-native-key="tasks-tl-7"
						onClick={(event) => ui.activate("tasks-tl-7", event)}
					>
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
							data-native-key="tasks-tl-8"
						>
							<circle cx={"12"} cy={"12"} r={"10"} data-native-key="tasks-tl-9"></circle>
							<path d={"M12 6v6l4 2"} data-native-key="tasks-tl-10"></path>
						</svg>
						{ui.text("tasks-tl-11", "Today")}
						<span className={ui.className("tasks-tl-12", "nw")} data-native-key="tasks-tl-12">
							{ui.text("tasks-tl-13", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"dashboard"}
						data-r={"dash"}
						title={"Opens the Dashboard tab"}
						data-native-key="tasks-tl-14"
						onClick={(event) => ui.activate("tasks-tl-14", event)}
					>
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
							data-native-key="tasks-tl-15"
						>
							{__rows0.map((__r) => __tpl0[__r[0]](ui, __r))}
						</svg>
						{ui.text("tasks-tl-20", "Dashboard")}
						<span className={ui.className("tasks-tl-21", "nw")} data-native-key="tasks-tl-21">
							{ui.text("tasks-tl-22", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"task-filters"}
						data-r={"tasks"}
						className={ui.className("tasks-tl-23", "on")}
						aria-current={"page"}
						title={"Opens the Tasks tab"}
						data-native-key="tasks-tl-23"
						onClick={(event) => ui.activate("tasks-tl-23", event)}
					>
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
							data-native-key="tasks-tl-24"
						>
							<rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="tasks-tl-25"></rect>
							<path d={"M9 11l2 2 4-4"} data-native-key="tasks-tl-26"></path>
						</svg>
						{ui.text("tasks-tl-27", "Tasks")}
						<span
							className={ui.className("tasks-tl-28", "cnt")}
							data-v6cnt={"task-filters"}
							data-native-key="tasks-tl-28"
							onClick={(event) => ui.activate("tasks-tl-28", event)}
						>
							{ui.text("tasks-tl-29", "50")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leads"}
						data-r={""}
						title={"Opens the Leads tab"}
						data-native-key="tasks-tl-30"
						onClick={(event) => ui.activate("tasks-tl-30", event)}
					>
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
							data-native-key="tasks-tl-31"
						>
							<path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="tasks-tl-32"></path>
						</svg>
						{ui.text("tasks-tl-33", "Leads")}
						<span
							className={ui.className("tasks-tl-34", "cnt")}
							data-v6cnt={"leads"}
							data-native-key="tasks-tl-34"
							onClick={(event) => ui.activate("tasks-tl-34", event)}
						>
							{ui.text("tasks-tl-35", "26")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"vendors"}
						data-r={""}
						title={"Opens the Vendors tab"}
						data-native-key="tasks-tl-36"
						onClick={(event) => ui.activate("tasks-tl-36", event)}
					>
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
							data-native-key="tasks-tl-37"
						>
							<path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="tasks-tl-38"></path>
							<circle cx={"7"} cy={"17"} r={"2"} data-native-key="tasks-tl-39"></circle>
							<circle cx={"17"} cy={"17"} r={"2"} data-native-key="tasks-tl-40"></circle>
						</svg>
						{ui.text("tasks-tl-41", "Vendors")}
						<span
							className={ui.className("tasks-tl-42", "cnt")}
							data-v6cnt={"vendors"}
							data-native-key="tasks-tl-42"
							onClick={(event) => ui.activate("tasks-tl-42", event)}
						>
							{ui.text("tasks-tl-43", "8")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"inventory"}
						data-r={""}
						title={"Opens the Inventory tab"}
						data-native-key="tasks-tl-44"
						onClick={(event) => ui.activate("tasks-tl-44", event)}
					>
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
							data-native-key="tasks-tl-45"
						>
							<path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="tasks-tl-46"></path>
							<path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="tasks-tl-47"></path>
						</svg>
						{ui.text("tasks-tl-48", "Inventory")}
						<span className={ui.className("tasks-tl-49", "nw")} data-native-key="tasks-tl-49">
							{ui.text("tasks-tl-50", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"people"}
						data-r={"people"}
						title={"Opens the People tab"}
						data-native-key="tasks-tl-51"
						onClick={(event) => ui.activate("tasks-tl-51", event)}
					>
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
							data-native-key="tasks-tl-52"
						>
							<circle cx={"9"} cy={"7"} r={"4"} data-native-key="tasks-tl-53"></circle>
							<path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="tasks-tl-54"></path>
						</svg>
						{ui.text("tasks-tl-55", "People")}
						<span className={ui.className("tasks-tl-56", "nw")} data-native-key="tasks-tl-56">
							{ui.text("tasks-tl-57", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"leave-appeals"}
						data-r={"leave"}
						title={"Opens the Leave tab"}
						data-native-key="tasks-tl-58"
						onClick={(event) => ui.activate("tasks-tl-58", event)}
					>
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
							data-native-key="tasks-tl-59"
						>
							<rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="tasks-tl-60"></rect>
							<path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="tasks-tl-61"></path>
						</svg>
						{ui.text("tasks-tl-62", "Leave")}
						<span className={ui.className("tasks-tl-63", "nw")} data-native-key="tasks-tl-63">
							{ui.text("tasks-tl-64", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"field-activity"}
						data-r={""}
						title={"Opens the Field Activity tab"}
						data-native-key="tasks-tl-65"
						onClick={(event) => ui.activate("tasks-tl-65", event)}
					>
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
							data-native-key="tasks-tl-66"
						>
							<circle cx={"12"} cy={"10"} r={"3"} data-native-key="tasks-tl-67"></circle>
							<path
								d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
								data-native-key="tasks-tl-68"
							></path>
						</svg>
						{ui.text("tasks-tl-69", "Field Activity")}
					</a>
					<a
						href={"#"}
						data-v4={"announcements"}
						data-r={"ann"}
						title={"Opens the Announcements tab"}
						data-native-key="tasks-tl-70"
						onClick={(event) => ui.activate("tasks-tl-70", event)}
					>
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
							data-native-key="tasks-tl-71"
						>
							<path
								d={
									"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
								}
								data-native-key="tasks-tl-72"
							></path>
						</svg>
						{ui.text("tasks-tl-73", "Announcements")}
						<span className={ui.className("tasks-tl-74", "nw")} data-native-key="tasks-tl-74">
							{ui.text("tasks-tl-75", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reports"}
						data-r={""}
						title={"Opens the Reports tab"}
						data-native-key="tasks-tl-76"
						onClick={(event) => ui.activate("tasks-tl-76", event)}
					>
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
							data-native-key="tasks-tl-77"
						>
							<path d={"M3 3v18h18"} data-native-key="tasks-tl-78"></path>
							<rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="tasks-tl-79"></rect>
							<rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="tasks-tl-80"></rect>
							<rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="tasks-tl-81"></rect>
						</svg>
						{ui.text("tasks-tl-82", "Reports")}
					</a>
					<h6 data-native-key="tasks-tl-83">{ui.text("tasks-tl-84", "Admin")}</h6>
					<a
						href={"#"}
						data-v4={"priority"}
						data-r={""}
						title={"Opens the Priority parameters tab"}
						data-native-key="tasks-tl-85"
						onClick={(event) => ui.activate("tasks-tl-85", event)}
					>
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
							data-native-key="tasks-tl-86"
						>
							<path
								d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
								data-native-key="tasks-tl-87"
							></path>
						</svg>
						{ui.text("tasks-tl-88", "Priority parameters")}
					</a>
					<a
						href={"#"}
						data-v4={"masters"}
						data-r={""}
						title={"Opens the Masters tab"}
						data-native-key="tasks-tl-89"
						onClick={(event) => ui.activate("tasks-tl-89", event)}
					>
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
							data-native-key="tasks-tl-90"
						>
							<ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="tasks-tl-91"></ellipse>
							<path
								d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
								data-native-key="tasks-tl-92"
							></path>
						</svg>
						{ui.text("tasks-tl-93", "Masters")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:roles"}
						data-r={"settings"}
						title={"Opens the Users & permissions tab"}
						data-native-key="tasks-tl-94"
						onClick={(event) => ui.activate("tasks-tl-94", event)}
					>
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
							data-native-key="tasks-tl-95"
						>
							<path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="tasks-tl-96"></path>
							<path d={"M9 12l2 2 4-4"} data-native-key="tasks-tl-97"></path>
						</svg>
						{ui.text("tasks-tl-98", "Users & permissions")}
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:offices"}
						data-r={"settings"}
						title={"Opens the Offices tab"}
						data-native-key="tasks-tl-99"
						onClick={(event) => ui.activate("tasks-tl-99", event)}
					>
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
							data-native-key="tasks-tl-100"
						>
							<path
								d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
								data-native-key="tasks-tl-101"
							></path>
						</svg>
						{ui.text("tasks-tl-102", "Offices")}
					</a>
					<a
						href={"#"}
						data-v4={"system-activity"}
						data-r={""}
						title={"Opens the System activity tab"}
						data-native-key="tasks-tl-103"
						onClick={(event) => ui.activate("tasks-tl-103", event)}
					>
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
							data-native-key="tasks-tl-104"
						>
							<path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="tasks-tl-105"></path>
						</svg>
						{ui.text("tasks-tl-106", "System activity")}
						<span className={ui.className("tasks-tl-107", "nw")} data-native-key="tasks-tl-107">
							{ui.text("tasks-tl-108", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:timings"}
						data-r={"settings"}
						title={"Opens the Reporting timings tab"}
						data-native-key="tasks-tl-109"
						onClick={(event) => ui.activate("tasks-tl-109", event)}
					>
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
							data-native-key="tasks-tl-110"
						>
							<circle cx={"12"} cy={"13"} r={"8"} data-native-key="tasks-tl-111"></circle>
							<path d={"M12 9v4l2 2M10 2h4"} data-native-key="tasks-tl-112"></path>
						</svg>
						{ui.text("tasks-tl-113", "Reporting timings")}
						<span className={ui.className("tasks-tl-114", "nw")} data-native-key="tasks-tl-114">
							{ui.text("tasks-tl-115", "new")}
						</span>
					</a>
					<a
						href={"#"}
						data-v4={"reporting-timings:general"}
						data-r={"settings"}
						title={"Opens the Settings tab"}
						data-native-key="tasks-tl-116"
						onClick={(event) => ui.activate("tasks-tl-116", event)}
					>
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
							data-native-key="tasks-tl-117"
						>
							<circle cx={"12"} cy={"12"} r={"3"} data-native-key="tasks-tl-118"></circle>
							<path
								d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
								data-native-key="tasks-tl-119"
							></path>
						</svg>
						{ui.text("tasks-tl-120", "Settings")}
					</a>
					<a
						href={"#"}
						data-v4={"task-filters:trash"}
						data-r={"tasks"}
						title={"Opens the Trash tab"}
						data-native-key="tasks-tl-121"
						onClick={(event) => ui.activate("tasks-tl-121", event)}
					>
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
							data-native-key="tasks-tl-122"
						>
							<path
								d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
								data-native-key="tasks-tl-123"
							></path>
						</svg>
						{ui.text("tasks-tl-124", "Trash")}
						<span className={ui.className("tasks-tl-125", "nw")} data-native-key="tasks-tl-125">
							{ui.text("tasks-tl-126", "new")}
						</span>
					</a>
				</nav>
				{ui.text("tasks-tl-127", "\n  ")}
				<div
					className={ui.className("tasks-tl-128", "side-foot")}
					id={"sfoot"}
					role={"button"}
					tabIndex={"0"}
					title={"Account · profile, help, sign out"}
					data-native-key="tasks-tl-128"
					onClick={(event) => ui.account(event)}
				>
					<div
						className={ui.className("tasks-tl-129", "av")}
						style={{
							background: "#C8183A",
							color: "#fff",
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							fontWeight: "700",
						}}
						data-native-key="tasks-tl-129"
					>
						{ui.identity("initials")}
					</div>
					<div data-native-key="tasks-tl-131">
						<div className={ui.className("tasks-tl-132", "ws-name")} data-native-key="tasks-tl-132">
							{ui.identity("name")}
						</div>
						<div className={ui.className("tasks-tl-134", "ws-meta")} data-native-key="tasks-tl-134">
							{ui.identity("meta")}
						</div>
					</div>
				</div>
				{ui.text("tasks-tl-136", "\n")}
			</aside>
			{ui.text("tasks-tl-137", "\n")}
			<div className={ui.className("tasks-tl-138", "main")} data-native-key="tasks-tl-138">
				{ui.text("tasks-tl-139", "\n  ")}
				<header className={ui.className("tasks-tl-140", "top")} data-native-key="tasks-tl-140">
					{ui.text("tasks-tl-141", "\n    ")}
					<div className={ui.className("tasks-tl-142", "crumb")} id={"crumb"} data-native-key="tasks-tl-142">
						{ui.text("tasks-tl-143", "Workspace › ")}
						<b data-native-key="tasks-tl-144">{ui.text("tasks-tl-145", "Tasks")}</b>
					</div>
					{ui.text("tasks-tl-146", "\n    ")}
					<div
						className={ui.className("tasks-tl-147", "gsearch")}
						role={"button"}
						tabIndex={"0"}
						title={"Search · ⌘K"}
						data-native-key="tasks-tl-147"
						onClick={(event) => ui.activate("tasks-tl-147", event)}
					>
						<svg
							width={"14"}
							height={"14"}
							viewBox={"0 0 24 24"}
							fill={"none"}
							stroke={"currentColor"}
							strokeWidth={"2"}
							data-native-key="tasks-tl-148"
						>
							<circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-tl-149"></circle>
							<path d={"m20 20-3.5-3.5"} data-native-key="tasks-tl-150"></path>
						</svg>
						{ui.text("tasks-tl-151", "Search tasks, leads, people…")}
					</div>
					{ui.text("tasks-tl-152", "\n    ")}
					{ui.text("tasks-tl-153", "\n    ")}
					<div
						className={ui.className("tasks-tl-154", "me")}
						id={"me"}
						role={"button"}
						tabIndex={"0"}
						title={"Account · profile, help, sign out"}
						data-native-key="tasks-tl-154"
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
							data-native-key="tasks-tl-155"
						>
							<path
								d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
								data-native-key="tasks-tl-156"
							></path>
						</svg>
						<span
							className={ui.className("tasks-tl-157", "avt")}
							title={"Rajender Reddy"}
							style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
							data-native-key="tasks-tl-157"
						>
							{ui.identity("initials")}
						</span>
						<div data-native-key="tasks-tl-159">
							<b data-native-key="tasks-tl-160">{ui.identity("name")}</b>
							<small data-native-key="tasks-tl-162">{ui.identity("role")}</small>
						</div>
					</div>
					{ui.text("tasks-tl-164", "\n  ")}
				</header>
				{ui.text("tasks-tl-165", "\n  ")}
				<TasksTlContent ui={ui} />
				{ui.text("tasks-tl-757", "\n")}
			</div>
			{ui.text("tasks-tl-758", "\n")}
			<div
				className={ui.className("tasks-tl-759", "toast")}
				id={"toast"}
				data-native-key="tasks-tl-759"
			></div>
			{ui.text("tasks-tl-760", "\n\n\n\n")}
		</div>
	);
}
function TasksTlContent({ ui }) {
	return (
				<div className={ui.className("tasks-tl-166", "wrap")} id={"view"} data-native-key="tasks-tl-166">
					<button
						className={ui.className("tasks-tl-167", "back")}
						id={"tback"}
						type={"button"}
						data-native-key="tasks-tl-167"
						onClick={(event) => ui.activate("tasks-tl-167", event)}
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
							data-native-key="tasks-tl-168"
						>
							<path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-tl-169"></path>
						</svg>
						{ui.text("tasks-tl-170", " Back to Today")}
					</button>
					<div className={ui.className("tasks-tl-171", "vt")} data-native-key="tasks-tl-171">
						<button
							data-v={"board"}
							type={"button"}
							data-native-key="tasks-tl-172"
							onClick={(event) => ui.activate("tasks-tl-172", event)}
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
								data-native-key="tasks-tl-173"
							>
								<rect
									x={"3"}
									y={"4"}
									width={"5"}
									height={"16"}
									rx={"1"}
									data-native-key="tasks-tl-174"
								></rect>
								<rect
									x={"10"}
									y={"4"}
									width={"5"}
									height={"11"}
									rx={"1"}
									data-native-key="tasks-tl-175"
								></rect>
								<rect
									x={"17"}
									y={"4"}
									width={"4"}
									height={"7"}
									rx={"1"}
									data-native-key="tasks-tl-176"
								></rect>
							</svg>
							{ui.text("tasks-tl-177", "Board")}
						</button>
						<button
							data-v={"list"}
							type={"button"}
							data-native-key="tasks-tl-178"
							onClick={(event) => ui.activate("tasks-tl-178", event)}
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
								data-native-key="tasks-tl-179"
							>
								<path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="tasks-tl-180"></path>
							</svg>
							{ui.text("tasks-tl-181", "List")}
						</button>
						<button
							data-v={"cal"}
							type={"button"}
							data-native-key="tasks-tl-182"
							onClick={(event) => ui.activate("tasks-tl-182", event)}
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
								data-native-key="tasks-tl-183"
							>
								<rect
									x={"4"}
									y={"5"}
									width={"16"}
									height={"16"}
									rx={"2"}
									data-native-key="tasks-tl-184"
								></rect>
								<path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="tasks-tl-185"></path>
							</svg>
							{ui.text("tasks-tl-186", "Calendar")}
						</button>
						<button
							data-v={"tl"}
							className={ui.className("tasks-tl-187", "on")}
							type={"button"}
							data-native-key="tasks-tl-187"
							onClick={(event) => ui.activate("tasks-tl-187", event)}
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
								data-native-key="tasks-tl-188"
							>
								<path d={"M4 20V10M10 20V4M16 20v-7M22 20H2"} data-native-key="tasks-tl-189"></path>
							</svg>
							{ui.text("tasks-tl-190", "Timeline")}
						</button>
						<div className={ui.className("tasks-tl-191", "r")} data-native-key="tasks-tl-191">
							<button
								className={ui.className("tasks-tl-192", "btn ghost")}
								id={"ttrash"}
								type={"button"}
								data-native-key="tasks-tl-192"
								onClick={(event) => ui.activate("tasks-tl-192", event)}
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
									data-native-key="tasks-tl-193"
								>
									<path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-tl-194"></path>
								</svg>
								{ui.text("tasks-tl-195", "Trash · 1")}
							</button>
							<button
								className={ui.className("tasks-tl-196", "btn pri")}
								id={"tnew"}
								type={"button"}
								data-native-key="tasks-tl-196"
								onClick={(event) => ui.activate("tasks-tl-196", event)}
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
									data-native-key="tasks-tl-197"
								>
									<path d={"M12 5v14M5 12h14"} data-native-key="tasks-tl-198"></path>
								</svg>
								{ui.text("tasks-tl-199", "New task")}
							</button>
						</div>
					</div>
					<div className={ui.className("tasks-tl-200", "fbar")} data-native-key="tasks-tl-200">
						<div className={ui.className("tasks-tl-201", "fl")} data-native-key="tasks-tl-201">
							<label data-native-key="tasks-tl-202">{ui.text("tasks-tl-203", "Search")}</label>
							<label
								className={ui.className("tasks-tl-204", "pill")}
								style={{ padding: "6px 12px" }}
								data-native-key="tasks-tl-204"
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
									data-native-key="tasks-tl-205"
								>
									<circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-tl-206"></circle>
									<path d={"m20 20-3.5-3.5"} data-native-key="tasks-tl-207"></path>
								</svg>
								<input
									id={"tq"}
									placeholder={"Task or customer"}
									style={{ width: "150px" }}
									data-native-key="tasks-tl-208"
									value={ui.value("tasks-tl-208", "")}
									onChange={(event) => ui.change("tasks-tl-208", event.target.value, event)}
								/>
							</label>
						</div>
						<div className={ui.className("tasks-tl-209", "fl")} data-native-key="tasks-tl-209">
							<label data-native-key="tasks-tl-210">{ui.text("tasks-tl-211", "Date")}</label>
							<div className={ui.className("tasks-tl-212", "grp")} data-native-key="tasks-tl-212">
								<select
									className={ui.className("tasks-tl-213", "sel")}
									id={"tfield"}
									data-native-key="tasks-tl-213"
									value={ui.value("tasks-tl-213", "due")}
									onChange={(event) => ui.change("tasks-tl-213", event.target.value, event)}
								>
									<option data-native-key="tasks-tl-214">{ui.text("tasks-tl-215", "Due date")}</option>
									<option data-native-key="tasks-tl-216">{ui.text("tasks-tl-217", "Created date")}</option>
									<option data-native-key="tasks-tl-218">{ui.text("tasks-tl-219", "Last modified")}</option>
								</select>
								<select
									className={ui.className("tasks-tl-220", "sel")}
									id={"tdate"}
									data-native-key="tasks-tl-220"
									value={ui.value("tasks-tl-220", "any")}
									onChange={(event) => ui.change("tasks-tl-220", event.target.value, event)}
								>
									{__rows1.map((__r) => __tpl1[__r[0]](ui, __r))}
								</select>
							</div>
						</div>
						<div className={ui.className("tasks-tl-235", "fl")} data-native-key="tasks-tl-235">
							<label title={"Days since the task was created"} data-native-key="tasks-tl-236">
								{ui.text("tasks-tl-237", "Age · days open")}
							</label>
							<select
								className={ui.className("tasks-tl-238", "sel")}
								id={"tage"}
								data-native-key="tasks-tl-238"
								value={ui.value("tasks-tl-238", "any")}
								onChange={(event) => ui.change("tasks-tl-238", event.target.value, event)}
							>
								{__rows2.map((__r) => __tpl2[__r[0]](ui, __r))}
							</select>
						</div>
						<div className={ui.className("tasks-tl-249", "fl")} data-native-key="tasks-tl-249">
							<label data-native-key="tasks-tl-250">{ui.text("tasks-tl-251", "Member name")}</label>
							<div className={ui.className("tasks-tl-252", "mdd")} data-native-key="tasks-tl-252">
								<button
									className={ui.className("tasks-tl-253", "mbtn")}
									id={"tmem"}
									type={"button"}
									data-native-key="tasks-tl-253"
									onClick={(event) => ui.activate("tasks-tl-253", event)}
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
										data-native-key="tasks-tl-254"
									>
										<circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="tasks-tl-255"></circle>
										<path
											d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
											data-native-key="tasks-tl-256"
										></path>
									</svg>
									{ui.text("tasks-tl-257", "All members")}
									<svg
										width={"13"}
										height={"13"}
										viewBox={"0 0 24 24"}
										fill={"none"}
										stroke={"currentColor"}
										strokeWidth={"1.8"}
										strokeLinecap={"round"}
										strokeLinejoin={"round"}
										data-native-key="tasks-tl-258"
									>
										<path d={"m6 9 6 6 6-6"} data-native-key="tasks-tl-259"></path>
									</svg>
								</button>
							</div>
						</div>
						<div className={ui.className("tasks-tl-260", "fl")} data-native-key="tasks-tl-260">
							<label data-native-key="tasks-tl-261">{ui.text("tasks-tl-262", "Priority")}</label>
							<div className={ui.className("tasks-tl-263", "grp")} data-native-key="tasks-tl-263">
								{__rows3.map((__r) => __tpl3[__r[0]](ui, __r))}
							</div>
						</div>
					</div>
					<div id={"tres"} data-native-key="tasks-tl-276">
						<div className={ui.className("tasks-tl-277", "afl")} data-native-key="tasks-tl-277">
							<span data-native-key="tasks-tl-278">
								{ui.text("tasks-tl-279", "Showing ")}
								<b style={{ color: "var(--ink)" }} data-native-key="tasks-tl-280">
									{ui.text("tasks-tl-281", String(ui.taskTimeline?.filteredCount ?? 0))}
								</b>
								{ui.text("tasks-tl-282", ` of ${ui.taskTimeline?.totalCount ?? 0} tasks`)}
							</span>
						</div>
						<div
							className={ui.className("tasks-tl-283", "note")}
							style={{ margin: "4px 0 8px" }}
							data-native-key="tasks-tl-283"
						>
							{ui.text("tasks-tl-284", `Each bar runs from creation to due date · ${ui.taskTimeline?.rangeLabel || 'No task dates'}`)}
						</div>
						<div className="v4tl tasks-timeline-live">
							<div className="v4tlh">
								<span />
								<div>
									{ui.taskTimeline?.ticks.map((tick) => <span key={tick.date} style={{ left: `${tick.left}%` }}>{tick.label}</span>)}
									{ui.taskTimeline?.todayLeft != null && <i className="v4now" style={{ left: `${ui.taskTimeline.todayLeft}%` }} />}
								</div>
							</div>
							{ui.taskTimeline?.rows.map((task) => (
								<a href="#" className="v4tlr" key={task.id} title={`${task.displayTitle} · ${task.startDate} to ${task.endDate}`} onClick={(event) => { event.preventDefault(); ui.openTask(task.id) }}>
									<span><b>{task.displayTitle}</b><small>{[task.assigneeNames || 'Unassigned', task.priority || 'No priority'].join(' · ')}</small></span>
									<div>
										<i className={`${task.done ? 'done' : task.overdue ? 'over' : ''}`} style={{ left: `${task.left}%`, width: `${task.width}%` }} />
										{ui.taskTimeline?.todayLeft != null && <em className="v4now" style={{ left: `${ui.taskTimeline.todayLeft}%` }} />}
									</div>
								</a>
							))}
							{!ui.taskTimeline?.rows.length && <div className="tasks-timeline-empty">{ui.taskTimeline?.loading ? 'Loading tasks…' : 'No tasks match these filters.'}</div>}
						</div>
						<div className="tasks-timeline-static" aria-hidden="true">
						<div className={ui.className("tasks-tl-285", "v4tl")} data-native-key="tasks-tl-285">
							<div className={ui.className("tasks-tl-286", "v4tlh")} data-native-key="tasks-tl-286">
								<span data-native-key="tasks-tl-287"></span>
								<div data-native-key="tasks-tl-288">
									{__rows4.map((__r) => __tpl4[__r[0]](ui, __r))}
									<i
										className={ui.className("tasks-tl-297", "v4now")}
										style={{ left: "52.459016393442624%" }}
										data-native-key="tasks-tl-297"
									></i>
								</div>
							</div>
							{__rows5.map((__r) => __tpl5[__r[0]](ui, __r))}
						</div>
						</div>
					</div>
				</div>
	);
}
