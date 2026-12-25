// Single source of truth for site content. Update this file when the resume changes.

export const site = {
  name: "Naresh Rajesh",
  role: "Applied ML & Software Engineer",
  location: "Atlanta, GA",
  url: "https://nareshrajesh.vercel.app",
  description:
    "Naresh Rajesh builds ML and software systems: a Bayesian F1 race-strategy engine, a satellite-driven sargassum forecast, and AI tools for Georgia nonprofits. Software engineering intern at iVue Robotics; co-founder of InnovateATL and LearnAI.",
  email: "nareshrajesh787@gmail.com",
  github: "https://github.com/nareshrajesh787",
  linkedin: "https://www.linkedin.com/in/naresh-rajesh",
  resume: "/Naresh_Rajesh_Resume.pdf",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export type NowItem = {
  text: string;
  org: string;
  role: string;
  stat: string;
  href?: string;
};

// Drives the rotating "Now" line and hero panel caption on the home page.
export const now: NowItem[] = [
  { text: "Building flight-data pipelines for drones", org: "iVue Robotics", role: "SWE Intern", stat: "AWS · Vue · Nuxt" },
  { text: "Shipped a Bayesian F1 race-strategy engine", org: "Undercut", role: "Creator", stat: "62 races backtested", href: "/work/undercut" },
  { text: "Expanding a startup competition to NC and TN", org: "InnovateATL", role: "Co-founder", stat: "200+ competitors", href: "https://innovateatl.org/" },
  { text: "Building AI tools for Georgia nonprofits", org: "LearnAI", role: "Co-founder", stat: "110+ staff using them", href: "https://learnai-forsyth.vercel.app/" },
  { text: "Shipped Spark, an AI speaking coach", org: "Spark", role: "Creator", stat: "Live app", href: "https://spark-orcin-one.vercel.app" },
  { text: "Leading a 350-member chapter as Co-President", org: "FBLA", role: "Co-President", stat: "350 members" },
];

export const proof = [
  { strong: "Wharton", rest: "Global Finalist" },
  { strong: "National Merit", rest: "Semifinalist" },
  { strong: "FBLA", rest: "3x National Winner" },
];

export type Role = {
  role: string;
  org: string;
  date: string;
  current: boolean;
  href?: string;
  /** One line used on the home page. */
  highlight: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    role: "Software Engineering Intern",
    org: "iVue Robotics",
    date: "Feb 2026 – Present",
    current: true,
    highlight: "Rebuilt the drone flight-data pipeline that a major buyer asked for as proof of reliability.",
    bullets: [
      "Rebuilt the flight-data pipeline to flag anomalies and summarize performance, the reliability evidence a major buyer asked for.",
      "Build backend services on AWS (S3, Lambda, API routes, data processing) and route optimization for the Develop Air drone ground-control platform.",
      "Ship Vue/Nuxt features such as profile editing and image uploads for a 30-person drone-software team.",
    ],
  },
  {
    role: "Co-Founder",
    org: "InnovateATL",
    date: "Jan 2026 – Present",
    current: true,
    href: "https://innovateatl.org/",
    highlight: "Built Georgia's largest high school startup pitch competition: 200+ students, 70+ teams, 10+ sponsors.",
    bullets: [
      "Co-founded Georgia's largest high school startup pitch competition with an 8-person team: 200+ students on 70+ teams.",
      "Secured 10+ sponsors and backers, including Microsoft, Georgia Tech CREATE-X, Babson College and three venture firms; raised $2,000+.",
      "Expanding to North Carolina and Tennessee, plus a middle-school competition with a school-district partner.",
    ],
  },
  {
    role: "Co-Founder",
    org: "LearnAI",
    date: "Feb 2026 – Present",
    current: true,
    href: "https://learnai-forsyth.vercel.app/",
    highlight: "Build free AI tools for Georgia nonprofits, now used by 110+ staff at four organizations.",
    bullets: [
      "Find nonprofit partners through cold outreach, run discovery calls, then build, deploy and maintain AI chatbots and automations.",
      "Tools are in use by 110+ staff at The Place Forsyth, MentorMe North Georgia, Elachee and Bald Ridge Lodge; paid small-business work funds the nonprofit builds.",
      "Teach practical AI use on Instagram and TikTok (20K+ views).",
    ],
  },
  {
    role: "Region 11 Officer & Chapter Co-President",
    org: "FBLA",
    date: "Aug 2022 – Present",
    current: true,
    highlight: "Grew the chapter from 180 to 350 members; national winners up 5x.",
    bullets: [
      "Grew the chapter from 180 to 350 members and lead a 16-person officer team; 2x Superior Chapter.",
      "Doubled the competition team (100 to 200); national qualifiers 12 to 25, national winners up 5x.",
      "Run the Region 11 conference for a 4,500+ member region across 15+ schools.",
    ],
  },
  {
    role: "Summer Intern, Aerospace Engineering",
    org: "Georgia Tech STEP",
    date: "Jun – Jul 2025",
    current: false,
    highlight: "Built a prototype rover for a simulated Enceladus mission.",
    bullets: [
      "Built a prototype rover for a simulated Enceladus mission on a 6-person team in a program backed by NASA, Boeing and Lockheed Martin.",
      "Owned electrical design, systems integration and Arduino controls; presented at the closing symposium.",
    ],
  },
];

