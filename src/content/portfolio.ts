export interface PortfolioItem {
  name: string;
  url: string;
  description?: string;
  icon?: string;
}

// Company icons are saved in public/favicons, so the page makes no requests to Google.
// To add one: curl -L -o public/favicons/<host>.png "https://www.google.com/s2/favicons?domain=<host>&sz=64"
export const favicon = (url: string): string =>
  `/favicons/${new URL(url).hostname.replace('www.', '')}.png`;

// Client work: banking and payments first, then transit infrastructure, then federal, enterprise, and mobile apps.
export const portfolio: PortfolioItem[] = [
  { name: "Discover Global Payments Network Fraud ML Models", url: "https://www.discoverglobalnetwork.com", icon: favicon("https://www.discover.com"), description: "Real-time AI card fraud detection for merchants and cardholders. Built Go/Kafka feature services for PyTorch Transformer and graph models, with Kubeflow Pipelines, ArgoCD delivery, and on-call runbooks." },
  { name: "Capital One Databolt", url: "https://capitalonesoftware.com/databolt", description: "Vaultless card tokenization so AI, analytics, and payments avoid raw card data. Engineered tokenization, auth, and partner gRPC/REST APIs in Go and TypeScript, deployed via Helm on AWS EKS and Azure AKS." },
  { name: "Capital One Eno, CapitalOne.com & Discover.com Search", url: "https://www.capitalone.com", description: "AI customer-support assistant and site search. Developed Go hybrid vector/BM25 search APIs and indexing for LLMs, AI agents, and sub-second typeahead, adding OpenTelemetry tracing and offline RAG evals." },
  { name: "NYC MTA OMNY", url: "https://new.mta.info", description: "Contactless card and Apple Pay subway and bus fares. Delivered NYC MTA rollout on AWS EKS and Azure AKS." },
  { name: "LA Metro TAP", url: "https://www.metro.net", description: "Cloud transit fare microservices and networking. Operated PostgreSQL, Redis, and KEDA autoscaling on AWS EKS and Azure AKS." },
  { name: "DC Metro WMATA", url: "https://www.wmata.com", description: "Mobile fare apps and 24/7 payment operations for millions of riders, managed with 18 engineers in the U.S., India, and Germany." },
  { name: "BART", url: "https://www.bart.gov", description: "Fare platform under PCI-DSS and SOC 1/2 controls. Standardized Istio mTLS, OAuth 2.0, CrowdStrike, and Nessus." },
  { name: "Boston MBTA", url: "https://www.mbta.com", description: "Agency fare systems under PCI-DSS, SOC 2, ISO 27001, and SOX controls. Led migration of legacy on-prem Java services onto Kubernetes with Helm, Vault, Terraform, and GitHub Actions." },
  { name: "NextBus Umo IQ", url: "https://en.wikipedia.org/wiki/NextBus", icon: favicon("https://www.nextbus.com"), description: "Live bus-arrival predictions and transit ridership-demand forecasting. Built real-time data pipelines and ML services on AWS ECS, Lambda, and SageMaker with PySpark, TensorFlow, and Node.js." },
  { name: "SF Muni SFMTA", url: "https://www.sfmta.com", description: "Contactless EMV and Apple Pay transit fare services operated on AWS EKS and Azure AKS." },
  { name: "San Diego MTS", url: "https://www.sdmts.com", description: "Mobile fare apps and 24/7 payment operations. Owned observability, monitoring, incident response, and on-call workflows with Prometheus, Grafana, and PagerDuty." },
  { name: "PATCO", url: "https://www.ridepatco.org", description: "Regional commuter-rail fare payment operations and cloud observability." },
  { name: "Chicago Metra", url: "https://metra.com", icon: favicon("https://www.cubic.com"), description: "Rail ticketing, fare payments, and a rider-support chatbot for card lookups by phone, SMS, and email. Developed backend and chatbot services with AWS Lambda, Twilio, and Azure Cognitive Services." },
  { name: "Fannie Mae Collateral Underwriter", url: "https://singlefamily.fanniemae.com/applications-technology/collateral-underwriter", description: "Residential mortgage appraisal and collateral-risk review app used by lenders. Implemented Python REST microservices and Angular web workflows." },
  { name: "Freddie Mac", url: "https://www.freddiemac.com/", description: "Secondary mortgage market software and cloud engineering." },
  { name: "HUD Capital Needs Assessment eTool", url: "https://www.hud.gov/hud-partners/multifamily-cna", description: "Federal multifamily public housing inspection and capital needs assessment platform." },
  { name: "CM/ECF", url: "https://www.uscourts.gov/court-records/electronic-filing-cmecf", description: "U.S. federal courts electronic case management and filing system." },
  { name: "PACER", url: "https://pacer.uscourts.gov/", description: "Public Access to Court Electronic Records platform for U.S. federal courts." },
  { name: "Lockheed Martin Intranet", url: "https://www.lockheedmartin.com", description: "Enterprise search engine for internal documents. Engineered Node.js and Python indexing and search services on Docker and Kubernetes." },
  { name: "Canadian Tire", url: "https://www.canadiantire.ca", description: "Canadian Tire online retail store. Developed AWS retail features and led zero-downtime PostgreSQL migrations." },
  { name: "Poison Control", url: "https://www.poison.org", description: "National Capital Poison Center apps. Built iOS and Android poison-help mobile apps with Cordova." },
  { name: "U.S. Conference of Catholic Bishops", url: "https://www.usccb.org", description: "Mobile app for the U.S. Conference of Catholic Bishops." },
  { name: "NY Fashion Week", url: "https://nyfw.com", description: "New York Fashion Week mobile app." },
];

// Independent engineering systems, nonprofits, and writing.
export const projects: PortfolioItem[] = [
  { name: "radioindex.org", url: "https://www.radioindex.org/", description: "Rust historical radio archive and Cloudflare Workers edge search with speech ML and metadata extraction.", icon: "/assets/brands/radioindex-icon.svg" },
  { name: "The Archive of American Radio, Inc.", url: "https://archiveofamericanradio.org", description: "Nonprofit preserving historic American radio broadcasts.", icon: "/assets/brands/archive-icon.svg" },
  { name: "iopictures.com", url: "https://iopictures.com", description: "Film licensing, rights management, royalty ledger payments, and digital distribution platform.", icon: "/assets/brands/iopictures-io-icon-v2.png" },
  { name: "timerfantasy.com", url: "https://timerfantasy.com", description: "Native macOS productivity timer with cloud sync.", icon: "/assets/brands/timerfantasy-icon-108.webp" },
  { name: "Quark's Outlines", url: "https://dev.to/mike-vincent", description: "A beginner's guide to Python.", icon: "/assets/brands/quark-icon.svg" },
];
