import { useEffect, useState } from 'react';

type CountUpProps = {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
};

export function CountUp({
                          value,
                          duration = 800,
                          suffix = '',
                          prefix = '',
                        }: CountUpProps) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const startTime = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easedProgress * value);

      setDisplay(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setDisplay(value);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [value, duration]);

  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}