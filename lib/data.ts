// ─────────────────────────────────────────────
// All portfolio content lives here.
// Edit this file to update any section of the site.
// ─────────────────────────────────────────────

export const personal = {
  name: "Dhanvardini Rajendran",
  shortName: "Dee",
  headline: "Data Engineer · Analytics Engineer · AI Builder",
  tagline:
    "I build data systems that make messy reality legible — pipelines, warehouses, agents.",
  availability: "Open to Full-time · May 2026",
  email: "dhanvardini.rajendran@gmail.com",
  github: "https://github.com/DhanvardiniRajendran25",
  linkedin: "https://www.linkedin.com/in/dhanvardini/",
  instagram: "https://www.instagram.com/dhanvardini_rajendran",
  resumeDE: "/resume_de.pdf", // swap with actual hosted path
  about: `I started in software engineering, moved into data, and ended up somewhere in between — building systems that turn raw data into something a machine or a person can actually use. My two and a half years at Optum were spent deep in analytics engineering: ETL pipelines, data quality frameworks, cost optimization work that cut API spend by 65%. Since coming to Northeastern I've kept building, just with bigger ideas. PodcastIQ — my capstone — has nine LangGraph agents, a Snowflake data warehouse with four layers, and a Neo4j knowledge graph with over 27,000 edges. I also built SAGE, a security engine that catches 91% of prompt injection attacks. Whether that counts as a data project or an AI project depends on who you ask. I'm fine with that ambiguity.

I was selected for the AWS All Builders Welcome Grant — one of 100 engineers picked globally. I hold AWS certifications in Solutions Architecture (949/1000) and Data Engineering (777/1000). I TA a graduate course on Gen AI with LLMs. I've published four peer-reviewed papers.

What drives me: I want to work on problems where the quality of the data infrastructure changes what's possible — not just faster queries, but genuinely different outcomes. That's the intersection I'm trying to live in.`,
  principles: [
    {
      title: "Ship",
      body: "I don't wait for perfect conditions. Two and a half years at Optum taught me that a working pipeline you can improve beats a planned one every time. Iterate on something real before you architect something hypothetical.",
    },
    {
      title: "Understand the Data First",
      body: "Before I write a single transformation, I want to know where the data came from, who produced it, and what breaks when it's wrong. Debugging at 11pm is how you learn why this matters — I'd rather ask those questions upfront.",
    },
    {
      title: "Own the Full Stack",
      body: "I'm not the person who stops at 'my part works.' If the downstream dashboard shows wrong numbers, that's still my problem. I build end-to-end because handoffs are where quality dies.",
    },
    {
      title: "Teach What You Build",
      body: "Explaining something forces precision. Teaching 70 grad students about LLMs while building with them myself isn't a coincidence — the two sharpen each other. If I can't explain it clearly, I probably don't understand it yet.",
    },
    {
      title: "Stay Uncomfortable",
      body: "I took on an AI security project during a data engineering program. I competed at Google Frontiers Hackathon. I applied for an AWS grant that most applicants don't get. The work I'm proudest of is almost always the work that was slightly too ambitious.",
    },
  ],
};

export const impactStats = [
  { value: 2.5, suffix: "+", label: "Years at Optum", unit: "yrs" },
  { value: 9, suffix: "", label: "LangGraph Agents Built", unit: "" },
  { value: 65, suffix: "%", label: "API Cost Reduction", unit: "" },
  { value: 4, suffix: "", label: "Peer-Reviewed Papers", unit: "" },
  { value: 70, suffix: "+", label: "Graduate Students Taught", unit: "" },
  { value: 949, suffix: "", label: "AWS SAA Score", unit: "/1000" },
  { value: 777, suffix: "", label: "AWS DEA Score", unit: "/1000" },
  { value: 100, suffix: "", label: "AWS Grant (1 of)", unit: "" },
];

export const skills = {
  categories: [
    {
      label: "Pipeline & Orchestration",
      icon: "pipeline",
      items: ["Azure Data Factory", "Apache Airflow", "AWS Glue", "dbt", "Databricks PySpark"],
    },
    {
      label: "Cloud & Storage",
      icon: "cloud",
      items: ["Snowflake", "Amazon S3", "Azure Data Lake Gen2", "Redshift", "Azure Blob Storage"],
    },
    {
      label: "Languages & AI",
      icon: "code",
      items: ["Python", "SQL", "LangGraph", "LangChain", "RAG", "Multi-Agent Systems"],
    },
    {
      label: "Visualization & DevOps",
      icon: "chart",
      items: ["Tableau", "Power BI", "Streamlit", "GitHub Actions", "Docker", "Jenkins"],
    },
    {
      label: "Warehousing",
      icon: "database",
      items: ["Snowflake", "MSSQL", "SQL Server", "Alteryx", "ydata-profiling"],
    },
  ],
};

