import { motion } from 'motion/react';
import * as React from 'react';

export default function TitleComponent({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
      <motion.span
        aria-hidden
        className="size-1.5 rounded-full bg-accent shadow-[0_0_20px_var(--acid)]"
        animate={{
          scale: [1, 1.45, 1],
          opacity: [1, 0.75, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <span>{title}</span>
    </div>
  );
}
