export const stats = [
  { label: "Students mapped", value: "12,847", detail: "across internships, projects, and externships" },
  { label: "Companies tracked", value: "342", detail: "from startups to global teams" },
  { label: "Review satisfaction", value: "4.7/5", detail: "weighted from published student reviews" },
  { label: "Paid role share", value: "61%", detail: "with the strongest pull in product and engineering" },
];

export const signalBands = [
  {
    title: "Momentum",
    summary: "Applications are moving earlier in the semester, especially for product and data roles.",
    points: ["Early referrals matter more", "Portfolios are outperforming generic resumes", "Short projects are becoming proof of work"],
  },
  {
    title: "Access",
    summary: "Students compare roles less by prestige now and more by mentorship, manager quality, and scope.",
    points: ["Manager style is a major filter", "Paid learning opportunities win", "Clear role briefs raise trust"],
  },
  {
    title: "Confidence",
    summary: "The strongest candidates are not necessarily the most decorated; they are the ones who track, reflect, and iterate.",
    points: ["Reflection beats random hustle", "Smaller wins compound", "Peer insight reduces noise"],
  },
];

export const participationData = [
  {
    department: "Computer Science",
    rate: 84,
    vibe: "High project density and strong peer referrals keep the cohort moving early.",
  },
  {
    department: "Data Science",
    rate: 79,
    vibe: "Students stand out when they package experiments as business-facing stories.",
  },
  {
    department: "Business",
    rate: 72,
    vibe: "Structured prep and case communication create the best outcomes here.",
  },
  {
    department: "Electronics",
    rate: 68,
    vibe: "Hardware-software crossover roles are the main unlock this year.",
  },
  {
    department: "Media",
    rate: 61,
    vibe: "Creator portfolios and internships with visible output are gaining traction.",
  },
  {
    department: "Psychology",
    rate: 55,
    vibe: "Research-heavy paths convert best when combined with analytics or ops fluency.",
  },
];

export const comparisonDeck = [
  {
    title: "Paid internships",
    share: "61%",
    image: "/images/sunrise-grid.svg",
    angle: "Financial safety + stronger structure",
    bullets: [
      "Usually come with tighter scopes and clearer managers",
      "Students feel more comfortable committing serious time",
      "Most common in product, tech, analytics, and finance",
    ],
  },
  {
    title: "Unpaid internships",
    share: "39%",
    image: "/images/campus-wave.svg",
    angle: "Best only when the upside is explicit",
    bullets: [
      "Worth considering when mentorship is unusually strong",
      "Can work for portfolio-building or exploratory transitions",
      "Students regret them most when the work stays vague",
    ],
  },
];

export const comparisonMoments = [
  {
    label: "Confidence after week 2",
    paid: "High",
    unpaid: "Mixed",
  },
  {
    label: "Ownership clarity",
    paid: "Very clear",
    unpaid: "Depends heavily on manager",
  },
  {
    label: "Likelihood of return offer",
    paid: "Moderate to high",
    unpaid: "Rare but possible",
  },
];

export const sectors = [
  {
    name: "Technology",
    share: 32,
    trend: "+8%",
    image: "/images/aurora-path.svg",
    insight: "The strongest movement is toward smaller, higher-ownership teams rather than only famous brands.",
  },
  {
    name: "Finance",
    share: 18,
    trend: "+4%",
    image: "/images/sunrise-grid.svg",
    insight: "Students with communication and spreadsheet fluency are reaching interview rounds faster.",
  },
  {
    name: "Consulting",
    share: 12,
    trend: "+3%",
    image: "/images/campus-wave.svg",
    insight: "Narrative thinking and structured speaking are the sharpest differentiators.",
  },
  {
    name: "Healthcare",
    share: 11,
    trend: "+5%",
    image: "/images/aurora-path.svg",
    insight: "Cross-functional roles are opening up for research, ops, and analytics-minded students.",
  },
  {
    name: "Media",
    share: 9,
    trend: "+2%",
    image: "/images/campus-wave.svg",
    insight: "Visible taste and proof of execution matter more than generic credentials.",
  },
  {
    name: "E-commerce",
    share: 8,
    trend: "+6%",
    image: "/images/sunrise-grid.svg",
    insight: "Growth, user insights, and operations internships are becoming more analytical.",
  },
];

