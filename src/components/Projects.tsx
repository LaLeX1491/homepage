import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Reveal } from '@/components/ui/reveal';
import * as React from 'react';
import TitleComponent from '@/components/ui/title';

const PROJECTS = [
  {
    n: '05',
    title: 'Property Management Software',
    description:
      "Together with another founding partner, I'm planning a big software for property management right now — more details will follow :)",
    badges: ['React', 'React Native', 'Nest.js', 'Prisma'],
    year: '2026',
  },
  {
    n: '03',
    title: 'SVA Doppelturnier V3',
    description:
      "In May this year I've launched the third Version of the SVA Doppelturnier project. This project is for a tournament, wich my father is organizing at my local tennis club. The application helps organizing the tournament by providing the teams and games and many more...",
    badges: ['React', 'Vite', 'shadcn/ui', 'TailwindCSS', 'Kotlin', 'Spring Boot', 'Coolify CI/CD'],
    link: 'https://www.sva-doppelturnier.de',
    year: '2026',
  },
  {
    n: '11',
    title: 'Runway Condition Code Generator',
    description:
      'Offline-first runway condition code generator for quick and reliable runway surface assessments.',
    badges: ['React', 'shadcn/ui', 'TailwindCSS', 'Next.js'],
    link: 'https://github.com/LaLeX1491/runway-cc-generator',
    year: '2025',
  },
  {
    n: '06',
    title: 'SVA Doppelturnier V2',
    description:
      'The previous generation of the SVA Doppelturnier platform, built with Angular and a Spring Boot backend.',
    badges: ['Angular', 'Java', 'Spring Boot'],
    year: '2025',
    link: 'https://github.com/SVA-Doppelturnier/V2-frontend',
    isFinished: true,
  },
];

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const glowX = useSpring(mouseX, {
    stiffness: 120,
    damping: 26,
    mass: 0.5,
  });

  const glowY = useSpring(mouseY, {
    stiffness: 120,
    damping: 26,
    mass: 0.5,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
  };

  return (
    <section
      id="projects"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden px-6 py-24 md:px-10 md:py-32"
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute z-0 size-80 rounded-full bg-accent/20 blur-3xl"
          style={{
            x: glowX,
            y: glowY,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <TitleComponent title="03 — Selected work" />

            <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.03em] md:text-7xl">
              Recent <span className="text-accent">projects.</span>
            </h2>
          </div>

          <div className="text-sm text-muted-foreground">
            my {PROJECTS.length} recent projects
          </div>
        </Reveal>

        <div className="relative z-10 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((p, index) => (
            <motion.article
              key={p.n}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex h-full flex-col rounded-3xl border border-border bg-card/85 p-8 transition-all hover:border-accent/40 hover:bg-card/80 md:p-10"
            >
              <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-accent/20 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />

              <div className="relative flex h-full flex-col">
                <div className="mb-8 flex items-start justify-between">
                  <span className="font-mono text-xs tracking-widest text-muted-foreground">
                    {p.n} / {p.year}
                  </span>

                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer">
                      <span className="flex size-10 items-center justify-center rounded-full bg-secondary transition group-hover:bg-accent group-hover:text-accent-foreground">
                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  )}
                </div>

                <h3 className="mb-4 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                  {p.title}
                </h3>

                <p className="text-base leading-relaxed text-muted-foreground">
                  {p.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  {p.isFinished ? (
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground outline-1 outline-white/15">
                      Finished
                    </span>
                  ) : (
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs text-accent outline-1 outline-accent/50">
                      In Progress
                    </span>
                  )}

                  {p.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}