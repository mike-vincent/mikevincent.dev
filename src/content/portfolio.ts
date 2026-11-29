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

// Flagship client systems: banking and payments first, then transit infrastructure and enterprise.
export const portfolio: PortfolioItem[] = [
  { name: "Discover Global Payments Network Fraud ML Models", url: "https://www.discoverglobalnetwork.com", icon: favicon("https://www.discover.com"), description: "Real-time credit card fraud and prohibited-transaction detection using PyTorch models on Kafka, Kubeflow Pipelines, and Argo CI/CD." },
  { name: "Capital One Databolt", url: "https://capitalonesoftware.com/databolt", description: "Vaultless card-number tokenization APIs in Go and TypeScript over gRPC and REST for AI, analytics, and payments." },
  { name: "Capital One Eno, CapitalOne.com & Discover.com Search", url: "https://www.capitalone.com", description: "Eno customer-support assistant using LLMs, AI agents, and NLU models, plus hybrid vector and keyword site search with sub-second typeahead, OpenTelemetry, and offline RAG evals." },
  { name: "NYC MTA OMNY", url: "https://new.mta.info", description: "Tap-to-ride contactless credit card and Apple Pay subway and bus fare services on Kubernetes." },
  { name: "SFMTA & LA Metro TAP", url: "https://www.metro.net", description: "Multi-cloud transit fare microservices on AWS and Azure with PostgreSQL, Redis, and KEDA autoscaling." },
  { name: "WMATA, BART & Boston MBTA", url: "https://www.wmata.com", description: "Fare-payment mobile apps and PCI-DSS transit payment platforms built with 18 engineers in the U.S., India, and Germany." },
  { name: "NextBus Umo IQ", url: "https://en.wikipedia.org/wiki/NextBus", icon: favicon("https://www.nextbus.com"), description: "Live bus-arrival predictions showing riders when the next bus is coming on AWS ECS, Lambda, TensorFlow, and PySpark." },
  { name: "Fannie Mae Collateral Underwriter", url: "https://singlefamily.fanniemae.com/applications-technology/collateral-underwriter", description: "Residential mortgage appraisal and collateral-risk review app built with Python REST APIs and Angular." },
  { name: "Lockheed Martin Intranet", url: "https://www.lockheedmartin.com", description: "Internal enterprise search engine for company documents built on Node.js and Python microservices on Kubernetes." },
];

// Independent engineering systems & ventures.
export const projects: PortfolioItem[] = [
  { name: "radioindex.org", url: "https://radioindex.org", description: "Rust radio archive with speech ML and hybrid search.", icon: "/assets/brands/radioindex-icon.svg" },
  { name: "iopictures.com", url: "https://iopictures.com", description: "Film licensing, rights management, and payment platform.", icon: "/assets/brands/iopictures-io-icon-v2.png" },
  { name: "timerfantasy.com", url: "https://timerfantasy.com", description: "Native macOS productivity timer with cloud sync.", icon: "/assets/brands/timerfantasy-icon-108.webp" },
];