export const companies = [
  {
    slug: "google",
    name: "Google",
    sector: "Technology",
    focus: "Product, software, data",
    atmosphere: "Structured, polished, high expectation",
    note: "Students value the feedback density and the calm clarity of team processes.",
    image: "/images/aurora-path.svg",
    overview:
      "A strong fit for students who want high standards, patient feedback loops, and exposure to careful product and engineering decisions.",
    headquarters: "Bangalore and global teams",
    model: "Hybrid internship cohorts",
    internshipStyle: "Mentor-led, scoped, documented",
    perks: ["High mentorship quality", "Clear weekly checkpoints", "Strong brand signaling"],
    programs: ["google-product-residency", "google-data-apprenticeship"],
  },
  {
    slug: "deloitte",
    name: "Deloitte",
    sector: "Consulting",
    focus: "Strategy, analytics, risk",
    atmosphere: "Fast, collaborative, presentation-heavy",
    note: "A very good environment for becoming sharper in client-ready communication.",
    image: "/images/campus-wave.svg",
    overview:
      "Popular with students who enjoy structure, communication, and translating messy problems into crisp recommendations.",
    headquarters: "India offices and consulting hubs",
    model: "Project-based cohorts",
    internshipStyle: "Team-heavy and client-facing",
    perks: ["Presentation growth", "Professional polish", "Good manager exposure"],
    programs: ["deloitte-business-analytics", "deloitte-risk-consulting"],
  },
  {
    slug: "zomato",
    name: "Zomato",
    sector: "E-commerce",
    focus: "Growth, operations, product",
    atmosphere: "Energetic, execution-focused, dynamic",
    note: "Feels live and current. Students like the direct connection between ideas and numbers.",
    image: "/images/sunrise-grid.svg",
    overview:
      "Works well for students who like action, metrics, and seeing business movement in real time.",
    headquarters: "Gurugram",
    model: "Lean growth teams",
    internshipStyle: "Fast tests and business insight",
    perks: ["Metrics exposure", "Operational depth", "Quick learning loops"],
    programs: ["zomato-growth-lab"],
  },
  {
    slug: "nvidia",
    name: "Nvidia",
    sector: "Technology",
    focus: "AI, embedded, research",
    atmosphere: "Deep work, careful reviews, ambitious teams",
    note: "Especially strong draw for students who want technically deep work with real stakes.",
    image: "/images/aurora-path.svg",
    overview:
      "Excellent for students seeking serious technical depth, especially in systems, AI, and hardware-adjacent work.",
    headquarters: "Bangalore and research teams",
    model: "Research and engineering tracks",
    internshipStyle: "Technically demanding and focused",
    perks: ["Deep technical mentoring", "Research adjacency", "High-quality review culture"],
    programs: ["nvidia-ai-research-track"],
  },
];

export const companyCards = companies;