export const activities = [
  { role: "Co-President", org: "Computer Science Club", detail: "60+ members; ran a county-wide hackathon for 115+ students from 10+ schools." },
  { role: "Sergeant at Arms", org: "Technology Student Association", detail: "Won Georgia 1st in Cybersecurity (team capture-the-flag); chapter grew 150 to 200+." },
  { role: "Co-President", org: "STEM & Entrepreneurship Club", detail: "Host founder and engineer speakers; connected 10+ members with internships." },
  { role: "Digital Technology Ambassador", org: "Forsyth County Schools CTAE", detail: "Student advisor to the district CTAE office; panelist on the county AI-in-schools panel." },
  { role: "Volunteer Instructor", org: "Alpharetta Tamil School", detail: "Teach Tamil reading, writing and speaking to K–8 students." },
];

export const honors = [
  { title: "Global Finalist (Top 10 of 5,000+ teams)", org: "Wharton Global High School Investment Competition" },
  { title: "Semifinalist", org: "National Merit Scholarship Program" },
  { title: "3x National Winner: 3rd Data Analysis, 6th MIS, 6th Digital Citizenship", org: "Future Business Leaders of America" },
  { title: "Georgia 1st, Cybersecurity", org: "Technology Student Association" },
  { title: "Georgia 2nd & 3x International Qualifier", org: "DECA" },
  { title: "Georgia Top 5", org: "National Personal Finance Challenge" },
  { title: "Digital Technology Student of the Year", org: "West Forsyth High School CTAE" },
];

export const education = {
  school: "West Forsyth High School",
  graduation: "Expected May 2027",
  rank: "1 / 657",
  dualEnrollment: [
    { school: "Georgia Tech", courses: ["CS 1301", "Linear Algebra", "Multivariable Calculus"] },
    { school: "Georgia State University", courses: ["Microeconomics", "Business, Value & You"] },
  ],
};

