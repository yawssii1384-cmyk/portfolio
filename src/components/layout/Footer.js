import Container from "@/components/ui/Container";
import { personal } from "@/data/personal";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {personal.name}</p>
        <p>{personal.jobTitle} · {personal.location}</p>
      </Container>
    </footer>
  );
}
