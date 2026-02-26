"use client";

import Container from "@/components/layout/Container";
import { useEffect, useState } from "react";
import {
  SiCplusplus,
  SiTypescript,
  SiGo,
  SiDocker,
  SiTerraform,
  SiPostgresql,
  SiRedis,
  SiGithubactions,
  SiDotnet,
  SiVscodium,
  SiPython,
} from "react-icons/si";
import { FaAws, FaMicrosoft, FaDatabase } from "react-icons/fa";

function SkillBar({
  icon,
  name,
  level,
}: {
  icon: React.ReactNode;
  name: string;
  level: number;
}) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setWidth(level), 200);
    return () => clearTimeout(timeout);
  }, [level]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-3">
          <div className="text-blue-400 text-lg">{icon}</div>
          <span className="text-neutral-200 font-medium">{name}</span>
        </div>
        <span className="text-neutral-500 font-medium">{level}%</span>
      </div>

      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-blue-500 to-cyan-400 transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function Category({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-10">
      <h3 className="text-xl font-semibold tracking-tight text-white">
        {title}
      </h3>
      <div className="space-y-8">{children}</div>
    </div>
  );
}

export default function TechnicalCapabilities() {
  return (
    <section className="py-36">
      <Container>
        <div className="max-w-6xl mx-auto space-y-24">
          <h2 className="text-4xl font-semibold tracking-tight text-center">
            Technical Capabilities
          </h2>

          <div className="grid md:grid-cols-2 gap-24">
            {/* LEFT COLUMN */}
            <div className="space-y-20">
              <Category title="Languages">
                <SkillBar icon={<FaMicrosoft />} name="C#" level={95} />
                <SkillBar icon={<SiCplusplus />} name="C++" level={85} />
                <SkillBar
                  icon={<SiTypescript />}
                  name="TypeScript"
                  level={85}
                />
                <SkillBar icon={<SiGo />} name="Go" level={50} />
                <SkillBar icon={<SiPython/>} name="Python" level={70}/>
              </Category>

              <Category title="Frameworks & Runtime">
                <SkillBar icon={<SiDotnet />} name=".NET 8.0" level={90} />
                <SkillBar
                  icon={<SiDotnet />}
                  name=".NET Framework 4.8.1"
                  level={95}
                />
                <SkillBar icon={<FaMicrosoft />} name="WPF (MVVM)" level={95} />
              </Category>

              <Category title="Databases">
                <SkillBar
                  icon={<SiPostgresql />}
                  name="PostgreSQL"
                  level={85}
                />
                <SkillBar icon={<SiRedis />} name="Redis" level={75} />
                <SkillBar
                  icon={<FaDatabase />}
                  name="SQL (General)"
                  level={90}
                />
                <SkillBar
                  icon={<FaDatabase />}
                  name="Access Database"
                  level={80}
                />
              </Category>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-20">
              <Category title="Cloud & DevOps">
                <SkillBar icon={<FaAws />} name="AWS" level={80} />
                <SkillBar icon={<SiDocker />} name="Docker" level={85} />
                <SkillBar icon={<SiTerraform />} name="Terraform" level={75} />
                <SkillBar
                  icon={<SiGithubactions />}
                  name="GitHub Actions"
                  level={85}
                />
              </Category>

              <Category title="Architecture">
                <SkillBar
                  icon={<FaMicrosoft />}
                  name="Clean Architecture"
                  level={90}
                />
                <SkillBar
                  icon={<FaMicrosoft />}
                  name="Modular Systems"
                  level={95}
                />
                <SkillBar
                  icon={<FaMicrosoft />}
                  name="Secure Systems"
                  level={90}
                />
              </Category>

              <Category title="Tooling">
                <SkillBar icon={<SiVscodium />} name="VS Code" level={90} />
                <SkillBar
                  icon={<FaMicrosoft />}
                  name="Visual Studio 2022"
                  level={95}
                />
              </Category>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
