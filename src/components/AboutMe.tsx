import portrait from '@/assets/portrait.jpg';
import { Reveal } from '@/components/ui/reveal';
import Typewriter from 'typewriter-effect';
import TitleComponent from '@/components/ui/title.tsx';
import * as React from 'react';

export default function AboutMe() {
  return (
    <section id="about" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 text-xs uppercase tracking-widest text-muted-foreground">
          <TitleComponent title="02 — About" />
        </Reveal>

        <div className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
          <Reveal className="relative" delay={0.05}>
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/30 to-transparent blur-2xl" />

            <img
              src={portrait.src}
              alt="Portrait"
              width={896}
              height={1152}
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-3xl object-cover"
            />

            <div className="glass absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl px-4 py-3">
              <span className="text-sm font-medium">Hannover, DE</span>
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="size-2 animate-pulse rounded-full bg-accent" />
                Online
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.03em] md:text-7xl">
              About <span className="text-accent">me.</span>
            </h2>

            <div className="mt-8 max-w-prose space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                <h1 className="font-display flex gap-2 font-semibold">
                  I'm a{' '}
                  <span className="text-accent font-black">
                    <Typewriter
                      options={{
                        strings: [
                          'Developer',
                          'Student',
                          'Aviation Enthusiast',
                          'Tennis Player',
                          'Guitarist',
                        ],
                        autoStart: true,
                        loop: true,
                      }}
                    />
                  </span>
                </h1>
                let me introduce you to my world!
              </p>

              <p>
                Five years writing TypeScript, shipping React, breaking and fixing Postgres. I
                obsess over performance, micro-interactions, and the quiet polish that turns a site
                into a product.
              </p>

              <p>Off-keyboard: long walks, analog cameras, and very strong espresso.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
