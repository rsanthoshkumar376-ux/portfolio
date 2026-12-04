import type {
  Certificate,
  EducationItem,
  HackathonItem,
  Project,
  SkillCategory,
  CareerOpportunity,
  EngineeringArticle,
  CsFoundationTopic,
} from '../types/portfolio';

/**
 * ============================================================================
 * SANTHOSH KUMAR R. - PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * This file contains all portfolio information.
 * You can easily update links, certificates, projects, and contact info here.
 * ============================================================================
 */

export const personalInfo = {
  name: "Santhosh Kumar R.",
  initials: "SK",
  title: "Aspiring AI & ML Engineer | Software Developer",
  college: "Rajalakshmi Institute of Technology (RIT)",
  collegeAbbr: "RIT Chennai",
  department: "Artificial Intelligence and Machine Learning (AIML)",
  email: "rsanthoshkumar376@gmail.com",
  linkedIn: "https://www.linkedin.com/in/santhosh-kumar-r-1892553b4/",
  github: "https://github.com/santhoshkumarr376",
  githubUsername: "santhoshkumarr376",
  githubReposUsername: "rsanthoshkumar376-ux",
  githubReposUrl: "https://github.com/rsanthoshkumar376-ux",
  location: "Chennai, Tamil Nadu, India",
  experienceStatus: "Fresher – Actively seeking internships & junior developer roles",
  careerObjective:
    "To become a skilled AI and Machine Learning Engineer by developing practical software applications, exploring artificial intelligence, participating in hackathons and solving real-world problems through technology.",
  tagline: "I build practical digital solutions using programming, web technologies and artificial intelligence.",
  
  // NOTE: Place your custom profile image in `/public/images/profile.jpg`
  // The website will automatically use it, or fallback to the sleek interactive avatar below.
  avatarPlaceholder: "./images/profile.jpg",
  resumePath: "./resume-santhosh-kumar.pdf",
  resumeDocxPath: "./resume-santhosh-kumar.docx",
};

