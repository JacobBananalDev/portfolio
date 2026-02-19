import Container from "@/components/layout/Container";

export default function Home() {
  return (
    <main>
      <section className="py-32">
        <Container>
          <div className="space-y-8 max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              Building secure systems.
            </h1>

            <h2 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] text-[#6B7280]">
              Modernizing legacy software
            </h2>

            <p className="text-lg text-[#A3A3A3] max-w-xl pt-6">
              Software Engineer specializing in .NET, WPF modernization, and secure backend systems.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
