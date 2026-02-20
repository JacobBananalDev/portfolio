import Container from "@/components/layout/Container";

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
            <div className="bg-[#111214] border border-white/10 rounded-xl shadow-2xl overflow-hidden max-w-md ml-auto">

              {/* Windows Title Bar */}
              <div className="flex items-center justify-between px-4 py-2 bg-[#1A1B1E] border-b border-white/10">
                <span className="text-xs text-neutral-400">
                  portfolio.tsx
                </span>

                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-neutral-500 rounded-sm" />
                  <div className="w-3 h-3 bg-neutral-500 rounded-sm" />
                  <div className="w-3 h-3 bg-red-500 rounded-sm" />
                </div>
              </div>

              {/* Code Content */}
              <div className="p-6">
                <pre className="text-sm text-neutral-300 leading-relaxed">
                  {`// portfolio.tsx

import { Engineer } from "@systems";

const Jacob = new Engineer({
  focus: "Backend & Cloud",
  stack: [".NET", "C++", "AWS"],
  mindset: "Scalable. Secure. Maintainable."
});`}
                </pre>
              </div>

            </div>

          </div>
        </Container>
      </section>
    </main>
  );
}