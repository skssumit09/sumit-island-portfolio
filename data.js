/* ==========================================================
   SUMIT KUMAR SHARMA — PORTFOLIO DATA & SPRITE MANIFEST
   Pure data module loaded before script.js
   ========================================================== */

const PROFILE = {
  name: "Sumit Kumar Sharma",
  email: "skssumit09@gmail.com",
  phone: "+91 7717771837",
  location: "Bengaluru, India",
  linkedin: "https://www.linkedin.com/in/sumit-kumar-sharma-337030147/",
  github: "https://github.com/skssumit09/sumit-island-portfolio",
  whatsapp: "https://wa.me/917717771837?text=Hi%20Sumit%2C%20I%20saw%20your%20portfolio%20at%20asksumit.vercel.app",
  resumePdf: "assets/Sumit_Kumar_Sharma_Resume.pdf",
  impactCards: [
    { slug: "regional-ops", code: "OPS", category: "REGIONAL OPS", year: "2024", tone: "tone-coral", title: "9-Center Batch Health & P&L", summary: "Led P&L & monitoring across 9 centers: +15% conversion uplift, +15% batch health & 95%+ CSAT.", stack: "75+ Team · 9 Centers", what: "Owned P&L, revenue targets, and regional execution across 9 centers (East, Mumbai, Bengaluru, Chennai, Hyderabad).", why: "Needed consistent visibility into enrollment funnels, attendance, delivery, and student sentiment across dispersed centers.", timeline: "May 2024 – Dec 2024 · PW (PhysicsWallah)", decisions: ["Improved lead-to-enrollment conversion by 15% through funnel analysis, targeted sales coaching & call quality audits.", "Built unified GSheets MIS dashboards tracking daily, weekly & monthly program health.", "Standardized escalation & SLA/TAT queues so concerns resolved proactively, keeping CSAT at 95%+."], note: "Operational health depends on daily discipline as much as trackers — sustained coaching is what locked the +15% gain in place." },
    { slug: "training-program", code: "74+", category: "PROGRAM MGMT", year: "2025", tone: "tone-lavender", title: "Academic Training Scale", summary: "Managed end-to-end training for 74+ faculty & members across Tech, Management & Communication.", stack: "SOPs · Curriculum · PBL", what: "Owned training design, shadow teaching, continuous assessments, and SOPs at PW Institute of Innovation.", why: "Rapid growth across multiple educational verticals required repeatable classroom quality and faster onboarding.", timeline: "Jan 2025 – Aug 2025 · PW Institute of Innovation", decisions: ["Structured stream-specific tracks across Technology, Management, and Communication Excellence.", "Mentored shadow/backup faculty to guarantee zero disruption during classroom transitions.", "Embedded project-based learning and research reviews tied to measurable learner outcomes."], note: "Balancing academic rigor across three very different disciplines meant building flexible templates instead of rigid one-size-fits-all scripts." },
    { slug: "automation-efficiency", code: "30%", category: "EFFICIENCY & AI", year: "2024–26", tone: "tone-cobalt", title: "MIS & AI-Native Automation", summary: "Cut reporting TAT by 30% and lifted efficiency +20% with GSheets automation & AI tools.", stack: "GSheets · Claude · ChatGPT", what: "Streamlined regional MIS reporting pipelines and adopted AI-native workflows (Claude, ChatGPT, Notion AI).", why: "Teams spent too much time compiling updates instead of intervening with at-risk batches.", timeline: "May 2024 – 14 Mar 2026 · PW (PhysicsWallah)", decisions: ["Consolidated duplicate center sheets into automated daily/weekly/monthly GSheets MIS dashboards.", "Reduced center onboarding setup time by 25% with plug-and-play SOP playbooks.", "Used Claude, ChatGPT & Notion AI daily to accelerate SOP drafting, analysis & team enablement."], note: "Clean data hygiene in Google Workspace plus AI-native habits drove faster adoption across every center." },
    { slug: "student-success", code: "SST", category: "LEADERSHIP", year: "2025–26", tone: "tone-ink", title: "Regional Student Success", summary: "Scaled retention, parent engagement, NPS/NSAT, and GMB review growth in Gujarat.", stack: "CSAT · NPS · QA · GMB", what: "Led the regional Student Success Team owning the full student lifecycle from onboarding to outcome tracking.", why: "Retention and word-of-mouth referrals depend on proactive intervention before issues turn into escalations.", timeline: "Aug 2025 – 14 Mar 2026 · PW (PhysicsWallah)", decisions: ["Paired structured outreach & collection calling cadences with empathy-first escalation coaching.", "Turned Google My Business review collection into a repeatable feedback-improvement loop.", "Partnered tightly with academics and center leadership to resolve root causes, not symptoms."], note: "Student success is a team sport — the strongest NPS lifts came when academic and operations teams reviewed data together weekly." }
  ],
  impactMini: [
    { metric: "+15%", title: "Conversion Uplift", desc: "Lead-to-enrollment gains via funnel & call quality audits." },
    { metric: "B2B & B2C", title: "Sales & Partnerships", desc: "Institutional outreach, bulk enrollments & consultative sales." },
    { metric: "REGIONAL SAMVAAD", title: "PW Mumbai–Thane", desc: "Team milestone recognized by peers (147 reactions)." }
  ],
  experienceCards: [
    { company: "IQOL Technologies (AllDoors)", role: "Senior Business Development Executive", dates: "16 Nov 2026 – Present", location: "Bengaluru · Resale Team", tone: "tone-coral", summary: "Driving resale business development, client consultation, deal closure & revenue growth at AllDoors.", bullets: ["Managing end-to-end resale client pipeline and consultative sales cycles at AllDoors (IQOL Technologies Pvt. Ltd.).", "Coordinating buyer/seller relationships, follow-ups, and deal execution to achieve monthly revenue targets."] },
    { company: "Pin Click", role: "Area Sales Manager", dates: "1 Apr 2026 – 11 Nov 2026", location: "Bengaluru · On-site", tone: "tone-lavender", summary: "End-to-end sales ops, B2B institutional partnerships, HNI accounts & CRM pipeline hygiene.", bullets: ["Managed end-to-end sales operations in a high-growth consumer services environment.", "Built institutional B2B partnerships and managed HNI client accounts from lead gen through post-sales.", "Drove revenue targets, CRM pipeline hygiene, client relationships, and team coordination."] },
    { company: "PW (PhysicsWallah)", role: "Regional Student Success Team Lead", dates: "Aug 2025 – 14 Mar 2026", location: "Gujarat · On-site", tone: "tone-cobalt", summary: "Led regional SST lifecycle ops, retention analytics, CSAT/NPS uplift, escalations & GMB review strategy.", bullets: ["Mentored, coached, and empowered a regional Student Success Team focused on engagement, retention, and outcomes.", "Tracked retention trends, CSAT uplift, NPS/NSAT scores, and executed data-driven interventions.", "Oversaw escalation resolution, QA, parent engagement, collection calling, and Google My Business review growth.", "Collaborated cross-functionally with academic, operations, and leadership teams."] }
  ],
  earlierRoles: [
    { company: "PW Institute of Innovation", role: "Program Manager", dates: "Jan 2025 – Aug 2025", desc: "Managed 74+ members across Tech, Management & Communication training, curriculum & SOPs (Bengaluru)." },
    { company: "PW (PhysicsWallah)", role: "Regional Manager", dates: "May 2024 – Dec 2024", desc: "Led 9 centers (+15% batch health, +20% efficiency, -30% reporting TAT, 95%+ CSAT)." },
    { company: "PW (PhysicsWallah)", role: "Batch Team Lead (Senior Associate)", dates: "Mar 2023 – Apr 2024", desc: "Led EdTech ops across 7 centers — scheduling, LMS, faculty & mentoring." },
    { company: "PW (PhysicsWallah)", role: "Batch Manager — EdTech Ops", dates: "Jul 2022 – Mar 2023", desc: "Cohort operations, attendance tracking, student resolution & enrollment support." },
    { company: "upGrad", role: "Admissions Counselor — Inside Sales", dates: "Nov 2021 – May 2022", desc: "High-ticket B2C EdTech consultative career counseling (0–25+ yrs exp)." },
    { company: "Bharti Airtel", role: "Customer Relationship Officer", dates: "Dec 2020 – May 2021", desc: "Payments Bank ops, KYC compliance, merchant onboarding & 93.8% top training score." },
    { company: "Bajaj Finserv", role: "Loan Sales Officer (CD & PLCS)", dates: "Aug 2017 – Mar 2019", desc: "B2C financial sales, CRM & compliance-oriented relationship management." },
    { company: "Cox & Kings", role: "Intern", dates: "Feb 2015 – Apr 2015", desc: "Client relations & travel operations foundation." }
  ],
  education: [
    { school: "Manipal University Jaipur", degree: "Master of Business Administration (MBA)", dates: "2025 – 2027 (In Progress)" },
    { school: "Binod Bihari Mahto Koylanchal University", degree: "Bachelor's Degree, Business / Commerce", dates: "2017 – 2020" }
  ],
  skills: [
    "Multi-Center Ops", "SOP & SLA/TAT Design", "MIS Dashboards", "Revenue & P&L Ownership",
    "B2C Consultative Sales", "B2B Partnerships", "LMS & Academic Delivery", "Faculty Training (74+)",
    "NPS / CSAT & Retention", "Dropout Reduction", "Hiring & Coaching (75+)",
    "Advanced Excel & GSheets", "CRM & Funnel Mgmt", "Claude", "ChatGPT", "Notion & Notion AI"
  ],
  recommendations: [
    { quote: "Brings remarkable operational clarity, data-driven decision-making, and practical problem-solving — balancing business goals with team development.", author: "Arijitt Debnath", role: "Retail Planning & Allocation · Jan 2026" },
    { quote: "Blends strategic thinking with hands-on execution, innovative ideas, accountability, and genuine trust across the team.", author: "Sarthak Chauhan", role: "Lead Full-Stack Engineer, PW · May 2025" },
    { quote: "Supportive, approachable, and humble — consistently one of the best managers I've worked with.", author: "Taqi Niazi", role: "Associate Professor & Content Strategist, PW IOI · May 2025" },
    { quote: "Dependable guidance, strong people management, and always ready to help interns and associates grow.", author: "Paras Chauhan", role: "IT Trainee, PhysicsWallah · May 2025" }
  ],
  languages: "Hindi (Native) · English (Professional) · Bengali · Gujarati · Punjabi",
  travelStats: { cities: 30, states: 13 },
  travelAtlas: [
    { state: "Karnataka", key: "ka", region: "SOUTH", tone: "tone-cobalt", count: 3, mapX: 156.0, mapY: 387.8, mood: "Filter coffee & hills", weather: "coffee", weatherLabel: "Coffee Morning on Island", cities: ["Bengaluru", "Chikkamagaluru", "Mysuru"], particles: ["~", "~", "·", "~", "·", "~"] },
    { state: "Jammu & Kashmir", key: "jk", region: "NORTH", tone: "tone-lavender", count: 4, mapX: 116.6, mapY: 66.9, mood: "Alpine snowfall", weather: "snow", weatherLabel: "Let it Snow on Island", cities: ["Srinagar", "Pahalgam", "Gulmarg", "Katra (Vaishno Devi)"], particles: ["❄", "✦", "❄", "·", "❄", "✦", "❄"] },
    { state: "Meghalaya", key: "ml", region: "NORTHEAST", tone: "tone-sage", count: 2, mapX: 357.6, mapY: 196.2, mood: "Cherrapunji monsoon", weather: "rain", weatherLabel: "Monsoon Rain on Island", cities: ["Shillong", "Cherrapunji"], particles: ["", "", "", "", "", "", "", ""] },
    { state: "West Bengal", key: "wb", region: "EAST", tone: "tone-coral", count: 7, mapX: 307.8, mapY: 241.9, mood: "Festive golden glow", weather: "festival", weatherLabel: "Festival Glow on Island", cities: ["Kolkata (Howrah)", "Siliguri", "Durgapur", "Asansol", "Malda", "Raiganj", "Purulia"], particles: ["✦", "·", "✦", "·", "✦", "·"] },
    { state: "Jharkhand", key: "jh", region: "EAST", tone: "tone-sage", count: 4, mapX: 264.8, mapY: 230.1, mood: "Ranchi waterfalls", cities: ["Dhanbad", "Ranchi", "Bokaro Steel City", "Giridih (Parasnath)"], particles: ["", "", "", "", "", ""] },
    { state: "Gujarat", key: "gj", region: "WEST", tone: "tone-coral", count: 2, mapX: 85.2, mapY: 235.0, mood: "Uttarayan kites", cities: ["Ahmedabad", "Gandhinagar"], particles: ["◆", "◆", "◆", "◆", "◆"] },
    { state: "Odisha", key: "od", region: "EAST", tone: "tone-lavender", count: 2, mapX: 272.0, mapY: 276.5, mood: "Puri ocean breeze", cities: ["Bhubaneswar", "Puri"], particles: ["~", "~", "·", "~", "·"] },
    { state: "Assam", key: "as", region: "NORTHEAST", tone: "tone-cobalt", count: 1, mapX: 355.4, mapY: 187.6, mood: "Tea mist & Brahmaputra", cities: ["Guwahati"], particles: ["❧", "·", "❧", "·", "❧"] },
    { state: "Maharashtra", key: "mh", region: "WEST", tone: "tone-cobalt", count: 1, mapX: 89.6, mapY: 295.0, mood: "Queen's Necklace lights", weather: "festival", weatherLabel: "Night Lights on Island", cities: ["Mumbai (incl. Thane)"], particles: ["●", "●", "●", "●", "●", "●", "●"] },
    { state: "Delhi", key: "dl", region: "NORTH", tone: "tone-coral", count: 1, mapX: 150.6, mapY: 150.0, mood: "Golden avenues", cities: ["New Delhi"], particles: ["✦", "·", "✦", "·", "✦"] },
    { state: "Uttar Pradesh", key: "up", region: "NORTH", tone: "tone-lavender", count: 1, mapX: 153.2, mapY: 151.2, mood: "Skyline pulses", cities: ["Noida"], particles: ["", "", "", "", ""] },
    { state: "Puducherry", key: "py", region: "SOUTH", tone: "tone-sage", count: 1, mapX: 187.2, mapY: 403.5, mood: "Sea-breeze bubbles", cities: ["Puducherry"], particles: ["○", "○", "·", "○", "○"] },
    { state: "Punjab", key: "pb", region: "NORTH", tone: "tone-cobalt", count: 1, mapX: 131.6, mapY: 115.3, mood: "Golden harvest glow", cities: ["Ludhiana"], particles: ["✦", "·", "✦", "·", "✦"] }
  ],
  certifications: [
    { title: "Google Analytics Certification", issuer: "Skillshop", date: "Jan 2025 – Jan 2026 (Expired) · ID: 129228635" },
    { title: "Introduction to Six Sigma", issuer: "Simplilearn", date: "Dec 2024 · ID: 7639168" },
    { title: "Learning Data Analytics: 1 Foundations", issuer: "LinkedIn Learning", date: "Nov 2024", url: "https://www.linkedin.com/learning/certificates/7d3b8cb01a28b58cda1ccaa6029c9de16764460f0bd1721a13f1788ca2cc1d29/" },
    { title: "Intro to Career Skills in Data Analytics", issuer: "LinkedIn Learning", date: "Jan 2024", url: "https://www.linkedin.com/learning/certificates/c0ba41520bac114396359353abbaeedd10a95a39110726b8935cecd4be6a28c6/" },
    { title: "Excel PivotTable Quick Tips", issuer: "LinkedIn Learning", date: "Jul 2023", url: "https://www.linkedin.com/learning/certificates/274edc79766b70e47aa348a65719a105e0b7f78208b3b1b81554838facd0fa3f/" },
    { title: "Inspire and Develop Direct Reports", issuer: "LinkedIn Learning", date: "Jul 2023", url: "https://www.linkedin.com/learning/certificates/e125dcf41567bb25ccbd8f6e3a09c9d07e7b718af64ac5b623860d34a6cb7bf8/" },
    { title: "Having Difficult Conversations", issuer: "LinkedIn Learning", date: "Jun 2023", url: "https://www.linkedin.com/learning/certificates/39f53a9139d7b45e67a3c204545391ade1086b259462b955b826ac6c36b05c59/" },
    { title: "Essential Lessons for First-Time Managers", issuer: "LinkedIn Learning", date: "Jun 2023", url: "https://www.linkedin.com/learning/certificates/f1bda503e09398bab0c6b5d4325d0b48e4b796b84810c7c6104f620bcbe4058c/" },
    { title: "Strategies for Negotiation", issuer: "LinkedIn Learning", date: "Jun 2023", url: "https://www.linkedin.com/learning/certificates/c79d9084971f01a308fb6001f8f77cd1d620bd7b22bfd4a1c721441b397a1884/" },
    { title: "Leadership: Practical Skills", issuer: "LinkedIn Learning", date: "Jun 2023", url: "https://www.linkedin.com/learning/certificates/b4dcf8357b5df1302942a8898cb98aa46715bcaee47ef86ae9c6e8ae03c1e581/" },
    { title: "Marketing Strategies", issuer: "upGrad", date: "Jan 2022", url: "https://www.credential.net/dc61c7ad-8a07-4286-8820-751d2c7a7fe2?record_view=true" },
    { title: "Fundamentals of Digital Marketing", issuer: "Google", date: "Jan 2022 · ID: L5G VQT DSA", url: "https://learndigital.withgoogle.com/link/1qsdpcedm9s" }
  ]
};