export const aboutData = {
  intro:
    "I am an Artificial Intelligence and Machine Learning (AIML) engineering student at Rajalakshmi Institute of Technology (RIT), Chennai. I have a passion for transforming real-world challenges into reliable software systems and intelligent, data-driven solutions.",
  philosophy:
    "Rather than treating engineering as purely theoretical, I believe in learning by building. From architecting end-to-end solar management platforms like MRS SOLAR to designing AI-driven compliance workflows, I focus on clean code, practical system architecture, and impactful technology.",
  interests: [
    { title: "Artificial Intelligence", description: "Integrating intelligent reasoning, LLMs, and decision engines into applications." },
    { title: "Machine Learning", description: "Exploring data modeling, predictive analysis, and anomaly detection algorithms." },
    { title: "Full-Stack Web Development", description: "Crafting responsive React frontends paired with robust Node.js and SQL backends." },
    { title: "Database Management", description: "Designing relational schemas, optimizing SQL queries, and ensuring data consistency." },
    { title: "Software Engineering", description: "Writing maintainable, modular code with clean architectural boundaries." },
    { title: "Real-World Problem Solving", description: "Directing technology towards green energy, civic efficiency, and social good." },
    { title: "Innovation & Hackathons", description: "Rapid prototyping, collaborative problem-solving, and presenting functional ideas." }
  ],
  stats: [
    { label: "Engineering Major", value: "AI & ML (AIML)" },
    { label: "Institution", value: "RIT Chennai" },
    { label: "Certifications", value: "13 Completed" },
    { label: "Work Experience", value: "Fresher / Ready to Intern" }
  ]
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "Code2",
    description: "Core languages used for problem solving, logic implementation, and software development.",
    skills: [
      { name: "Python", iconName: "Python", practicalContext: "AI experimentation, data scripts, algorithms", isKey: true },
      { name: "Java", iconName: "Coffee", practicalContext: "Object-oriented programming, modular structures", isKey: true },
      { name: "SQL", iconName: "Database", practicalContext: "Relational queries, schema queries, data retrieval", isKey: true }
    ]
  },
  {
    title: "Frontend Engineering",
    icon: "Layout",
    description: "Building responsive, modern, user-friendly client interfaces.",
    skills: [
      { name: "HTML5", iconName: "FileCode", practicalContext: "Semantic structure, accessibility", isKey: false },
      { name: "CSS3", iconName: "Palette", practicalContext: "Responsive layouts, Flexbox, Grid, transitions", isKey: false },
      { name: "JavaScript (ES6+)", iconName: "FileJson", practicalContext: "Modern asynchronous code, DOM manipulation", isKey: true },
      { name: "React", iconName: "Atom", practicalContext: "Component architectures, hooks, state management", isKey: true }
    ]
  },
  {
    title: "Backend & Systems",
    icon: "Server",
    description: "Server-side logic and API handling for full-stack applications.",
    skills: [
      { name: "Node.js", iconName: "Server", practicalContext: "Backend APIs, runtime environment, micro-services", isKey: true }
    ]
  },
  {
    title: "Databases & Storage",
    icon: "Database",
    description: "Relational data modeling, table normalization, and persistence.",
    skills: [
      { name: "MySQL", iconName: "Database", practicalContext: "Structured tables, relational joins, constraints", isKey: true }
    ]
  },
  {
    title: "Tools & Development Platforms",
    icon: "Wrench",
    description: "Daily development workflow, collaboration, and environment tooling.",
    skills: [
      { name: "Visual Studio Code", iconName: "Terminal", practicalContext: "Primary IDE, debugging, extensions", isKey: true },
      { name: "Git", iconName: "GitBranch", practicalContext: "Version control, branching, atomic commits", isKey: true },
      { name: "GitHub", iconName: "Github", practicalContext: "Repository hosting, collaboration, open source", isKey: true }
    ]
  },
  {
    title: "AI & Emerging Technologies",
    icon: "Cpu",
    description: "Applied generative AI, API integration, and computer vision concepts.",
    skills: [
      { name: "Google Gemini API", iconName: "Sparkles", practicalContext: "Multimodal AI prompts, chatbots, intelligent responses", isKey: true },
      { name: "AI Integration", iconName: "Bot", practicalContext: "Connecting LLMs to application workflows", isKey: true },
      { name: "Image Recognition Concepts", iconName: "Eye", practicalContext: "Visual feature detection and document anomaly detection", isKey: false }
    ]
  }
];