export const skills = [
  { group: "ML & Data", items: ["PyTorch", "scikit-learn", "LightGBM", "Bayesian modeling", "pandas", "NumPy", "LLM APIs (Gemini)", "AssemblyAI"] },
  { group: "Web & Mobile", items: ["React", "Next.js", "React Native", "Vue.js", "Nuxt", "Node.js", "FastAPI", "Tailwind CSS"] },
  { group: "Languages & Infra", items: ["Python", "TypeScript", "Java", "SQL", "AWS (S3, Lambda)", "Firebase", "GitHub Actions", "Vercel"] },
  { group: "Business", items: ["Financial modeling", "Portfolio optimization", "Pitching"] },
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  date: string;
  /** Optional: only shown when it adds information (live link, still being built). */
  status?: "Live" | "In progress";
  /** What it is, in one sentence. */
  summary: string;
  /** The headline outcome, in one sentence. */
  result: string;
  tags: string[];
  image: { src: string; alt: string; kind: "screenshot" | "figure" | "phone" };
  links: ProjectLink[];
  /** Has its own page at /work/[slug]. */
  caseStudy?: boolean;
  /** Shown larger at the top of project lists. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "undercut",
    title: "Undercut",
    date: "Dec 2026",
    status: "Live",
    summary:
      "A probabilistic F1 race-strategy engine: a Bayesian lap-time model, a safety-car-aware pit optimizer, and a site that runs the same engine in your browser.",
    result:
      "At half distance, cut the median error on a driver's remaining race time from 30.5 s to 9.2 s across 62 races, with calibrated intervals.",
    tags: ["Python", "Bayesian modeling", "Dynamic programming", "TypeScript", "Next.js"],
    image: { src: "/work/undercut-site.jpg", alt: "Undercut site showing a racetrack and every driver's tyre stints", kind: "screenshot" },
    links: [
      { label: "Case study", href: "/work/undercut" },
      { label: "Live site", href: "https://undercut-inky.vercel.app" },
      { label: "Code", href: "https://github.com/nareshrajesh787/undercut" },
    ],
    caseStudy: true,
    featured: true,
  },
  {
    slug: "sargassum-forecast",
    title: "Sargassum Forecast",
    date: "Nov 2026",
    status: "Live",
    summary:
      "Daily seaweed forecasts for 8 South Florida beaches from satellite detections, an ocean-drift model and LightGBM, with a cleanup-crew planner.",
    result:
      "Fully automated: a daily GitHub Action freezes forecasts for 8 beaches, scores past ones, and publishes the API behind a live map and crew planner.",
    tags: ["Python", "LightGBM", "OpenDrift", "Next.js", "GitHub Actions", "Static API"],
    image: { src: "/work/sargassum-home.jpg", alt: "Sargassum Forecast home page with beach-by-beach forecast table", kind: "screenshot" },
    links: [
      { label: "Case study", href: "/work/sargassum-forecast" },
      { label: "Live app", href: "https://sargassum-forecast.vercel.app" },
      { label: "Walkthrough video", href: "https://github.com/nareshrajesh787/sargassum-forecast/blob/main/docs/demo-90s.mp4" },
      { label: "Code", href: "https://github.com/nareshrajesh787/sargassum-forecast" },
    ],
    caseStudy: true,
    featured: true,
  },
  {
    slug: "spark",
    title: "Spark",
    date: "Dec 2026",
    status: "Live",
    summary:
      "An AI speaking coach: record a rehearsal and get feedback tied to exact moments in the audio, starting with what to fix first.",
    result: "Delivery is scored by code from measured pace, pauses and pitch, and AI spending is capped before any paid call is made.",
    tags: ["TypeScript", "Next.js", "Python", "Gemini", "AssemblyAI"],
    image: { src: "/work/spark-home.jpg", alt: "Spark home page: a recording waveform and transcript with coaching notes on specific moments", kind: "screenshot" },
    links: [
      { label: "Live app", href: "https://spark-orcin-one.vercel.app" },
      { label: "Code", href: "https://github.com/nareshrajesh787/spark" },
    ],
    featured: true,
  },
  {
    slug: "overturn",
    title: "Overturn",
    date: "Dec 2026",
    status: "Live",
    summary:
      "An AI appeals agent for physical therapy clinics: it works a denied insurance claim, a deterministic checker verifies every quote, number and date against the patient's chart, and a person signs before anything goes out.",
    result:
      "On six held-out claims it had never seen, it chose the correct next step in 17 of 18 runs at about one cent per claim, backed by 278 tests (synthetic claims, simulated insurer).",
    tags: ["TypeScript", "React", "MCP tools", "Claude", "Agent evaluation"],
    image: { src: "/work/overturn-home.jpg", alt: "Overturn home page: a denied claim, the chart evidence and a signed appeal letter", kind: "screenshot" },
    links: [
      { label: "Live demo", href: "https://overturn-seven.vercel.app" },
      { label: "Code", href: "https://github.com/nareshrajesh787/overturn" },
    ],
    featured: true,
  },
  {
    slug: "learnai-assistants",
    title: "AI assistants for nonprofits",
    date: "2026",
    status: "Live",
    summary:
      "Grounded chatbots built through LearnAI that answer only from a nonprofit's approved information, with a source on every answer and English or Spanish replies.",
    result: "LearnAI's tools are used by 110+ staff at four Georgia nonprofits.",
    tags: ["Next.js", "Gemini File Search", "TypeScript"],
    image: { src: "/work/learnai-mentorme.png", alt: "MentorMe North Georgia information assistant", kind: "screenshot" },
    links: [
      { label: "MentorMe demo", href: "https://mentorme-chatbot.vercel.app" },
      { label: "Autrey Mill demo", href: "https://autrey-mill-chatbot.vercel.app" },
      { label: "Code", href: "https://github.com/nareshrajesh787/mentorme-chatbot" },
    ],
  },
  {
    slug: "clarity",
    title: "Clarity",
    date: "May 2026",
    summary:
      "A React Native app that reads facial expression, voice and text sentiment from daily video check-ins to help teens track their well-being.",
    result: "Multimodal pipeline (computer vision + Gemini) behind a TikTok-style vertical feed.",
    tags: ["React Native", "Expo", "Computer vision", "Gemini"],
    image: { src: "/Clarity.jpeg", alt: "Clarity emotion analysis screen", kind: "phone" },
    links: [{ label: "Code", href: "https://github.com/nareshrajesh787/Clarity" }],
  },
];

/** Older work, listed compactly under "More" on the Work page. */
export const moreWork = [
  { title: "SpeechScore", detail: "Speech coaching platform with AssemblyAI transcription and Gemini rubric scoring (React, FastAPI).", href: "https://github.com/nareshrajesh787/SpeechScore" },
  { title: "PeerPoint", detail: "AI peer-review platform (Django, OpenAI). 2nd, Lanier Regional Tech Fair.", href: "https://github.com/nareshrajesh787/PeerPoint" },
  { title: "EcoSearch", detail: "Address-level climate data explorer (Django, Open-Meteo). 2nd overall, West Hack'd.", href: "https://github.com/nareshrajesh787/EcoSearch" },
  { title: "CS50 AI", detail: "Search, logic and game-playing agents: minimax Tic-Tac-Toe, Minesweeper inference, Knights and Knaves.", href: "https://github.com/nareshrajesh787?tab=repositories&q=CS50AI" },
];

export const homeProjects = projects.slice(0, 5);
