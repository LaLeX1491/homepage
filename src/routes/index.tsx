import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { SkillsScroller } from "@/components/SkillsScroller";
import { AboutMe } from "@/components/AboutMe";
import { Projects } from "@/components/Projects";
import { Marquee, Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Studio — Editorial Web Development" },
      {
        name: "description",
        content:
          "An independent practice for quiet, well-typeset interfaces. Selected work, skills, and contact.",
      },
    ],
  }),
});

function Index() {
  return (
    <main>
      <Hero />
      <SkillsScroller />
      <AboutMe />
      <Marquee />
      <Projects />
      <Footer />
    </main>
  );
}