const GUIDE_TIPS = [
  "Press B or click 🏍 Ride to cruise the Himalayan island on Sumit's motorcycle!",
  "Click the boombox near the campfire to switch mountain road-trip tunes ♪",
  "Sumit has explored 30 confirmed cities across 13 Indian States & UTs — check the Travel Signpost!",
  "Press G or click 🎮 Play for Chai Run — collect steaming Chai & ★ Stars on your bike!",
  "Sumit has 4+ yrs in EdTech ops & trained 74+ members at PW Institute of Innovation!",
  "He's pursuing an MBA from Manipal University Jaipur (2025–2027) while leading ops.",
  "Collect all 6 Adventure Badges (Himalayas, Open Road, Playlist, Chai Stop, 5 Langs & MBA '27)!"
];

const THEMES = [
  { key: "day", label: "☀ Day", water: "#4899a6", cliff: "#2b636b", grass: "#6ea361", grassHi: "#7db56e", path: "#d6c092", tint: null, dark: false },
  { key: "sunset", label: "🌅 Sunset", water: "#3f6582", cliff: "#273f54", grass: "#6a8751", grassHi: "#80985c", path: "#d9b38c", tint: "rgba(255, 138, 76, 0.14)", dark: false },
  { key: "night", label: "🌙 Night", water: "#183345", cliff: "#0d1f2b", grass: "#2f5243", grassHi: "#39614f", path: "#7d725c", tint: "rgba(12, 20, 44, 0.32)", dark: true }
];

