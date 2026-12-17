import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export const metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <Container className="py-32">
      <h1 className="font-display text-5xl font-semibold">Page not found</h1>
      <p className="mt-4 text-muted">This page doesn't exist or has moved.</p>
      <Button href="/" className="mt-8">Back to home</Button>
    </Container>
  );
}
