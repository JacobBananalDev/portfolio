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
];
