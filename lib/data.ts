// ─────────────────────────────────────────────
// All portfolio content lives here.
// Edit this file to update any section of the site.
// ─────────────────────────────────────────────

export const personal = {
  name: "Dhanvardini Rajendran",
  shortName: "Dee",
  headline: "Full-Stack Software Engineer",
  tagline:
    "I build production backend systems and full-stack products — Java and Spring Boot microservices, event-driven pipelines, React interfaces, and the AI layer on top.",
  availability: "Open to Full-time · May 2026",
  email: "dhanvardini.r@gmail.com",
  github: "https://github.com/DhanvardiniRajendran25",
  linkedin: "https://www.linkedin.com/in/dhanvardini/",
  instagram: "https://www.instagram.com/dhanvardini_rajendran",
  resume: "/resume.pdf", // swap with actual hosted path
  about: `I'm a full-stack software engineer who likes owning a feature all the way down — from the API contract to the service that implements it, the tests that guard it, and the UI that consumes it. I spent nearly three years at Optum (UnitedHealth Group) building Java and Spring Boot microservices and React interfaces for healthcare platforms where accuracy directly affects members' coverage. I owned 25+ production features end to end, designed event-driven Kafka workflows that stayed duplicate-free through failures, accelerated releases 30% with Docker, Kubernetes, and Jenkins CI/CD, and held 90%+ test coverage through TDD and Extreme Programming. I was promoted from Associate to Software Engineer in under a year and mentored 70+ new hires in Java and Docker.

Since starting my MS at Northeastern I've kept building — just with bigger ideas and the same engineering discipline. I design systems where a backend service, an API, and an AI layer all have to work together: PodcastIQ orchestrates nine LangGraph agents over a Snowflake warehouse and a Neo4j knowledge graph; SAGE is a security engine that catches 91% of prompt-injection attacks; CourtVision AI is a FastAPI multi-agent backend built at Google's Frontiers Hackathon. I'm AWS certified in Solutions Architecture (949/1000) and Data Engineering (777/1000), was selected for the AWS All Builders Welcome Grant (1 of 100 globally), and I've published four peer-reviewed papers.

What I care about: building software that holds up in production. Clean service boundaries, tests that actually catch regressions, and systems designed to fail gracefully — because that's the difference between a demo and something people depend on.`,
  principles: [
    {
      title: "Own the Full Stack",
      body: "I'm not the person who stops at 'my part works.' At Optum I owned features from API design through implementation, testing, release, and production verification. If the thing is broken anywhere between the database and the UI, that's still my problem — handoffs are where quality dies.",
    },
    {
      title: "Test Like It's Production",
      body: "I held 90%+ coverage through TDD, pair programming, and Extreme Programming, and shipped features with 100% coverage across unit, mutation, and regression tests. Tests aren't a chore after the fact — they're how I know a change is safe to ship.",
    },
    {
      title: "Design for Failure",
      body: "Real systems drop messages, time out, and get redelivered. I build Kafka workflows with retries, dead-letter topics, and idempotent consumers, and instrument services with metrics and alerting so failures are loud, not silent.",
    },
    {
      title: "Ship, Then Iterate",
      body: "A working service you can improve beats a perfectly planned one every time. Nearly three years of production delivery taught me to get something real in front of people, verify it, and refine — not architect in a vacuum.",
    },
    {
      title: "Teach What You Build",
      body: "Mentoring 70+ new engineers and TA-ing graduate courses forced precision. If I can't explain a design clearly, I probably don't understand it yet — and explaining it is how I find the gaps before production does.",
    },
  ],
};

export const impactStats = [
  { value: 2.5, suffix: "+", label: "Years Engineering @ Optum", unit: "yrs" },
  { value: 25, suffix: "+", label: "Production Features Owned", unit: "" },
  { value: 90, suffix: "%+", label: "Test Coverage (TDD / XP)", unit: "" },
  { value: 30, suffix: "%", label: "Faster Releases (CI/CD)", unit: "" },
  { value: 70, suffix: "+", label: "Engineers Mentored", unit: "" },
  { value: 4, suffix: "B+", label: "Records Processed", unit: "" },
  { value: 3, suffix: "", label: "Bravo Awards @ Optum", unit: "" },
  { value: 4, suffix: "", label: "Peer-Reviewed Papers", unit: "" },
];

