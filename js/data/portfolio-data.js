/**
 * AI/ML Engineer Portfolio - Data Configuration
 * Configured for Rahul B - AI/ML & MLOps Engineer
 * GitHub: https://github.com/Rahulhimself
 * LinkedIn: https://linkedin.com/in/rahulbanasode
 * HackerRank: https://www.hackerrank.com/profile/rahulbkumar118
 * LeetCode: https://leetcode.com/u/rahulbkumar118
 */

const PORTFOLIO_DATA = {
  // Personal & Header Information
  personal: {
    name: "Rahul B",
    initials: "RB",
    title: "AI/ML Engineer | Data Scientist | MLOps",
    taglines: [
      "Building Agentic AI & Autonomous SQL Systems (AgenticSQL)",
      "Generative AI & LLM Systems (LangChain & Google Gemini)",
      "Full MLOps Stack: Docker, Kubernetes, MLflow, DVC & CI/CD",
      "Cloud ML & Production Serving on AWS SageMaker, EC2 & Azure ML",
      "End-to-End Deep Learning & Computer Vision (TensorFlow & Keras)"
    ],
    status: {
      available: true,
      text: "Open to AI/ML Engineer & MLOps roles"
    },
    location: "Bengaluru 560100, India",
    phone: "+91 9353975256",
    email: "rahulbkumar117@gmail.com",
    github: "https://github.com/Rahulhimself",
    linkedin: "https://linkedin.com/in/rahulbanasode",
    hackerrank: "https://www.hackerrank.com/profile/rahulbkumar118",
    leetcode: "https://leetcode.com/u/rahulbkumar118",
    twitter: "https://x.com/rahulhimself_",
    resumeUrl: "#contact",
    shortBio: "AI/ML Engineer specializing in Agentic AI systems, Generative AI, and enterprise MLOps pipelines. Bridges the gap between complex machine learning research and automated, containerized cloud production environments on AWS and Azure.",
    avatar: "assets/images/rahul-profile.jpg"
  },

  // Key Highlights / Quick Stats for Hero
  stats: [
    { label: "Production & Open Source Repos", value: "14" },
    { label: "Verified HackerRank Credentials", value: "3" },
    { label: "Model Accuracy Boost", value: "+15%" },
    { label: "Data Pipeline Latency Cut", value: "40%" }
  ],

  // Verified HackerRank Certificates (Featured Side-by-Side as Primary Credentials)
  hackerRankCertificates: [
    {
      id: "hr-software-engineer",
      title: "Software Engineer Certificate",
      issuer: "HackerRank",
      credentialUrl: "https://www.hackerrank.com/profile/rahulbkumar118",
      issueDate: "Verified",
      icon: "code-2",
      badgeColor: "emerald",
      skills: ["Advanced Problem Solving", "System Design Basics", "Data Structures & Algorithms"],
      description: "Comprehensive assessment covering core software engineering principles, algorithm optimization, and clean code architecture."
    },
    {
      id: "hr-sql-advanced",
      title: "SQL (Advanced) Certificate",
      issuer: "HackerRank",
      credentialUrl: "https://www.hackerrank.com/profile/rahulbkumar118",
      issueDate: "Verified",
      icon: "database",
      badgeColor: "amber",
      skills: ["Complex Joins & Subqueries", "Window Functions", "Query Optimization", "T-SQL Performance"],
      description: "Demonstrated advanced mastery in architecting complex relational queries, recursive CTEs, indexing, and high-performance SQL operations."
    },
    {
      id: "hr-python",
      title: "Python (Basic & Intermediate)",
      issuer: "HackerRank",
      credentialUrl: "https://www.hackerrank.com/profile/rahulbkumar118",
      issueDate: "Verified",
      icon: "terminal",
      badgeColor: "cyan",
      skills: ["OOP Design", "Functional Python", "Data Processing", "Iterators & Decorators"],
      description: "Validated deep fluency in Python programming, object-oriented systems, and scalable algorithmic logic."
    }
  ],

  // LeetCode Profile Details (Minimal & Short)
  codingProfile: {
    platform: "LeetCode",
    username: "rahulbkumar118",
    profileUrl: "https://leetcode.com/u/rahulbkumar118",
    sqlSolved: 84,
    totalSolved: 87,
    recentBadge: "50 Days Badge 2026",
    summary: "84 MS SQL Server problems solved • 50 Days Badge 2026"
  },

  // About Section Narrative & Story
  about: {
    heading: "From Deep ML Foundations to Autonomous Agentic AI & Cloud Production",
    story: {
      whatIKnow: "My journey started with a fascination for the core mathematical principles behind intelligent systems during my B.Tech in Electronics & Communication (Minor in Machine Learning) at PES University and executive postgraduate training at IIT Roorkee iHUB. Along the way, I mastered everything from statistical modeling and convolutional neural networks to enterprise SQL architecture, full-stack microservices (FastAPI, Flask, React), and cloud infrastructure (AWS SageMaker, EC2, Azure ML).",
      whatImWorkingOn: "Today, I focus on turning experimental AI into hardened, production-ready software. I engineer autonomous Agentic AI systems like **AgenticSQL**—where LangChain ReAct agents powered by Google Gemini 2.5 Flash autonomously interpret database schemas, generate optimized T-SQL, enforce strict safety guardrails, and visualize query data in real time. In parallel, I build modular MLOps pipelines with DVC, MLflow, Docker, Kubernetes, and automated Jenkins/GitHub Actions CI/CD to ensure 100% data reproducibility and zero-downtime serving.",
      myInterests: "I am passionate about the next frontier of AI engineering: autonomous multi-agent reasoning, self-correcting query systems, LLM safety guardrails, and scalable edge/cloud inference. I thrive at the intersection of machine learning research and systems engineering—building software that is not just theoretically smart, but reliable, resilient, and enterprise-ready."
    },
    // Core Engineering Pillars (Featuring Gen AI & Agentic AI at the front)
    corePillars: [
      {
        icon: "bot",
        category: "Agentic AI",
        title: "Agentic AI & Autonomous Systems",
        desc: "Architecting autonomous multi-turn ReAct agents with LangChain and Google Gemini 2.5 Flash. Specialized in natural language to SQL engines (AgenticSQL), schema introspection, dynamic execution loops, and destructive-query safety guardrails with audit logging."
      },
      {
        icon: "sparkles",
        category: "Generative AI",
        title: "Generative AI & LLM Microservices",
        desc: "Building high-performance asynchronous FastAPI & WebSocket backends that integrate cutting-edge LLMs for context-aware reasoning, multi-turn memory retention, automated chart generation, and structured data synthesis."
      },
      {
        icon: "git-branch",
        category: "MLOps & CI/CD",
        title: "Production MLOps & Automated Pipelines",
        desc: "Bridging the research-to-production gap with strict data version control (DVC backed by AWS S3), centralized experiment tracking (MLflow), multi-stage Docker containers, and automated CI/CD via Jenkins, CircleCI & GitHub Actions."
      },
      {
        icon: "cloud",
        category: "Cloud Serving",
        title: "Cloud Orchestration & SageMaker",
        desc: "Deploying high-availability, low-latency inference endpoints on AWS (SageMaker AI, EC2, ECR, Lambda) and Azure ML, managed with Kubernetes cluster orchestration and Grafana telemetry monitoring."
      },
      {
        icon: "eye",
        category: "Computer Vision",
        title: "Deep Learning & Computer Vision",
        desc: "Designing and fine-tuning sequential Convolutional Neural Networks (CNNs) in TensorFlow/Keras for radiograph abnormality classification and real-time visual recognition tasks."
      },
      {
        icon: "database",
        category: "Data & Forecasting",
        title: "Data Engineering & Demand Forecasting",
        desc: "Constructing relational data pipelines with MS SQL Server, PyODBC, and Pandas, paired with time-series demand forecasting engines using ARIMA and Prophet."
      }
    ]
  },

  // Technical Skills Matrix (Curated, Short & Minimal)
  skills: [
    {
      category: "Agentic & Generative AI",
      icon: "bot",
      badge: "Flagship",
      summary: "Autonomous agents, natural language database reasoning, and LLM microservices.",
      items: [
        { name: "LangChain (ReAct)", highlight: true },
        { name: "Google Gemini 2.5 Flash", highlight: true },
        { name: "AgenticSQL (NL-to-SQL)", highlight: true },
        { name: "SQL Safety Guardrails", highlight: true },
        { name: "Audit Logging", highlight: false },
        { name: "Multi-Turn Memory", highlight: false },
        { name: "RAG & Vector Search", highlight: false }
      ]
    },
    {
      category: "Production MLOps & CI/CD",
      icon: "git-branch",
      badge: "Core Stack",
      summary: "End-to-end reproducibility, automated build pipelines, and container orchestration.",
      items: [
        { name: "Docker", highlight: true },
        { name: "Kubernetes (K8s)", highlight: true },
        { name: "MLflow Registry", highlight: true },
        { name: "DVC (S3 Remote)", highlight: true },
        { name: "GitHub Actions", highlight: false },
        { name: "Jenkins & CircleCI", highlight: false },
        { name: "Grafana Monitoring", highlight: false }
      ]
    },
    {
      category: "Cloud & Microservices",
      icon: "cloud",
      badge: "Cloud-Native",
      summary: "High-throughput model serving, real-time endpoints, and asynchronous APIs.",
      items: [
        { name: "AWS SageMaker AI", highlight: true },
        { name: "AWS S3 / EC2 / ECR", highlight: true },
        { name: "FastAPI & WebSockets", highlight: true },
        { name: "Flask Services", highlight: false },
        { name: "AWS Lambda", highlight: false },
        { name: "Azure ML", highlight: false },
        { name: "Streamlit UI", highlight: false }
      ]
    },
    {
      category: "Machine Learning & Deep Learning",
      icon: "cpu",
      badge: "Modeling",
      summary: "Statistical learning, convolutional neural networks, and scalable algorithms.",
      items: [
        { name: "Python", highlight: true },
        { name: "TensorFlow & Keras (CNNs)", highlight: true },
        { name: "Scikit-Learn", highlight: true },
        { name: "XGBoost & LightGBM", highlight: false },
        { name: "EDA & Feature Engineering", highlight: false },
        { name: "C++", highlight: false }
      ]
    },
    {
      category: "Data Engineering & Databases",
      icon: "database",
      badge: "Enterprise",
      summary: "High-performance relational querying, ORM architectures, and data pipelines.",
      items: [
        { name: "MS SQL Server (T-SQL)", highlight: true },
        { name: "Pandas & NumPy", highlight: true },
        { name: "SQLAlchemy & PyODBC", highlight: true },
        { name: "Apache Spark", highlight: false },
        { name: "Schema Introspection", highlight: false },
        { name: "Data Cleaning & ETL", highlight: false }
      ]
    },
    {
      category: "BI Analytics & Time Series",
      icon: "bar-chart-3",
      badge: "Insights",
      summary: "Interactive telemetry dashboards, demand forecasting, and vector search.",
      items: [
        { name: "Power BI & DAX", highlight: true },
        { name: "ARIMA Forecasting", highlight: true },
        { name: "Prophet Demand Models", highlight: false },
        { name: "Cosine Similarity", highlight: false },
        { name: "Matplotlib & Plotly", highlight: false },
        { name: "Seaborn", highlight: false }
      ]
    }
  ],

  // Featured AI & ML Projects from Resume (7 Projects Total)
  projects: [
    {
      id: "agentic-sql",
      title: "AgenticSQL",
      subtitle: "Autonomous Conversational AI for MS SQL Server with LangChain & Google Gemini",
      category: "genai",
      categoryName: "GenAI & Agents",
      featured: true,
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      description: "A conversational AI application that lets you chat with your Microsoft SQL Server database using natural language. Built with LangChain, Google Gemini 2.5 Flash, and FastAPI. Ask questions in plain English → AgenticSQL inspects the database schema, autonomously writes optimized T-SQL queries, executes them securely, and explains the results.",
      details: "Acts as a bridge between normal human questions and complex database queries. Features a LangChain ReAct agent, multi-turn conversation memory, strict SQL safety guardrails (blocks DROP, DELETE, ALTER, INSERT, UPDATE, EXEC, TRUNCATE with an audit log), auto chart generation (bar, line, pie), and CSV/JSON export.",
      architecture: [
        "Autonomous ReAct SQL Agent: Inspects database schema, handles multi-turn conversation context, and generates precise T-SQL via Google Gemini 2.5 Flash.",
        "Local MS SQL Server Integration: Connects directly via PyODBC and SQLAlchemy with environment-based credential validation.",
        "SQL Safety Guardrails: Blocks destructive write/DDL operations and writes every attempt to logs/query_audit.log.",
        "FastAPI REST API & WebSocket: Exposes /chat, /schema, /history endpoints with auto chart generation (Matplotlib) and data export."
      ],
      metrics: [
        { label: "LLM Backbone", value: "Gemini 2.5 Flash" },
        { label: "Agent Engine", value: "LangChain ReAct" },
        { label: "Safety", value: "Audit Guardrails" }
      ],
      tags: ["Python", "LangChain", "Google Gemini", "FastAPI", "SQLAlchemy", "PyODBC", "MS SQL Server", "Rich", "Prompt Toolkit", "Matplotlib", "Pytest"],
      githubUrl: "https://github.com/Rahulhimself/AgenticSQL",
      liveDemoUrl: null,
      paperUrl: null
    },
    {
      id: "chest-disease-classification",
      title: "End-to-End Chest Disease Classification",
      subtitle: "Enterprise Deep Learning & MLOps Pipeline with DVC, MLflow, Jenkins & AWS",
      category: "mlops",
      categoryName: "MLOps & Cloud",
      featured: true,
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      description: "An enterprise-grade deep learning pipeline designed to classify chest radiographic abnormalities. Demonstrates how to bridge the gap between deep learning model training and cloud production environments using a practical MLOps automation stack.",
      details: "Features data versioning via DVC with an AWS S3 remote storage backend, centralized experiment tracking with MLflow, Jenkins CI/CD automation triggered on code push, Docker containerization, and automated deployment to an AWS EC2 node via AWS Elastic Container Registry (ECR).",
      architecture: [
        "DVC & Remote S3: Decouples large medical radiograph images from Git; tracks image patches/weights via cryptographic hashes with raw data in AWS S3.",
        "MLflow Experiment Registry: Logs hyperparameters, loss coefficients, training curves, and compiled model artifacts (.pkl/.h5).",
        "Jenkins CI/CD Automation: GitHub webhook triggers automated testing, builds production Docker images, and pushes to AWS ECR.",
        "AWS EC2 & ECR Serving: Containerized Flask web service pulled from ECR onto an EC2 virtual machine for live web inference."
      ],
      metrics: [
        { label: "Reproducibility", value: "100% DVC" },
        { label: "CI/CD Pipeline", value: "Jenkins & Docker" },
        { label: "Cloud Serving", value: "AWS EC2 / ECR" }
      ],
      tags: ["Python", "TensorFlow", "Keras", "DVC", "MLflow", "Docker", "Jenkins", "CircleCI", "Kubernetes", "Grafana", "AWS S3", "AWS ECR", "AWS EC2"],
      githubUrl: "https://github.com/Rahulhimself/Chest_Disease_Classification",
      liveDemoUrl: null,
      paperUrl: null
    },
    {
      id: "cats-vs-dogs-cnn",
      title: "Cats vs. Dogs Image Classifier with CNN",
      subtitle: "Sequential CNN Architecture with Automated GitHub Actions CI/CD to AWS EC2",
      category: "vision",
      categoryName: "Computer Vision",
      featured: true,
      image: "assets/images/cats-and-dogs.jpg",
      description: "End-to-end implementation of Cat and Dog classification — developing the model locally and deploying the project as a live web application on AWS. Features modular coding in Python with a step-by-step pipeline execution, frontend built with HTML5, CSS3, Bootstrap, and JavaScript, Flask backend integration, and Docker containerization.",
      details: "Constructed a sequential CNN from scratch with multiple Conv2D (32, 64, 128, 128 filters), MaxPooling2D, Flatten, and Dense (512 units ReLU + Sigmoid output) layers compiled with binary crossentropy and RMSprop optimizer. Deployed via AWS CI/CD using self-hosted GitHub Actions runners on EC2.",
      architecture: [
        "Custom CNN Architecture: Sequential 4-block Conv2D and MaxPooling2D layers with data augmentation to prevent overfitting.",
        "Automated CI/CD Workflow: GitHub Actions workflow builds Docker images upon code push, pushes to AWS ECR, and triggers EC2 deployment.",
        "Self-Hosted EC2 Runner: Deployed containerized Flask application pulling images directly from AWS ECR on an Ubuntu EC2 host."
      ],
      metrics: [
        { label: "Architecture", value: "Sequential CNN" },
        { label: "CI/CD Pipeline", value: "GitHub Actions" },
        { label: "Serving", value: "Flask + Docker" }
      ],
      tags: ["Python", "TensorFlow", "Keras", "Flask", "Docker", "GitHub Actions", "AWS EC2", "AWS ECR", "Bootstrap", "JavaScript"],
      githubUrl: "https://github.com/Rahulhimself/CNNClassification",
      liveDemoUrl: null,
      paperUrl: null
    },
    {
      id: "student-performance-sagemaker",
      title: "Student Performance Prediction using AWS SageMaker",
      subtitle: "Cloud-Native Predictive ML Pipeline with S3 Data Lakes & Persistent Live Endpoints",
      category: "mlops",
      categoryName: "MLOps & Cloud",
      featured: true,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      description: "Cloud-native predictive modeling project executed completely within the Amazon Web Services ecosystem. Handled the entire model lifecycle — from raw data ingestion to feature engineering, training, and evaluation — completely within SageMaker.",
      details: "Configured persistent live model endpoints to handle incoming inference requests backed by structured Amazon S3 data buckets, executing the entire machine learning lifecycle natively inside AWS SageMaker notebooks.",
      architecture: [
        "Native SageMaker Pipeline: Structured Jupyter-based ML training and evaluation workflows using the AWS SageMaker SDK.",
        "Amazon S3 Data Buckets: Cloud storage for raw data ingestion, feature validation splits, and serialized model artifacts.",
        "Persistent Real-Time Endpoints: Configured live inference endpoints on AWS for low-latency predictive scoring."
      ],
      metrics: [
        { label: "Platform", value: "AWS SageMaker AI" },
        { label: "Storage", value: "AWS S3" },
        { label: "Serving", value: "Live Model Endpoint" }
      ],
      tags: ["AWS SageMaker", "Jupyter Notebooks", "AWS S3", "Python", "Scikit-Learn", "Boto3", "Cloud Endpoints"],
      githubUrl: "https://github.com/Rahulhimself/Student-Performance-Prediction-Using-AWS-SageMaker",
      liveDemoUrl: null,
      paperUrl: null
    },
    {
      id: "movie-recommendation-system",
      title: "Movie Recommendation System",
      subtitle: "Content-Based Vector Similarity Engine with Streamlit & Live TMDB API",
      category: "data",
      categoryName: "Data & Analytics",
      featured: true,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
      description: "A personalized movie discovery application that calculates vector similarity across Kaggle movie datasets. Powered by Cosine Similarity algorithms to analyze film metadata, genres, keywords, cast, and crew to provide instant recommendations.",
      details: "Features an interactive Streamlit web application that computes pairwise Cosine Similarity matrices between movie vectors, dynamically fetching high-resolution movie posters and runtime metadata on-the-fly via TMDB REST API.",
      architecture: [
        "Cosine Similarity Algorithm: NLP vector transformation and pairwise cosine similarity computation on vectorized film metadata.",
        "Dynamic TMDB API Integration: Real-time poster retrieval and metadata synchronization via TMDB REST endpoints.",
        "Interactive Streamlit Web UI: Deployed live on Streamlit Cloud for fast, responsive movie discovery."
      ],
      metrics: [
        { label: "Algorithm", value: "Cosine Similarity" },
        { label: "Interface", value: "Streamlit UI" },
        { label: "Live Demo", value: "Streamlit Cloud" }
      ],
      tags: ["Python", "Streamlit", "Scikit-Learn", "Cosine Similarity", "Pandas", "TMDB API", "NLP"],
      githubUrl: "https://github.com/Rahulhimself/End-to-End-Movie-Recommendation-System-using-Machine-Learning",
      liveDemoUrl: "https://rb-movie-recommendation-system-using-machine-learning.streamlit.app/",
      paperUrl: null
    },
    {
      id: "mobile-device-analytics",
      title: "Mobile Device Usage & User Behavior Analytics",
      subtitle: "Power BI & Python Cohort Analytics on OS Resource Consumption and Screen Time",
      category: "data",
      categoryName: "Data & Analytics",
      featured: false,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      description: "A comprehensive Power BI business intelligence dashboard providing detailed comparative analysis of user behavior across mobile operating systems (Android vs. iOS), demographics, and usage patterns.",
      details: "Uncovered key insights including: Android accounts for 78.34% of total data usage; power users (80–100 apps) drive maximum consumption; peak screen time occurs in 20s/30s and 50s age cohorts; Android sample showed 75% male skew with peak screen time in 50-55 age range, while iOS users exhibited balanced gender distribution.",
      architecture: [
        "Cross-Platform OS Comparison: Evaluated daily data usage (MB/day) and battery drain across top device models (iPhone 12, Xiaomi Mi 11).",
        "Demographic & Cohort Slicers: Segmented user behavior by age groups, gender, and screen-on time using DAX measures.",
        "Interactive Visual Analytics: Dynamic slicers, correlation matrices, and usage heatmaps in Power BI."
      ],
      metrics: [
        { label: "OS Insight", value: "78.3% Android Data" },
        { label: "Tool", value: "Power BI & DAX" },
        { label: "Data Prep", value: "Python & Pandas" }
      ],
      tags: ["Power BI", "Data Modeling", "Cohort Analysis", "DAX", "Python", "Pandas", "Data Visualization"],
      githubUrl: "https://github.com/Rahulhimself/Mobile-Device-Usage-and-User-Behavior",
      liveDemoUrl: null,
      paperUrl: null
    }
  ],

  // Work Experience
  experience: [
    {
      role: "Data Scientist Intern",
      company: "Intellipaat Software Solutions Pvt. Ltd.",
      location: "Bengaluru, India",
      period: "May 2025 – May 2026",
      description: "Core member of the engineering team building, training, containerizing, and deploying production-grade Machine Learning models and automated data pipelines.",
      highlights: [
        "End-to-End ML Development: Built, trained, and rigorously evaluated Machine Learning models using TensorFlow and scikit-learn, tracking all experiments and metrics with MLflow, DVC, and GitHub Actions.",
        "Production Deployment: Containerized the model serving logic using Docker, orchestration using Kubernetes, and a high-performance FastAPI endpoint for deployment to cloud environments (AWS/Vertex AI, Azure ML). This demonstrably improved model accuracy by 15% and reduced data processing time by 40% through pipeline optimization.",
        "Full-Stack Backend Integration: Integrated the model API with the application backend, ensuring secure data handling and efficient communication with core MS SQL Server databases.",
        "Data Visualization: Built interactive, data-driven visualizations using libraries like Matplotlib and Plotly, and Power BI during data analysis, using Streamlit for lightweight app prototypes.",
        "Data Engineering & Version Control: Applied comprehensive data preparation and feature engineering using Pandas and NumPy, maintaining strict code and version control with Git/GitHub."
      ]
    }
  ],

  // Academic Education
  education: [
    {
      degree: "B.Tech in Electronics & Communication",
      specialization: "Minor in Machine Learning",
      institution: "PES University, Bengaluru",
      period: "Graduated: Aug 2024",
      location: "Bengaluru, India",
      notes: "Core studies in Electronics and communication Engineering minors in Machine Learning, Neural Networks, Computer Vision, Signal Processing, and Embedded Systems."
    },
    {
      degree: "Executive Post-Graduate Certification in AI and Data Science",
      specialization: "Advanced Machine Learning & MLOps",
      institution: "IIT Roorkee – iHUB Divyasampark",
      period: "Completed: May 2025",
      location: "Online / IIT Roorkee",
      notes: "Executive specialization in Deep Learning, MLOps, Big Data Pipelines, and Production AI Architectures."
    }
  ],

  // Industry Certifications & Qualifications with direct verification links
  certifications: [
    {
      title: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      date: "Certified",
      icon: "cloud",
      badgeColor: "cyan",
      link: "https://learn.microsoft.com/en-us/users/rahulbansode-2144/credentials/3bc02b5f2cdb3dba",
      skills: ["Azure Cloud Concepts", "Azure Architecture", "Cloud Security & Governance"]
    },
    {
      title: "Executive PG Certification in Data Science & AI",
      issuer: "IIT Roorkee – iHUB Divyasampark",
      date: "Certified",
      icon: "award",
      badgeColor: "purple",
      link: "https://tih.iitr.ac.in/certificate/intellipaat/IPTIH25070467.png",
      skills: ["Machine Learning", "Deep Learning", "Data Science", "MLOps Pipelines"]
    },
    {
      title: "Software Engineer Certificate (SQL Advanced & Python)",
      issuer: "HackerRank",
      date: "Certified",
      icon: "check-circle-2",
      badgeColor: "emerald",
      link: "https://www.hackerrank.com/certificates/993393a49504",
      skills: ["Advanced SQL Queries", "Python Algorithms", "Data Structures", "Problem Solving"]
    },
    {
      title: "Microsoft Azure AI Essentials Professional Certificate",
      issuer: "Microsoft & LinkedIn",
      date: "Certified",
      icon: "sparkles",
      badgeColor: "amber",
      link: "https://www.linkedin.com/learning/paths/microsoft-azure-ai-essentials-professional-certificate-by-microsoft-and-linkedin",
      skills: ["Azure AI Services", "Cognitive Services", "Responsible AI", "Generative AI Basics"]
    }
  ],

  // Interactive AI Assistant Knowledge Base (Refined with High Precision Triggers)
  aiAssistant: {
    welcomeMessage: "Hello! I am Rahul B's Batcomputer AI Assistant. You can ask me about AgenticSQL, HackerRank certificates, Chest Disease Classification, SageMaker ML pipelines, or my engineering background!",
    suggestedQueries: [
      "Tell me about AgenticSQL",
      "What are your HackerRank certificates?",
      "Explain the Chest Disease Classification pipeline",
      "How did you use AWS SageMaker?",
      "Tell me your engineering story"
    ],
    qaPairs: [
      // 1. Specific HackerRank Question (ONLY HackerRank certs)
      {
        triggers: ["hackerrank", "hacker rank", "hackerrank cert", "hackerrank certificate", "hackerrank certificates"],
        priority: 100,
        response: "🏆 **Rahul's Verified HackerRank Certificates**:\n1. 💻 **Software Engineer Certificate**: [Verify on HackerRank](https://www.hackerrank.com/profile/rahulbkumar118)\n2. 🗄️ **SQL (Advanced) Certificate**: [Verify on HackerRank](https://www.hackerrank.com/profile/rahulbkumar118)\n3. 🐍 **Python Certificate**: [Verify on HackerRank](https://www.hackerrank.com/profile/rahulbkumar118)\n\nView all certificates directly on Rahul's profile: [hackerrank.com/profile/rahulbkumar118](https://www.hackerrank.com/profile/rahulbkumar118)"
      },
      // 2. Specific AgenticSQL Question
      {
        triggers: ["agenticsql", "agentic sql", "agentic", "gemini 2.5", "sql agent", "chat with sql", "chat with database"],
        priority: 90,
        response: "🌟 **AgenticSQL** is Rahul's flagship conversational Agentic AI system for MS SQL Server:\n- **LangChain ReAct Agent** powered by Google Gemini 2.5 Flash for autonomous reasoning & multi-turn conversations.\n- **Safety Guardrails**: Automatically blocks destructive queries (DROP, DELETE, ALTER, INSERT, UPDATE, EXEC, TRUNCATE) with audit logging (`logs/query_audit.log`).\n- **FastAPI & WebSockets**: Exposes `/chat`, `/schema`, `/history` with automated chart generation (Matplotlib) and data export.\n- **GitHub**: [Rahulhimself/AgenticSQL](https://github.com/Rahulhimself/AgenticSQL)"
      },
      // 3. General All Certifications Question
      {
        triggers: ["all certificates", "certifications", "all credentials", "credentials", "azure fundamentals", "iit roorkee cert", "azure ai essentials"],
        priority: 80,
        response: "🏆 **Rahul's Industry Credentials & Certifications**:\n1. 💻 **HackerRank Software Engineer Certificate**: [Verify on HackerRank](https://www.hackerrank.com/certificates/993393a49504)\n2. 🗄️ **HackerRank SQL (Advanced) Certificate**: [Verify on HackerRank](https://www.hackerrank.com/profile/rahulbkumar118)\n3. 🐍 **HackerRank Python Certificate**: [Verify on HackerRank](https://www.hackerrank.com/profile/rahulbkumar118)\n4. ☁️ **Microsoft Certified: Azure Fundamentals**: [Verify on Microsoft Learn](https://learn.microsoft.com/en-us/users/rahulbansode-2144/credentials/3bc02b5f2cdb3dba)\n5. 🏛️ **Executive PG in Data Science & AI (IIT Roorkee iHUB)**: [Verify IIT Roorkee Credential](https://tih.iitr.ac.in/certificate/intellipaat/IPTIH25070467.png)\n6. ✨ **Microsoft Azure AI Essentials**: [Verify on LinkedIn](https://www.linkedin.com/learning/paths/microsoft-azure-ai-essentials-professional-certificate-by-microsoft-and-linkedin)"
      },
      // 4. Story / Journey Question
      {
        triggers: ["story", "about", "who are you", "background", "interests", "journey", "what you know", "what are you working on"],
        priority: 75,
        response: "📖 **Rahul's Engineering Story**:\n- **What I Know**: Electronics & Communication background (PES University, Minor in ML) and IIT Roorkee iHUB executive AI specialization. Deep foundation in machine learning, deep neural networks, enterprise SQL, and full-stack backends.\n- **What I'm Working On**: Building autonomous Agentic AI systems (AgenticSQL with ReAct loops & guardrails), modular MLOps pipelines (DVC + AWS S3 + MLflow), and containerized microservices on AWS/Azure ML.\n- **My Core Interests**: Autonomous multi-agent reasoning, safe LLM-to-database execution, automated CI/CD pipelines, and high-throughput real-time AI serving."
      },
      // 5. Chest Disease Classification
      {
        triggers: ["chest disease", "chest", "dvc", "jenkins", "mlflow", "disease"],
        priority: 70,
        response: "🏥 **End-to-End Chest Disease Classification (MLOps)**:\n- **Automated CI/CD**: Jenkins + Docker pipeline automating data ingestion and model training.\n- **100% Reproducibility**: Decoupled large medical datasets with DVC backed by AWS S3 & MLflow tracking.\n- **Cloud Deployment**: Containerized inference engine deployed to AWS EC2 via AWS ECR.\n- **Observability**: Model telemetry with Grafana and cluster orchestration with Kubernetes.\n- **GitHub**: [Rahulhimself/Chest_Disease_Classification](https://github.com/Rahulhimself/Chest_Disease_Classification)"
      },
      // 6. SageMaker
      {
        triggers: ["sagemaker", "student", "student performance", "aws"],
        priority: 70,
        response: "☁️ **Student Performance Prediction on AWS SageMaker**:\n- Developed end-to-end in AWS SageMaker with S3 data lakes.\n- Automated hyperparameter tuning and model registry workflows.\n- Deployed production real-time prediction endpoints on AWS.\n- **GitHub**: [Rahulhimself/Student-Performance-Prediction-Using-AWS-SageMaker](https://github.com/Rahulhimself/Student-Performance-Prediction-Using-AWS-SageMaker)"
      },
      // 7. CNN Classifier
      {
        triggers: ["cat", "dog", "cnn", "classification", "vision", "cats vs dogs"],
        priority: 70,
        response: "🐾 **Cats vs. Dogs Image Classifier with CNN**:\n- Custom 4-block Conv2D and MaxPooling2D sequential neural network built with TensorFlow/Keras.\n- Served via a containerized Flask web application.\n- Continuous automated deployment to AWS EC2 via GitHub Actions self-hosted runners and AWS ECR.\n- **GitHub**: [Rahulhimself/CNNClassification](https://github.com/Rahulhimself/CNNClassification)"
      },
      // 8. Movie Recommender
      {
        triggers: ["movie", "recommendation", "recommender", "tmdb", "similarity", "cosine similarity"],
        priority: 70,
        response: "🎬 **End-to-End Movie Recommendation System**:\n- Content-based filtering engine using Cosine Similarity on film metadata.\n- Streamlit frontend integrated with TMDB API for live poster and metadata rendering.\n- **Live Demo**: [Streamlit App](https://rb-movie-recommendation-system-using-machine-learning.streamlit.app/)\n- **GitHub**: [Rahulhimself/End-to-End-Movie-Recommendation-System-using-Machine-Learning](https://github.com/Rahulhimself/End-to-End-Movie-Recommendation-System-using-Machine-Learning)"
      },
      // 9. Mobile Analytics
      {
        triggers: ["mobile", "power bi", "dashboard", "user behavior", "analytics"],
        priority: 70,
        response: "📊 **Mobile Device Usage & User Behavior Analytics**:\n- Comprehensive Power BI & Python analytics comparing Android vs. iOS resource consumption.\n- Discovered Android accounts for 78.34% of total data usage, with power users (80-100 apps) driving consumption.\n- Segmented user demographics, screen-on time, and battery drain across device models.\n- **GitHub**: [Rahulhimself/Mobile-Device-Usage-and-User-Behavior](https://github.com/Rahulhimself/Mobile-Device-Usage-and-User-Behavior)"
      },
      // 10. Skills
      {
        triggers: ["skills", "tech stack", "languages", "tools", "frameworks", "docker", "mlops", "what tech"],
        priority: 60,
        response: "Rahul's technical stack covers 6 core domains:\n- **Agentic AI & GenAI**: LangChain (ReAct agents), Google Gemini 2.5 API, AgenticSQL, SQL Safety Guardrails, SQLAlchemy, PyODBC\n- **MLOps & Cloud**: Docker, Kubernetes, MLflow, DVC, GitHub Actions, Jenkins, CircleCI, Grafana, AWS (SageMaker, S3, EC2, ECR, Lambda), Azure ML\n- **Languages & ML**: Python, C++, TensorFlow, Keras, Scikit-Learn, XGBoost, LightGBM, EDA, Feature Engineering\n- **Data & BI**: MS SQL Server, Pandas, NumPy, Power BI, Matplotlib, Plotly, Seaborn, Apache Spark\n- **Web & Backend**: FastAPI, Flask, Streamlit, Django, HTML5/CSS3/JS, Tailwind CSS, Bootstrap\n- **Time Series & Stats**: ARIMA, Prophet, Cosine Similarity"
      },
      // 11. Experience
      {
        triggers: ["intellipaat", "internship", "experience", "work", "job", "company"],
        priority: 60,
        response: "At **Intellipaat Software Solutions Pvt. Ltd.** (Bengaluru) as a Data Scientist Intern (May 2025 – May 2026):\n- Built & evaluated ML models using TensorFlow & scikit-learn with MLflow/DVC tracking.\n- Containerized model serving using Docker, Kubernetes, and FastAPI endpoints on AWS & Azure ML.\n- **Demonstrably improved model accuracy by 15% and cut data processing time by 40%**.\n- Integrated model APIs with MS SQL Server databases and built Streamlit prototypes & Power BI dashboards."
      },
      // 12. Education
      {
        triggers: ["education", "college", "university", "pes", "iit roorkee", "degree", "qualification"],
        priority: 60,
        response: "Rahul's Academic Background:\n1. 🎓 **PES University, Bengaluru**: B.Tech in Electronics & Communication with a **Minor in Machine Learning** (Graduated: Aug 2024).\n2. 🏛️ **IIT Roorkee (iHUB Divyasampark)**: **Executive Post-Graduate Certification in AI and Data Science** (Completed: May 2025)."
      },
      // 13. Contact
      {
        triggers: ["contact", "email", "phone", "hire", "collaborate", "reach", "message", "linkedin", "github", "twitter", "x", "how to contact"],
        priority: 60,
        response: "You can reach Rahul B directly:\n- 🐙 **GitHub**: [github.com/Rahulhimself](https://github.com/Rahulhimself)\n- 💼 **LinkedIn**: [linkedin.com/in/rahulbanasode](https://linkedin.com/in/rahulbanasode)\n- 💻 **HackerRank**: [hackerrank.com/profile/rahulbkumar118](https://www.hackerrank.com/profile/rahulbkumar118)\n- 🐦 **X (Twitter)**: [x.com/rahulhimself_](https://x.com/rahulhimself_)\n- 📧 **Email**: rahulbkumar117@gmail.com\n- 📱 **Phone**: +91 9353975256\n- 📍 **Location**: Bengaluru 560100, India"
      }
    ],
    defaultResponse: "That's a great question! Rahul B specializes in Agentic AI (AgenticSQL), Generative AI, production ML pipelines (AWS SageMaker, Chest Disease Classification, CNNs), MLOps (Docker, K8s, DVC, MLflow, CI/CD), and Cloud deployment. Ask about 'AgenticSQL', 'HackerRank certificates', 'Chest Disease', 'SageMaker', 'story', 'skills', 'experience', or 'contact'!"
  }
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
