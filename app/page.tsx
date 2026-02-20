import Container from "@/components/layout/Container";
import CodeWindow from "@/components/ui/CodeWindow";

export default function HomePage() {
  return (
    <main>
      <section className="py-40">
        <Container>
          <div className="grid md:grid-cols-2 gap-20 items-center">

            {/* Left Text */}
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
                Backend Engineer
                <br />
                Building <span className="text-amber-400">Secure Systems.</span>
              </h1>

              <p className="text-lg text-neutral-400 leading-relaxed max-w-xl">
                I design scalable backend architectures, authentication systems,
                and cloud-ready applications using .NET, C++, and modern infrastructure.
              </p>
            </div>

            {/* Code Window - Windows Style */}
            <CodeWindow
              title="portfolio.tsx"
              language="typescript"
              code={`import { Engineer } from "@systems";

const Jacob = new Engineer({
  focus: "Backend & Cloud",
  stack: [".NET", "C++", "AWS"],
  mindset: "Scalable. Secure. Maintainable."
});`}
            />

          </div>
        </Container>
      </section>
    </main>
  );
}