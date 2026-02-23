"use client";

import Container from "@/components/layout/Container";

const experiences = [
  {
    company: "Tek84",
    role: "Software Engineer",
    period: "2022 — Present",
    description: "Security Imaging & Detection Systems",
    bullets: [
      "Modernized legacy VB.NET applications into C# WPF using MVVM architecture.",
      "Designed and implemented .NET 8 Web APIs with JWT authentication and role-based access control.",
      "Refactored monolithic logic into modular service layers improving maintainability.",
      "Implemented structured deployment gating and update version control mechanisms.",
    ],
  },
];

export default function ExperienceTimeline() {
  return (
    <section className="py-36">
      <Container>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-24">
            Experience
          </h2>

          <div className="relative">
            {/* Vertical Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/10" />

            <div className="space-y-20">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-20">
                  {/* Dot */}
                  <div className="absolute left-4.5 top-6.5 w-4 h-4 bg-blue-500 rounded-full ring-4 ring-black" />

                  {/* Horizontal Connector */}
                  {/* <div className="absolute left-8 top-8.25 w-8 h-0.5 bg-white/10" /> */}

                  {/* Card */}
                  <div className="border border-white/10 bg-white/5 backdrop-blur-sm rounded-xl p-8 space-y-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                    <p className="text-sm text-neutral-500">{exp.period}</p>

                    <div>
                      <h3 className="text-xl font-semibold">
                        {exp.role} — {exp.company}
                      </h3>
                      <p className="text-sm text-neutral-500 mt-1">
                        {exp.description}
                      </p>
                    </div>

                    <ul className="space-y-3 text-sm text-neutral-400 leading-relaxed">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
