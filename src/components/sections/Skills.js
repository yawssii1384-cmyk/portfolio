import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading id="skills-title" title="Technical skills" />
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {skillGroups.map((g) => (
            <article key={g.title}>
              <h3 className="mb-3 font-display text-xl font-semibold">{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">{s}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
