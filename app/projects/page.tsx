import Container from "@/components/layout/Container";
import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <main className="relative py-36">
      <Container>

        {/* Header */}
        <div className="max-w-3xl mb-24 space-y-6">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">
            Projects I’ve Built
          </h1>

          <p className="text-neutral-400 text-lg leading-relaxed">
            A collection of personal backend, cloud, and systems-focused projects
            built to explore architecture, performance, and secure application design.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative"
            >
              {/* Soft Glow Border */}
              <div className="absolute -inset-px rounded-2xl bg-linear-to-r from-blue-600/15 to-blue-400/10 opacity-0 group-hover:opacity-100 blur transition duration-300" />

              <div
                className="relative p-8 rounded-2xl bg-[#0f172a]/70 border border-white/10 
                           backdrop-blur-xl transition-all duration-300
                           group-hover:-translate-y-2 
                           group-hover:border-white/20"
              >
                {/* Accent Bar */}
                <div className="h-1 w-12 bg-blue-500 rounded-full mb-6 group-hover:w-20 transition-all duration-300" />

                <div className="space-y-5">
                  <h2 className="text-2xl font-semibold group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h2>

                  <p className="text-neutral-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 rounded-md bg-white/5 border border-white/10 text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 text-sm text-blue-400 opacity-0 group-hover:opacity-100 transition">
                    View Details →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </Container>
    </main>
  );
}