export const experience = [
  {
    company: "Optum – UnitedHealth Group",
    logo: "/logos/optum.svg",
    role: "Data Engineer",
    period: "Feb 2023 – Aug 2024",
    location: "Hyderabad, India",
    bullets: [
      "Led end-to-end migration of 40+ on-premise MSSQL schemas, stored procedures, and data access layers to Azure SQL and Azure Blob Storage via Docker-containerized deployments.",
      "Automated 5+ recurring data workflows — scheduled batch report generation (CSV, Excel, PDF), claim data validation, rejection code reporting, and batch job scheduling across daily and weekly pipeline runs.",
      "Designed and maintained MSSQL stored procedures, multi-table views, and query optimization logic supporting high-frequency batch processing across the claims adjudication data pipeline.",
      "Structured Azure Blob Storage as a multi-zone data lake across raw ingestion, transformation staging, and report output containers, with defined folder hierarchies, access patterns, and retention policies.",
    ],
    tags: ["Azure SQL", "Azure Blob", "MSSQL", "Python", "Docker", "Data Migration"],
  },
  {
    company: "Optum – UnitedHealth Group",
    logo: "/logos/optum.svg",
    role: "Associate Data Engineer",
    period: "Jul 2022 – Feb 2023",
    location: "Hyderabad, India",
    bullets: [
      "Architected Jenkins CI/CD pipelines with YAML-defined Azure DevOps stages, integrating automated data validation checks to enforce schema correctness, record count reconciliation, and data integrity on every production deployment.",
      "Built Python-based data validation frameworks for automated claim data quality checks, null detection, reject threshold monitoring, and record count reconciliation, triggered within CI/CD pipeline runs.",
      "Designed Azure Data Factory pipelines for batch orchestration: parameterized datasets, dependency-chained activities, trigger-based scheduling, and error handling with retry logic for daily and weekly claims processing runs.",
    ],
    tags: ["ADF", "Jenkins", "Azure DevOps", "Python", "CI/CD", "Data Validation"],
  },
  {
    company: "Optum – UnitedHealth Group",
    logo: "/logos/optum.svg",
    role: "Data Engineer Intern",
    period: "Jan 2022 – May 2022",
    location: "Hyderabad, India",
    bullets: [
      "Developed FastAPI REST endpoints aggregating multi-source pharmacy pricing data and implemented ingestion logic from multiple formulary configuration sources into a unified structured API response layer.",
      "Designed data models and request/response schemas for cross-plan and cross-pharmacy price lookup endpoints, enabling real-time structured data access for internal developer teams.",
      "Built Python unit tests and API integration tests; profiled source pricing datasets using pandas to resolve type inconsistencies.",
    ],
    tags: ["FastAPI", "Python", "pandas", "REST APIs", "Data Modeling"],
  },
  {
    company: "NIT Tiruchirappalli",
    logo: "/logos/nit.svg",
    role: "Machine Learning Engineer",
    period: "Dec 2021 – Jul 2022",
    location: "Tiruchirappalli, India",
    bullets: [
      "Developed and evaluated ML models for research projects at the intersection of NLP and knowledge systems.",
    ],
    tags: ["Machine Learning", "NLP", "Python", "Research"],
  },
  {
    company: "Cognizant",
    logo: "/logos/cognizant.svg",
    role: "Software Engineer Intern",
    period: "Mar 2021 – Aug 2021",
    location: "Chennai, India",
    bullets: [
      "Built and tested software components as part of a full-stack engineering internship program.",
    ],
    tags: ["Software Engineering", "Internship"],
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
      "Generative AI with LLMs in Data Engineering",
      "Advanced Data Architecture Design & Business Intelligence",
      "Big Data Systems",
      "Advanced Business Process Engineering",
      "Agile Development",
      "Data Science Methods",
      "Data Management & DB Design",
      "Advanced UX Design",
    ],
    highlights: ["Graduate Teaching Assistant", "Laurel & Scroll 100", "APMC EVP"],
  },
  {
    institution: "SASTRA University",
    location: "Thanjavur, India",
    degree: "B.Tech in Computer Science",
    period: "Jun 2018 – Jun 2022",
    gpa: "3.7 / 4.0",
    courses: [
      "DSA",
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
  // ── DE Track ──
  {
    id: "podcastiq",
    title: "PodcastIQ",
    subtitle: "AI Podcast Intelligence Multi-Agent Semantic Search Platform",
    track: ["de", "ai"] as const,
    featured: true,
    period: "Mar 2026",
    tags: ["LangGraph", "Snowflake", "dbt", "Neo4j", "RAG", "Cortex"],
    description:
      "Architected a 4-layer Snowflake warehouse (RAW→STAGING→CURATED→SEMANTIC) with dbt Cloud and Clustering Keys, processing 500+ episodes into searchable chunks with 100% vector embedding coverage via Snowflake Arctic. Orchestrated a 9-agent LangGraph system with Cortex Search hybrid retrieval and Neo4j GraphRAG achieving 95.8% router accuracy at $0.0012/query.",
    metrics: ["9 LangGraph agents", "500+ episodes", "95.8% router accuracy", "$0.0012/query"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["Snowflake", "dbt", "LangGraph", "Neo4j", "Streamlit", "GitHub Actions"],
  },
  {
    id: "food-inspection",
    title: "Food Inspection Analytics Platform",
    subtitle: "BI & Data Warehouse Pipeline",
    track: ["de"] as const,
    featured: true,
    period: "Dec 2025",
    tags: ["ADF", "Databricks", "Snowflake", "PySpark", "Tableau"],
    description:
      "Designed a Medallion ETL pipeline (Bronze→Silver→Gold) in Azure Data Factory with ADLS Gen2 as the raw and staging layer. Engineered Databricks PySpark notebooks handling regex-based violation parsing, wide-to-long unpivoting of 25 violation blocks, and geolocation extraction. Loaded into a Snowflake Gold layer via Dynamic Tables with SCD-pattern dimensional modeling.",
    metrics: ["101,337 inspections", "400,455 violations", "25 violation blocks", "Medallion ETL"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["Azure Data Factory", "Databricks", "PySpark", "Snowflake", "Tableau"],
  },
  {
    id: "imdb-pipeline",
    title: "IMDb Analytics Pipeline",
    subtitle: "Full AWS Data Engineering Pipeline",
    track: ["de"] as const,
    featured: true,
    period: "Nov 2025",
    tags: ["S3", "AWS Glue", "Redshift", "Airflow", "Star Schema"],
    description:
      "Ingested IMDb datasets (200M+ records) into Amazon S3, implemented AWS Glue PySpark ETL jobs for type normalization, placeholder replacement, and multi-valued attribute flattening. Designed a Redshift star schema, orchestrated incremental runs via Apache Airflow with watermark-based load tracking and dependency-aware DAG execution.",
    metrics: ["200M+ records", "S3 → Redshift", "Airflow DAGs", "Star Schema"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["Amazon S3", "AWS Glue", "Redshift", "Apache Airflow", "PySpark"],
  },
  {
    id: "nypd-crime",
    title: "NYPD Crime Arrest Pipeline",
    subtitle: "End-to-End Data Engineering Pipeline",
    track: ["de"] as const,
    featured: false,
    period: "2025",
    tags: ["ADF", "Snowflake", "Alteryx", "Power BI", "SCD"],
    description:
      "Built an end-to-end pipeline processing 260,493 NYPD arrest records with ADF orchestration, Snowflake warehousing, Alteryx data profiling, ER Studio modeling, and SCD Type 1/2 patterns. Delivered dashboards in both Power BI and Tableau.",
    metrics: ["260,493 records", "SCD Type 1 & 2", "Power BI + Tableau"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["Azure Data Factory", "Snowflake", "Alteryx", "Power BI", "Tableau"],
  },
  {
    id: "seattle-pet",
    title: "Seattle Pet Licenses ETL Pipeline",
    subtitle: "Medallion Architecture on Azure + Snowflake",
    track: ["de"] as const,
    featured: false,
    period: "2025",
    tags: ["ADF", "Snowflake", "Star Schema", "SCD"],
    description:
      "Designed a Medallion Bronze→Silver→Gold ETL pipeline using Azure Data Factory and Snowflake. Implemented a Star Schema with SCD patterns for historical tracking of Seattle pet license data.",
    metrics: ["Bronze→Silver→Gold", "Star Schema", "SCD Patterns"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["Azure Data Factory", "Snowflake", "Star Schema"],
  },
  // ── AI Track ──
  {
    id: "sage",
    title: "SAGE",
    subtitle: "Secure AI Governance Engine",
    track: ["ai"] as const,
    featured: true,
    period: "2025",
    tags: ["LangGraph", "ChromaDB", "GPT-4o", "Security", "RAG"],
    description:
      "Built a LangGraph ReAct security engine detecting 91%+ of prompt injection attacks across 52 patterns and 9 attack families. 5-phase development (prompting→hardening→agent→production→security), deployed on Google Cloud Run with 28 unit tests.",
    metrics: ["91%+ accuracy", "52 attack patterns", "9 attack families", "28 unit tests"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["LangGraph", "GPT-4o", "ChromaDB", "Google Cloud Run", "Python"],
  },
  {
    id: "multiagent-codegen",
    title: "Multi-Agent Code Generation Platform",
    subtitle: "CrewAI + Pinecone + BigQuery",
    track: ["ai"] as const,
    featured: true,
    period: "Feb 2025",
    tags: ["CrewAI", "Pinecone", "BigQuery", "Airflow", "FastAPI"],
    description:
      "Built a 5-agent CrewAI system with Pinecone (2M+ embeddings), GCS, BigQuery, and Airflow orchestration. Achieved 78.2% Pass@1 accuracy on code generation benchmarks.",
    metrics: ["78.2% Pass@1", "5 agents", "2M+ embeddings", "Airflow DAGs"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["CrewAI", "Pinecone", "BigQuery", "Apache Airflow", "FastAPI", "Streamlit"],
  },
  {
    id: "courtvision",
    title: "CourtVision AI",
    subtitle: "Basketball Coaching AI — Google Frontiers Hackathon",
    track: ["ai"] as const,
    featured: true,
    period: "Mar 2026",
    tags: ["Gemini 2.5", "FastAPI", "React", "Google Cloud Run", "Multi-Agent"],
    description:
      "Built at Google Frontiers Hackathon with Team Token Titans. A 3-agent system (Scout, Analyst, Simulator) using Gemini 2.5 Flash/Pro/Vision with A2A intel sharing for real-time basketball coaching analysis. Deployed on Google Cloud Run.",
    metrics: ["3 agents", "Gemini 2.5", "A2A intel sharing", "Google Cloud Run"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["Gemini 2.5 Flash/Pro/Vision", "FastAPI", "React", "Google Cloud Run"],
  },
  {
    id: "docuparse",
    title: "DocuParse",
    subtitle: "SEC 10-K/10-Q Intelligent Document Parser",
    track: ["ai"] as const,
    featured: false,
    period: "2025",
    tags: ["Detectron2", "LayoutLMv3", "DVC", "XBRL"],
    description:
      "Built a document intelligence pipeline using Detectron2 + LayoutLMv3 for SEC filings. Processes 676 pages in ~3 minutes at $1.05/1000 pages vs $50 from cloud services. DVC pipeline with XBRL validation.",
    metrics: ["676 pages / 3 min", "$1.05/1000 pages", "vs $50 cloud services"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["Detectron2", "LayoutLMv3", "pdfplumber", "DVC", "Python"],
  },
  {
    id: "reflexai",
    title: "ReflexAI",
    subtitle: "AI-Powered Stock & Macro Risk Analysis Platform",
    track: ["ai"] as const,
    featured: false,
    period: "2025",
    tags: ["Django", "React", "ChromaDB", "RAG", "Gemini"],
    description:
      "Django REST API + React frontend with ChromaDB RAG, Gemini LLM, and Soros-style risk diagnostics for stock and macro risk analysis.",
    metrics: ["RAG pipeline", "Soros-style diagnostics", "Full-stack"],
    github: "https://github.com/DhanvardiniRajendran25",
    stack: ["Django", "React", "ChromaDB", "Gemini", "yfinance"],
  },
];

export const awards = [
  {
    title: "Laurel & Scroll 100",
    org: "Northeastern University",
    date: "April 2026",
    description:
      "Inaugural award recognizing the top 100 graduating students at Northeastern out of ~30,000, for academic excellence, global engagement, leadership, and service.",
    badge: "Top 100 / 30,000",
  },
  {
    title: "COE Award",
    org: "College of Engineering, Northeastern University",
    date: "April 2026",
    description:
      "College of Engineering Outstanding Graduate Student Award, recognizing exceptional academic performance and contributions to the engineering community.",
    badge: "Outstanding Graduate",
  },
  {
    title: "MGEN Award",
    org: "Northeastern University",
    date: "April 2026",
    description:
      "Multidisciplinary Engineering Student Award, recognizing cross-disciplinary excellence and impact across engineering domains.",
    badge: "Multidisciplinary Excellence",
  },
  {
    title: "AWS All Builders Welcome Grant",
    org: "Amazon Web Services",
    date: "Nov 2025",
    description:
      "Selected as 1 of 100 recipients globally for impact in technical innovation. Fully sponsored to attend AWS re:Invent in Las Vegas.",
    badge: "1 of 100 Globally",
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
      "Built a basketball coaching AI with 3 LangGraph agents (Scout, Analyst, Simulator) using Gemini 2.5 Flash/Pro/Vision and A2A intel sharing. Deployed on Google Cloud Run.",
    team: "Token Titans",
    stack: ["Gemini 2.5", "FastAPI", "React", "Google Cloud Run"],
    github: "https://github.com/DhanvardiniRajendran25",
    demo: null,
  },
  {
    name: "AWS Kiroween Hackathon",
    date: "Nov 2025",
    project: "Haunted Task List",
    description:
      "A Halloween-themed productivity app where tasks turn haunted if ignored for 10 seconds. Built with React + Vite using Kiro's AI-powered development workflow (vibe coding, specs, steering) to rapidly scaffold a complete frontend.",
    team: "Solo",
    stack: ["React", "Vite", "JavaScript", "Kiro AI IDE"],
    github: "https://github.com/DhanvardiniRajendran25/haunted-task-list",
    demo: "https://haunted-task-list.vercel.app/",
  },
  {
    name: "WECode AI Hackathon",
    date: "Feb 2025",
    project: "Multi-Agent Code Generation Platform",
    description:
      "Architected a 5-agent CrewAI code generation system with Pinecone for vector storage (2M+ embeddings), BigQuery for analytics, and Airflow for orchestration. Achieved 78.2% Pass@1 accuracy.",
    team: null,
    stack: ["CrewAI", "Pinecone", "BigQuery", "Airflow", "FastAPI"],
    github: "https://github.com/DhanvardiniRajendran25",
    demo: null,
  },
];

export const testimonials = [
  {
    name: "Praveen Narsipuram",
    role: "Senior Engineering Manager",
    company: "Optum – UnitedHealth Group",
    quote:
      "I managed Dhanvardini across two roles at Optum and watched her grow from a capable intern into someone I trusted to own high-stakes deliverables independently. The MSSQL-to-Azure migration she led touched 40+ schemas and ran without a major production incident. Her CI/CD pipeline work — integrating automated data validation directly into Azure DevOps deployment stages — became a template the broader team adopted. She asked the right questions, learned from production issues without repeating them, and took ownership of problems that weren't technically hers to solve. When she told me she was leaving for Northeastern, I wasn't surprised. I was sorry to lose her.",
  },
  {
    name: "Mani Chacko",
    role: "Whole Time Director & Vice President",
    company: "OptumInsight India",
    quote:
      "Dhanvardini joined us as an intern and departed as someone who had demonstrably shaped the way our team handles claims data infrastructure — migrating schemas, architecting multi-zone data lakes, building the kind of CI/CD rigor that reduces both risk and rework. But what I remember most is the conversation we had one-on-one in her final weeks at Optum. Over an hour, she walked me through not just what she'd built, but why she'd made the decisions she had — where she'd pushed back on initial approaches, what she'd learned from the ones that didn't work, how she thought about the systems she was handing off. It was the conversation of someone who had genuinely internalized the work, not just completed it. I left that meeting confident she'd go on to do something significant. I wasn't wrong.",
  },
  {
    name: "Kishore Aradhya",
    role: "Professor, Gen AI with LLMs in Data Engineering",
    company: "Northeastern University",
    quote:
      "I've taught graduate courses on generative AI for several years, and Dhanvardini is among the most technically grounded students I've encountered. As a TA for my course, she wasn't simply reviewing student work — she was actively building multi-agent LLM systems herself, most notably PodcastIQ: a production-grade platform with nine LangGraph agents, a four-layer Snowflake warehouse, and a Neo4j knowledge graph with over 27,000 edges. She brought that hands-on perspective into every office hour. Students came to her with theoretical questions and left with working code. What makes her unusual is that she understands both the infrastructure and the intelligence layer — and communicates across that gap fluently.",
  },
  {
    name: "Naveen Kuragayala",
    role: "Professor, Advanced Data Architecture Design & BI",
    company: "Northeastern University",
    quote:
      "Data architecture is a discipline where the gap between understanding and doing is enormous — most students can describe a star schema but struggle to design one that actually performs. Dhanvardini closed that gap decisively. In my course, she demonstrated mastery of dimensional modeling, warehouse layering, and SCD patterns that only become visible when you've worked with real production data. Her Snowflake work, her familiarity with Azure Data Factory, her ability to reason about query performance — these weren't textbook responses. They were the instincts of someone who has built and maintained these systems under production pressure. That combination is rare, and it showed.",
  },
  {
    name: "Shannon Pettiford",
    role: "TA Supervisor, Advanced Business Process Engineering",
    company: "Northeastern University",
    quote:
      "Dhanvardini stood out from the moment she joined as a TA for my Advanced Business Process Engineering course. What impressed me most was how she translated complex process modeling concepts into clear, accessible explanations for students encountering them for the first time. She was consistently prepared, handled questions with patience and precision, and took genuine ownership of office hours and grading — often identifying conceptual gaps in student submissions before I had flagged them. She didn't treat the role as a resume line. She treated it as a responsibility, and that distinction showed in every interaction she had with students.",
  },
  {
    name: "Jacob Housman",
    role: "Professor, Agile Development",
    company: "Northeastern University",
    quote:
      "In my Agile Development course, Dhanvardini demonstrated something harder to teach than most students realize: disciplined restraint. She understood that agile isn't about doing everything at once — it's about deciding what matters most, building it, and iterating. Her project work reflected that discipline consistently. She also brought a cross-functional lens from her industry experience at Optum that enriched discussions for the entire cohort. She's the kind of student who makes the room sharper — not by dominating it, but by asking the questions that change how everyone else is thinking.",
  },
  {
    name: "Debbie",
    role: "Professor, ENCP",
    company: "Northeastern University",
    quote:
      "Dhanvardini has a quality that's genuinely rare in technically oriented students: she writes and speaks with clarity, specificity, and purpose. In my course, she communicated complex technical concepts in ways that were precise without being impenetrable. What struck me most was that her communication always served the reader — she never wrote to demonstrate what she knew, she wrote to make sure the other person understood. That shift — from performance to service — is something most professionals take years to develop. She had already internalized it.",
  },
];

export const extracurricular = [
  {
    org: "Aspiring Product Managers Club @ NEU",
    role: "Executive Vice President",
    period: "Dec 2025 – May 2026",
    description:
      "Led the only PM club at Northeastern University. Led Product Conference 3.0 (March 15, 2026). Programs: Northstar, Meteor, Protothon, Alpha.",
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
    description: "Volunteered at the Boston startup community ecosystem events.",
    link: null,
  },
];

export const journeyMap = [
  { year: "Jun 2018", label: "Started B.Tech", sublabel: "SASTRA University" },
  { year: "May 2019", label: "BSNL Internship", sublabel: "Technical Engineering" },
  { year: "Mar 2021", label: "Cognizant Internship", sublabel: "Software Engineering" },
  { year: "Jan 2022", label: "Optum Internship", sublabel: "Data Engineering" },
  { year: "Jun 2022", label: "Graduated B.Tech", sublabel: "Computer Science, 3.7 GPA" },
  { year: "Jul 2022", label: "Joined Optum", sublabel: "Associate Data Engineer" },
  { year: "May 2023", label: "4 Papers Published", sublabel: "Springer × 2, IEEE × 2" },
  { year: "Feb 2023", label: "Promoted", sublabel: "Data Engineer at Optum" },
  { year: "Aug 2024", label: "Moved to Boston", sublabel: "MS @ Northeastern" },
  { year: "Nov 2025", label: "AWS Grant", sublabel: "1 of 100 • re:Invent Las Vegas" },
  { year: "Jan 2026", label: "AWS SAA Certified", sublabel: "949 / 1000" },
  { year: "Mar 2026", label: "AWS DEA Certified", sublabel: "777 / 1000" },
  { year: "Apr 2026", label: "Triple Award", sublabel: "Laurel & Scroll · COE · MGEN" },
  { year: "May 2026", label: "Graduating", sublabel: "MS Information Systems" },
];
