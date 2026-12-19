/* ============================================================
   PORTFOLIO CONTENT — edit this file to update your site.
   Everything on the page is generated from the data below.
   ============================================================ */

const PROFILE = {
  name: "Muhammad Shoaib Khan",
  shortName: "Shoaib Khan",
  initials: "SK",
  title: "Senior Unity Game Developer",
  tagline: "I build Unity games that ship, make money and scale.",
  intro:
    "5+ years building and shipping mobile games in Unity and C# for studios and clients. Games I've worked on have passed 100M+ combined downloads across racing, simulation, action, casual and multiplayer genres.",
  location: "Islamabad / Rawalpindi, Pakistan",
  availability: "Open to freelance projects and remote roles",
  email: "jadoonz.uoh@gmail.com",
  phone: "", // e.g. "+92 341 0012057" — leave empty to hide
  whatsapp: "", // e.g. "923410012057" (digits only) — leave empty to hide
  linkedin: "https://www.linkedin.com/in/shoaibkhanjadoon007/",
  github: "https://github.com/ShoaibKhanDev007",
  photo: "assets/img/profile.jpg", // round profile photo; initials show if missing
  cover: "assets/img/hero-cover.jpg", // big portrait on the right of the hero
  resume: "assets/Muhammad_Shoaib_Khan_Resume.pdf",
};

const STATS = [
  { value: 100, suffix: "M+", label: "Combined downloads" },
  { value: 5, suffix: "+", label: "Years in Unity" },
  { value: 30, suffix: "+", label: "Games shipped & updated" },
  { value: 4, suffix: "", label: "Developers led" },
];

/* Hero 3D keyboard — each keycap is a skill. w = key width (1 = normal) */
const KEYBOARD = [
  [
    { k: "Unity", d: "Unity 6 & 2022 LTS — my main engine for 5+ years", accent: true, w: 2.16 },
    { k: "C#", d: "Clean, object-oriented C# for gameplay and tools" },
    { k: "C++", d: "C++ for Unreal and native SDK work" },
    { k: "UE", d: "Unreal Engine gameplay systems" },
    { k: "URP", d: "Universal Render Pipeline and mobile graphics" },
  ],
  [
    { k: "Photon", d: "Real-time multiplayer with Photon PUN", w: 2.16 },
    { k: "Fish", s: "Net", d: "FishNet networking" },
    { k: "Play", s: "Fab", d: "PlayFab cloud saves and backend" },
    { k: "Fire", s: "base", d: "Firebase Analytics, Crashlytics and FCM" },
    { k: "Ad", s: "Mob", d: "AdMob mediation, AppLovin MAX and ironSource", accent: true },
  ],
  [
    { k: "IAP", d: "In-app purchases and store setup" },
    { k: "Phys", s: "ics", d: "Vehicle physics and driving controllers" },
    { k: "AI", d: "AI traffic, NavMesh and bots" },
    { k: "Prof", s: "iler", d: "Unity Profiler, memory and frame-rate optimization" },
    { k: "Git", d: "Git, GitHub and code reviews" },
    { k: "MCP", d: "AI-assisted Unity workflows with MCP tools", accent: true },
  ],
  [
    { k: "Ship it", d: "Google Play and App Store releases, from build to rollout", w: 4.31, accent: true },
    { k: "UI", d: "UI/UX implementation and game juice" },
    { k: "QA", d: "Full test passes and root-cause bug reports" },
  ],
];

const ABOUT = [
  "I'm a Senior Unity Game Developer from Pakistan. I take games from idea to prototype, MVP, launch and live ops, or join a team to unblock gameplay, performance and monetization problems.",
  "My work spans vehicle and driving simulators, open-world games, real-time PvP, casual and hybrid-casual titles. I care about game feel, clean architecture and builds that run well on low and mid-range phones.",
  "Lately I use AI-assisted workflows with Unity MCP editor tools to move faster on coding, debugging, QA and documentation, without cutting corners on quality.",
];

