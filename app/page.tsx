import Container from "@/components/layout/Container";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="py-32">
        <Container>
          <div className="space-y-8 max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05]">
              Building secure systems.
            </h1>

            <h2 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] text-[#6B7280]">
              Modernizing legacy software
            </h2>

            <p className="text-lg text-[#A3A3A3] max-w-xl pt-6">
              Software Engineer specializing in .NET, WPF modernization, and
              secure backend systems.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-28 border-t border-[#1E1E1E]">
        <Container>
          <div className="max-w-4xl space-y-10">
            <h3 className="text-sm uppercase tracking-widest text-[#6B7280]">
              What I Do
            </h3>

            <div className="space-y-6">
              <p className="text-xl leading-relaxed">
                I designed and build secure backend systems using .NET and
                modern architectural patterns.
              </p>

              <p className="text-xl leading-relaxed text-[#A3A3A3]">
                I specialize in modernizing legacy applications into scalable,
                maintainable WPF and web-based systems with clean seperation of
                concerns.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-28 border-t border-[#1E1E1E]">
        <Container>
          <div className="max-w-3xl space-y-12">
            <h3 className="text-sm uppercase tracking-widest text-[#6B7280]">
              Experience
            </h3>

            <div className="space-y-8">
              <div className="space-y-2">
                <p className="text-xl font-medium">Software Engineer · Tek84</p>
                <p className="text-[#6B7280]">
                  Modernizing legacy security-scanner software into scalable WPF
                  and .NET systems.
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xl font-medium">
                  Backend & Architecture Focus
                </p>
                <p className="text-[#6B7280]">
                  Designing JWT-based authentication systems, API architectures,
                  and deployment strategies.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-28 border-t border-[#1E1E1E]">
        <Container>
          <div className="max-w-4xl space-y-16">
            <h3 className="text-sm uppercase tracking-widest text-[#6B7280]">
              Featured Projects
            </h3>

            <div className="space-y-12">
              <div className="space-y-4">
                <h4 className="text-2xl font-semibold">
                  <Link
                    href="/projects/greenbook"
                    className="hover:text-white transition-colors"
                  >
                    GreenBook
                  </Link>
                </h4>

                <p className="text-[#A3A3A3] leading-relaxed">
                  A layered .NET 8 API with PostgreSQL and JWT authentication,
                  demonstrating clean architecture, Dockerized deployment, and
                  role-based access control.
                </p>

                <p className="text-sm text-[#6B7280]">
                  .NET 8 · PostgreSQL · Docker · JWT · Clean Architecture
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-2xl font-semibold">
                  <Link
                    href="/projects/aegis-cpp"
                    className="hover:text-white transition-colors"
                  >
                    Aegis-CPP
                  </Link>
                </h4>

                <p className="text-[#A3A3A3] leading-relaxed">
                  A C++ microservice focused on JWT validation and secure RBAC
                  enforcement, containerized and optimized for performance.
                </p>

                <p className="text-sm text-[#6B7280]">
                  C++ · JWT · RBAC · Docker · Security Architecture
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