export const featuredProjects: Project[] = [
  {
    id: "mrs-solar",
    title: "MRS SOLAR",
    subtitle: "Solar Loan Management & Clean Energy Tracking Platform",
    category: "Flagship Platform",
    flagship: true,
    status: "In Active Development",
    statusColor: "emerald",
    description:
      "A comprehensive web and mobile-oriented ecosystem engineered to help rooftop solar customers manage solar installation journeys, loan progress, generation metrics, and post-installation service operations.",
    gridTiedRequirement:
      "GRID-TIED ARCHITECTURE: All solar energy generated is fed directly into the TNEB (Tamil Nadu Electricity Board) electrical grid via bi-directional net metering. The system intentionally excludes battery storage or backup systems to maximize grid efficiency and reduce upfront customer costs.",
    modules: [
      "Customer Portal: Clean energy generation analytics, loan application status & payment tracking.",
      "Manager Portal: Pipeline monitoring, site inspection reviews, customer onboarding approval.",
      "Worker Portal: Field task assignments, physical installation verification & status checklists.",
      "Main Owner Portal: Executive KPIs, company-wide revenue metrics, multi-site performance.",
      "Solar Generation Tracking: Real-time kilowatt-hour tracking and EB grid feed verification.",
      "Customer Management: Lifecycle records, document vaults, contract management.",
      "Worker Task Management & CRM: Geo-tagged service tickets and operational CRM.",
      "AI Chatbot with Google Gemini API: 24/7 intelligent automated resolution for customer solar inquiries.",
      "Customer Support & Manager Connection: Direct escalate-to-human communication channels.",
      "TNEB Bill Integration: Net metering reconciliation and tariff reduction calculator."
    ],
    features: [
      "Role-Based Access Control (RBAC) across 4 dedicated user roles",
      "Real-time solar export tracking straight to the EB power grid",
      "Built-in Google Gemini API conversational assistant for solar FAQs",
      "Loan repayment schedules and financing milestone visibility",
      "Worker field task allocation and status updates"
    ],
    techStack: ["React", "TypeScript", "Node.js", "MySQL", "Google Gemini API", "Tailwind CSS"],
    image: "./images/mrs-solar-preview.png",
    githubUrl: "https://github.com/rsanthoshkumar376-ux/mrs-solar",
    highlights: [
      "Flagship capstone project with multi-role enterprise architecture",
      "Custom Net-Metering logic tailored for EB grid export",
      "Generative AI integration for autonomous customer assistance"
    ],
    architectureOverview:
      "Engineered with a decoupled frontend/backend architecture, MRS SOLAR integrates role-based security, relational MySQL data persistence for customer financial ledgers, and Gemini API for domain-specific solar assistance."
  },
  {
    id: "nourish-network",
    title: "NOURISH NETWORK",
    subtitle: "Real-Time Surplus Food Allocation Ecosystem",
    category: "AI & System Design",
    flagship: false,
    status: "System Architecture",
    statusColor: "cyan",
    description:
      "A mission-driven software solution designed to tackle urban food waste and hunger by connecting commercial food producers, restaurants, and local farmers directly with registered NGOs for immediate surplus food redistribution.",
    features: [
      "Farmer & Restaurant Connections: Structured listing of surplus inventory before perishability deadlines.",
      "Surplus Food Identification: Automated category tagging, expiry windows, and quantity tracking.",
      "NGO Coordination Dispatch: Smart notification matching food availability with nearest registered hunger relief centers.",
      "Dynamic Food Allocation: Fair routing logic to prevent distribution bottlenecks across shelters.",
      "Institutional Verification Concepts: Trust score and sanitation compliance verification."
    ],
    techStack: ["React", "JavaScript", "Node.js", "SQL", "Tailwind CSS"],
    image: "./images/nourish-network-preview.png",
    highlights: [
      "Targeted at UN Sustainable Development Goal #2: Zero Hunger",
      "Geo-proximity allocation concept to minimize logistics transit time",
      "Designed with verified entity authentication protocols"
    ],
    architectureOverview:
      "Designed with an event-driven allocation model where surplus batches trigger push alerts to the closest available distribution partner based on volume capacity and transit time."
  },
  {
    id: "aicte-validation",
    title: "AICTE APPLICATION VALIDATION",
    subtitle: "Intelligent Institutional Application Validation System",
    category: "Full-Stack",
    flagship: false,
    status: "Research Prototype",
    statusColor: "blue",
    description:
      "A proposed solution engineered to streamline the scrutiny of institutional approval applications, cross-comparing regulatory documentation, validating institutional parameters, and flagging anomalies with human-in-the-loop oversight.",
    features: [
      "Document Verification Pipeline: Extraction and scrutiny of institutional compliance files.",
      "Institutional Record Validation: Cross-matching infrastructure, faculty count, and land requirements against norms.",
      "Anomaly Detection: Identifying inconsistencies or irregular entries in submitted dossiers.",
      "Regulatory Compliance Checking: Automated scoring against mandatory criteria rulesets.",
      "Evidence-Linked Findings: Audit trails linking every validation flag directly to specific clauses."
    ],
    techStack: ["Python", "FastAPI / Node.js", "React", "AI / Document OCR Concepts", "SQL"],
    image: "./images/aicte-validation-preview.png",
    githubUrl: "https://github.com/rsanthoshkumar376-ux/ai-verify-db",
    liveDemoUrl: "https://ai-verify-db.vercel.app",
    highlights: [
      "Engineered for Smart India Hackathon institutional compliance challenge",
      "Transparent audit trail showing rationale behind validation determinations",
      "Human-in-the-loop approval workflow"
    ],
    architectureOverview:
      "Employs a multi-tier verification model: document parsing layer, heuristic rules evaluation engine, and a reviewer governance dashboard with cryptographic digest logging."
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "B.E. Computer Science & Engineering (AI & ML) — 1st Year",
    department: "Artificial Intelligence and Machine Learning (2025 – Present)",
    institution: "Rajalakshmi Institute of Technology (RIT) — Anna University",
    location: "Chennai, Tamil Nadu, India",
    description:
      "Pursuing foundational and advanced engineering principles in Artificial Intelligence, Machine Learning, Deep Learning, and Software Systems. Engaging actively in lab work, algorithmic problem solving, and technical competitions.",
    coreSubjects: [
      "Data Structures & Algorithms",
      "Object Oriented Programming (Java/Python)",
      "Database Management Systems (SQL)",
      "Machine Learning Foundations",
      "Operating Systems & Computer Networks",
      "Artificial Intelligence & Problem Solving"
    ],
    academicFocus: [
      "Hands-on application development alongside theoretical concepts",
      "Active participant in technical club initiatives, Web3 Workshop & Summit (2025), and Build with AI Event (2025)",
      "Building practical solutions for renewable energy and civic workflows"
    ]
  },
  {
    degree: "Higher Secondary Certificate (Class XII)",
    department: "State Board of Tamil Nadu (2025 | 82%)",
    institution: "Higher Secondary Education",
    location: "Tamil Nadu, India",
    description:
      "Completed Class XII under the State Board of Tamil Nadu with 82% aggregate, building a strong analytical foundation in Mathematics, Physics, and Computer Science.",
    coreSubjects: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Computer Science"
    ],
    academicFocus: [
      "Achieved 82% aggregate in State Board examinations (2025)"
    ]
  },
  {
    degree: "Secondary School Certificate (Class X)",
    department: "State Board of Tamil Nadu (2022 | 77%)",
    institution: "Secondary School Education",
    location: "Tamil Nadu, India",
    description:
      "Completed Class X under the State Board of Tamil Nadu with 77% aggregate.",
    coreSubjects: [
      "Mathematics",
      "Science",
      "English",
      "Tamil"
    ],
    academicFocus: [
      "Achieved 77% aggregate in State Board examinations (2022)"
    ]
  }
];

