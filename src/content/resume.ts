// Canonical resume data — max 3 bullets per role, 100% parity with resume.tex & public/resume.pdf
export const roles = [
  {
    "title": "Lead Senior Software Engineer",
    "org": "PwC",
    "url": "https://www.pwc.com",
    "period": "Sep 2024 to Present",
    "location": "Los Angeles, CA",
    "blurb": "Developing AI, ML, search, and payment systems on the Capital One and Discover AIML Platform.",
    "bullets": [
      {
        "lead": "Discover Global Payments Network Fraud ML Models",
        "text": "Real-time AI card fraud detection for merchants and cardholders. Built Go/Kafka feature services for PyTorch Transformer and graph models, with Kubeflow Pipelines, ArgoCD delivery, and on-call runbooks."
      },
      {
        "lead": "Capital One Databolt",
        "text": "Vaultless card tokenization so AI, analytics, and payments avoid raw card data. Engineered tokenization, auth, and partner gRPC/REST APIs in Go and TypeScript, deployed via Helm on AWS EKS and Azure AKS."
      },
      {
        "lead": "Capital One Eno, CapitalOne.com & Discover.com Search",
        "text": "AI customer-support assistant and site search. Developed Go hybrid vector/BM25 search APIs and indexing for LLMs, AI agents, and sub-second typeahead, adding OpenTelemetry tracing and offline RAG evals."
      }
    ]
  },
  {
    "title": "Software Engineering Manager, Infrastructure",
    "org": "Cubic Transportation Systems",
    "url": "https://www.cubic.com",
    "period": "Oct 2021 to Apr 2024",
    "location": "San Diego, CA",
    "blurb": "Managed and mentored 18 engineers in the U.S., India, and Germany, running cross-agency transit platforms.",
    "bullets": [
      {
        "lead": "WMATA, San Diego MTS & PATCO",
        "text": "Mobile fare apps and 24/7 payment operations for millions of riders. Owned observability, monitoring, incident response, and on-call workflows with Prometheus, Grafana, and PagerDuty."
      },
      {
        "lead": "NYC MTA OMNY, SFMTA & LA Metro TAP",
        "text": "Contactless card and Apple Pay fares. Delivered NYC MTA rollout, led LA Metro microservices and networking, and operated PostgreSQL, Redis, and KEDA autoscaling on AWS EKS and Azure AKS."
      },
      {
        "lead": "BART, Boston MBTA & NextBus Umo IQ",
        "text": "Fare and rider-info platforms under PCI-DSS and SOC 1/2 controls. Standardized Istio mTLS, OAuth 2.0, CrowdStrike, and Nessus, owning Terraform and GitHub Actions for Python, Java, and Node.js services."
      }
    ]
  },
  {
    "title": "Lead Senior Software Engineer",
    "org": "Cubic Transportation Systems",
    "url": "https://www.cubic.com",
    "period": "May 2017 to Oct 2021",
    "location": "San Diego, CA & Washington, DC",
    "blurb": "Established cross-team Terraform, Kubernetes, and CI/CD standards as the first cloud platform engineer.",
    "bullets": [
      {
        "lead": "NextBus & Urban Insights",
        "text": "Live bus-arrival predictions and transit ridership-demand forecasting. Built real-time data pipelines and ML services on AWS ECS, Lambda, and SageMaker with PySpark, TensorFlow, and Node.js."
      },
      {
        "lead": "Chicago Metra",
        "text": "Rail ticketing, fare payments, and a rider-support chatbot for card lookups by phone, SMS, and email. Developed backend and chatbot services with AWS Lambda, Twilio, and Azure Cognitive Services."
      },
      {
        "lead": "Cubic Transit Fare Platform",
        "text": "Agency fare systems under PCI-DSS, SOC 2, ISO 27001, and SOX controls. Led migration of 20 legacy on-prem Java services onto Kubernetes with Helm, Vault, Terraform, and Azure CI/CD."
      }
    ]
  },
  {
    "title": "Senior Software Engineer",
    "org": "EPAM Systems",
    "url": "https://www.epam.com",
    "period": "May 2015 to Apr 2017",
    "location": "Washington, DC",
    "blurb": "Built production enterprise and federal systems in finance, defense, and retail as a consulting engineer.",
    "bullets": [
      {
        "lead": "Fannie Mae Collateral Underwriter",
        "text": "Residential mortgage appraisal and collateral-risk review app used by lenders. Implemented Python REST microservices and Angular web workflows."
      },
      {
        "lead": "Lockheed Martin Intranet",
        "text": "Enterprise search engine for internal documents. Engineered Node.js and Python indexing and search services on Docker and Kubernetes."
      },
      {
        "lead": "Poison Control & Canadian Tire",
        "text": "National Capital Poison Center apps and Canadian Tire online retail. Built iOS and Android Cordova apps, developed AWS retail features, and led zero-downtime PostgreSQL migrations."
      }
    ]
  }
];

export const education = [
  {
    "school": "The University of Texas at Tyler",
    "url": "https://www.uttyler.edu",
    "detail": "Master of Science, Industrial Engineering · 2015"
  },
  {
    "school": "The Pennsylvania State University",
    "url": "https://www.psu.edu",
    "detail": "Bachelor of Science, Linguistics · 2011"
  },
  {
    "school": "The Pennsylvania State University",
    "url": "https://www.psu.edu",
    "detail": "Bachelor of Arts, Journalism · 2011"
  }
];

// Row-major order matches the 2-column PDF grid (AI & ML top-left, Cloud & Platform top-right)
export const skills = [
  {
    "group": "AI & Machine Learning",
    "items": "PyTorch, LLMs, AI agents, RAG, vector search, Transformers, TensorFlow, PySpark, Kubeflow, SageMaker"
  },
  {
    "group": "Cloud & Platform",
    "items": "Kubernetes, Docker, AWS EKS, Azure AKS, GCP, Linux, Terraform, Helm, ArgoCD, GitHub Actions, CI/CD"
  },
  {
    "group": "Architecture & Reliability",
    "items": "Distributed systems, system design, REST, gRPC, OpenTelemetry, Prometheus, Grafana, Datadog"
  },
  {
    "group": "Languages & Data",
    "items": "Go, Python, TypeScript, Rust, Java, SQL, Bash, PostgreSQL, Redis, Kafka, S3, DynamoDB, ETL"
  },
  {
    "group": "Payments, Finance & Compliance",
    "items": "Tokenization, fraud scoring, EMV, Apple Pay, PCI-DSS, SOC 1/2, ISO 27001, SOX"
  },
  {
    "group": "Security",
    "items": "Zero-trust, Istio mTLS, OAuth 2.0, JWT, Vault, TLS, CrowdStrike, Nessus, VPC networking"
  }
];