export const skills = {
  categories: [
    {
      label: "Languages",
      icon: "code",
      items: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "Solidity"],
    },
    {
      label: "Backend & APIs",
      icon: "server",
      items: ["Spring Boot", "Microservices", "REST APIs", "FastAPI", "Django", "Node.js", "API Gateway"],
    },
    {
      label: "Frontend",
      icon: "layout",
      items: ["React", "Next.js", "Angular", "React Native", "Tailwind CSS", "web3.js"],
    },
    {
      label: "Messaging & Data",
      icon: "message",
      items: ["Apache Kafka", "Redis", "PostgreSQL", "MSSQL / SQL Server", "Snowflake", "MongoDB"],
    },
    {
      label: "Cloud & DevOps",
      icon: "cloud",
      items: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "AWS", "Azure", "Prometheus", "Grafana", "Terraform"],
    },
    {
      label: "AI & ML",
      icon: "brain",
      items: ["LangGraph", "LangChain", "CrewAI", "RAG", "Multi-Agent Systems", "Neo4j GraphRAG"],
    },
  ],
};

export const experience = [
  {
    company: "Northeastern University",
    role: "Graduate Teaching Assistant",
    period: "Jan 2026 – May 2026",
    location: "Boston, MA",
    bullets: [
      "Teaching assistant for a 4-credit graduate course integrating product management, supply-chain strategy, and modern software delivery practices.",
      "Supported modules on Agile, Scrum, Kanban, Lean, CI/CD, and DevOps, and evaluated team engineering and product presentations.",
      "Partnered with the instructor to refine the syllabus, assignment rubrics, and graduate-level expectations, pushing student work from description to evidence-based analysis.",
      "Managed course operations for an online-live format — attendance, grade reviews, and student questions — alongside the instructor and TA supervisors.",
    ],
    tags: ["Agile", "CI/CD", "DevOps", "Mentoring"],
  },
  {
    company: "Optum – UnitedHealth Group",
    role: "Software Engineer",
    period: "Feb 2023 – Aug 2024",
    location: "Hyderabad, India",
    bullets: [
      "Engineered Java and Spring Boot microservices using service-discovery and API-gateway patterns, owning 25+ production features end to end — from API design and implementation through testing, release, and production verification.",
      "Built full-stack features across FastAPI and Django REST APIs and React interfaces, turning business requirements into well-structured endpoints and responsive internal healthcare applications.",
      "Designed event-driven Kafka workflows with retries, dead-letter topics, and idempotent consumers, keeping message processing reliable and duplicate-free through failures and redeliveries.",
      "Accelerated releases 30% by containerizing services with Docker, deploying on Kubernetes, and automating build, test, and deployment through Jenkins CI/CD.",
      "Sustained 90%+ test coverage through TDD, pair programming, and Extreme Programming, and raised team code quality by reviewing pull requests for correctness, readability, and design.",
      "Mentored 70+ new university hires in Java and Docker through the Technology Development Program bootcamp, and earned 3 Bravo Awards (Performance, Quality, Relationships).",
    ],
    tags: ["Java", "Spring Boot", "Microservices", "Kafka", "React", "Docker", "Kubernetes", "Jenkins"],
  },
  {
    company: "Optum – UnitedHealth Group",
    role: "Associate Software Engineer",
    period: "May 2022 – Feb 2023",
    location: "Hyderabad, India",
    bullets: [
      "Rebuilt 40+ features on the NextGen architecture in Java, redesigning legacy business logic into maintainable, modular code and validating each feature against legacy results for a seamless cutover.",
      "Developed eligibility and Medicare Part D accumulator logic — the business rules that determine member eligibility and track benefit accumulations across plan periods.",
      "Cut incident-detection time 40% by instrumenting services with Prometheus metrics and alerting and building Grafana dashboards for real-time visibility into failures and performance.",
      "Shipped every feature with 100% test coverage across unit, mutation, regression, and feature tests, and owned production deployments through release verification and fixes.",
      "Earned Bronze Subject-Matter-Expert recognition for NextGen Eligibility, HFB, and Part D Accumulators. Promoted to Software Engineer in under a year.",
    ],
    tags: ["Java", "Microservices", "Prometheus", "Grafana", "TDD"],
  },
  {
    company: "Optum – UnitedHealth Group",
    role: "Software Engineer Intern",
    period: "Jan 2022 – May 2022",
    location: "Hyderabad, India",
    bullets: [
      "Built 10+ ETL pipelines on Azure Databricks processing 4B+ healthcare records, cutting the pipeline failure rate from 40% to 10% through stronger validation, error handling, and retry logic.",
      "Developed PySpark and SQL transformations to cleanse, standardize, and join records from multiple source systems into analytics-ready tables.",
      "Made job execution 50% faster by migrating workloads to job clusters and tuning partitioning, Z-ordering, and memory configuration.",
    ],
    tags: ["Azure Databricks", "PySpark", "SQL", "ETL"],
  },
  {
    company: "NIT Tiruchirappalli",
    role: "Machine Learning Engineer (Research Intern)",
    period: "Dec 2021 – Jul 2022",
    location: "Tiruchirappalli, India",
    bullets: [
      "Machine-learning and NLP research on semantic recommendation and automated question generation, resulting in two Springer publications presented at international conferences.",
      "Trained an XGBoost classifier with semantic-similarity scoring to rank and recommend web services, achieving 95.94% accuracy and a 95.93% F-measure (KnowSOntoWSR).",
      "Built QG-SKI, an NLP model that classifies questions and generates multiple-choice questions by inducing dynamic ontologies from knowledge graphs, achieving 98.15% accuracy.",
    ],
    tags: ["Python", "NLP", "Machine Learning", "XGBoost", "Research"],
  },
  {
    company: "SASTRA University",
    role: "Undergraduate Research Assistant",
    period: "May 2020 – Jul 2022",
    location: "Thanjavur, India",
    bullets: [
      "Blockchain and Web3 research on decentralized applications and smart contracts, resulting in two IEEE publications.",
      "Built a decentralized e-commerce application on Ethereum, developing and deploying Solidity smart contracts with Truffle and connecting them to a React / JavaScript front end via web3.js, with MetaMask handling wallet auth and ETH transactions.",
      "Designed a peer-to-peer energy-trading application for blockchain-enabled smart grids, using Ethereum smart contracts to run authenticated dynamic auctions with cryptocurrency settlement.",
    ],
    tags: ["Solidity", "Ethereum", "React", "web3.js", "Smart Contracts"],
  },
  {
    company: "Cognizant",
    role: "Software Development Engineering Intern",
    period: "Mar 2021 – Aug 2021",
    location: "Chennai, India",
    bullets: [
      "Full-stack internship building web-application features across the front end, back end, and database layers with Java, Angular, and SQL.",
      "Built responsive Angular modules (components, forms, routing) and developed backend business logic and service endpoints in Java that powered the front end.",
      "Designed relational tables and wrote SQL for CRUD operations, delivering features end to end across all three layers. Recognized with Sparkling Stars and Learning Paladins awards.",
    ],
    tags: ["Java", "Angular", "SQL", "Full-Stack"],
  },
];