export const certificationsData: Certificate[] = [
  {
    id: "cert-01",
    title: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    date: "May 23, 2026",
    credentialId: "INF-SB-DS-01",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-01.pdf",
    skillsLearned: ["Data Science Foundations", "Statistical Analysis", "Data Manipulation", "Exploratory Data Analysis"]
  },
  {
    id: "cert-02",
    title: "Introduction to Deep Learning",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-DL-02",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-02.pdf",
    skillsLearned: ["Neural Networks", "Backpropagation", "Deep Learning Architectures", "Model Optimization"]
  },
  {
    id: "cert-03",
    title: "Introduction to Natural Language Processing",
    issuer: "Infosys Springboard",
    date: "May 23, 2026",
    credentialId: "INF-SB-NLP-03",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-03.pdf",
    skillsLearned: ["Text Preprocessing", "Tokenization & Lemmatization", "Sentiment Analysis", "NLP Modeling"]
  },
  {
    id: "cert-04",
    title: "Introduction to Robotic Process Automation",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-RPA-04",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-04.pdf",
    skillsLearned: ["RPA Concepts", "Workflow Automation", "Bot Architecture", "Process Optimization"]
  },
  {
    id: "cert-05",
    title: "OpenAI GPT-3 for Developers",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-GPT3-05",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-05.pdf",
    skillsLearned: ["GPT-3 APIs", "Prompt Design", "Generative AI Integration", "Embeddings & Completions"]
  },
  {
    id: "cert-06",
    title: "Deep Learning for Developers",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-DLD-06",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-06.pdf",
    skillsLearned: ["Production Deep Learning", "Frameworks & Tensors", "Computer Vision & Sequences", "Inference Pipelines"]
  },
  {
    id: "cert-07",
    title: "Agile Scrum in Practice",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-SCRUM-07",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-07.pdf",
    skillsLearned: ["Agile Ceremonies", "Sprint Planning", "Scrum Framework", "Cross-Functional Collaboration"]
  },
  {
    id: "cert-08",
    title: "Generative Models for Developers",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-GEN-08",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-08.pdf",
    skillsLearned: ["Generative AI Architecture", "Diffusion & Transformers", "Fine-Tuning Concepts", "API Orchestration"]
  },
  {
    id: "cert-09",
    title: "Artificial Intelligence",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-AI-09",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-09.pdf",
    skillsLearned: ["Core AI Algorithms", "Search Strategies", "Knowledge Representation", "Automated Reasoning"]
  },
  {
    id: "cert-10",
    title: "Prompt Engineering",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-PROMPT-10",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-10.pdf",
    skillsLearned: ["Few-Shot Prompting", "Chain-of-Thought (CoT)", "Role-Based Instructions", "Hallucination Mitigation"]
  },
  {
    id: "cert-11",
    title: "Generative AI Unleashing",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-GENAI-11",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-11.pdf",
    skillsLearned: ["Enterprise GenAI Strategy", "Multi-modal AI", "LLM Tool Calling", "Ethical AI Principles"]
  },
  {
    id: "cert-12",
    title: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-INTROAI-12",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-12.pdf",
    skillsLearned: ["AI History & Taxonomy", "Symbolic AI vs ML", "Agent Architectures", "Intelligent Systems"]
  },
  {
    id: "cert-13",
    title: "Computer Vision 101",
    issuer: "Infosys Springboard",
    date: "May 24, 2026",
    credentialId: "INF-SB-CV-13",
    verificationLink: "https://verify.onwingspan.com",
    certificateFile: "./certificates/cert-13.pdf",
    skillsLearned: ["Image Processing", "Feature Extraction", "Convolutional Neural Networks", "Object Detection Basics"]
  }
];

