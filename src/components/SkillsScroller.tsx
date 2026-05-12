import type { IconType } from 'react-icons';
import {
  SiDiscorddotjs,
  SiDocker,
  SiGit,
  SiGradle,
  SiHibernate,
  SiJavascript,
  SiJetbrains,
  SiKotlin,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPlesk,
  SiPnpm,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiRedis,
  SiShadcnui,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import * as React from 'react';
import { SiCoolify, SiPaperMc } from '@/components/ui/icons.tsx';
import { Reveal } from '@/components/ui/reveal.tsx';
import { motion } from 'motion/react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import TitleComponent from '@/components/ui/title.tsx';

type Skill = {
  name: string;
  Icon: IconType;
  brand: string;
};

type SkillSection = {
  title: string;
  skills: Skill[];
};

const SKILL_SECTIONS: SkillSection[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'Java', Icon: FaJava, brand: '#ED8B00' },
      { name: 'Kotlin', Icon: SiKotlin, brand: '#7F52FF' },
      { name: 'JavaScript', Icon: SiJavascript, brand: '#F7DF1E' },
      { name: 'TypeScript', Icon: SiTypescript, brand: '#3178C6' },
    ],
  },
  {
    title: 'Backend Stack',
    skills: [
      { name: 'Spring Boot', Icon: SiSpringboot, brand: '#6DB33F' },
      { name: 'Hibernate', Icon: SiHibernate, brand: '#59666C' },
      { name: 'Nest.js', Icon: SiNestjs, brand: '#E0234E' },
      { name: 'Prisma', Icon: SiPrisma, brand: '#2D3748' },
      { name: 'PostgreSQL', Icon: SiPostgresql, brand: '#4169E1' },
      { name: 'MySQL', Icon: SiMysql, brand: '#4479A1' },
      { name: 'MongoDB', Icon: SiMongodb, brand: '#47A248' },
      { name: 'Redis', Icon: SiRedis, brand: '#DC382D' },
    ],
  },
  {
    title: 'Frontend Stack',
    skills: [
      { name: 'React', Icon: SiReact, brand: '#61DAFB' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, brand: '#06B6D4' },
      { name: 'shadcn/ui', Icon: SiShadcnui, brand: '#FFFFFF' },
      { name: 'Vite', Icon: SiVite, brand: '#646CFF' },
      { name: 'Next.js', Icon: SiNextdotjs, brand: '#FFFFFF' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Docker', Icon: SiDocker, brand: '#2496ED' },
      { name: 'Git', Icon: SiGit, brand: '#F05032' },
      { name: 'Gradle', Icon: SiGradle, brand: '#02303A' },
      { name: 'Node.js', Icon: SiNodedotjs, brand: '#5FA04E' },
      { name: 'npm', Icon: SiNpm, brand: '#CB3837' },
      { name: 'pnpm', Icon: SiPnpm, brand: '#F69220' },
      { name: 'JetBrains', Icon: SiJetbrains, brand: '#FFFFFF' },
      { name: 'Postman', Icon: SiPostman, brand: '#FF6C37' },
      { name: 'Plesk', Icon: SiPlesk, brand: '#52BBE6' },
      { name: 'Coolify', Icon: SiCoolify, brand: '#6B16ED' },
    ],
  },
  {
    title: 'Additional Knowledge',
    skills: [
      { name: 'PaperMC API', Icon: SiPaperMc, brand: '#62B47A' },
      { name: 'Discord.js', Icon: SiDiscorddotjs, brand: '#5865F2' },
    ],
  },
];

type SkillsScrollerProps = {
  durationSeconds?: number;
};

