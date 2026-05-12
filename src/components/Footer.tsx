import { SiDiscord, SiGithub, SiX } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { ArrowRightIcon } from 'lucide-react';

export function Marquee() {
  const items = [
    'Available for new work',
    '✦',
    'Hannover / Remote',
    '✦',
    'Studio inquiries welcome',
    '✦',
  ];

  const loop = [...items, ...items, ...items, ...items];

  return (
    <section className="overflow-hidden border-y border-border py-8">
      <div className="marquee-x flex w-max gap-12 whitespace-nowrap font-display text-3xl font-medium tracking-tight md:text-5xl">
        {loop.map((t, i) => (
          <span key={i} className={i % 2 === 1 ? 'text-accent' : ''}>
            {t}
          </span>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  const socials = [
    {label: "GitHub", icon: SiGithub, link: "https://github.com/lalex1491"},
    {label: "Linkedin", icon: FaLinkedin, link: "https://www.linkedin.com/in/max-schr%C3%B6der-367382409/"},
    {label: "Twitter", icon: SiX, link: "https://x.com/lalex1491"},
    {label: "Discord", icon: SiDiscord, link: "https://discord.com/users/698037573376802836"}
  ]

  return (
    <footer className="px-6 md:px-10 py-16 pt-32 border-t-1 max-w-7xl mx-auto">
      <div className="rounded-3xl bg-card border border-border p-10 md:p-16 ambient">
        <div className="text-xs text-muted-foreground uppercase tracking-widest mb-6">
          Get in touch
        </div>
        <a
          href="mailto:maxschroeder-dev@gmx.de"
          className="font-display font-semibold text-5xl md:text-7xl tracking-[-0.03em] hover:text-accent transition flex items-center gap-5">
          Sent me an email <ArrowRightIcon size={64} className="animate-bounce-x" />
        </a>
        <div className="mt-12 flex w-full flex-wrap items-center justify-between gap-6 text-sm text-muted-foreground">
          <span>© 2026 — Built with care.</span>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {socials.map((social) => {
              const Icon = social.icon;

              return (
                <a href={social.link} className="flex items-center sm:gap-1 hover:text-foreground transition-all dur">
                  <Icon />
                  <span className="max-sm:hidden">{social.label}</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