export const hackathonsData: HackathonItem[] = [
  {
    id: "sih-participation",
    title: "Smart India Hackathon (SIH) Participation",
    event: "Smart India Hackathon",
    role: "Team Developer & Problem Analyst",
    tagline: "Institutional Application Scrutiny & Compliance Automation",
    problemStatement:
      "Tackled the challenge of automating scrutiny for regulatory institutional approval dossiers, aiming to reduce manual processing overhead and detect filing anomalies.",
    solutionSummary:
      "Formulated an intelligent document validation flow combining rule engines, evidence citation, and audit logging to assist reviewers in assessing institutional records with speed and accuracy.",
    technologies: ["System Design", "Document Processing Concepts", "Python / Web Stack", "Audit Trail"],
    status: "Project Participation & Concept Development",
    verified: true
  },
  {
    id: "designathon-2",
    title: "Designathon 2.0 Participation",
    event: "Designathon 2.0",
    role: "UI/UX & Frontend Prototyper",
    tagline: "Rapid User-Centric Prototyping & Iteration",
    problemStatement:
      "Focused on rapid wireframing, accessible layout architecture, and building intuitive interfaces under intensive time constraints.",
    solutionSummary:
      "Crafted cohesive design systems, clear interactive visual hierarchy, and functional prototypes focused on high usability and zero clutter for complex multi-role workflows.",
    technologies: ["UI/UX Prototyping", "Design Systems", "Component Modeling", "Responsive Layouts"],
    status: "Active Hackathon Participant",
    verified: true
  },
  {
    id: "technical-presentations",
    title: "College Technical Symposia & Project Demonstrations",
    event: "RIT Technical & Department Events",
    role: "Project Presenter & Software Builder",
    tagline: "Demonstrating Working Software Solutions",
    problemStatement:
      "Presenting technical architectures and live prototypes (such as the MRS SOLAR grid-tied platform) to faculty evaluators and peer developers.",
    solutionSummary:
      "Demonstrated system diagrams, database relationship models, and live UI interactions while explaining why grid-tied solar eliminates battery overhead.",
    technologies: ["Technical Communication", "Architecture Presentation", "Live Demo"],
    status: "Active Department Participant",
    verified: true
  }
];

export const careerOpportunities: CareerOpportunity[] = [
  {
    role: "AI & ML Intern",
    type: "Internship / Trainee",
    focus: "Applied AI, Machine Learning, LLM Integration, Data Pipelines",
    description: "Eager to assist engineering teams in preparing datasets, integrating AI APIs like Gemini, and evaluating machine learning workflows.",
    icon: "Brain"
  },
  {
    role: "Software Developer Intern",
    type: "Internship / Trainee",
    focus: "Full-Stack Web (React, Node.js), API Development, Database Modeling",
    description: "Ready to contribute clean frontend components, RESTful endpoints, and SQL queries to commercial production codebases.",
    icon: "Code"
  },
  {
    role: "Hackathon & Project Collaborator",
    type: "Technical Collaboration",
    focus: "Rapid Prototyping, Hackathon Teams, Open Source Contributions",
    description: "Passionate about teaming up with fellow passionate builders to create impactful prototypes under tight deadlines.",
    icon: "Users"
  }
];