export const education = [
  {
    institution: "Northeastern University",
    location: "Boston, MA",
    degree: "MS in Information Systems",
    period: "Aug 2024 – May 2026",
    gpa: "3.7 / 4.0",
    courses: [
      "Generative AI with LLMs",
      "Advanced Data Architecture & BI",
      "Big Data Systems",
      "Advanced Business Process Engineering",
      "Agile Development",
      "Data Science Methods",
      "Database Design",
      "Advanced UX Design",
    ],
    highlights: ["Graduate Teaching Assistant", "Laurel & Scroll 100", "APMC Executive VP"],
  },
  {
    institution: "SASTRA University",
    location: "Thanjavur, India",
    degree: "B.Tech in Computer Science",
    period: "Jun 2018 – Jun 2022",
    gpa: "3.7 / 4.0",
    courses: [
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "OOP",
      "AI / ML",
      "NLP",
      "Software Engineering",
    ],
    highlights: ["4 Peer-Reviewed Publications", "Undergraduate Research Assistant", "MGEN Award"],
  },
];

export const projects = [
  // ── Backend & Full-Stack track ──
  {
    id: "beacon",
    title: "Beacon",
    subtitle: "Real-Time, Event-Driven Notification Platform",
    track: ["fs"] as const,
    featured: true,
    period: "2026",
    tags: ["Go", "Kafka", "Redis", "WebSockets", "ECS", "Terraform"],
    description:
      "A distributed notification platform that delivers events to users in real time over persistent WebSocket connections. Built in Go: an ingestion API stamps events with Snowflake IDs and publishes to Kafka (MSK) partitioned by sender for ordering; fan-out workers support write, read, and hybrid strategies and publish via Redis Pub/Sub; a WebSocket gateway holds one goroutine per connection. Fully deployed on AWS (ECS Fargate) with Terraform infrastructure-as-code.",
    metrics: ["3 fan-out strategies", "Kafka + Redis Pub/Sub", "ECS Fargate", "Terraform IaC"],
    github: "https://github.com/DhanvardiniRajendran25/Beacon_Real_Time_Event_Driven_Notification_Platform",
    stack: ["Go", "Apache Kafka", "Redis", "PostgreSQL", "WebSockets", "ECS", "Terraform"],
  },
  {
    id: "mookit",
    title: "Mookit",
    subtitle: "Full-Stack Inventory & Order Management System",
    track: ["fs"] as const,
    featured: true,
    period: "2025",
    tags: ["React", "REST API", "SQL Server", "Power BI", "CI/CD"],
    description:
      "An end-to-end full-stack platform for inventory and order management. React front end over REST APIs for products, orders, inventory, and users, with authentication and role-based access control. Secure SQL Server design with AES-256 encryption, stored procedures, triggers, views, and indexing, plus Power BI dashboards for sales, inventory, and revenue analytics — shipped with GitHub Actions CI/CD.",
    metrics: ["React + REST + SQL Server", "RBAC + AES-256", "Power BI dashboards", "GitHub Actions"],
    github: "https://github.com/DhanvardiniRajendran25/Mookit_Inventory_Management",
    stack: ["React", "Node.js", "SQL Server", "Power BI", "GitHub Actions"],
  },
  {
    id: "healthhub360",
    title: "HealthHub360",
    subtitle: "Java Healthcare Management Platform",
    track: ["fs"] as const,
    featured: true,
    period: "2024",
    tags: ["Java", "Swing", "SQL", "RBAC", "Encryption"],
    description:
      "A Java platform that centralizes appointments, medical records, lab operations, billing, and insurance claims across hospital, lab, pharmacy, and insurance enterprises. Modular architecture with role-based access for patients, doctors, lab staff, and admins, secure password encryption, a DB4O/SQL data layer, and an inline chat-support module with pre-built responses.",
    metrics: ["Role-based access", "4 enterprise domains", "Encrypted auth", "Modular architecture"],
    github: "https://github.com/DhanvardiniRajendran25/HealthHub360",
    stack: ["Java", "Java Swing", "SQL / SSMS", "DB4O"],
  },
  {
    id: "smartgrid-dapp",
    title: "Smart-Grid Energy Trading dApp",
    subtitle: "Authenticated Dynamic Auctions on Ethereum",
    track: ["fs"] as const,
    featured: false,
    period: "2023",
    tags: ["Solidity", "Ethereum", "React", "web3.js", "Truffle"],
    description:
      "A decentralized peer-to-peer energy-trading application for blockchain-enabled smart grids. Solidity smart contracts run authenticated dynamic auctions, computing a Market Clearing Price for fair settlement between prosumers and consumers. React dApp front end integrated via web3.js with MetaMask for ETH transactions; developed and tested with Truffle and Ganache. Published at IEEE ICCCI 2023.",
    metrics: ["Ethereum + Solidity", "Dynamic auction (MCP)", "React + web3.js + MetaMask", "IEEE published"],
    github: "https://github.com/DhanvardiniRajendran25/An_Authenticated_Dynamic_Auction_Energy_Trading_Mechanism_in_Blockchain_Enabled_SmartGrid",
    stack: ["Solidity", "Ethereum", "Truffle", "React", "web3.js", "Node.js"],
  },
  {
    id: "price-simulator",
    title: "Dynamic Price Performance Simulator",
    subtitle: "Java Pricing Optimization & Profitability Engine",
    track: ["fs"] as const,
    featured: false,
    period: "2025",
    tags: ["Java", "Swing", "SQL", "Simulation"],
    description:
      "A Java platform that helps pricing teams analyze product price performance, adjust target prices, and simulate the impact of those adjustments on revenue and profit. Modular architecture (profiles/workspaces, a simulation engine, and a Java Swing UI layer) with SQL-backed storage and detailed before/after reporting.",
    metrics: ["Simulation engine", "Profitability analysis", "Modular Java architecture", "Report generation"],
    github: "https://github.com/DhanvardiniRajendran25/Dynamic_Price_Performance_Simulator",
    stack: ["Java", "Java Swing", "SQL", "DB4O"],
  },
  // ── AI & ML track ──
  {
    id: "podcastiq",
    title: "PodcastIQ",
    subtitle: "Multi-Agent Semantic Search Platform",
    track: ["ai"] as const,
    featured: true,
    period: "Mar 2026",
    tags: ["LangGraph", "Snowflake", "Neo4j", "RAG", "Python"],
    description:
      "A conversational search platform for long-form podcasts, built as a backend-heavy agent system. Orchestrates a 9-agent LangGraph pipeline with hybrid retrieval (Cortex Search + Neo4j GraphRAG over 27,000+ edges) across a 4-layer Snowflake warehouse (RAW→STAGING→CURATED→SEMANTIC) modeled with dbt — 95.8% router accuracy at $0.0012/query.",
    metrics: ["9 LangGraph agents", "500+ episodes", "95.8% router accuracy", "$0.0012/query"],
    github: "https://github.com/DhanvardiniRajendran25/PodcastIQ",
    stack: ["Python", "LangGraph", "Snowflake", "dbt", "Neo4j", "Streamlit"],
  },
  {
    id: "crewforge",
    title: "CrewForge",
    subtitle: "Multi-Agent Code-Generation Platform",
    track: ["ai"] as const,
    featured: true,
    period: "2025",
    tags: ["CrewAI", "FastAPI", "Pinecone", "BigQuery", "Docker"],
    description:
      "A multi-agent system that turns natural-language requirements into tested, documented, security-scanned code. Five CrewAI agents (Requirements, Programmer, Test Designer, Test Executor, Docs) over a FastAPI backend, a Pinecone RAG index (2M+ embeddings), and Airflow-orchestrated ingestion — generated code is executed in a Docker sandbox with iterative refinement. 78.2% Pass@1.",
    metrics: ["78.2% Pass@1", "5 agents", "2M+ embeddings", "Docker sandbox"],
    github: "https://github.com/DhanvardiniRajendran25/CrewForge",
    stack: ["Python", "CrewAI", "FastAPI", "Pinecone", "BigQuery", "Apache Airflow"],
  },
  {
    id: "courtvision",
    title: "CourtVision AI",
    subtitle: "FastAPI Multi-Agent Basketball Intelligence",
    track: ["ai"] as const,
    featured: true,
    period: "Mar 2026",
    tags: ["FastAPI", "Gemini 2.5", "React", "Cloud Run"],
    description:
      "A production-grade FastAPI backend powering a 3-agent basketball-coaching system (Scout, Analyst, Simulator) built at Google's Frontiers Gen-AI Hackathon with DeepMind. Grounds every response in live stats via Gemini 2.5 Flash + Google Search, supports voice input through Chirp STT, maintains per-session multi-turn memory, and drives real-time court simulation. Deployed on Cloud Run within a $25 budget.",
    metrics: ["3-agent system", "Gemini 2.5 + grounding", "Chirp voice input", "Cloud Run"],
    github: "https://github.com/DhanvardiniRajendran25/CourtVisionAI",
    stack: ["Python", "FastAPI", "Gemini 2.5", "React", "Google Cloud Run"],
  },
  {
    id: "sage",
    title: "SAGE",
    subtitle: "AI Security & Governance Engine",
    track: ["ai"] as const,
    featured: false,
    period: "2025",
    tags: ["LangGraph", "GPT-4o", "ChromaDB", "Security"],
    description:
      "A LangGraph ReAct security engine that detects 91%+ of prompt-injection attacks across 52 patterns and 9 attack families. Built in five phases (prompting → hardening → agent → production → security), deployed on Google Cloud Run and covered by 28 unit tests.",
    metrics: ["91%+ detection", "52 attack patterns", "9 attack families", "28 unit tests"],
    github: "https://github.com/DhanvardiniRajendran25/SAGE",
    stack: ["Python", "LangGraph", "GPT-4o", "ChromaDB", "Google Cloud Run"],
  },
  {
    id: "docuparse",
    title: "DocuParse",
    subtitle: "SEC Filing Document-Intelligence Pipeline",
    track: ["ai"] as const,
    featured: false,
    period: "2025",
    tags: ["Python", "DVC", "Detectron2", "Streamlit"],
    description:
      "A six-stage DVC pipeline that extracts text, tables, and layout from SEC 10-K/10-Q filings, measures its own accuracy (WER/CER, table F1), and cross-checks figures against authoritative XBRL data. Dual-model layout detection (Detectron2 vs. LayoutLMv3), native-first text with OCR fallback, and a Streamlit results dashboard backed by a unit-tested data layer.",
    metrics: ["6-stage DVC pipeline", "99.56% native text", "XBRL verification", "Streamlit dashboard"],
    github: "https://github.com/DhanvardiniRajendran25/Docuparse",
    stack: ["Python", "DVC", "Detectron2", "LayoutLMv3", "Streamlit"],
  },
  {
    id: "reflexai",
    title: "ReflexAI",
    subtitle: "Full-Stack Stock & Macro Risk Analysis",
    track: ["ai"] as const,
    featured: false,
    period: "2025",
    tags: ["Django", "React", "ChromaDB", "RAG", "Gemini"],
    description:
      "A full-stack risk-analysis platform: a Django REST API backend with a React front end, ChromaDB-powered RAG, and a Gemini LLM applying Soros-inspired risk diagnostics over financial-statement and macro data to explain how liquidity and risk propagate.",
    metrics: ["Django REST + React", "RAG pipeline", "Soros-style diagnostics", "Full-stack"],
    github: "https://github.com/DhanvardiniRajendran25/ReflexAI_AI-Powered_Stock_And_Macro_Risk_Analysis_Platform",
    stack: ["Django", "React", "ChromaDB", "Gemini", "yfinance"],
  },
];

