export type Project = {
  id: string;
  name: string;
  category: string;
  color: "yellow" | "blue" | "accent";
  summary: string;
  stack: string;
  result: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  links: readonly { label: string; href: string }[];
};

export const profile = {
  name: "Sarvesh Raghavan",
  email: "sarveshraghavan2005@gmail.com",
  github: "https://github.com/sarveshraghavan",
  linkedin: "",
};

export const portrait = {
  src: "/images/sarvesh-seated.png",
  alt: "Sarvesh Raghavan sitting in a black office chair, playing with a yo-yo",
  width: 725,
  height: 954,
};

export const projects: readonly Project[] = [
  {
    id: "multimodal-claim-investigator",
    name: "Multimodal Claim Investigator",
    category: "Multimodal RAG",
    color: "blue",
    summary: "Full-stack AI app for video, image, audio, and document evidence analysis.",
    stack: "Gemini 2.5 Flash · Pinecone · ChromaDB · Multimodal RAG",
    result: "Cross-modal retrieval & reranking generating cited investigation reports.",
    description:
      "Full-stack AI application for video, image, audio, and document evidence analysis. Built cross-modal retrieval and semantic search with chunking, reranking, Pinecone, ChromaDB, and Gemini multimodal embeddings to generate cited investigation reports using Gemini 2.5 Flash.",
    image: {
      src: "/images/projects/multimodal-claim-investigator.jpg",
      alt: "Multimodal Claim Investigator dashboard showing video, OCR document, and Gemini 2.5 Flash investigation report",
      width: 1024,
      height: 576,
    },
    links: [{ label: "GitHub", href: "https://github.com/sarveshraghavan" }],
  },
  {
    id: "microsoft-vidlearn",
    name: "Microsoft VidLearn",
    category: "Azure & Applied AI",
    color: "yellow",
    summary: "Stateless AI video learning platform with summarisation, search, and quizzes.",
    stack: "Azure Cosmos DB · FastAPI · React · PostgreSQL · Docker · Grafana",
    result: "Deployed statelessly on Azure with Container Insights & Grafana monitoring.",
    description:
      "Stateless AI learning platform deployed on Azure (Cosmos DB) with LLM video summarisation, semantic search, and quiz generation. Built with FastAPI, React, PostgreSQL, and Docker, with Grafana and Azure Container Insights monitoring.",
    image: {
      src: "/images/projects/microsoft-vidlearn.jpg",
      alt: "Microsoft VidLearn AI video summarization and quiz generation platform on Azure",
      width: 1024,
      height: 576,
    },
    links: [{ label: "GitHub", href: "https://github.com/sarveshraghavan" }],
  },
  {
    id: "auth0-health-advocate",
    name: "Patient-First Health Advocate",
    category: "Agentic AI & Security",
    color: "accent",
    summary: "Privacy-first AI health agent with OAuth token vault and biometric step-up.",
    stack: "Auth0 Token Vault · Google Fit API · Gemini · SMS Alerts",
    result: "Summarises health trends & sends threshold alerts with zero raw data stored.",
    description:
      "Privacy-first AI agent leveraging Auth0 Token Vault for secure OAuth token management and biometric step-up authentication. Integrates Google Fit APIs, sends SMS alerts on threshold breaches, and summarises trends with Gemini without storing raw data.",
    image: {
      src: "/images/projects/health-advocate.jpg",
      alt: "Health Advocate AI dashboard showing Auth0 Token Vault, Google Fit metrics, and Gemini AI trend summary",
      width: 1024,
      height: 576,
    },
    links: [{ label: "GitHub", href: "https://github.com/sarveshraghavan" }],
  },
  {
    id: "phishguard-ai",
    name: "PhishGuard AI Analyser",
    category: "Chrome Extension",
    color: "yellow",
    summary: "Chrome Extension & API to detect Gmail phishing attempts in real time.",
    stack: "Chrome Extension · Flask · Gemini 2.0",
    result: "Generates structured Gemini 2.0 phishing risk reports inside Gmail.",
    description:
      "Chrome Extension and Flask API that detects Gmail phishing attempts and generates structured risk reports powered by Gemini 2.0.",
    image: {
      src: "/images/projects/phishguard-ai.jpg",
      alt: "PhishGuard AI Analyser Chrome extension inside Gmail showing Gemini 2.0 structured risk report",
      width: 1024,
      height: 576,
    },
    links: [{ label: "GitHub", href: "https://github.com/sarveshraghavan" }],
  },
  {
    id: "ai-classroom-monitoring",
    name: "AI Classroom Monitoring",
    category: "Computer Vision",
    color: "blue",
    summary: "Real-time classroom engagement & distraction analytics with REST backend.",
    stack: "MediaPipe · YOLO · DeepFace · SQL · MongoDB",
    result: "Temporal smoothing cut false positives with automated phone & distraction alerts.",
    description:
      "Real-time classroom analytics using MediaPipe, YOLO, and DeepFace with temporal smoothing to reduce false positives. Includes a REST API with SQL queries, MongoDB session metrics, and automated alerts for distraction and phone usage.",
    image: {
      src: "/images/projects/ai-classroom-monitoring.jpg",
      alt: "AI Classroom Monitoring System showing real-time pose and distraction detection with MongoDB telemetry",
      width: 1024,
      height: 576,
    },
    links: [{ label: "GitHub", href: "https://github.com/sarveshraghavan" }],
  },
  {
    id: "fraud-risk-detection",
    name: "Fraud Risk Detection (ML)",
    category: "Machine Learning",
    color: "accent",
    summary: "Hybrid ensemble fraud detection model trained with gradient descent.",
    stack: "Python · Epsilon Hybrid Ensemble · Gradient Descent",
    result: "94% accuracy across 3 years of PayPal transaction data.",
    description:
      "Fraud detection model built with the Epsilon method (hybrid ensemble architecture) and gradient descent, achieving 94% accuracy across 3 years of PayPal transaction data.",
    image: {
      src: "/images/projects/fraud-risk-detection.jpg",
      alt: "Fraud Risk Detection dashboard showing 94.2% accuracy, ROC curve, confusion matrix, and live transaction feed",
      width: 1024,
      height: 576,
    },
    links: [{ label: "GitHub", href: "https://github.com/sarveshraghavan" }],
  },
  {
    id: "rag-chatbot",
    name: "RAG Chatbot",
    category: "LLM & Vector Search",
    color: "blue",
    summary: "Retrieval-augmented chatbot for local semantic document Q&A.",
    stack: "TinyLlama-1.1B-Chat · e5-small-v2 · pgvector",
    result: "Fast semantic chunk retrieval backed by PostgreSQL pgvector.",
    description:
      "Retrieval-augmented generation chatbot built with TinyLlama-1.1B-Chat and e5-small-v2 embeddings backed by pgvector for fast semantic retrieval.",
    image: {
      src: "/images/projects/rag-chatbot.jpg",
      alt: "RAG Chatbot using TinyLlama-1.1B-Chat, e5-small-v2 embeddings, and pgvector semantic retrieval",
      width: 1024,
      height: 576,
    },
    links: [{ label: "GitHub", href: "https://github.com/sarveshraghavan" }],
  },
];

export const experience = [
  {
    period: "Mar 2026 – Aug 2026",
    title: "LLM Intern",
    place: "Prospient · Coimbatore",
    detail: "GRC AI apps, LangGraph & CrewAI agents, FastAPI, Docker, eval harness & red-teaming",
    skills: ["Python", "FastAPI", "RAG", "LangGraph"],
  },
  {
    period: "Jun 2025 – Jul 2025",
    title: "AI / ML Intern",
    place: "TRIOS · Chennai",
    detail: "Deep learning & ML analytics models, dataset annotation & evaluation",
    skills: ["Python", "PyTorch", "TensorFlow"],
  },
  {
    period: "Expected 2027",
    title: "B.E. Computer Science Engineering",
    place: "Rajalakshmi Engineering College · Chennai",
    detail: "OCI Generative AI, OCI AI Foundation & Python Data Engineering certified",
    skills: ["PostgreSQL", "Docker"],
  },
] as const;
