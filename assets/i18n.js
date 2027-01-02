/* 极简中 / 英切换：支持 ?lang=en，记住偏好，翻译文本节点、常用属性与页面动态字符串 */
(function () {
  'use strict';
  var DICT = {
  "项目主页 · polytrack114514": "Project Hub · polytrack114514",
  "项目": "Project",
  "主页": "Hub",
  "这里集合了我做的趣味网页 · Fun web projects, one page each": "A collection of my fun web projects · one page each",
  "作者视频": "Author Video",
  "关于项目": "About",
  "更新日志": "Changelog",
  "关键日期：": "Key date: ",
  "距离 NASA Dragonfly 官方登记截止（2027 年 1 月 15 日）": "NASA Dragonfly official registration closes on January 15, 2027",
  "天": "Days",
  "时": "Hrs",
  "分": "Min",
  "秒": "Sec",
  "JOURNEY TO TITAN · 寄名蜻蜓号": "JOURNEY TO TITAN · Send Your Name with Dragonfly",
  "输入你的名字，1:1 复刻 NASA 官方模板生成专属登机牌，可下载 PNG。名字将随 Dragonfly 飞往土卫六。": "Enter your name and 1:1 recreate the official NASA template for a personal boarding pass (PNG download). Your name flies to Titan aboard Dragonfly.",
  "SEND YOUR NAME WITH ARTEMIS II · 寄名阿尔忒弥斯二号": "SEND YOUR NAME WITH ARTEMIS II",
  "输入你的名字，用 NASA 官方空白登机牌模板生成专属 Artemis II 登机牌，可下载 PNG。名字随猎户座飞船飞掠月球。": "Enter your name to generate a personal Artemis II boarding pass from the official NASA blank template (PNG download). Your name flies past the Moon aboard Orion.",
  "SEND YOUR NAME WITH ARTEMIS I · 寄名阿尔忒弥斯一号": "SEND YOUR NAME WITH ARTEMIS I",
  "输入你的名字，用 NASA 官方空白登机牌模板生成专属 Artemis I 登机牌，可下载 PNG。名字随猎户座飞船绕月飞行。": "Enter your name to generate a personal Artemis I boarding pass from the official NASA blank template (PNG download). Your name orbits the Moon aboard Orion.",
  "SEND YOUR NAME WITH X-59 · 寄名 X-59": "SEND YOUR NAME WITH X-59",
  "输入你的名字，用 NASA 官方空白登机牌模板生成专属 X-59 安静超音速登机牌，可下载 PNG。名字随 X-59 一起飞行。": "Enter your name to generate a personal X-59 quiet supersonic boarding pass from the official NASA blank template (PNG download). Your name flies along with the X-59.",
  "更多项目 · 敬请期待": "More projects · coming soon",
  "作者 B 站视频": "Author's Bilibili Video",
  "去 B 站观看 ↗": "Watch on Bilibili ↗",
  "视频来自作者 B 站：": "Video via the author's Bilibili: ",
  "。如果嵌入播放器无法加载，可直接前往 B 站观看。": ". If the embedded player doesn't load, watch it directly on Bilibili.",
  "关于项目 / 更新日志": "About / Changelog",
  "Electronic Boarding Pass 是一个纯前端的 NASA 登机牌同人复刻项目：输入名字，就能在浏览器本地生成 1:1 复刻官方模板的专属登机牌，并可下载 PNG。所有计算都在你的设备上完成，不会收集或上传姓名与邮箱。": "Electronic Boarding Pass is a pure front-end fan recreation of NASA boarding passes: enter a name to generate a custom boarding pass based on the official template right in your browser and download it as PNG. Everything runs on your device — names and emails are never collected or uploaded.",
  "本站与 NASA / JPL 无关联，NASA 标识及任务影像归 NASA 所有（NASA 影像属公有领域）。源码开放在": "This site is not affiliated with NASA / JPL. NASA and mission imagery belong to NASA (NASA imagery is public domain). Source code: ",
  "4 个任务：": "4 missions: ",
  "Dragonfly 蜻蜓号、Artemis I、Artemis II、X-59 安静超音速": "Dragonfly, Artemis I, Artemis II, X-59 quiet supersonic",
  "打印出场动画：": "Print reveal animation: ",
  "登机牌生成后从左到右「打印」出来": "the pass prints in from left to right after generation",
  "翻面小知识：": "Flip for fun facts: ",
  "点击登机牌翻到背面，看该任务的 3 个冷知识": "tap the pass to flip it over and read 3 mission facts",
  "倒计时组件：": "Countdown widget: ",
  "主页与 Dragonfly 页显示官方登记截止倒计时": "the homepage and Dragonfly page count down to the official deadline",
  "X-59 自定义字段：": "X-59 custom fields: ",
  "出发地、时间、时长、航班号、常旅客编号都能自己改": "edit origin, time, duration, flight and frequent flyer number",
  "登机牌「打印」出场动画、点击翻面看任务小知识、Dragonfly 官方截止倒计时；主页新增作者 B 站视频嵌入与「关于项目 / 更新日志」。": "New print reveal animation, flip-for-facts card and Dragonfly official deadline countdown; homepage now embeds the author's Bilibili video plus an About / Changelog section.",
  "X-59 页面支持自定义字段并优化移动端布局；Artemis I / II 拆分为独立页面并采用官方 PDF 空白登机牌模板；新增站点图标。": "X-59 page gains custom fields and better mobile layout; Artemis I / II split into dedicated pages using official PDF blank boarding pass templates; new site icons.",
  "Dragonfly 寄名页与项目主页上线，画布字体改为本地打包，页脚加入同人声明与更新日期。": "Dragonfly name page and project hub launch; canvas font bundled locally and fan-made disclaimer added to the footer.",
  "GitHub 仓库": "GitHub Repo",
  "B 站主页": "Bilibili",
  "本站为同人致敬作品，与 NASA 无关联 · 最后更新：2027年1月2日": "Fan-made tribute, not affiliated with NASA · Last updated: Jan 2, 2027",
  "Send Your Name with Artemis I · 寄名阿尔忒弥斯一号（同人致敬）": "Send Your Name with Artemis I · Fan Tribute",
  "← 返回主页": "← Back to hub",
  "官方原页": "Official page",
  "已有": "Already",
  "+ 份名字随 Artemis I 绕月飞行！": "+ names flying around the Moon with Artemis I!",
  "把你的名字送上月球！提交你的名字和邮箱，生成专属 Artemis I 登机牌！": "Send your name to the Moon! Enter your name and email to generate your Artemis I boarding pass!",
  "名字": "First name",
  "姓氏": "Last name",
  "电子邮件地址": "Email address",
  "加入本使命的虚拟嘉宾计划，接收与使命相关的邮件！": "Join the virtual guest program and receive mission-related emails!",
  "提交": "Submit",
  "同人致敬作品，非 NASA 官方页面。": "Fan-made tribute, not an official NASA page.",
  "本表单只在你的浏览器本地生成登机牌， 不会向任何服务器发送姓名或邮箱。NASA 官方投稿通道已关闭，可在 NASA 官方页面 下载空白登机牌，并关注 Artemis III 等后续任务的寄名机会。": "This form only generates the boarding pass locally in your browser — no name or email is sent to any server. NASA's official submission window has closed; you can still download a blank boarding pass from NASA's page and watch for future name campaigns such as Artemis III.",
  "你通往月球的旅程从这里开始": "Your journey to the Moon starts here",
  "正在生成登机牌…": "Generating boarding pass…",
  "关于 Artemis I，你可能不知道的 3 件事": "3 things you may not know about Artemis I",
  "无人的首秀：": "An uncrewed debut: ",
  "2022 年底，猎户座飞船在无人状态下完成绕月并安全返回地球，为后续载人任务铺路。": "In late 2022, Orion flew around the Moon and returned safely uncrewed, paving the way for crewed missions.",
  "名字藏在哪：": "Where the names are: ",
  "NASA 收集的 340 万个公众名字，存放在指令长座椅口袋中的一枚闪存盘里，随飞船绕月。": "The 3.4 million public names collected by NASA were stored on a flash drive in the commander's seat pocket and flew around the Moon.",
  "超高温再入：": "Blazing re-entry: ",
  "猎户座返回时以约 4 万公里/小时的速度再入大气层，隔热罩要承受约 2760°C 的高温。": "Orion re-entered at about 40,000 km/h, with its heat shield enduring temperatures near 2,760°C.",
  "点击任意位置翻回正面 · CLICK TO FLIP BACK": "Click anywhere to flip back to the front",
  "← 左右滑动查看完整登机牌 →": "← Swipe left / right to see the full pass →",
  "下载登机牌 PNG": "Download PNG",
  "翻面看小知识": "Flip for facts",
  "前往 NASA 官方页面 →": "Visit the NASA official page →",
  "340 万个名字随 Artemis I 绕月飞行": "3.4 million names flew around the Moon with Artemis I",
  "2022 年底，Artemis I 任务让无人的猎户座飞船成功绕月并安全返回地球。NASA 收集了 340 万个公众名字，存放在指令长座椅口袋中的一枚闪存盘里，随飞船完成了绕月之旅。": "In late 2022, Artemis I sent an uncrewed Orion around the Moon and back to Earth safely. NASA collected 3.4 million public names and stored them on a flash drive in the commander's seat pocket for the trip.",
  "560 万个名字随 Artemis II 飞掠月球": "5.6 million names flew past the Moon with Artemis II",
  "2026 年 4 月，NASA 的 Artemis II 任务搭载 NASA 宇航员 Reid Wiseman、Victor Glover、Christina Koch 以及加拿大航天局宇航员 Jeremy Hansen，完成了 50 多年来首次载人绕月飞掠。NASA 通过“Send Your Name with Artemis”活动收集了 560 万个公众名字，它们被存入一张 microSD 卡，藏在任务零重力指示器“Rise”底部的小口袋里，一同飞向月球。": "In April 2026, NASA's Artemis II mission carried NASA astronauts Reid Wiseman, Victor Glover and Christina Koch plus CSA astronaut Jeremy Hansen on the first crewed lunar flyby in more than 50 years. NASA's “Send Your Name with Artemis” campaign collected 5.6 million public names, stored on a microSD card tucked into a small pocket at the base of the mission's zero-gravity indicator “Rise”.",
  "想真正参与？前往 NASA 官方页面了解 Artemis 后续任务": "Want to take part? Visit NASA's page to learn about future Artemis missions",
  "Artemis I 已于": "Artemis I completed",
  "2022 年底": "late 2022",
  "完成绕月飞行，Artemis II 也已于": "its lunar flight, and Artemis II completed its crewed lunar flyby in",
  "2026 年 4 月": "April 2026",
  "完成载人绕月飞行，官方投稿通道已关闭。NASA 官方页面可下载 Artemis I / Artemis II 空白登机牌，并公布": "The official submission window is now closed. NASA's page offers blank Artemis I / Artemis II boarding passes and details future name campaigns such as",
  "Artemis III（2027 年）": "Artemis III (2027)",
  "及后续任务的寄名机会。": "and later missions.",
  "前往 NASA 官方 →": "Go to NASA →",
  "本页面为非官方同人致敬作品，与 NASA / JPL 无关联，不会收集或上传任何个人信息。NASA、Artemis 标识及任务影像归美国国家航空航天局（NASA）所有（NASA 影像属公有领域）。": "This is an unofficial fan tribute, not affiliated with NASA / JPL, and collects or uploads no personal information. NASA, Artemis and mission marks and imagery belong to NASA (NASA imagery is public domain).",
  "官方页面：": "Official page: ",
  "关注作者：": "Follow the author: ",
  "最后更新时间：2027年1月2日": "Last updated: Jan 2, 2027",
  "Send Your Name with Artemis II · 寄名阿尔忒弥斯二号（同人致敬）": "Send Your Name with Artemis II · Fan Tribute",
  "+ 份名字随 Artemis II 飞掠月球！": "+ names flying past the Moon with Artemis II!",
  "把你的名字送上月球！提交你的名字和邮箱，生成专属 Artemis II 登机牌！": "Send your name to the Moon! Enter your name and email to generate your Artemis II boarding pass!",
  "关于 Artemis II，你可能不知道的 3 件事": "3 things you may not know about Artemis II",
  "50 多年后再出发：": "Back after 50+ years: ",
  "2026 年 4 月，4 名宇航员完成 50 多年来首次载人绕月飞掠。": "In April 2026, four astronauts completed the first crewed lunar flyby in more than 50 years.",
  "560 万个公众名字存进一张 microSD 卡，藏在零重力指示器「Rise」底部的小口袋里。": "5.6 million public names were stored on a microSD card tucked into a pocket at the base of the zero-gravity indicator “Rise”.",
  "四人乘组：": "The four-person crew: ",
  "NASA 的 Reid Wiseman、Victor Glover、Christina Koch 与加拿大航天局（CSA）的 Jeremy Hansen。": "NASA's Reid Wiseman, Victor Glover, Christina Koch and CSA's Jeremy Hansen.",
  "Artemis II 已于": "Artemis II completed",
  "完成载人绕月飞行，官方投稿通道已关闭。NASA 官方页面可下载空白登机牌，并公布": "its crewed lunar flyby, and the official submission window is now closed. NASA's page offers blank boarding passes and details",
  "Send Your Name with Dragonfly · 寄名蜻蜓号（同人致敬）": "Send Your Name with Dragonfly · Fan Tribute",
  "Español / 官方原页": "Español / Official page",
  "+份投稿，且还在持续增长！请在2027年1月15日前发送您的名字！": "+ submissions and counting! Send your name before January 15, 2027!",
  "距离 NASA 官方登记截止（2027 年 1 月 15 日）": "until NASA's official registration closes (January 15, 2027)",
  "截止后本页仍可离线生成同人登机牌": "This page can still generate fan boarding passes offline after the deadline",
  "飞向另一个世界！提交你的名字和邮箱申请登机牌，并登上“蜻蜓”号乘客名单！": "Fly to another world! Submit your name and email for a boarding pass and a spot on Dragonfly's passenger list!",
  "本表单只在你的浏览器本地生成登机牌， 不会向任何服务器发送姓名或邮箱。想真实登上芯片，请点击页面底部的 NASA 官方入口（官方需完成 reCAPTCHA 验证）。": "This form only generates the boarding pass locally in your browser — no name or email is sent to any server. To get your name on the real chip, use the official NASA entry at the bottom of this page (reCAPTCHA required).",
  "你通往土卫六的旅程从这里开始": "Your journey to Titan starts here",
  "关于蜻蜓号，你可能不知道的 3 件事": "3 things you may not know about Dragonfly",
  "会飞的探测器：": "A flying probe: ",
  "蜻蜓号是一架双旋翼飞行器，抵达土卫六后会在多个地点之间飞行，而不是固定在一处。": "Dragonfly is a dual-rotor rotorcraft that will hop between sites on Titan instead of staying in one place.",
  "目的地很特别：": "An extraordinary destination: ",
  "土卫六（泰坦）拥有浓厚的氮气大气、液态甲烷湖泊与河流，是太阳系中唯一拥有「地表液体循环」的卫星。": "Titan has a thick nitrogen atmosphere, liquid methane lakes and rivers — the only moon in the solar system with a surface liquid cycle.",
  "时间表：": "Schedule: ",
  "计划 2028 年发射、2034 年抵达土卫六；NASA 官方寄名截止到 2027 年 1 月 15 日。": "Launch is planned for 2028 with arrival at Titan in 2034; NASA's official name deadline is January 15, 2027.",
  "前往 NASA 官方真实登记 →": "Official NASA registration →",
  "将你的名字加入蜻蜓号的乘客名单": "Add your name to Dragonfly's passenger list",
  "2028年，NASA将携蜻蜓号旋翼机发射，飞向太阳系中最非凡的目的地之一：土星的卫星泰坦。报名，让你的名字被刻在“蜻蜓”号上的芯片上，并获得这场大胆探索冒险的个性化登机牌。任务概述及活动详情请点击这里！": "In 2028, NASA will launch the Dragonfly rotorcraft toward one of the most extraordinary destinations in the solar system: Saturn's moon Titan. Sign up to have your name placed on a chip aboard Dragonfly and receive a personalized boarding pass for this daring adventure. Click here for the mission overview and campaign details!",
  "目的地：泰坦": "Destination: Titan",
  "这可不是普通的行程": "This is no ordinary itinerary",
  "，近十亿英里之外，一个非凡的目的地正等待着你。土卫六拥有大气、河流和湖泊、四季、广袤的沙丘以及富含有机物质的景观。2034年抵达后，蜻蜓号将在这颗引人入胜的世界上从一个地方飞到另一个地方，挖掘关于这颗非凡卫星及其化学成分的线索，帮助我们理解生命的种种成分。": ", nearly a billion miles away, an extraordinary destination awaits. Titan has an atmosphere, rivers and lakes, seasons, sweeping dunes and a landscape rich in organic material. After arriving in 2034, Dragonfly will fly from place to place on this intriguing world to uncover clues about this remarkable moon and the chemistry that could help us understand the ingredients for life.",
  "冒险在召唤": "Adventure is calling",
  "您的登机牌只是开始": "Your boarding pass is only the beginning",
  "，前方是一次大胆的旅程——从地球上的最后飞船准备、发射，到穿越太阳系的旅程，再到抵达土卫六。真正的冒险就在那时开始。报名时，务必加入蜻蜓使命的邮件列表，加入虚拟嘉宾计划，接收任务更新，一同踏上这段冒险之旅！": ", an audacious journey lies ahead — from final spacecraft preparations and launch on Earth, across the solar system, to arrival at Titan. And that's when the real adventure begins. When you sign up, be sure to join Dragonfly's email list and virtual guest program for mission updates and to come along for the ride!",
  "不要独自飞行": "Don't fly solo",
  "欢迎在社交媒体上告诉我们你已经加入了这场冒险。把@NASASolarSystem和你带去泰坦之旅的船员们一起标记。": "Let us know you've joined the adventure on social media. Tag @NASASolarSystem and the crewmates you're bringing along to Titan.",
  "关注@NASASolarSystem社交媒体，获取关于蜻蜓号及我们所有行星探险的最新动态：": "Follow @NASASolarSystem on social media for the latest on Dragonfly and all our planetary exploration:",
  "想真正把名字刻上芯片？前往 NASA 官方页面登记": "Want your name on the real chip? Register on NASA's official page",
  "官方提交需完成 reCAPTCHA 验证，截止": "Official submission requires reCAPTCHA verification; deadline",
  "2027 年 1 月 15 日": "January 15, 2027",
  "。提交后可获得官方 Boarding Pass，并正式进入 Dragonfly 乘客名单。": ". After submitting you'll get an official Boarding Pass and a spot on Dragonfly's passenger list.",
  "本页面为非官方同人致敬作品，与 NASA / JPL 无关联，不会收集或上传任何个人信息。NASA、Dragonfly 标识及任务影像归美国国家航空航天局（NASA）所有（NASA 影像属公有领域）。": "This page is an unofficial fan tribute, not affiliated with NASA / JPL, and collects or uploads no personal information. NASA, Dragonfly and mission marks and imagery belong to NASA (NASA imagery is public domain).",
  "官方登记入口：": "Official registration: ",
  "Send Your Name with X-59 · 寄名 X-59（同人致敬）": "Send Your Name with X-59 · Fan Tribute",
  "输入名字，生成你的 X-59「安静超音速」登机牌！": "Enter your name to generate your X-59 “Quiet Supersonic” boarding pass!",
  "把你的名字写上登机牌！提交你的名字和邮箱，生成专属 X-59 登机牌！": "Put your name on a boarding pass! Enter your name and email to generate your X-59 pass!",
  "加入 NASA 航空虚拟乘客名单，接收与 Quesst 任务相关的邮件！": "Join NASA's virtual aeronautics passenger list for Quesst mission updates!",
  "自定义登机牌字段（可选，留空用默认值）": "Customize boarding pass fields (optional, leave blank for defaults)",
  "出发地 FLIGHT LOCATION": "FLIGHT LOCATION",
  "起飞时间 DEPARTURE TIME": "DEPARTURE TIME",
  "飞行时长 FLIGHT DURATION": "FLIGHT DURATION",
  "计划航班 SCHEDULED FLIGHT": "SCHEDULED FLIGHT",
  "常旅客编号 FREQUENT FLYER NUMBER": "FREQUENT FLYER NUMBER",
  "本表单只在你的浏览器本地生成登机牌， 不会向任何服务器发送姓名或邮箱。NASA 的「Aeronautics Flight Log」活动在官方页面进行， 可前往登记成为虚拟乘客。": "This form only generates the boarding pass locally in your browser — no name or email is sent to any server. NASA's “Aeronautics Flight Log” campaign runs on the official page, where you can register as a virtual passenger.",
  "你的安静超音速之旅从这里开始": "Your quiet supersonic journey starts here",
  "关于 X-59，你可能不知道的 3 件事": "3 things you may not know about the X-59",
  "不是普通超音速：": "Not your usual supersonic: ",
  "X-59 的设计目标是把音爆削弱成轻柔的「砰」声，让陆地上空的超音速飞行成为可能。": "The X-59 aims to soften the sonic boom into a gentle thump, making supersonic flight over land possible.",
  "超长机头：": "The long nose: ",
  "它拥有细长的机头，用来分散激波，使音爆不会集中成一声巨响。": "Its elongated nose spreads out shock waves so the boom doesn't concentrate into a loud bang.",
  "时间线：": "Timeline: ",
  "2025 年完成首飞，2026 年 6 月首次突破音障、12 月 15 日完成第 50 次飞行，接下来将开展声学验证。": "First flight in 2025, first supersonic flight in June 2026, 50th flight on December 15, and acoustic testing next.",
  "X-59：让超音速飞行不再伴随音爆": "X-59: quieting the sonic boom",
  "X-59 是 NASA「Quesst」任务的核心——一架独一无二的实验机，用来验证超音速飞行时只产生轻柔的「砰」声、而不是响亮的音爆。它由洛克希德·马丁臭鼬工厂研制，2025 年完成首飞，2026 年 6 月首次突破音障，并在 12 月 15 日完成第 50 次飞行。接下来 NASA 将开展声学验证，测量它在地面听起来到底有多「安静」。": "The X-59 is the centrepiece of NASA's “Quesst” mission — a one-of-a-kind experimental aircraft designed to show that supersonic flight can produce a gentle thump rather than a loud sonic boom. Built by Lockheed Martin Skunk Works, it flew for the first time in 2025, went supersonic for the first time in June 2026 and flew its 50th flight on December 15. Next, NASA will run acoustic tests to measure just how quiet it really sounds from the ground.",
  "把你的名字写上登机牌": "Put your name on the boarding pass",
  "NASA 的「Aeronautics Flight Log」活动邀请所有人登记成为虚拟乘客：你的名字可以随超音速的 X-59 一起飞行，也可以登上 NASA 的其他飞机。注册后可以打印专属登机牌、把航班记进虚拟飞行日志，还能解锁活动、视频等更多内容。": "NASA's “Aeronautics Flight Log” campaign invites everyone to register as a virtual passenger: your name can fly aboard the supersonic X-59 as well as other NASA aircraft. Once registered you can print a personal boarding pass, log your virtual flight and unlock more activities and videos.",
  "想真正参与？前往 NASA 官方 X-59 页面加入虚拟乘客名单": "Want to take part for real? Join the virtual passenger list on NASA's official X-59 page",
  "NASA 的「Aeronautics Flight Log」活动面向所有人开放登记，登记后可生成官方登机牌并记录你的虚拟航班。本页面只是同人复刻的本地生成器，": "NASA's “Aeronautics Flight Log” campaign is open to everyone; registration lets you generate an official boarding pass and log your virtual flight. This page is just a local fan-made recreation and ",
  "不会向 NASA 提交任何信息": "never submits any information to NASA",
  "本页面为非官方同人致敬作品，与 NASA / JPL 无关联，不会收集或上传任何个人信息。NASA、X-59、Quesst 标识及任务影像归美国国家航空航天局（NASA）所有（NASA 影像属公有领域）。": "This page is an unofficial fan tribute, not affiliated with NASA / JPL, and collects or uploads no personal information. NASA, X-59, Quesst and mission marks and imagery belong to NASA (NASA imagery is public domain).",
  "作者 B 站视频 BV1pjmTzaERm": "Author's Bilibili video BV1pjmTzaERm",
  "点击翻面查看任务小知识": "Click to flip and see mission facts",
  "蜻蜓号降落土卫六": "Dragonfly landing on Titan",
  "土卫六景观": "Titan landscape",
  "蜻蜓号飞越土卫六沙丘": "Dragonfly flying over Titan's dunes",
  "蜻蜓号在土卫六表面": "Dragonfly on Titan's surface",
  "留空按姓名生成 X59-XXXX": "Leave blank to generate X59-XXXX from name",
  "请输入名字": "Please enter your first name",
  "请输入姓氏": "Please enter your last name",
  "请输入电子邮件地址": "Please enter your email address",
  "邮箱格式不正确": "Invalid email format",
  "生成中…": "Generating…",
  "翻回正面": "Back to front",
  "非官方": "TRIBUTE",
  "同人致敬": "FAN-MADE",
  "同人致敬 · 非 NASA 官方 · polytrack114514.github.io/Electronic-boarding-pass/": "FAN-MADE TRIBUTE · NOT AFFILIATED WITH NASA · polytrack114514.github.io/Electronic-boarding-pass/",
  "NASA 官方登记已截止<small>感谢参与，本页仍可离线生成同人登机牌</small>": "NASA official registration has closed<small>Thanks for joining — you can still generate a fan pass offline on this page</small>",
  "<b>关键日期：</b>Dragonfly 官方登记已截止": "<b>Key date: </b>NASA Dragonfly registration has closed",
  "。": "."
};
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  var REV = {};
  for (var k in DICT) {
    if (Object.prototype.hasOwnProperty.call(DICT, k)) {
      var nv = norm(DICT[k]);
      if (!(nv in REV)) REV[nv] = k;
    }
  }
  var STORE_KEY = 'ebp-lang';
  var current = 'zh';
  var ATTRS = ['placeholder', 'title', 'alt', 'aria-label'];

  function getLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'zh') return q;
    } catch (e) {}
    try {
      var s = localStorage.getItem(STORE_KEY);
      if (s === 'en' || s === 'zh') return s;
    } catch (e) {}
    return 'zh';
  }

  function lookup(s, lang) {
    var key = norm(s);
    var out = lang === 'en' ? DICT[key] : REV[key];
    return out || null;
  }

  function translateText(raw, lang) {
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
    if (!m || !m[2]) return raw;
    var out = lookup(m[2], lang);
    return out === null ? raw : m[1] + out + m[3];
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };

  function walkText(root, lang) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (!v || !v.trim()) continue;
      var nv = translateText(v, lang);
      if (nv !== v) n.nodeValue = nv;
    }
  }

  function walkAttrs(root, lang) {
    var els = root.querySelectorAll('[placeholder],[title],[alt],[aria-label]');
    for (var i = 0; i < els.length; i++) {
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j];
        var v = els[i].getAttribute(a);
        if (!v || !v.trim()) continue;
        var out = lookup(v, lang);
        if (out !== null) els[i].setAttribute(a, out);
      }
    }
  }

  function t(s) {
    if (current !== 'en') return s;
    return DICT[s] || s;
  }

  function apply(lang) {
    current = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    var titleOut = lookup(document.title, lang);
    if (titleOut !== null) document.title = titleOut;
    var root = document.body || document.documentElement;
    walkText(root, lang);
    walkAttrs(root, lang);
    var btn = document.getElementById('ebpLangBtn');
    if (btn) {
      btn.textContent = lang === 'en' ? '中文' : 'EN';
      btn.setAttribute('aria-label', lang === 'en' ? 'Switch to Chinese' : 'Switch to English');
    }
    document.dispatchEvent(new CustomEvent('ebp:langchange', { detail: lang }));
  }

  function setLang(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    try {
      var url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    } catch (e) {}
    apply(lang);
  }

  function initToggle() {
    var css = document.createElement('style');
    css.textContent =
      '.ebp-lang-btn{cursor:pointer;font-family:"JetBrains Mono","SFMono-Regular",Consolas,monospace;font-size:13px;font-weight:700;letter-spacing:1px;padding:7px 14px;border:1px solid #9a9a9a;background:#fff;color:#1a1a1a;line-height:1;}' +
      '.ebp-lang-btn:hover{border-color:#1b6de0;color:#1b6de0;}' +
      '.langbar .ebp-lang-btn{margin-right:8px;}' +
      '.topnav .ebp-lang-btn{margin-right:0;background:transparent;color:var(--muted,#8a8a92);border-color:var(--line,#2a2a2f);font-size:12px;padding:6px 12px;}' +
      '.topnav .ebp-lang-btn:hover{color:var(--accent,#e8751a);border-color:var(--accent,#e8751a);}' +
      '@media (max-width:600px){.ebp-lang-btn{font-size:12px;padding:6px 10px;}}';
    document.head.appendChild(css);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'ebpLangBtn';
    btn.className = 'ebp-lang-btn';
    btn.addEventListener('click', function () {
      setLang(current === 'zh' ? 'en' : 'zh');
    });
    var host = document.querySelector('.langbar') || document.querySelector('.topnav');
    if (host) host.insertBefore(btn, host.firstChild);
    else document.body.appendChild(btn);
  }

  current = getLang();
  initToggle();
  apply(current);
  window.EBP = { t: t, getLang: function () { return current; }, setLang: setLang };
})();