const SKILLS = [
  {
    group: "Engines & Languages",
    icon: "code",
    items: ["Unity 6 / 2022", "C#", "C++", "Unreal Engine", "URP", "Cinemachine", "DOTween", "Timeline"],
  },
  {
    group: "Multiplayer & Backend",
    icon: "network",
    items: ["Photon PUN", "FishNet", "PlayFab", "REST APIs", "JSON"],
  },
  {
    group: "Monetization & Analytics",
    icon: "coin",
    items: ["AdMob mediation", "AppLovin MAX", "ironSource", "Unity Ads", "In-app purchases", "Firebase", "AppsFlyer", "SKAdNetwork"],
  },
  {
    group: "Performance & Release",
    icon: "rocket",
    items: ["Unity Profiler", "Memory & asset optimization", "ANR & crash fixes", "Android Vitals", "Google Play Console", "Xcode builds"],
  },
  {
    group: "Gameplay",
    icon: "gamepad",
    items: ["Game mechanics", "Vehicle physics", "AI & NavMesh", "Progression & economy", "UI/UX implementation", "Level design"],
  },
  {
    group: "Ways of Working",
    icon: "team",
    items: ["Git / GitHub", "Agile / Scrum", "Code reviews", "Team leadership", "Unity MCP & AI tools"],
  },
];

const SERVICES = [
  { icon: "gamepad", title: "Full game development", text: "From concept to store release: gameplay, UI, levels, economy and polish for Android and iOS." },
  { icon: "car", title: "Vehicle & simulation games", text: "Driving, truck, taxi, bus and flight simulators with realistic physics, traffic and missions." },
  { icon: "network", title: "Multiplayer", text: "Real-time PvP with Photon or FishNet, matchmaking, reconnects and PlayFab backends." },
  { icon: "coin", title: "Monetization & SDKs", text: "AdMob, AppLovin MAX, ironSource, IAP, Firebase and attribution set up the right way." },
  { icon: "rocket", title: "Optimization & fixes", text: "Frame rate, memory, crashes, ANRs and Android Vitals cleaned up on live games." },
  { icon: "bug", title: "QA, audits & live ops", text: "Full-game test passes, root-cause bug reports, meta and economy audits, and updates." },
];

/* Experience — newest first */
const EXPERIENCE = [
  {
    role: "Senior Unity Game Developer",
    company: "Freelance · Remote client",
    period: "Dec 2026 – Present",
    points: ["Building Modern Taxi Simulator, a 5-mode taxi driving game in Unity 6, as a remote developer for a client."],
  },
  {
    role: "Senior Unity Game Developer",
    company: "Vectra Play · Freelance",
    period: "Oct 2026 – Present",
    points: [
      "Build and polish client mobile games end to end in Unity for Android and iOS (Just Jump).",
      "Design gameplay, progression, quests, achievements and in-game economy systems.",
      "Prepare builds for Google Play and the App Store, including release readiness and testing.",
    ],
  },
  {
    role: "Senior Unity Game Developer",
    company: "DEVGENE (SMC) Pvt Ltd · Islamabad",
    period: "Nov 2025 – Present",
    points: [
      "Own complete mobile game prototypes: gameplay, controls, UI, progression and economy balancing.",
      "Integrate Firebase, AdMob mediation, AppLovin MAX, ironSource, AppsFlyer, SKAdNetwork and IAP.",
      "Fixed a WiFi-dependent freeze, ad-flow bugs and 16 KB page-size crashes on published games.",
      "QA, meta audit and mobile UI fixes on Tower Assault Universe (real-time PvP).",
    ],
  },
  {
    role: "Senior Game Developer",
    company: "SRG Gaming LLC · Islamabad",
    period: "Feb 2025 – Sep 2025",
    points: [
      "Built gameplay systems for multiplayer games and helped decide the networking architecture.",
      "Physics simulation, animation scripting and cross-platform optimization in Unity and Unreal.",
    ],
  },
  {
    role: "Unity Game Developer",
    company: "Spark Game Studios · Islamabad",
    period: "Dec 2022 – Dec 2024",
    points: [
      "Worked across three publishing accounts: Spark Game Studios, TW Games Studios and Ignition Game Studio.",
      "Raised frame rate 30%+, fixed 100+ critical bugs and shipped 50+ features across live releases.",
      "Built City Taxi, Tuk Tuk Rickshaw and Mega Ramp Bike Stunt games from scratch.",
    ],
  },
  {
    role: "Team Lead / Unity Game Developer",
    company: "Plasma IT Solutions · Islamabad",
    period: "Dec 2021 – Nov 2022",
    points: [
      "Led a team of 4 Unity developers and mentored juniors in C# and game architecture.",
      "Shipped Police Chase Simulator (10M+ downloads), truck, car and shooting games on Google Play.",
    ],
  },
  {
    role: "Unity Developer Intern",
    company: "Codematics Inc. · Abbottabad",
    period: "Sep 2021 – Nov 2021",
    points: ["Built Surviving in Storm, a Unity 3D third-person shooter."],
  },
];

