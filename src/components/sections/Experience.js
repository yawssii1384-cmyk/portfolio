import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading id="experience-title" title="Professional experience" />
        {experience.map((job) => (
          <article key={job.company}>
            <h3 className="font-display text-2xl font-semibold">{job.company}</h3>
            <p className="mt-1 text-accent">{job.role}</p>
            <p className="mt-3 max-w-2xl text-muted">{job.summary}</p>
            <ol className="mt-8 space-y-8 border-l-2 border-line pl-6 sm:pl-8">
              {job.phases.map((phase) => (
                <li key={phase.title} className="relative">
                  <span aria-hidden="true" className="absolute -left-[2.05rem] top-1.5 h-3 w-3 rounded-full bg-accent sm:-left-[2.55rem]" />
                  <h4 className="font-semibold">{phase.title}</h4>
                    <p className="mt-2 mb-5! text-sm text-gray-800">{phase.time}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                    {phase.items.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </Container>
    </section>
  );
}