export const programs = [
  {
    slug: "google-product-residency",
    companySlug: "google",
    title: "Product Residency",
    category: "Product",
    duration: "10 weeks",
    stipend: "Highly competitive",
    format: "Hybrid",
    image: "/images/aurora-path.svg",
    summary: "A high-context product internship for students who think clearly about users, systems, and tradeoffs.",
    responsibilities: ["User research synthesis", "Roadmap support", "Feature framing", "Experiment review"],
    idealFor: ["Product-minded builders", "Strong communicators", "Students who like ambiguity with structure"],
  },
  {
    slug: "google-data-apprenticeship",
    companySlug: "google",
    title: "Data Apprenticeship",
    category: "Analytics",
    duration: "12 weeks",
    stipend: "Highly competitive",
    format: "Onsite + hybrid mix",
    image: "/images/sunrise-grid.svg",
    summary: "A cleaner entry point for students who want analytics depth with practical decision support work.",
    responsibilities: ["Dashboard support", "Exploratory analysis", "Metric hygiene", "Stakeholder communication"],
    idealFor: ["Spreadsheet-savvy analysts", "SQL beginners to intermediate", "Curious pattern finders"],
  },
  {
    slug: "deloitte-business-analytics",
    companySlug: "deloitte",
    title: "Business Analytics Internship",
    category: "Consulting",
    duration: "8 weeks",
    stipend: "Paid",
    format: "Hybrid",
    image: "/images/campus-wave.svg",
    summary: "A consulting-heavy analytics program where framing and presentation matter as much as the numbers.",
    responsibilities: ["Deck building", "Insight framing", "Stakeholder updates", "Data storytelling"],
    idealFor: ["Business students", "Analytics generalists", "Presentation-heavy contributors"],
  },
  {
    slug: "deloitte-risk-consulting",
    companySlug: "deloitte",
    title: "Risk Consulting Program",
    category: "Consulting",
    duration: "8 weeks",
    stipend: "Paid",
    format: "Office-heavy",
    image: "/images/sunrise-grid.svg",
    summary: "A sharper fit for process-minded students who like systems, controls, and business logic.",
    responsibilities: ["Audit-style reviews", "Process mapping", "Control documentation", "Client support"],
    idealFor: ["Detail-oriented thinkers", "Process mappers", "Students who like frameworks"],
  },
  {
    slug: "zomato-growth-lab",
    companySlug: "zomato",
    title: "Growth Lab Internship",
    category: "Growth",
    duration: "9 weeks",
    stipend: "Paid",
    format: "Hybrid",
    image: "/images/campus-wave.svg",
    summary: "A high-energy internship mixing experimentation, operations, and business metrics.",
    responsibilities: ["Growth experiments", "Operations reviews", "Campaign support", "Funnel analysis"],
    idealFor: ["Execution-focused students", "Growth-minded operators", "Generalists"],
  },
  {
    slug: "nvidia-ai-research-track",
    companySlug: "nvidia",
    title: "AI Research Track",
    category: "Research",
    duration: "12 weeks",
    stipend: "Highly competitive",
    format: "Onsite research teams",
    image: "/images/aurora-path.svg",
    summary: "A demanding research internship for students who want technical depth and close review cycles.",
    responsibilities: ["Model experimentation", "Benchmarking", "Research synthesis", "Technical documentation"],
    idealFor: ["ML builders", "Research-oriented engineers", "Students who enjoy depth"],
  },
];

export const skillsData = [
  {
    skill: "Structured communication",
    before: "Unsure and fragmented",
    after: "Clear, concise, persuasive",
    progression: ["Scattered thoughts", "Basic framing", "Executive summaries", "Confident storytelling"],
  },
  {
    skill: "Data comfort",
    before: "Avoiding numbers",
    after: "Using metrics in decisions",
    progression: ["Manual checking", "Dashboards", "Pattern spotting", "Decision support"],
  },
  {
    skill: "Product judgment",
    before: "Surface-level ideas",
    after: "Tradeoff-aware thinking",
    progression: ["Feature opinions", "User framing", "Constraint awareness", "Prioritization logic"],
  },
  {
    skill: "Professional confidence",
    before: "Waiting for permission",
    after: "Owning outcomes",
    progression: ["Observation", "Contribution", "Ownership", "Influence"],
  },
];

export const stories = [
  {
    name: "Aarav",
    role: "Product intern at Razorpay",
    text: "I stopped judging myself by how many applications I sent and started thinking in experiments. That changed everything.",
    takeaway: "Tracking beats guessing.",
  },
  {
    name: "Meera",
    role: "Research intern at IISc",
    text: "Once I could compare roles on mentorship and not just brand name, my decisions became calmer and much better.",
    takeaway: "Clarity reduces anxiety.",
  },
  {
    name: "Kabir",
    role: "Business intern at Deloitte",
    text: "The biggest boost came from hearing how other students described real work, not just role titles.",
    takeaway: "Peer context sharpens judgment.",
  },
];

export const longformStories = [
  {
    title: "From random applications to intentional search",
    person: "Aarav, 3rd year",
    summary:
      "Aarav used to apply in bursts whenever panic kicked in. Once he started scoring roles by fit, manager quality, and learning upside, the process became much calmer.",
  },
  {
    title: "Choosing mentorship over prestige",
    person: "Meera, research track",
    summary:
      "Meera turned down a flashy name for a better manager and a tighter project scope. She called it the best professional choice she made that year.",
  },
  {
    title: "How a small review changed an entire shortlist",
    person: "Kabir, business student",
    summary:
      "A single honest review about team culture made Kabir remove three companies and focus on two that aligned far better with how he likes to work.",
  },
];
