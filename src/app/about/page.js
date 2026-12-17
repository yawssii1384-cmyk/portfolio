import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About",
  description: "About Yasmin Hosseinzadeh: Computer Engineering student and Frontend Developer with full-stack experience.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <h1 className="sr-only">About Yasmin Hosseinzadeh</h1>
      <About id="about-page" headingId="about-page-title" />
      <Education />
    </>
  );
}
