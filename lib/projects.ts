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
  },
];
