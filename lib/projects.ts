import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "greenbook",
    title: "GreenBook",
    description:
      "A layered .NET 8 API with PostgreSQL and JWT authentication demonstrating clean architecture and Dockerized deployment.",
    techStack: [".NET 8", "PostgreSQL", "Docker", "JWT", "Clean Architecture"],
    overview:
      "GreenBook is a backend-focused API project designed to demonstrate clean architectural separation, authentication design, and containerized deployment strategies.",
    architecture:
      "The system follows a layered architecture: Domain, Infrastructure, and API layers. Entity models are separated from DTO contracts, and dependency injection is used to maintain separation of concerns.",
    security:
      "JWT-based authentication with role validation and token expiration policies. Sensitive configuration is handled through environment variables.",
    deployment:
      "The application is containerized using Docker and deployed using a compose-based local orchestration strategy.",
    githubUrl: "https://github.com/JacobBananalDev/greenbook",
    architectureDiagram: "/diagrams/greenbook-architecture.svg",
    keyDecisions: [
      "Adopted layered architecture to enforce separation of concerns and long-term maintainability.",
      "Implemented stateless JWT authentication to support horizontal scaling.",
      "Containerized the application to standardize environments across development and deployment.",
    ],

    challenges: [
      "Balancing clean architectural boundaries while keeping the project lightweight.",
      "Designing authentication flows that remain secure without introducing unnecessary complexity.",
      "Structuring Docker configuration for reproducible local and cloud environments.",
    ],
  },
  {
    slug: "aegis-cpp",
    title: "Aegis-CPP",
    description:
      "A C++ microservice focused on JWT validation and secure RBAC enforcement, containerized for performance and security.",
    techStack: ["C++", "JWT", "RBAC", "Docker", "Security Architecture"],
    overview:
      "Aegis-CPP is a lightweight microservice designed to validate JWT tokens and enforce role-based access control in high-performance environments.",
    architecture:
      "The service is structured around modular validation components, separating token parsing, signature validation, and permission enforcement.",
    security:
      "Implements strict token validation rules and protects against malformed token injection and signature spoofing.",
    deployment:
      "Dockerized with minimal base images to reduce attack surface and optimize runtime performance.",
    githubUrl: "https://github.com/JacobBananalDev/aegis-cpp",
    architectureDiagram: "/diagrams/aegis-architecture.svg",
    keyDecisions: [
      "Separated cryptographic validation from RBAC enforcement to improve modularity.",
      "Designed the service as stateless to allow horizontal scaling in cloud environments.",
    ],

    challenges: [
      "Ensuring strict token validation while maintaining performance efficiency.",
      "Designing a clean modular validation pipeline without overengineering the system.",
    ],
  },
  {
    slug: "octagoniq",
    title: "OctagonIQ",
    description:
      "A production-grade FastAPI backend for MMA analytics featuring JWT authentication, role-based access control, Dockerized PostgreSQL, Pytest integration testing, and CI automation.",
    techStack: [
      "Python 3.12",
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL",
      "Docker",
      "Pytest",
      "JWT",
      "GitHub Actions",
    ],
    overview:
      "OctagonIQ is a backend-focused API engineered to model fighters, fights, and events while enforcing secure authentication and modular architecture. The project demonstrates production-grade backend patterns including dependency injection, database session management, automated testing, and containerized development.",
    architecture:
      "The system follows a modular layered design: API routes handle HTTP requests, service logic encapsulates domain behavior, SQLAlchemy ORM manages relational persistence, and PostgreSQL stores structured data. Dependency overrides are used in testing to isolate database sessions and ensure reproducibility.",
    security:
      "Implements OAuth2 password flow with JWT access tokens, bcrypt password hashing, and role-based access control. Admin-only endpoints are enforced via dependency-based authorization guards.",
    deployment:
      "Fully containerized using Docker and orchestrated via docker-compose. Includes automated backend testing through GitHub Actions CI. Designed for future AWS + Terraform infrastructure deployment.",
    githubUrl: "https://github.com/JacobBananalDev/octagoniq",
    architectureDiagram: "/diagrams/octagoniq-architecture.png",
    keyDecisions: [
      "Adopted modular architecture to separate routing, business logic, and persistence layers.",
      "Implemented stateless JWT authentication to enable horizontal scalability.",
      "Integrated Pytest with isolated test database sessions to ensure deterministic CI runs.",
      "Containerized both API and PostgreSQL to standardize development and deployment environments.",
    ],
    challenges: [
      "Designing a reliable test database setup with dependency overrides and session isolation.",
      "Implementing role-based authorization while maintaining clean separation of concerns.",
      "Structuring the project for long-term cloud scalability without premature overengineering.",
    ],
  },
  {
    slug: "crypto-tracker",
    title: "Crypto Tracker",
    description:
      "A full-stack cryptocurrency portfolio tracking platform featuring a FastAPI backend, Next.js dashboard, automated price ingestion workers, Dockerized services, and Terraform infrastructure.",

    techStack: [
      "Python 3.12",
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Docker",
      "Terraform",
      "GitHub Actions",
    ],

    overview:
      "Crypto Tracker is a full-stack application designed to track cryptocurrency portfolios, fetch live market data, and visualize historical price trends. The project demonstrates production-style backend architecture with background price ingestion, containerized services, and a modern frontend dashboard.",

    architecture:
      "The platform follows a backend-first architecture where FastAPI provides versioned REST endpoints, SQLAlchemy manages persistence with PostgreSQL, and a background worker periodically fetches market data from external APIs. A Next.js frontend consumes the API to display portfolio values and price charts. Services are containerized with Docker and infrastructure is defined using Terraform.",

    security:
      "Configuration is managed through environment variables and containerized services. Future enhancements include authentication, rate limiting, and API gateway integration.",

    deployment:
      "The system is containerized with Docker and orchestrated locally using Docker Compose. CI/CD pipelines build Docker images through GitHub Actions, while Terraform is used to define infrastructure for future AWS deployment.",

    githubUrl: "https://github.com/JacobBananalDev/crypto-tracker",

    architectureDiagram: "/diagrams/crypto-tracker-architecture.png",

    keyDecisions: [
      "Adopted a backend-first architecture to ensure API stability before building the frontend.",
      "Implemented a background worker to ingest market prices without blocking API requests.",
      "Containerized services using Docker to standardize development and deployment environments.",
      "Structured infrastructure using Terraform to support scalable cloud deployments.",
    ],

    challenges: [
      "Handling external API rate limits when fetching cryptocurrency price data.",
      "Designing a background worker system that updates prices without impacting API performance.",
      "Structuring the project to support both local Docker development and future cloud infrastructure.",
    ],
  },
  {
    slug: "resume-match",
    title: "ResumeMatch",
    description:
      "A backend-first Go API that analyzes resumes against job descriptions using skill extraction, normalization, and semantic matching, with Dockerized deployment and CI/CD automation.",

    techStack: [
      "Go",
      "Chi Router",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "OpenAI (architecture ready)",
      "REST API",
    ],

    overview:
      "ResumeMatch is a backend service designed to evaluate resumes against job descriptions and return a compatibility score, matched skills, missing skills, and improvement recommendations. The project demonstrates backend system design, skill extraction pipelines, semantic expansion, containerization, and CI/CD automation.",

    architecture:
      "The service follows a layered architecture: HTTP handlers process incoming requests through a Chi router, service logic orchestrates analysis workflows, and an analyzer engine performs skill extraction, normalization, semantic expansion, and scoring. The architecture isolates business logic from transport layers to maintain modularity and testability.",

    security:
      "Environment variables are used for configuration management and optional AI provider credentials. Middleware enforces rate limiting and structured request logging to improve observability and protect the API from excessive requests.",

    deployment:
      "The API is containerized using Docker with a multi-stage build for minimal runtime images. Docker Compose provides local orchestration, and GitHub Actions CI/CD automatically builds, tests, and publishes Docker images to GitHub Container Registry.",

    githubUrl: "https://github.com/JacobBananalDev/resume-match",

    architectureDiagram: "/diagrams/resume-match-architecture.svg",

    keyDecisions: [
      "Designed a layered architecture separating HTTP handlers, service logic, and analysis engines to improve maintainability.",
      "Implemented skill normalization and synonym mapping to improve resume-job matching accuracy.",
      "Added semantic skill expansion to capture related technologies beyond simple keyword matching.",
      "Containerized the service using multi-stage Docker builds to produce lightweight runtime images.",
      "Automated builds and container publishing using GitHub Actions CI/CD pipelines.",
    ],

    challenges: [
      "Designing a skill extraction pipeline that balances deterministic keyword matching with extensibility for future AI integration.",
      "Structuring the analyzer to support synonym normalization and semantic expansion without overcomplicating the system.",
      "Integrating containerized development workflows while maintaining fast local iteration.",
    ],
  },
];
