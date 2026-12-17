import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { personal } from "@/data/personal";

export default function About({ headingId = "about-title", id = "about" }) {
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading id={headingId} title="About me" />
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="max-w-prose space-y-4 leading-relaxed text-muted">
            {personal.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <ul className="space-y-3 border-l-2 border-accent pl-6">
            {personal.about.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </div>
      </Container>
    </section>
  );
}