export const fallbackGithubRepos = [
  {
    id: 1,
    name: "mrs-solar",
    description: "Flagship clean-energy tracking & solar loan management platform for rooftop solar installations (Grid-tied TNEB system).",
    html_url: "https://github.com/rsanthoshkumar376-ux/mrs-solar",
    homepage: null,
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-11-18T12:00:00Z",
    topics: ["react", "nodejs", "solar-energy", "grid-tied", "gemini-api"],
    fork: false
  },
  {
    id: 2,
    name: "ai-verify-db",
    description: "Intelligent institutional application and document scrutiny platform with anomaly detection (SIH Prototype).",
    html_url: "https://github.com/rsanthoshkumar376-ux/ai-verify-db",
    homepage: "https://ai-verify-db.vercel.app",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-10-24T18:00:00Z",
    topics: ["fastapi", "react", "typescript", "compliance-engine"],
    fork: false
  },
  {
    id: 3,
    name: "portfolio",
    description: "Santhosh Kumar R. - Personal developer portfolio built with React, TypeScript, and Tailwind CSS.",
    html_url: "https://github.com/rsanthoshkumar376-ux/portfolio",
    homepage: "https://rsanthoshkumar376-ux.github.io/portfolio/",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-11-20T10:00:00Z",
    topics: ["react", "typescript", "tailwindcss", "portfolio"],
    fork: false
  }
];

