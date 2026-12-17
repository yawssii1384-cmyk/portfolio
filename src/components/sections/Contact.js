import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { personal } from "@/data/personal";

export default function Contact() {
  const { email, location, social } = personal;
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading id="contact-title" title="Get in touch" intro="Open to frontend and full-stack opportunities. The best way to reach me is by email." />
        <div className="flex flex-wrap items-center gap-4">
          <Button href={email ? `mailto:${email}` : ""} external>Email me</Button>
          {social.linkedin && <Button href={social.linkedin} external variant="secondary">LinkedIn</Button>}
          {social.github && <Button href={social.github} external variant="secondary">GitHub</Button>}
        </div>
        <dl className="mt-8 grid max-w-sm grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-muted">
          <dt>Email</dt><dd className="text-ink">{email || "Coming soon"}</dd>
          <dt>Location</dt><dd className="text-ink">{location}</dd>
        </dl>
      </Container>
    </section>
  );
}