/*
  Projects. category options: "recent", "scratch", "sim", "multiplayer", "action"
  image: put a screenshot/icon in assets/img/projects/ and set the path (optional).
  links: [{ label, url }]
*/
const PROJECTS = [
  {
    title: "Modern Taxi Simulator",
    meta: "Unity 6 · Android · Remote client",
    tags: ["recent", "sim"],
    badge: "In development",
    image: "assets/img/projects/modern-taxi.jpg",
    icon: "car",
    hue: 45,
    summary: "Taxi driving game with 5 modes: Career (25 levels), Open World, Flying taxi, Free Roam drift and Parking.",
    details: [
      "Realistic Car Controller physics, AI traffic, minimap and Cinemachine cameras",
      "NavMesh passengers with boarding animations and a Timeline cut-scene",
      "Garage with 10 cars, coin economy, 3 steering and 4 transmission modes",
      "AdMob + Unity Ads mediation with UMP consent, Firebase Analytics and Crashlytics",
    ],
    links: [],
  },
  {
    title: "Just Jump",
    meta: "Unity · iOS + Android · Vectra Play",
    tags: ["recent"],
    badge: "Client project",
    image: "assets/img/projects/just-jump.jpg",
    icon: "jump",
    hue: 280,
    summary: "Casual hero jumping game with a full meta and live-ops layer around the core run.",
    details: [
      "Collectible heroes with traits, trinkets and a wardrobe",
      "World map, landmarks, ghost album, quests and tiered achievements",
      "Energy, coins, gems, Hero Patrol idle rewards, passes and rewarded ads",
      "UI juice passes, full test reports and release readiness for both stores",
    ],
    links: [],
  },
  {
    title: "Tower Assault Universe",
    meta: "Unity · Android + iOS · DEVGENE",
    tags: ["recent", "multiplayer"],
    badge: "Real-time PvP",
    image: "assets/img/projects/tower-assault.jpg",
    icon: "tower",
    hue: 210,
    summary: "Real-time PvP tower defense: build an army of unit cards and battle Blue vs Red.",
    details: [
      "Photon PUN matchmaking, Easy/Hard Bot and Wave modes, 13-step tutorial",
      "Card units and turrets with an energy economy, upgrades, squad and store",
      "Full QA pass that traced 29 bugs to root causes (disconnects, match start, teams)",
      "Meta, economy and mobile UI audit with responsive fixes",
    ],
    links: [{ label: "Website", url: "https://towerassaultuniverse.com/" }],
  },
  {
    title: "Car Driving School",
    meta: "Spark Game Studios · Android",
    tags: ["sim"],
    badge: "100M+ downloads",
    image: "assets/img/projects/car-driving-school.jpg",
    icon: "car",
    hue: 140,
    summary: "Driving school simulator: lessons, road signs, license tests, parking and city driving with 25 vehicles.",
    details: [
      "Updated UI and gameplay, added new levels and vehicles",
      "Optimized performance for a wide range of Android devices",
    ],
    links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.SGS.DrivingSchoolGames.RealCarParkingSimulator" }],
  },
  {
    title: "Oil Tanker Truck Driving",
    meta: "TW Games Studios · Android",
    tags: ["sim"],
    badge: "50M+ downloads",
    image: "assets/img/projects/oil-tanker.jpg",
    icon: "truck",
    hue: 25,
    summary: "Oil tanker and cargo trailer driving on offroad and city routes, fuel delivery and parking missions.",
    details: ["Updated UI and gameplay experience", "Added new levels, vehicles and missions", "Performance optimization"],
    links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.TopWinGames.OilTanker.TruckSimulatorGames" }],
  },
  {
    title: "Police Chase Simulator",
    meta: "Next Hope / Plasma IT · Android",
    tags: ["action"],
    badge: "10M+ downloads",
    image: "assets/img/projects/police-chase.jpg",
    icon: "siren",
    hue: 220,
    summary: "Open-world police chase game with cars, motorcycles, helicopters and first-person shooting.",
    details: ["Core gameplay, vehicle controls, shooting, UI and levels", "Optimized builds for Android devices"],
    links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.sugs.police.highway.chase" }],
  },
  {
    title: "City Rickshaw: Tuk Tuk Driver",
    meta: "Ignition Game Studio · Android",
    tags: ["scratch", "sim"],
    badge: "Built from scratch",
    image: "assets/img/projects/tuk-tuk.jpg",
    icon: "rickshaw",
    hue: 0,
    summary: "Open-world tuk tuk driving with missions across the city, in-game cash and a garage of rickshaws.",
    details: ["Rickshaw controls, open-world mission system, garage and economy, UI and levels", "Ads integration and Google Play release"],
    links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.ig.moderntaxidriving.autorickshawgames" }],
  },
  {
    title: "Taxi Simulator: City Taxi",
    meta: "Ignition Game Studio · Android",
    tags: ["scratch", "sim"],
    badge: "Built from scratch",
    image: "assets/img/projects/city-taxi.jpg",
    icon: "car",
    hue: 50,
    summary: "City taxi driving: pick up passengers and drop them at their destinations against the clock.",
    details: ["Vehicle controls, pick-and-drop system, missions, UI and levels", "Optimized and released on Google Play"],
    links: [{ label: "Google Play", url: "https://play.google.com/store/search?q=Taxi%20Simulator%20City%20Taxi%20Games%20Ignition%20Game%20Studio&c=apps" }],
  },
  {
    title: "Mega Ramp Bike Stunt 3D",
    meta: "Ignition Game Studio · Android",
    tags: ["scratch", "action"],
    badge: "Built from scratch",
    image: "assets/img/projects/bike-stunt.jpg",
    icon: "bike",
    hue: 320,
    summary: "Motorbike stunt racing over mega ramps, loops and impossible sky tracks.",
    details: ["Bike physics and controls, ramp levels, stunt challenges and progression", "Optimized and released on Google Play"],
    links: [{ label: "Google Play", url: "https://play.google.com/store/search?q=Mega%20Ramp%20Bike%20Stunt%20Games%203D%20Ignition&c=apps" }],
  },
  {
    title: "Plane Pilot Flight Simulator",
    meta: "Spark Game Studios · Android",
    tags: ["sim"],
    badge: "1M+ downloads",
    image: "assets/img/projects/plane-pilot.jpg",
    icon: "plane",
    hue: 195,
    summary: "Flight sim with takeoff and landing, rescue, air strike, transport, stunt and racing modes.",
    details: ["Updated UI and gameplay", "New levels and missions", "Performance optimization"],
    links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.DutyToCraftGames.PlanePilot.FlightSimulator" }],
  },
  {
    title: "City Taxi Games Car Driving 3D",
    meta: "TW Games Studios · Android",
    tags: ["sim"],
    badge: "Taxi sim",
    image: "assets/img/projects/city-taxi-3d.jpg",
    icon: "car",
    hue: 55,
    summary: "20-level career plus Open World and Free Roam, passenger missions and taxi customization.",
    details: ["Updated UI and gameplay", "New levels and vehicles"],
    links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.twg.CityTaxiGames.CarDrivingSimulator3D" }],
  },
  {
    title: "Semi Truck Driver",
    meta: "Ignition Game Studio · Android",
    tags: ["sim"],
    badge: "5M+ installs",
    image: "assets/img/projects/semi-truck.jpg",
    icon: "truck",
    hue: 170,
    summary: "Semi truck and oil tanker driving with highway and city delivery missions.",
    details: ["Updated UI and gameplay experience", "Added new levels, vehicles and missions", "Optimized for low and mid-range Android devices"],
    links: [{ label: "Google Play", url: "https://play.google.com/store/search?q=Semi%20Truck%20Driver%20Truck%20Games%20Ignition%20Game%20Studio&c=apps" }],
  },
  {
    title: "Offroad Truck Simulator",
    meta: "Next Hope / Plasma IT · Android",
    tags: ["sim"],
    badge: "Truck sim",
    image: "assets/img/projects/offroad-truck.jpg",
    icon: "truck",
    hue: 100,
    summary: "Offroad truck driving and cargo transport game.",
    details: ["Gameplay, vehicle controls, UI and levels"],
    links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.nexthope.trucksimulator.driving.euro.racing.games" }],
  },
  {
    title: "Formula Car Game",
    meta: "Next Hope / Plasma IT · Android",
    tags: ["action"],
    badge: "Team lead",
    image: "assets/img/projects/formula-car.jpg",
    icon: "flag",
    hue: 355,
    summary: "Formula racing game delivered by the Unity team I led.",
    details: ["Racing gameplay with vehicle physics", "Led 4 developers through Agile sprints to release"],
    links: [],
  },
  {
    title: "Surviving in Storm",
    meta: "Codematics · Unity 3D",
    tags: ["action"],
    badge: "Internship",
    image: "assets/img/projects/surviving-storm.jpg",
    icon: "target",
    hue: 260,
    summary: "Unity 3D third-person shooter built during my internship.",
    details: ["Third-person controls, shooting and survival gameplay"],
    links: [],
  },
];