export const engineeringArticlesData: EngineeringArticle[] = [
  {
    id: "grid-tied-solar-architecture",
    title: "Grid-Tied vs. Battery Storage: Software & Economic Design for TNEB Rooftop Solar",
    category: "System Architecture",
    readTime: "4 min read",
    date: "November 2026",
    summary:
      "Why MRS SOLAR strictly models a 100% grid-tied architecture exporting directly to the TNEB electrical grid, eliminating battery overhead while tracking bi-directional net metering.",
    keyTakeaways: [
      "Removing battery banks lowers initial rooftop solar setup cost by roughly 40–50%.",
      "Eliminates 4–6 year chemical battery replacement cycles across a 25-year panel life.",
      "Software models import vs. export kWh directly against TNEB net-metering tariff slabs."
    ],
    sections: [
      {
        heading: "1. Problem Context in Residential Solar Adoption",
        body: "Many homeowners hesitate to adopt rooftop solar because hybrid or off-grid installations bundle expensive lithium or tubular lead-acid battery banks. In urban and semi-urban Tamil Nadu regions served reliably by the TNEB grid, storing DC electricity locally adds heavy capital cost, periodic maintenance, and energy conversion losses."
      },
      {
        heading: "2. Direct Grid Export & Net-Metering Software Model",
        body: "In MRS SOLAR, the entire tracking and TNEB billing integration module is built strictly around an On-Grid String Inverter flowing through a bi-directional net meter directly into the utility grid. Daytime surplus kWh units exported to TNEB are logged as credit offsets against evening grid consumption—no battery state-of-charge or backup discharge curves exist anywhere in the data schema."
      },
      {
        heading: "3. Multi-Role Operational Impact",
        body: "By standardizing on grid-tied workflows, Customer, Manager, Worker, and Owner portals stay synchronized around one clean pipeline: site feasibility, EB net-meter approval milestones, loan installment ledgers, and live generation vs. bill reduction analytics."
      }
    ],
    tags: ["MRS SOLAR", "TNEB Net Metering", "Clean Energy", "MySQL"]
  },
  {
    id: "gemini-api-enterprise-portals",
    title: "Integrating Google Gemini API for Role-Scoped Solar Customer Support",
    category: "Applied AI",
    readTime: "3 min read",
    date: "November 2026",
    summary:
      "Lessons learned embedding a domain-grounded conversational assistant inside MRS SOLAR to answer tariff, loan status, and grid-export questions without hallucinating battery features.",
    keyTakeaways: [
      "System instructions enforce domain guardrails (strictly grid-tied, zero battery storage claims).",
      "Routine FAQ resolution reduces manual ticket escalations to human site managers.",
      "Seamless handoff lets customers escalate complex site issues straight to the Manager Portal."
    ],
    sections: [
      {
        heading: "1. Grounding LLM Responses in Real Business Constraints",
        body: "General-purpose chatbots frequently give generic advice—for instance, telling solar customers to check their inverter battery bank. Because MRS SOLAR excludes batteries entirely, system prompts inject strict domain boundaries alongside structured context about TNEB net metering and loan milestone stages."
      },
      {
        heading: "2. Escalation Workflow: AI First, Human Manager Second",
        body: "AI support works best when paired with clear escalation boundaries. Routine inquiries about kWh generation reading or EMI due schedules are handled instantaneously via the Gemini API, while installation defects or EB inspection delays create a tracked CRM ticket routed to the assigned Worker and Manager."
      }
    ],
    tags: ["Google Gemini API", "Prompt Engineering", "AI Integration", "React"]
  },
  {
    id: "evidence-linked-compliance-validation",
    title: "Designing Evidence-Linked Compliance Engines for Institutional Scrutiny",
    category: "Hackathon Engineering",
    readTime: "4 min read",
    date: "October 2026",
    summary:
      "Architectural takeaways from building an intelligent validation workflow for Smart India Hackathon—pairing rule heuristics and anomaly checks with human-in-the-loop audit trails.",
    keyTakeaways: [
      "Never automate final approval blindly; surface anomaly flags linked directly to source evidence.",
      "Separate deterministic regulatory threshold rules from AI document extraction layers.",
      "Maintain immutable reviewer audit trails for accountability in public-sector workflows."
    ],
    sections: [
      {
        heading: "1. Why Black-Box Scoring Fails Compliance Reviewers",
        body: "When evaluating institutional dossiers (faculty ratios, built-up area, lab equipment disclosures), human reviewers cannot act on an opaque pass/fail score. Every flagged discrepancy must point directly to the submitted document section and the specific regulatory clause violated."
      },
      {
        heading: "2. Layered Pipeline Architecture",
        body: "Our Smart India Hackathon prototype separates document parsing from deterministic validation rules in Python/FastAPI, while surfacing cross-document mismatches (such as conflicting land or faculty counts) inside a React reviewer queue with clear approve, reject, or clarify actions."
      }
    ],
    tags: ["Smart India Hackathon", "Python", "Anomaly Detection", "System Design"]
  }
];

export const csFoundationsData: CsFoundationTopic[] = [
  {
    title: "Data Structures & Algorithms",
    languageFocus: "Python & Java",
    concepts: ["Arrays & Two-Pointers", "Hash Maps & Sets", "Stacks, Queues & Linked Lists", "Trees & Graph Traversal (BFS/DFS)"],
    application: "Writing predictable O(n) / O(n log n) data transformations and search filters."
  },
  {
    title: "Object-Oriented Design",
    languageFocus: "Java & TypeScript",
    concepts: ["Encapsulation & Modularity", "Interfaces & Composition", "Role-Based Access Boundaries", "Clean Error Handling"],
    application: "Structuring multi-role modules cleanly across Customer, Manager, Worker, and Owner views."
  },
  {
    title: "Relational Databases & SQL",
    languageFocus: "MySQL & SQL",
    concepts: ["3NF Schema Normalization", "Primary & Foreign Key Constraints", "Multi-Table Joins & Aggregations", "ACID Transaction Integrity"],
    application: "Modeling solar loan ledgers, daily energy readings, and CRM service tickets safely."
  },
  {
    title: "Applied AI & Prompt Engineering",
    languageFocus: "Google Gemini API & Python",
    concepts: ["System Instruction Guardrails", "Structured JSON Outputs", "NLP Preprocessing Concepts", "Computer Vision Basics"],
    application: "Connecting generative AI APIs reliably into practical software products."
  }
];
