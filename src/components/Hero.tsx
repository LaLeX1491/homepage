import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CountUp } from '@/components/ui/count-up.tsx';
import { Link } from '@tanstack/react-router';

const stats = [
  { value: 6, label: 'years building', suffix: '+' },
  { value: 40, label: 'projects shipped', suffix: '+' },
  { value: 2, label: 'studios trusted' },
  { value: 99, label: 'ideas pending', suffix: '+' },
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 28,
      filter: shouldReduceMotion ? 'none' : 'blur(8px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
    },
  };

  return (
    <section className="relative min-h-screen overflow-hidden ambient">
      {!shouldReduceMotion && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-accent/80 blur-3xl"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{
              opacity: [0, 0.65, 0.45],
              scale: [0.7, 1.1, 1],
              x: [0, 32, 0],
              y: [0, -24, 0],
            }}
            transition={{
              duration: 4,
              ease: 'easeOut',
            }}
          />

          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-primary/30 blur-3xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: [0, 0.5, 0.35],
              scale: [0.8, 1.2, 1],
              x: [0, -36, 0],
              y: [0, 28, 0],
            }}
            transition={{
              duration: 4.5,
              delay: 0.2,
              ease: 'easeOut',
            }}
          />
        </>
      )}

      <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-10">
        <motion.div
          className="flex items-center gap-2 font-display font-semibold"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
          <motion.span
            className="size-2.5 rounded-full bg-accent shadow-[0_0_20px_var(--acid)]"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: [1, 1.45, 1],
                    opacity: [1, 0.75, 1],
                  }
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          Max Schröder
        </motion.div>

        <motion.div
          className="hidden items-center gap-8 text-sm text-muted-foreground md:flex"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
          <a href="#skills">Skills</a>
          <a href="#about" className="transition hover:text-foreground">
            About
          </a>
          <a href="#projects" className="transition hover:text-foreground">
            Work
          </a>
        </motion.div>

        <motion.a
          href="#footer"
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition hover:opacity-90"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}>
          Let's talk
        </motion.a>
      </nav>

      <div className="relative mx-auto max-w-7xl px-6 pb-32 pt-16 md:px-10 md:pt-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{
            duration: 0.7,
            delay: 0.25,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground">
          <Sparkles className="size-3 text-accent" />
          Available for new projects
        </motion.div>

        <h1 className="font-display text-6xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-8xl lg:text-9xl">
          <motion.span
            className="block origin-left"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.8,
              delay: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}>
            Crafting digital
          </motion.span>

          <motion.span
            className="block origin-left"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.8,
              delay: 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}>
            experiences that{' '}
            <span className="relative inline-block text-accent">
              move.
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={shouldReduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 1.25,
                  ease: [0.16, 1, 0.3, 1],
                }}>
                <motion.path
                  d="M2 6 Q 50 2 100 5 T 198 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </motion.span>
        </h1>

        <div className="mt-12 grid items-end gap-10 md:grid-cols-[1.5fr_1fr]">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.75,
              delay: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            A fullstack developer building thoughtful interfaces, scalable backends, motion-rich
            product experiences, and the occasional weird experiment.
          </motion.p>

          <motion.a
            href="#projects"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.75,
              delay: 0.95,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    y: -3,
                    scale: 1.015,
                  }
            }
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="group inline-flex items-center justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-4 text-sm transition-all hover:border-accent hover:bg-accent hover:text-accent-foreground">
            <span className="font-medium">See selected work</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </motion.a>
        </div>

        <motion.div
          className="mt-24 grid grid-cols-2 gap-6 md:grid-cols-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.09,
                delayChildren: 1.15,
              },
            },
          }}>
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: {
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 24,
                  scale: shouldReduceMotion ? 1 : 0.96,
                  filter: shouldReduceMotion ? 'none' : 'blur(6px)',
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                },
              }}
              transition={{
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -4,
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                    }
              }
              className="glass rounded-2xl p-5">
              <div className="font-display text-3xl font-semibold">
                <CountUp value={stat.value} suffix={stat.suffix} duration={5000} />
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
