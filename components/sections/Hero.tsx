import Container from "@/components/layout/Container";
import CodeWindow from "@/components/ui/CodeWindow";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <Container>
        <div className="relative grid md:grid-cols-2 gap-28 items-center">
          {/* LEFT SIDE */}
          <div className="space-y-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02]">
              Hey, I’m Jacob
              <br />I build{" "}
              <span className="relative inline-block">
                <span className="absolute inset-0 bg-blue-600/20 blur-2xl rounded-lg" />
                <span className="relative bg-linear-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
                  Secure Infrastructure
                </span>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-neutral-400 max-w-lg leading-relaxed">
              Backend engineer specializing in distributed systems,
              authentication architectures, and cloud-native services designed
              for long-term scalability.
            </p>

            <div className="flex gap-6">
              <Link
                href="/projects"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 transition rounded-md font-medium shadow-[0_10px_40px_rgba(59,130,246,0.35)]"
              >
                View Projects
              </Link>

              <Link
                href="/contact"
                className="px-8 py-3 border border-white/10 hover:border-white/20 hover:bg-white/5 transition rounded-md font-medium"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative mt-16 md:mt-0">
            {/* Glow */}
            <div className="absolute -top-10 -right-10 w-75 h-75 md:w-112.5 md:h-112.5 bg-blue-600/20 blur-[120px] rounded-full" />

            <div className="relative md:translate-y-6 scale-[0.95] md:scale-100">
              <CodeWindow
                title="engineer.ts"
                language="typescript"
                code={`const Jacob = {
  focus: "Backend & Cloud",
  stack: [".NET 8", "WPF", "AWS"],
  systems: "Distributed",
  mindset: ["Secure", "Scalable"]
};`}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
