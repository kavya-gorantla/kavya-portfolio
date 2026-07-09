export const personalInfo = {
  name: "GORANTLA KAVYA SREE",
  headline: "Data Analyst | Python Developer | AI & Machine Learning Engineer",
  tagline: "Transforming data into actionable insights and building intelligent solutions using Python, Machine Learning, Artificial Intelligence, SQL, and Data Analytics.",
  aboutMe: "Recent Computer Science Engineering graduate with hands-on experience in Data Analytics, Machine Learning, Artificial Intelligence, and Python Development. Skilled in extracting insights from complex datasets, developing predictive models, building analytical dashboards, and solving real-world business challenges through data-driven approaches. Passionate about leveraging AI and analytics to create impactful and scalable solutions.",
  email: "kavyasreegorantla@gmail.com", 
  linkedin: "https://www.linkedin.com/in/gorantla-kavya-sree",
  github: "https://github.com/kavya-gorantla",
  githubUsername: "kavya-gorantla",
  location: "Hyderabad",
};

export const skillsData = {
  categories: [
    {
      id: "programming",
      name: "Programming Languages",
      skills: ["Python", "SQL"]
    },
    {
      id: "analytics",
      name: "Data Analytics",
      skills: [
        "Data Cleaning", 
        "Data Wrangling", 
        "Exploratory Data Analysis (EDA)", 
        "Statistical Analysis", 
        "Statistics",
        "Data Visualization", 
        "Business Analytics"
      ]
    },
    {
      id: "ml",
      name: "Machine Learning",
      skills: [
        "Supervised Learning", 
        "Unsupervised Learning", 
        "Feature Engineering", 
        "Model Evaluation", 
        "Data Preprocessing"
      ]
    },
    {
      id: "ai",
      name: "Artificial Intelligence",
      skills: [
        "Deep Learning", 
        "Neural Networks", 
        "Natural Language Processing (NLP)", 
        "Generative AI", 
        "Prompt Engineering"
      ]
    },
    {
      id: "libraries",
      name: "Python Libraries",
      skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-Learn", "TensorFlow"]
    },
    {
      id: "bi_tools",
      name: "BI & Visualization Tools",
      skills: ["Power BI", "Excel"]
    },
    {
      id: "databases",
      name: "Databases",
      skills: ["MySQL"]
    },
    {
      id: "platforms",
      name: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"]
    },
    {
      id: "cloud",
      name: "Cloud Technologies",
      skills: ["AWS Fundamentals", "Google Cloud Fundamentals"]
    }
  ],
  // Core skills with score percentages for visual metrics/charts
  coreMetrics: [
    { name: "Python", value: 92, color: "#38BDF8" },
    { name: "SQL", value: 88, color: "#34D399" },
    { name: "Machine Learning", value: 85, color: "#818CF8" },
    { name: "Artificial Intelligence", value: 80, color: "#A78BFA" },
    { name: "Data Analytics", value: 90, color: "#F472B6" },
    { name: "Power BI", value: 86, color: "#F59E0B" },
    { name: "Data Visualization", value: 89, color: "#2DD4BF" },
    { name: "Deep Learning", value: 78, color: "#EC4899" }
  ]
};