export const awards = [
  {
    title: "Laurel & Scroll 100",
    org: "Northeastern University",
    date: "April 2026",
    description:
      "Inaugural award recognizing the top 100 graduating students at Northeastern (out of ~30,000) for academic excellence, global engagement, leadership, and service.",
    badge: "Top 100 / 30,000",
  },
  {
    title: "AWS All Builders Welcome Grant",
    org: "Amazon Web Services",
    date: "Nov 2025",
    description:
      "Selected as 1 of 100 recipients globally for impact in technical innovation. Fully sponsored to attend AWS re:Invent in Las Vegas.",
    badge: "1 of 100 Globally",
  },
  {
    title: "3× Bravo Awards",
    org: "Optum – UnitedHealth Group",
    date: "2022 – 2024",
    description:
      "Recognized for Performance (supply-chain platform delivery), Quality (migration release), and Relationships (mentoring 70+ new engineers).",
    badge: "Performance · Quality · Relationships",
  },
  {
    title: "Bronze Subject-Matter Expert",
    org: "Optum – UnitedHealth Group",
    date: "2022 – 2023",
    description:
      "Go-to resource for domain logic and troubleshooting across NextGen Eligibility, HFB, and Medicare Part D Accumulators.",
    badge: "3× SME Recognition",
  },
  {
    title: "COE Outstanding Graduate",
    org: "College of Engineering, Northeastern",
    date: "April 2026",
    description:
      "College of Engineering Outstanding Graduate Student Award for exceptional academic performance and contributions to the engineering community.",
    badge: "Outstanding Graduate",
  },
  {
    title: "Sparkling Stars & Learning Paladins",
    org: "Cognizant",
    date: "2021",
    description:
      "Recognized during a full-stack engineering internship for rapid learning and end-to-end feature delivery across all three application layers.",
    badge: "2× Intern Recognition",
  },
];