const WEATHER_LABELS = {
  snow: "❄ Kashmir Snow · Clear ×",
  rain: "🌧 Meghalaya Rain · Clear ×",
  coffee: "☕ Karnataka Coffee · Clear ×",
  festival: "✦ Festival Glow · Clear ×"
};

const SIM_ROUNDS = [
  {
    step: "ROUND 1 OF 3 · BATCH HEALTH CRISIS",
    title: "Attendance drops 12% across 3 centers right before exams.",
    desc: "Regional leads are split on what to do first. Pick your immediate operational move:",
    options: [
      { label: "Run funnel & root-cause call audit", sub: "Segment at-risk batches by attendance, center & faculty feedback before calling.", dCsat: 8, dConv: 9, dTat: -8, ok: true, note: "Matches Sumit's PW playbook: diagnosing root causes first lifted batch health & conversion +15%." },
      { label: "Send one bulk reminder blast", sub: "Quickest option, zero center-level segmentation.", dCsat: -2, dConv: 1, dTat: 0, ok: false, note: "Bulk blasts get ignored quickly and miss faculty or scheduling friction." },
      { label: "Escalate straight to leadership", sub: "Flag the drop upward before gathering center-level data.", dCsat: -4, dConv: 0, dTat: 6, ok: false, note: "Escalating without diagnostics slows resolution and adds reporting overhead." }
    ]
  },
  {
    step: "ROUND 2 OF 3 · REPORTING BOTTLENECK",
    title: "Teams spend 6+ hours/week updating duplicate spreadsheets.",
    desc: "Center managers are copying metrics manually across tabs, delaying interventions:",
    options: [
      { label: "Unify into 1 automated GSheets MIS + AI SOPs", sub: "Single source of truth with Claude/ChatGPT-assisted templates.", dCsat: 5, dConv: 6, dTat: -22, ok: true, note: "Direct match: consolidating trackers cut reporting TAT by 30% & lifted efficiency +20%." },
      { label: "Hire 2 temp coordinators to merge sheets", sub: "Adds headcount without fixing duplicate inputs.", dCsat: 1, dConv: 1, dTat: -5, ok: false, note: "Fixes symptoms temporarily while increasing cost and handoff errors." },
      { label: "Stop weekly tracking during exam rush", sub: "Frees time now, removes visibility across 9 centers.", dCsat: -6, dConv: -4, dTat: -10, ok: false, note: "Flying blind during peak weeks amplifies dropouts and escalations." }
    ]
  },
  {
    step: "ROUND 3 OF 3 · ESCALATIONS & RETENTION",
    title: "Parent escalations rise and GMB reviews dip in Gujarat.",
    desc: "Students want clarity fast, and academic/ops teams are blaming each other:",
    options: [
      { label: "Empathy coaching + joint academic/ops review + GMB loop", sub: "Align both teams weekly on data and close the feedback loop.", dCsat: 9, dConv: 5, dTat: -5, ok: true, note: "How Sumit kept CSAT at 95%+: weekly joint reviews turned root-cause fixes into positive reviews." },
      { label: "Offer flat fee discounts to calm callers", sub: "Short-term pacification that erodes regional margin.", dCsat: 2, dConv: 1, dTat: 0, ok: false, note: "Discounts rarely fix delivery issues and hurt P&L discipline." },
      { label: "Move all parent escalations to email-only", sub: "Reduces call volume but slows urgent resolutions.", dCsat: -8, dConv: -3, dTat: 10, ok: false, note: "Slower empathy responses make escalations public on reviews." }
    ]
  }
];