export default function SkillsScroller({ durationSeconds = 45 }: SkillsScrollerProps) {
  const [activeSectionTitle, setActiveSectionTitle] = React.useState(SKILL_SECTIONS[0].title);
  const [isPaused, setIsPaused] = React.useState(false);

  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const sectionRefs = React.useRef<Array<HTMLDivElement | null>>([]);

  const sectionHeightsRef = React.useRef<number[]>([]);
  const totalHeightRef = React.useRef(0);
  const offsetRef = React.useRef(0);
  const lastFrameTimeRef = React.useRef<number | null>(null);
  const animationFrameRef = React.useRef<number | null>(null);
  const isPausedRef = React.useRef(false);

  const loop = React.useMemo(() => [...SKILL_SECTIONS, ...SKILL_SECTIONS], []);

  const updateActiveSection = React.useCallback(
    (offset: number) => {
      const sectionHeights = sectionHeightsRef.current;

      if (sectionHeights.length === 0) {
        return;
      }

      let accumulatedHeight = 0;

      for (let i = 0; i < sectionHeights.length; i += 1) {
        const nextHeight = accumulatedHeight + sectionHeights[i];

        if (offset >= accumulatedHeight && offset < nextHeight) {
          const nextTitle = SKILL_SECTIONS[i].title;

          setActiveSectionTitle((currentTitle) =>
            currentTitle === nextTitle ? currentTitle : nextTitle
          );

          return;
        }

        accumulatedHeight = nextHeight;
      }

      setActiveSectionTitle(SKILL_SECTIONS[0].title);
    },
    [sectionHeightsRef.current, setActiveSectionTitle]
  );

  const measureSections = React.useCallback(() => {
    const heights = sectionRefs.current
      .slice(0, SKILL_SECTIONS.length)
      .map((section) => section?.offsetHeight ?? 0);

    const totalHeight = heights.reduce((sum, height) => sum + height, 0);

    sectionHeightsRef.current = heights;
    totalHeightRef.current = totalHeight;
  }, [sectionRefs.current, sectionHeightsRef.current, totalHeightRef.current]);

  React.useLayoutEffect(() => {
    measureSections();

    const resizeObserver = new ResizeObserver(() => {
      measureSections();
    });

    sectionRefs.current.slice(0, SKILL_SECTIONS.length).forEach((section) => {
      if (section) {
        resizeObserver.observe(section);
      }
    });

    return () => {
      resizeObserver.disconnect();
    };
  }, [measureSections]);

  React.useEffect(() => {
    const animate = (now: number) => {
      const track = trackRef.current;
      const totalHeight = totalHeightRef.current;

      if (!track || totalHeight <= 0) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = now;
      }

      const delta = now - lastFrameTimeRef.current;
      lastFrameTimeRef.current = now;

      if (!isPausedRef.current) {
        const pixelsPerMillisecond = totalHeight / (durationSeconds * 1000);

        offsetRef.current = (offsetRef.current + delta * pixelsPerMillisecond) % totalHeight;

        track.style.transform = `translate3d(0, -${offsetRef.current}px, 0)`;

        updateActiveSection(offsetRef.current);
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [durationSeconds, updateActiveSection]);

  const handleMouseEnter = () => {
    isPausedRef.current = true;
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    isPausedRef.current = false;
    lastFrameTimeRef.current = performance.now();
    setIsPaused(false);
  };

  return (
    <section id="skills" className="relative px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-60 h-72 w-72 rounded-full bg-accent/30 blur-2xl"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{
            opacity: [0, 0.65, 0.45],
            scale: [0.7, 1.5, 1],
          }}
          transition={{
            duration: 6,
            ease: 'easeOut',
          }}
        />
        <Reveal>
          <div className="grid items-stretch gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
            <div className="flex flex-col justify-between">
              <TitleComponent title="01 — Stack" />
              <div className="mt-8">
                <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.03em] md:text-7xl">
                  The tools
                  <br />I <span className="text-accent">build</span> with.
                </h2>

                <p className="mt-6 max-w-md text-muted-foreground">
                  Modern, opinionated, fast. The stack I reach for daily — grouped by the way I
                  actually use it.
                </p>
              </div>

              <div className="mt-10 text-xs text-muted-foreground flex items-center gap-2">
                {isPaused ? (
                  <>
                    <PauseIcon size={12} />
                    <span>paused</span>
                  </>
                ) : (
                  <>
                    <PlayIcon size={12} />
                    <span>hover to pause</span>
                  </>
                )}
              </div>
            </div>

            <div
              className="glass relative h-[560px] overflow-hidden rounded-3xl"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}>
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 border-b border-border bg-background/85 px-6 py-3 backdrop-blur-md md:px-8">
                <span className="font-mono text-xs uppercase tracking-widest text-primary font-black">
                  {activeSectionTitle}
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-background to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-background to-transparent" />

              <div
                ref={trackRef}
                className="absolute inset-x-0 top-11 flex flex-col will-change-transform">
                {loop.map((section, sectionIndex) => (
                  <div
                    key={`${section.title}-${sectionIndex}`}
                    ref={(element) => {
                      if (sectionIndex < SKILL_SECTIONS.length) {
                        sectionRefs.current[sectionIndex] = element;
                      }
                    }}>
                    <div className="border-b border-border bg-background/40 px-6 py-3 md:px-8">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        {section.title}
                      </span>
                    </div>

                    {section.skills.map(({ name, Icon, brand }, skillIndex) => (
                      <div
                        key={`${section.title}-${name}-${sectionIndex}`}
                        className="group flex items-center gap-5 border-b border-border px-6 py-5 transition-colors hover:bg-accent/10 md:px-8">
                        <span className="flex size-14 items-center justify-center rounded-xl border border-border bg-card transition-colors group-hover:border-accent/40">
                          <Icon
                            aria-hidden
                            className="size-7 text-muted-foreground transition-colors duration-300 group-hover:[color:var(--brand)]"
                            style={
                              {
                                '--brand': brand,
                              } as React.CSSProperties
                            }
                          />
                        </span>

                        <span className="font-display flex-1 text-2xl font-medium tracking-tight md:text-3xl">
                          {name}
                        </span>

                        <span className="font-mono text-xs text-muted-foreground">
                          #{String(skillIndex + 1).padStart(2, '0')}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
