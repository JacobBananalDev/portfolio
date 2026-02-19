import Container from "@/components/layout/Container";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main>
      <section className="py-32">
        <Container>
          <div className="max-w-3xl space-y-8">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              Contact
            </h1>

            <p className="text-[#A3A3A3] leading-relaxed">
              If you'd like to discuss opportunities or collaborate on backend,
              cloud, or security-focused systems, feel free to reach out.
            </p>

            <p className="text-[#A3A3A3]">Email: bananal.r.jacob@gmail.com</p>

            <p className="text-[#A3A3A3]">
              GitHub: https://github.com/JacobBananalDev
            </p>

            <p className="text-[#A3A3A3]">
              LinkedIn: https://www.linkedin.com/in/jacob-bananal-76a418217/
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