export const certifications = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    score: 949,
    maxScore: 1000,
    issued: "Jan 2026",
    expires: "Jan 2029",
    credentialId: "d41a1b2336754b258d5799682629a7d8",
    credly: "https://www.credly.com/badges/4e987711-b69e-4348-a7da-09d027a29e98/linked_in_profile",
    color: "#FF9900",
  },
  {
    title: "AWS Certified Data Engineer – Associate",
    issuer: "Amazon Web Services",
    score: 777,
    maxScore: 1000,
    issued: "Mar 2026",
    expires: "Mar 2029",
    credentialId: "c27a335b32d843908ee9067c2b2f4dd1",
    credly: "https://www.credly.com/badges/b5ff2a63-e133-4626-b08a-7aa07ae26d34/linked_in_profile",
    color: "#FF9900",
  },
  {
    title: "Azure Data Fundamentals",
    issuer: "Microsoft",
    score: null,
    maxScore: null,
    issued: null,
    expires: null,
    credentialId: null,
    credly: null,
    color: "#0078D4",
  },
  {
    title: "Modern Data Warehouse Analytics in Microsoft Azure",
    issuer: "Microsoft / Coursera",
    score: null,
    maxScore: null,
    issued: null,
    expires: null,
    credentialId: null,
    credly: null,
    color: "#0078D4",
  },
  {
    title: "Distributed Computing with Spark SQL",
    issuer: "Databricks / Coursera",
    score: null,
    maxScore: null,
    issued: null,
    expires: null,
    credentialId: null,
    credly: null,
    color: "#E87722",
  },
];

