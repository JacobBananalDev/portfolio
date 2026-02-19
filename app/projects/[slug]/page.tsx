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
      <section className="py-28">
        <Container>
          <div className="max-w-3xl space-y-12">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              {project.title}
            </h1>

            <p className="text-[#A3A3A3] leading-relaxed">
              {project.description}
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
