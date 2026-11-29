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
  { name: "Discover Global Payments Network Fraud ML Models", url: "https://www.discoverglobalnetwork.com", icon: favicon("https://www.discover.com"), description: "Real-time credit card fraud and prohibited-transaction detection using PyTorch models on Kafka, Kubeflow Pipelines, and Argo CI/CD." },
  { name: "Capital One Databolt", url: "https://capitalonesoftware.com/databolt", description: "Vaultless card-number tokenization APIs in Go and TypeScript over gRPC and REST for AI, analytics, and payments." },
  { name: "Capital One Eno, CapitalOne.com & Discover.com Search", url: "https://www.capitalone.com", description: "Eno customer-support assistant using LLMs, AI agents, and NLU models, plus hybrid vector and keyword site search with sub-second typeahead, OpenTelemetry, and offline RAG evals." },
  { name: "NYC MTA OMNY", url: "https://new.mta.info", description: "Tap-to-ride contactless credit card and Apple Pay subway and bus fare services on Docker and Kubernetes." },
  { name: "LA Metro TAP", url: "https://www.metro.net", description: "Cloud transit fare microservices on AWS and Azure with Docker, Kubernetes, PostgreSQL, Redis, and KEDA autoscaling." },
  { name: "DC Metro WMATA", url: "https://www.wmata.com", description: "Fare-payment mobile apps and 24/7 transit payment infrastructure built with 18 engineers in the U.S., India, and Germany." },
  { name: "BART", url: "https://www.bart.gov", description: "PCI-DSS and SOC 1/2 transit fare platform with zero-trust Istio mTLS and OAuth 2.0." },
  { name: "Boston MBTA", url: "https://www.mbta.com", description: "Transit fare systems moved from legacy Java services onto Kubernetes, Terraform, and GitHub Actions." },
  { name: "NextBus Umo IQ", url: "https://en.wikipedia.org/wiki/NextBus", icon: favicon("https://www.nextbus.com"), description: "Live bus-arrival predictions showing riders when the next bus is coming on AWS ECS, Lambda, SageMaker, TensorFlow, and PySpark." },
  { name: "SF Muni SFMTA", url: "https://www.sfmta.com", description: "Contactless EMV and Apple Pay transit fare services on AWS and Azure Kubernetes." },
  { name: "San Diego MTS", url: "https://www.sdmts.com", description: "Fare-payment mobile apps and rider payment uptime with Prometheus, Grafana, and PagerDuty." },
  { name: "PATCO", url: "https://www.ridepatco.org", description: "Regional commuter-rail fare payment systems and cloud operations." },
  { name: "Chicago Metra", url: "https://metra.com", icon: favicon("https://www.cubic.com"), description: "Commuter-rail ticketing and fare-payment app for riders and conductors, plus rider-support chatbot on AWS Lambda, Twilio, and Azure Cognitive Services." },
  { name: "Fannie Mae Collateral Underwriter", url: "https://singlefamily.fanniemae.com/applications-technology/collateral-underwriter", description: "Residential mortgage appraisal and collateral-risk review app used by lenders, built with Python REST APIs and Angular." },
  { name: "Freddie Mac", url: "https://www.freddiemac.com/", description: "Secondary mortgage market software and cloud engineering." },
  { name: "HUD Capital Needs Assessment eTool", url: "https://www.hud.gov/hud-partners/multifamily-cna", description: "Federal multifamily public housing inspection and capital needs assessment platform." },
  { name: "CM/ECF", url: "https://www.uscourts.gov/court-records/electronic-filing-cmecf", description: "U.S. federal courts electronic case management and filing system." },
  { name: "PACER", url: "https://pacer.uscourts.gov/", description: "Public Access to Court Electronic Records platform for U.S. federal courts." },
  { name: "Lockheed Martin Intranet", url: "https://www.lockheedmartin.com", description: "Internal enterprise search engine for company documents built on Node.js and Python microservices on Docker and Kubernetes." },
  { name: "Canadian Tire", url: "https://www.canadiantire.ca", description: "Canadian Tire online retail store and e-commerce platform on AWS." },
  { name: "Poison Control", url: "https://www.poison.org", description: "iOS and Android poison-help mobile apps for the National Capital Poison Center built with Cordova." },
  { name: "U.S. Conference of Catholic Bishops", url: "https://www.usccb.org", description: "Mobile app for the U.S. Conference of Catholic Bishops." },
  { name: "NY Fashion Week", url: "https://nyfw.com", description: "New York Fashion Week mobile app." },
];

// Independent engineering systems, nonprofits, and writing.
export const projects: PortfolioItem[] = [
  { name: "radioindex.org", url: "https://radioindex.org", description: "Rust radio archive with speech ML and hybrid search.", icon: "/assets/brands/radioindex-icon.svg" },
  { name: "The Archive of American Radio, Inc.", url: "https://archiveofamericanradio.org", description: "Nonprofit preserving historic American radio broadcasts.", icon: "/assets/brands/archive-icon.svg" },
  { name: "iopictures.com", url: "https://iopictures.com", description: "Film licensing, rights management, and payment platform.", icon: "/assets/brands/iopictures-io-icon-v2.png" },
  { name: "timerfantasy.com", url: "https://timerfantasy.com", description: "Native macOS productivity timer with cloud sync.", icon: "/assets/brands/timerfantasy-icon-108.webp" },
  { name: "Quark's Outlines", url: "https://dev.to/mike-vincent", description: "A beginner's guide to Python.", icon: "/assets/brands/quark-icon.svg" },
];