export const publications = [
  {
    title:
      "KnowSOntoWSR: Web Service Recommendation System Using Semantically Driven QoS Ontology-Based Knowledge-Centered Paradigm",
    venue: "Springer — ICIoTCT 2022",
    date: "Jul 23, 2023",
    publisher: "Springer",
    url: "https://link.springer.com/chapter/10.1007/978-981-19-9719-8_19",
  },
  {
    title:
      "QG-SKI: Question Classification and MCQ Question Generation Using Sequential Knowledge Induction",
    venue: "Springer — HIS 2022",
    date: "May 25, 2023",
    publisher: "Springer",
    url: "https://link.springer.com/chapter/10.1007/978-3-031-27409-1_11",
  },
  {
    title: "Design Development and Execution of Smart Contract: An Overview",
    venue: "IEEE — ICCCI 2023",
    date: "May 24, 2023",
    publisher: "IEEE",
    url: "https://ieeexplore.ieee.org/abstract/document/10128536",
  },
  {
    title:
      "Development and Integration of dApp with Blockchain Smart Contract Truffle Framework for User Interactive Applications",
    venue: "IEEE — ICCCI 2023",
    date: "May 24, 2023",
    publisher: "IEEE",
    url: "https://ieeexplore.ieee.org/abstract/document/10128406",
  },
];