const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "recent", label: "Recent" },
  { id: "scratch", label: "Built from scratch" },
  { id: "sim", label: "Simulation" },
  { id: "multiplayer", label: "Multiplayer" },
  { id: "action", label: "Action & racing" },
];

/* "More games" — studio catalogs, shown as compact lists */
const STUDIOS = [
  {
    name: "Spark Game Studios",
    period: "2022 – 2024",
    games: ["Car Driving School: Car Games", "Cargo Delivery Truck Games 3D", "Plane Pilot Flight Simulator"],
  },
  {
    name: "TW Games Studios",
    period: "2022 – 2024",
    games: ["Oil Tanker Truck Driving Games", "City Taxi Games Car Driving 3D", "City Taxi Car Simulator Games", "Coach Bus Driving - Bus Games"],
  },
  {
    name: "Ignition Game Studio",
    period: "2022 – 2024",
    games: ["Semi Truck Driver: Truck Games", "Real Car Parking - Car Games", "Coach Bus Driver - Bus Games", "Flying Airplane Pilot Games", "Mega Ramp - Crazy Car Stunts", "Taxi Simulator City Taxi Games", "City Rickshaw - Tuk Tuk Driver", "Mega Ramp Bike Stunt Games 3D"],
  },
  {
    name: "Next Hope (Plasma IT Solutions)",
    period: "2021 – 2022",
    url: "https://play.google.com/store/apps/dev?id=8542001137219996574",
    games: ["Police Chase Simulator", "Heavy Cargo Truck Simulator", "Offroad Truck Simulator", "Truck Driving Animal Transport", "Prado Car Simulator", "Car Driving Master: Car Games", "Target Shooting Master", "Formula Car Game: Racing Games"],
  },
];

const TESTIMONIALS = [
  {
    quote: "Shoaib thrives on exploring new projects and implementing unique functionalities in games, consistently delivering high-quality results.",
    name: "Zafran Ullah",
    role: "Managed Shoaib directly",
  },
  {
    quote: "He played a crucial role in various projects, consistently delivering high-quality code and showcasing a strong commitment to excellence.",
    name: "Ihtisham Ul Haq",
    role: "Sr. Unity Developer · Mentor",
  },
  {
    quote: "Extremely qualified Unity developer with best skills. Highly recommended.",
    name: "Tayyab Mahmood",
    role: "CEO, Plasma IT Solutions",
  },
];

const EDUCATION = [
  { title: "BS Software Engineering", place: "University of Haripur", period: "2017 – 2021", note: "GPA 3.76 / 4.00" },
  { title: "Game Development & Modeling", place: "PM Kamyab Jawan Programme (NAVTTC)", period: "Certification", note: "" },
  { title: "Unity Skill Assessment", place: "LinkedIn", period: "Passed", note: "" },
];
