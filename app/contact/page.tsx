import Container from "@/components/layout/Container";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className="py-36">
      <Container>
        <div className="max-w-4xl mx-auto text-center space-y-16">

          {/* Header */}
          <div className="space-y-8">

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm text-neutral-300">

              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>

              Open to backend & cloud opportunities
            </div>

            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">
              Let’s Connect
            </h1>

            <p className="text-xl text-neutral-400 leading-relaxed max-w-2xl mx-auto">
              Interested in backend engineering, cloud architecture, or
              building secure systems? I’m always open to discussing ideas,
              opportunities, and collaborations.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-8">

            {/* Email */}
            <a
              href="mailto:bananal.r.jacob@gmail.com"
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl 
                         hover:border-white/20 hover:-translate-y-2 transition-all duration-300"
            >
              <HiOutlineMail className="text-3xl text-blue-400 mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h2 className="text-lg font-medium mb-2">Email</h2>
              <p className="text-sm text-neutral-400">
                bananal.r.jacob@gmail.com
              </p>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/JacobBananalDev"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl 
                         hover:border-white/20 hover:-translate-y-2 transition-all duration-300"
            >
              <FaGithub className="text-3xl text-blue-400 mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h2 className="text-lg font-medium mb-2">GitHub</h2>
              <p className="text-sm text-neutral-400">
                github.com/JacobBananalDev
              </p>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/jacob-bananal-76a418217/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl 
                         hover:border-white/20 hover:-translate-y-2 transition-all duration-300"
            >
              <FaLinkedin className="text-3xl text-blue-400 mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h2 className="text-lg font-medium mb-2">LinkedIn</h2>
              <p className="text-sm text-neutral-400">
                linkedin.com/in/jacob-bananal
              </p>
            </a>

          </div>

        </div>
      </Container>
    </main>
  );
}