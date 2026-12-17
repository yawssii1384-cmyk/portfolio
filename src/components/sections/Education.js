import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { education } from "@/data/education";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading id="education-title" title="Education" />
        {education.map((e) => (
          <article key={e.institution}>
            <h3 className="font-display text-xl font-semibold">{e.institution}</h3>
            <dl className="mt-3 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-muted">
              <dt>Degree</dt><dd className="text-ink">{e.degree}</dd>
              <dt>Field</dt><dd className="text-ink">{e.field}</dd>
              <dt>Status</dt><dd className="text-ink">{e.status}</dd>
              {/*<dt>Graduation</dt><dd className="text-ink">{e.graduation || "To be updated"}</dd>*/}
            </dl>
          </article>
        ))}
      </Container>
    </section>
  );
}
