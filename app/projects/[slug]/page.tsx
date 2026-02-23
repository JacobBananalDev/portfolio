import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import { projects } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <main className="py-36">
      <Container>
        <div className="max-w-6xl mx-auto space-y-24">

          {/* Hero */}
          <div className="space-y-6 max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              {project.title}
            </h1>

            <p className="text-xl text-neutral-400 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Content Layout */}
          <div className="grid md:grid-cols-[260px_1fr] gap-20">

            {/* Sidebar */}
            <aside className="space-y-10 md:sticky md:top-32 h-fit">

              {/* Tech Stack */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-neutral-500">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-md bg-white/5 border border-white/10 text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {(project.githubUrl || project.liveUrl) && (
                <div className="space-y-4">
                  <h3 className="text-xs uppercase tracking-widest text-neutral-500">
                    Links
                  </h3>

                  <div className="flex flex-col gap-3 text-sm">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        className="text-blue-400 hover:text-blue-300 transition"
                      >
                        View Source →
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        className="text-blue-400 hover:text-blue-300 transition"
                      >
                        Live Demo →
                      </a>
                    )}
                  </div>
                </div>
              )}

            </aside>

            {/* Main Content */}
            <div className="space-y-24">

              <ContentBlock title="Overview">
                {project.overview}
              </ContentBlock>

              <ContentBlock title="Architecture">
                {project.architecture}
              </ContentBlock>

              {project.architectureDiagram && (
                <div className="space-y-6">
                  <h2 className="text-sm uppercase tracking-widest text-neutral-500">
                    Architecture Diagram
                  </h2>

                  <div className="rounded-xl overflow-hidden border border-white/10">
                    <img
                      src={project.architectureDiagram}
                      alt={`${project.title} architecture diagram`}
                      className="w-full"
                    />
                  </div>
                </div>
              )}

              {project.security && (
                <ContentBlock title="Security">
                  {project.security}
                </ContentBlock>
              )}

              {project.deployment && (
                <ContentBlock title="Deployment">
                  {project.deployment}
                </ContentBlock>
              )}

              {project.keyDecisions && (
                <ContentList
                  title="Key Technical Decisions"
                  items={project.keyDecisions}
                />
              )}

              {project.challenges && (
                <ContentList
                  title="Challenges & Tradeoffs"
                  items={project.challenges}
                />
              )}

            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}

/* ---------- Components ---------- */

function ContentBlock({
  title,
  children,
}: {
  title: string;
  children: string;
}) {
  return (
    <section className="space-y-6">
      <h2 className="text-sm uppercase tracking-widest text-neutral-500">
        {title}
      </h2>
      <p className="text-neutral-300 leading-relaxed text-lg">
        {children}
      </p>
    </section>
  );
}

function ContentList({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section className="space-y-6">
      <h2 className="text-sm uppercase tracking-widest text-neutral-500">
        {title}
      </h2>

      <ul className="space-y-4 text-neutral-300 leading-relaxed text-lg list-disc pl-6">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}