import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import Hero from "@/components/sections/Hero";
import TechnicalCapabilities from "@/components/sections/TechnicalCapabilities";

export default function HomePage() {
  return (
    <main className="space-y-32 pb-32">
      {/* HERO */}
      <Hero />
      {/* EXPERIENCE */}
      <ExperienceTimeline />
      {/* SKILLS */}
      <TechnicalCapabilities />
    </main>
  );
}
