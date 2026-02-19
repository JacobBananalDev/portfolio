import Container from "@/components/layout/Container";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main>
      <section className="py-32">
        <Container>
          <div className="max-w-3xl space-y-10">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              About
            </h1>

            <p className="text-[#A3A3A3] leading-relaxed">
              I am a software engineer focused on backend architecture,
              system design, and modernizing legacy applications into scalable,
              maintainable systems.
            </p>

            <p className="text-[#A3A3A3] leading-relaxed">
              My work centers around .NET, C++, authentication systems,
              containerization, and cloud deployment strategies. I prioritize
              clean architectural boundaries and long-term maintainability
              over short-term convenience.
            </p>

            <p className="text-[#A3A3A3] leading-relaxed">
              I am particularly interested in backend systems, cloud
              infrastructure, and security-focused development.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