export const hackathons = [
  {
    name: "Google Frontiers Hackathon",
    date: "Mar 2026",
    project: "CourtVision AI",
    description:
      "Built a 3-agent basketball-coaching backend (Scout, Analyst, Simulator) on FastAPI with Gemini 2.5 Flash, Google Search grounding, and Chirp voice input. Deployed on Google Cloud Run. In partnership with Google DeepMind.",
    team: "Token Titans",
    stack: ["FastAPI", "Gemini 2.5", "React", "Google Cloud Run"],
    github: "https://github.com/DhanvardiniRajendran25/CourtVisionAI",
    demo: null,
  },
  {
    name: "AWS Kiroween Hackathon",
    date: "Nov 2025",
    project: "Haunted Task List",
    description:
      "A Halloween-themed productivity app where tasks turn haunted if ignored for 10 seconds. Built with React + Vite using Kiro's AI-powered development workflow to rapidly scaffold a complete front end.",
    team: "Solo",
    stack: ["React", "Vite", "JavaScript", "Kiro AI IDE"],
    github: "https://github.com/DhanvardiniRajendran25/haunted-task-list",
    demo: "https://haunted-task-list.vercel.app/",
  },
  {
    name: "WECode AI Hackathon",
    date: "Feb 2025",
    project: "CrewForge",
    description:
      "Architected a 5-agent CrewAI code-generation system with a FastAPI backend, Pinecone vector storage (2M+ embeddings), BigQuery analytics, and Airflow orchestration. Achieved 78.2% Pass@1.",
    team: null,
    stack: ["CrewAI", "FastAPI", "Pinecone", "BigQuery", "Airflow"],
    github: "https://github.com/DhanvardiniRajendran25/CrewForge",
    demo: null,
  },
];