const ANALYTICS_DEMO = {
  note: "Illustrative synthetic dataset modeled on Sumit's verified PW benchmark targets (+15% conversion, −30% reporting TAT, 95%+ CSAT). Not raw company data.",
  funnel: [
    { label: "North", before: 18, after: 21 },
    { label: "East", before: 15, after: 18 },
    { label: "West", before: 20, after: 23 },
    { label: "South", before: 22, after: 25 }
  ],
  tat: [
    { label: "Daily Attendance Sheet", before: 45, after: 28 },
    { label: "Batch Health MIS", before: 90, after: 62 },
    { label: "Escalation Summary", before: 60, after: 40 },
    { label: "Weekly Leadership Deck", before: 120, after: 84 }
  ],
  csatTrend: [86, 88, 90, 91, 93, 94, 95, 96],
  projects: [
    {
      title: "Real Estate Resale Pipeline Dashboard",
      tag: "SALES INTELLIGENCE",
      tools: "Excel · GSheets · CRM · SQL",
      objective: "Track buyer/seller resale inquiries from first call through site visit, negotiation, and deal closure.",
      finding: "Synthetic demo identified that follow-ups sent within 2 hours converted 2.1× better than next-day callbacks.",
      rec: "Set automated SLA nudges at 30 min / 2 hr and prioritize high-intent repeat buyers in the daily standup queue."
    },
    {
      title: "Student Dropout Early-Warning Analysis",
      tag: "RETENTION ANALYTICS",
      tools: "GSheets · PivotTables · Power BI · AI SOPs",
      objective: "Flag at-risk learners 2–3 weeks before churn using attendance dips, test participation, and support tickets.",
      finding: "Synthetic cohort showed combining 2+ consecutive absences with unresolved tickets captured 78% of churn risk.",
      rec: "Trigger empathetic SST mentor calls and weekly joint academic + ops reviews on flagged batches."
    },
    {
      title: "Sales Funnel & Conversion Diagnostics",
      tag: "BUSINESS ANALYTICS",
      tools: "Excel · Funnel Analysis · Call QA",
      objective: "Pinpoint stage-by-stage drop-off across Lead → Qualified → Demo/Visit → Enrolled across 4 regions.",
      finding: "Synthetic audit showed the largest leakage sat between Qualified and Demo completion rather than lead volume.",
      rec: "Coach consultative objection handling and tighten scheduling confirmations to lift overall conversion +15%."
    }
  ]
};