export const projectsData = [
  {
    id: 1,
    title: "Secure and Scalable Blockchain-Enabled Federated Learning Framework for Detection of Fraudulent Activities in Cryptocurrency Transactions",
    category: "ai_ml",
    categoryLabel: "AI / ML & Blockchain",
    technologies: ["Python", "Machine Learning", "Federated Learning", "Blockchain", "Deep Learning"],
    description: "Designed and implemented a secure federated learning framework integrated with blockchain technology to detect fraudulent cryptocurrency transactions while preserving data privacy and ensuring scalability.",
    highlights: [
      "Privacy-preserving fraud detection using decentralization concepts",
      "Decentralized blockchain integration for immutable auditing",
      "Federated model training on distributed local client datasets",
      "Enhanced security protocols to block poisoning attacks and scale seamlessly"
    ],
    overview: "This project addresses critical security and privacy challenges in cryptocurrency fraud detection. Traditional centralized detection methods suffer from single points of failure and raise privacy concerns regarding transactional data. By combining Federated Learning (FL) and Blockchain, we trained detection models collaboratively across decentralized nodes without exposing raw data. Blockchain serves as a consensus ledger to verify local updates, preventing poisoning attacks and ensuring framework scalability and trust.",
    githubLink: "https://github.com/kavya-gorantla/blockchain-federated-learning-fraud",
    liveLink: null
  },
  {
    id: 2,
    title: "Online Vehicle Parking Reservation System",
    category: "python_db",
    categoryLabel: "Python & Databases",
    technologies: ["Python", "SQL", "Database Management"],
    description: "Developed a parking reservation platform that enables users to check slot availability, reserve parking spaces, and manage bookings efficiently.",
    highlights: [
      "Real-time parking slot availability tracker",
      "Reservation tracking and automated slot allocation",
      "Database-driven architecture with transaction safety",
      "Improved user convenience and operations control"
    ],
    overview: "The Online Vehicle Parking Reservation System is a software platform designed to optimize parking space management. Built using a Python backend and MySQL database, it allows users to locate vacant slots within parking zones, reserve slots for specific time periods, and process virtual tickets. The database schema guarantees no double-booking conflicts and tracks real-time check-ins and check-outs, dramatically reducing parking search congestion.",
    githubLink: "https://github.com/kavya-gorantla/online-parking-reservation",
    liveLink: null
  },
  {
    id: 3,
    title: "E-Commerce Data Analysis using SQL & Power BI",
    category: "analytics",
    categoryLabel: "Data Analytics & BI",
    technologies: ["SQL", "Power BI", "Data Analytics"],
    description: "Analyzed e-commerce sales data to uncover business insights, customer purchasing patterns, and sales trends using SQL and Power BI dashboards.",
    highlights: [
      "Interactive Power BI dashboard dashboards",
      "Sales performance analysis and trend forecasting",
      "Customer behavior and cohort analysis",
      "KPI tracking and automated metric reports"
    ],
    overview: "This project involved cleaning, wrangling, and analyzing multi-million row e-commerce sales records. SQL queries were written to extract key indicators like Monthly Recurring Revenue (MRR), Customer Lifetime Value (CLV), average order values, and region-wise performance. These datasets were connected to Power BI to construct dynamic, interactive dashboards featuring drill-downs, filtering, and customer segmentation matrices, providing stakeholders with clear, actionable growth insights.",
    githubLink: "https://github.com/kavya-gorantla/ecommerce-sql-powerbi",
    liveLink: null
  },
  {
    id: 4,
    title: "AI Resume Screening System",
    category: "ai_ml",
    categoryLabel: "AI & Machine Learning",
    technologies: ["Python", "Streamlit", "NLP", "Machine Learning"],
    description: "Developed an AI-powered resume screening application that automates candidate evaluation by analyzing resumes against job descriptions.",
    highlights: [
      "Built an interactive web interface using Streamlit",
      "Implemented NLP techniques for text extraction and matching",
      "Automated resume ranking based on job requirements",
      "Deployed application to Streamlit Community Cloud"
    ],
    overview: "The AI Resume Screening System streamlines the recruitment process by leveraging Natural Language Processing and Machine Learning. Built with Python and deployed via Streamlit, the system allows users to upload resumes and input job descriptions. It then parses the text, extracts key skills and qualifications, and calculates a match score to automatically rank candidates. This dramatically reduces manual screening time and improves hiring efficiency.",
    githubLink: "https://github.com/kavya-gorantla/AI-Resume-Screening-System",
    liveLink: "https://ai-resume-screening-system-cgespng7ahfkohexqraeay.streamlit.app/"
  }
];

