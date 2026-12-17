import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { personal } from "@/data/personal";

export default function Hero() {
  const { github, linkedin } = personal.social;
  return (
    <section id="home" aria-labelledby="hero-title" className="py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="hero-rise">
          <p className="mb-4 text-sm text-muted">{personal.title}</p>
          <h1 id="hero-title" className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
            {personal.name}
          </h1>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted">
            {personal.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/#projects">View My Projects</Button>
            <Button href="/#contact" variant="secondary">Contact Me</Button>
            <Button href={personal.cvUrl} download variant="ghost">Download CV</Button>
          </div>
          {(github || linkedin) && (
            <ul className="mt-6 flex gap-5 text-sm">
              {github && <li><a className="underline underline-offset-4 hover:text-accent" href={github} target="_blank" rel="noopener noreferrer">GitHub</a></li>}
              {linkedin && <li><a className="underline underline-offset-4 hover:text-accent" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
            </ul>
          )}
        </div>

        <div className="hero-rise-delay mx-auto w-full max-w-sm">
          {personal.profileImage ? (
            <Image src={personal.profileImage} alt={personal.profileImageAlt} width={480} height={600} priority sizes="(min-width: 1024px) 360px, 80vw" className="aspect-[4/5] w-full rounded-lg object-cover" />
          ) : (
            <div role="img" aria-label="Profile photo placeholder" className="flex aspect-[4/5] w-full items-center justify-center rounded-lg border border-line bg-accent-soft font-display text-7xl font-semibold text-accent">
              {personal.initials}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