const SPRITE_DEFS = {
  castle: { src: "assets/castle.webp", w: 176, h: 180, anchorY: 142 },
  hall: { src: "assets/hall.webp", w: 154, h: 142, anchorY: 108 },
  guild: { src: "assets/guild.webp", w: 162, h: 136, anchorY: 102 },
  cottage: { src: "assets/cottage.webp", w: 122, h: 126, anchorY: 94 },
  pine: { src: "assets/pine.webp", w: 72, h: 120, anchorY: 108 },
  rock: { src: "assets/rock.webp", w: 36, h: 33, anchorY: 24 },
  player_portrait: { src: "assets/player_portrait.webp", w: 256, h: 256, anchorY: 128 },
  player_walk: { src: "assets/player_walk.webp", w: 30, h: 86, anchorY: 78 },
  player_bike: { src: "assets/player_bike.webp", w: 104, h: 82, anchorY: 72 },
  guide_npc: { src: "assets/guide_npc.webp", w: 46, h: 90, anchorY: 82 },
  peacock: { src: "assets/peacock.webp", w: 86, h: 82, anchorY: 76 },
  snowman: { src: "assets/snowman.webp", w: 62, h: 88, anchorY: 80 },
  sheep: { src: "assets/sheep.webp", w: 50, h: 48, anchorY: 42 },
  slime: { src: "assets/slime.webp", w: 38, h: 36, anchorY: 32 }
};
