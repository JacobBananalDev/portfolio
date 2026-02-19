import Container from "@/components/layout/Container";
import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="py-32">
        <Container>
          <div className="max-w-4xl space-y-16">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
                Projects
              </h1>
              <p className="text-[#A3A3A3] max-w-2xl leading-relaxed">
                Selected systems and backend-focused projects demonstrating
                architectural design, security considerations, and deployment strategies.
              </p>
            </div>

            <div className="space-y-12">
              {projects.map((project) => (
                <div key={project.slug} className="space-y-4">
                  <h2 className="text-2xl font-semibold">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="text-[#A3A3A3] leading-relaxed">
                    {project.description}
                  </p>

                  <p className="text-sm text-[#6B7280]">
                    {project.techStack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
