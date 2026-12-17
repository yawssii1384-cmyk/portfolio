import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import { languages } from "@/data/languages";

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certs-title" className="border-t border-line py-16 sm:py-24">
      <Container className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <SectionHeading id="certs-title" title="Certifications" />
          <ul className="divide-y divide-line border-y border-line">
            {certifications.map((c) => (
              <li key={c.title} className="flex items-baseline justify-between gap-4 py-3">
                <span>
                  <span className="font-medium">{c.title}</span>
                  {c.issuer && <span className="text-muted"> – {c.issuer}</span>}
                </span>
                <span className="text-sm text-muted">{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-10 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Languages</h2>
          <ul className="space-y-4">
            {languages.map((l) => (
              <li key={l.name}>
                <p className="font-medium">{l.name}</p>
                <p className="text-sm text-muted">{l.level}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
