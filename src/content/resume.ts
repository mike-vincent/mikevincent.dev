// Canonical resume data — max 3 bullets per role, 100% parity with resume.tex & public/resume.pdf
export const roles = [
  {
    "title": "Lead Software Engineer",
    "org": "PwC",
    "url": "https://www.pwc.com",
    "period": "Sep 2024 to Present",
    "location": "Los Angeles, CA",
    "blurb": "Engineer on the AIML Platform for Capital One and Discover Global Payments Network.",
    "bullets": [
      {
        "lead": "Discover Global Payments Network Fraud ML Models",
        "text": "Real-time credit card fraud and prohibited-transaction detection for merchants and cardholders. PyTorch sequence, Transformer, and graph models on Kafka feature pipelines, Kubeflow Pipelines, and Argo CI/CD."
      },
      {
        "lead": "Capital One Databolt",
        "text": "Vaultless card-number tokenization APIs in Go and TypeScript over gRPC and REST. AI, analytics, and payment systems run on tokens without raw card data."
      },
      {
        "lead": "Capital One Eno, CapitalOne.com & Discover.com Search",
        "text": "Eno customer-support assistant using LLMs, AI agents, and NLU models, plus CapitalOne.com and Discover.com site search. Hybrid vector and keyword search with sub-second typeahead, OpenTelemetry, and offline RAG evals."
      }
    ]
  },
  {
    "title": "Software Engineering Manager, Infrastructure",
    "org": "Cubic Transportation Systems",
    "url": "https://www.cubic.com",
    "period": "Oct 2021 to Apr 2024",
    "location": "San Diego, CA",
    "blurb": "Manager for 18 engineers in the U.S., India, and Germany running cloud transit payment platforms.",
    "bullets": [
      {
        "lead": "WMATA, San Diego MTS & PATCO",
        "text": "Fare-payment mobile apps and 24/7 payment uptime for millions of bus and rail riders. Monitoring and on-call with Prometheus, Grafana, and PagerDuty."
      },
      {
        "lead": "NYC MTA OMNY, SFMTA & LA Metro TAP",
        "text": "Tap-to-ride contactless credit card and Apple Pay subway and bus fare systems. Docker and Kubernetes on AWS and Azure with PostgreSQL, Redis, and KEDA autoscaling."
      },
      {
        "lead": "BART, Boston MBTA & NextBus Umo IQ",
        "text": "Transit fare-collection and rider-info platforms protected by zero-trust Istio mTLS, OAuth 2.0, CrowdStrike, and Nessus. PCI-DSS and SOC 1/2 Terraform and GitHub Actions pipelines for Python, Java, and Node.js."
      }
    ]
  },
  {
    "title": "Lead Senior Software Engineer",
    "org": "Cubic Transportation Systems",
    "url": "https://www.cubic.com",
    "period": "May 2017 to Oct 2021",
    "location": "San Diego, CA & Washington, DC",
    "blurb": "First platform engineer on Cubic's cloud transit fare and rider-services platform.",
    "bullets": [
      {
        "lead": "NextBus & Urban Insights",
        "text": "Live bus-arrival predictions showing riders when the next bus is coming, plus transit ridership-demand forecasting. AWS ECS, Lambda, and SageMaker with PySpark, TensorFlow, and Node.js."
      },
      {
        "lead": "Chicago Metra",
        "text": "Commuter-rail ticketing and fare-payment app for riders and conductors, plus a rider-support chatbot for fare-card lookups by phone, SMS, and email. AWS Lambda, Twilio, and Azure Cognitive Services."
      },
      {
        "lead": "Cubic Transit Fare Platform",
        "text": "Cloud fare-collection platform for transit riders and agencies, migrating 20 legacy Java fare services onto Kubernetes, Helm, Terraform, and Azure CI/CD under PCI-DSS, SOC 2, ISO 27001, and SOX controls."
      }
    ]
  },
  {
    "title": "Senior Software Engineer",
    "org": "EPAM Systems",
    "url": "https://www.epam.com",
    "period": "May 2015 to Apr 2017",
    "location": "Washington, DC",
    "blurb": "Enterprise and federal software consulting in finance, defense, and retail.",
    "bullets": [
      {
        "lead": "Fannie Mae Collateral Underwriter",
        "text": "Residential mortgage appraisal and collateral-risk review app used by lenders. Python REST microservices and an Angular web application."
      },
      {
        "lead": "Lockheed Martin Intranet",
        "text": "Internal enterprise search engine for finding company documents. Node.js and Python indexing and search services on Docker and Kubernetes."
      },
      {
        "lead": "Poison Control & Canadian Tire",
        "text": "iOS and Android poison-help mobile apps for the National Capital Poison Center built with Cordova. Canadian Tire online retail store on AWS."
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

export const skills = [
  {
    "group": "AI & Machine Learning",
    "items": "PyTorch, LLMs, AI agents, RAG, vector search, Transformers, TensorFlow, PySpark, Kubeflow, Hugging Face, SageMaker"
  },
  {
    "group": "Payments, Finance & Compliance",
    "items": "Tokenization, fraud scoring, EMV, Apple Pay, PCI-DSS, SOC 1/2, ISO 27001, SOX"
  },
  {
    "group": "Cloud & Platform",
    "items": "Kubernetes, Docker, AWS, Azure, Terraform, Helm, Argo, GitHub Actions, KEDA"
  },
  {
    "group": "Architecture & Reliability",
    "items": "Microservices, REST, gRPC, OpenTelemetry, Prometheus, Grafana, PagerDuty"
  },
  {
    "group": "Languages & Data",
    "items": "Python, Go, TypeScript, Rust, Java, Node.js, SQL, PostgreSQL, Redis, Kafka"
  },
  {
    "group": "Security",
    "items": "Zero-trust, Istio mTLS, OAuth 2.0, CrowdStrike, Nessus"
  }
];