export const experienceData = [
  {
    id: 1,
    role: "Google Cloud Skills Boost – Cloud Computing Virtual Internship",
    company: "Google Cloud (Virtual)",
    duration: "Apr 2025 – Jun 2025",
    responsibilities: [
      "Gained hands-on experience with Google Cloud Platform (GCP) consoles, CLI, and services.",
      "Learned cloud infrastructure setup, deployment concepts, and network architectures.",
      "Worked with core cloud storage systems, virtual machine instances, and serverless computing workflows."
    ]
  },
  {
    id: 2,
    role: "AI-ML Virtual Internship",
    company: "Google for Developers & EduSkills (Virtual)",
    duration: "Jul 2024 – Sep 2024",
    responsibilities: [
      "Developed end-to-end machine learning pipelines and predictive models.",
      "Performed detailed data preprocessing, handling missing values, feature engineering, and outliers.",
      "Conducted extensive model evaluation and tuning using metrics like accuracy, F1-score, and ROC-AUC.",
      "Learned and applied AI-based problem-solving techniques for regression and classification tasks."
    ]
  },
  {
    id: 3,
    role: "AWS Academy – Data Engineering Virtual Internship",
    company: "Amazon Web Services (Virtual)",
    duration: "Apr 2024 – Jun 2024",
    responsibilities: [
      "Learned cloud-based data engineering architectures and pipeline standards.",
      "Worked with AWS services (S3, Athena, Glue, Redshift) to design extraction and loading systems.",
      "Gained hands-on experience in cloud data processing workflows and batch analytical pipelines."
    ]
  }
];

export const certificationsData = [
  {
    id: 1,
    title: "AI-ML Virtual Internship",
    issuer: "Google for Developers & EduSkills",
    icon: "ai"
  },
  {
    id: 2,
    title: "AWS Academy Data Engineering Virtual Internship",
    issuer: "AWS Academy",
    icon: "cloud"
  },
  {
    id: 3,
    title: "Google Cloud Computing Virtual Internship",
    issuer: "EduSkills / Google Cloud",
    icon: "cloud"
  },
  {
    id: 4,
    title: "Data Analysis & Decision Making - III",
    issuer: "NPTEL",
    icon: "chart"
  },
  {
    id: 5,
    title: "Data Analysis with R",
    issuer: "edX",
    icon: "code"
  },
  {
    id: 6,
    title: "IBM Certification",
    issuer: "IBM",
    icon: "brain"
  },
  {
    id: 7,
    title: "Smart Coder Certificate",
    issuer: "Smart Interviews",
    icon: "code"
  },
  {
    id: 8,
    title: "Google Android Developer",
    issuer: "Google for Developers",
    icon: "code"
  }
];

export const achievementsData = [
  {
    id: 1,
    title: "Competitive Hackathons",
    description: "Actively participated and demonstrated coding skills in Codemacha 3.0 and Code Quest 2.0 hackathons, solving algorithmic challenges."
  },
  {
    id: 2,
    title: "AI & Machine Learning Projects",
    description: "Designed privacy-preserving systems combining Federated Learning and Blockchain, and engineered deep learning neural networks for specialized fraud detection."
  },
  {
    id: 3,
    title: "Data Analytics Projects",
    description: "Built advanced SQL pipelines and dynamic Power BI dashbaords to clean and extract key revenue KPIs from e-commerce records, achieving deep customer segments analysis."
  },
  {
    id: 4,
    title: "Cloud Computing Learning Achievements",
    description: "Completed comprehensive cloud curricula on both Google Cloud and AWS Academy, gaining practical labs credentials for scalable cloud storage and analytics architectures."
  },
  {
    id: 5,
    title: "Problem Solving & Continuous Learning",
    description: "Active coder on platform registries solving real-world challenges, utilizing git workflows, and staying at the forefront of generative AI engineering advancements."
  }
];