export const testimonials = [
  {
    name: "Praveen Narsipuram",
    role: "Senior Engineering Manager",
    company: "Optum – UnitedHealth Group",
    quote:
      "I managed Dhanvardini across two roles at Optum and watched her grow from a capable intern into someone I trusted to own high-stakes deliverables independently. Her CI/CD pipeline work — integrating automated validation directly into deployment stages — became a template the broader team adopted. She asked the right questions, learned from production issues without repeating them, and took ownership of problems that weren't technically hers to solve. When she told me she was leaving for Northeastern, I wasn't surprised. I was sorry to lose her.",
  },
  {
    name: "Mani Chacko",
    role: "Whole Time Director & Vice President",
    company: "OptumInsight India",
    quote:
      "Dhanvardini joined us as an intern and departed as someone who had demonstrably shaped the way our team ships software — the kind of CI/CD rigor that reduces both risk and rework. What I remember most is a conversation in her final weeks: over an hour she walked me through not just what she'd built, but why she'd made the decisions she had, what she'd learned from the approaches that didn't work, and how she thought about the systems she was handing off. It was the conversation of someone who had genuinely internalized the work, not just completed it.",
  },
  {
    name: "Kishore Aradhya",
    role: "Professor, Gen AI with LLMs",
    company: "Northeastern University",
    quote:
      "Dhanvardini is among the most technically grounded students I've encountered. As a TA she wasn't simply reviewing student work — she was actively building multi-agent LLM systems herself, most notably PodcastIQ: a production-grade platform with nine LangGraph agents, a four-layer Snowflake warehouse, and a Neo4j knowledge graph with over 27,000 edges. Students came to her with theoretical questions and left with working code. What makes her unusual is that she understands both the infrastructure and the intelligence layer — and communicates across that gap fluently.",
  },
  {
    name: "Naveen Kuragayala",
    role: "Professor, Advanced Data Architecture & BI",
    company: "Northeastern University",
    quote:
      "Most students can describe a design but struggle to build one that actually performs. Dhanvardini closed that gap decisively — her mastery of system design, service boundaries, and performance reasoning weren't textbook responses. They were the instincts of someone who has built and maintained real systems under production pressure. That combination is rare, and it showed.",
  },
  {
    name: "Shannon Pettiford",
    role: "TA Supervisor, Advanced Business Process Engineering",
    company: "Northeastern University",
    quote:
      "Dhanvardini stood out from the moment she joined as a TA. She translated complex concepts into clear, accessible explanations, was consistently prepared, and took genuine ownership of office hours and grading — often identifying conceptual gaps in student submissions before I had flagged them. She didn't treat the role as a resume line. She treated it as a responsibility, and that showed in every interaction.",
  },
  {
    name: "Jacob Housman",
    role: "Professor, Agile Development",
    company: "Northeastern University",
    quote:
      "In my Agile Development course, Dhanvardini demonstrated something harder to teach than most realize: disciplined restraint. She understood that agile isn't about doing everything at once — it's about deciding what matters most, building it, and iterating. She brought a cross-functional lens from her industry experience at Optum that enriched discussions for the entire cohort. She's the kind of student who makes the room sharper.",
  },
];

export const extracurricular = [
  {
    org: "Aspiring Product Managers Club @ NEU",
    role: "Executive Vice President",
    period: "Dec 2025 – May 2026",
    description:
      "Led the only PM club at Northeastern. Ran Product Conference 3.0 (March 2026) and programs including Northstar, Meteor, Protothon, and Alpha.",
    link: "https://www.apmcneu.com/",
  },
  {
    org: "Husky Systers Code",
    role: "Member",
    period: "2024 – 2026",
    description: "Member of the women-in-tech community at Northeastern.",
    link: null,
  },
  {
    org: "StartUp Boston",
    role: "Volunteer",
    period: "2024 – 2025",
    description: "Volunteered at Boston startup-community ecosystem events.",
    link: null,
  },
];

export const journeyMap = [
  { year: "Jun 2018", label: "Started B.Tech", sublabel: "SASTRA University" },
  { year: "Mar 2021", label: "Cognizant Internship", sublabel: "Full-Stack Software Engineering" },
  { year: "Jan 2022", label: "Optum Internship", sublabel: "Software Engineer Intern" },
  { year: "Jun 2022", label: "Graduated B.Tech", sublabel: "Computer Science · 3.7 GPA" },
  { year: "Jul 2022", label: "Joined Optum", sublabel: "Associate Software Engineer" },
  { year: "Feb 2023", label: "Promoted", sublabel: "Software Engineer at Optum" },
  { year: "May 2023", label: "4 Papers Published", sublabel: "Springer × 2 · IEEE × 2" },
  { year: "Aug 2024", label: "Moved to Boston", sublabel: "MS @ Northeastern" },
  { year: "Nov 2025", label: "AWS Grant", sublabel: "1 of 100 · re:Invent Las Vegas" },
  { year: "Jan 2026", label: "AWS SAA Certified", sublabel: "949 / 1000" },
  { year: "Mar 2026", label: "AWS DEA Certified", sublabel: "777 / 1000" },
  { year: "May 2026", label: "Graduating", sublabel: "MS Information Systems" },
];
