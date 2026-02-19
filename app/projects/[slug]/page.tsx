import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import { projects } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <section className="py-32">
        <Container>
          <div className="max-w-3xl space-y-20">
            {/* Header */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
                {project.title}
              </h1>

              <p className="text-lg text-[#A3A3A3] leading-relaxed">
                {project.description}
              </p>

              <p className="text-sm text-[#6B7280]">
                {project.techStack.join(" · ")}
              </p>

              {(project.githubUrl || project.liveUrl) && (
                <div className="flex gap-6 pt-4 text-sm">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A3A3A3] hover:text-white transition-colors"
                    >
                      View Source →
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A3A3A3] hover:text-white transition-colors"
                    >
                      Live Demo →
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Sections */}
            <div className="space-y-16">
              <div className="space-y-4">
                <h2 className="text-sm uppercase tracking-widest text-[#6B7280]">
                  Overview
                </h2>
                <p className="text-[#A3A3A3] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-sm uppercase tracking-widest text-[#6B7280]">
                  Architecture
                </h2>
                <p className="text-[#A3A3A3] leading-relaxed">
                  {project.architecture}
                </p>
              </div>

              {project.architectureDiagram && (
                <div className="space-y-4">
                  <h2 className="text-sm uppercase tracking-widest text-[#6B7280]">
                    Architecture Diagram
                  </h2>

                  <div className="border border-[#1E1E1E] rounded-md overflow-hidden">
                    <img
                      src={project.architectureDiagram}
                      alt={`${project.title} architecture diagram`}
                      className="w-full object-cover"
                    />
                  </div>
                </div>
              )}

              {project.security && (
                <div className="space-y-4">
                  <h2 className="text-sm uppercase tracking-widest text-[#6B7280]">
                    Security
                  </h2>
                  <p className="text-[#A3A3A3] leading-relaxed">
                    {project.security}
                  </p>
                </div>
              )}

              {project.deployment && (
                <div className="space-y-4">
                  <h2 className="text-sm uppercase tracking-widest text-[#6B7280]">
                    Deployment
                  </h2>
                  <p className="text-[#A3A3A3] leading-relaxed">
                    {project.deployment}
                  </p>
                </div>
              )}

              {project.keyDecisions && (
                <div className="space-y-4">
                  <h2 className="text-sm uppercase tracking-widest text-[#6B7280]">
                    Key Technical Decisions
                  </h2>
                  <ul className="space-y-3 text-[#A3A3A3] leading-relaxed list-disc pl-5">
                    {project.keyDecisions.map((decision, index) => (
                      <li key={index}>{decision}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.challenges && (
                <div className="space-y-4">
                  <h2 className="text-sm uppercase tracking-widest text-[#6B7280]">
                    Challenges & Tradeoffs
                  </h2>
                  <ul className="space-y-3 text-[#A3A3A3] leading-relaxed list-disc pl-5">
                    {project.challenges.map((challenge, index) => (
                      <li key={index}>{challenge}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
