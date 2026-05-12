import { useEffect, useState } from 'react';

type CountUpProps = {
  value: number;
  duration?: number;
  delay?: number;
  suffix?: string;
  prefix?: string;
};

export default function CountUp({value, duration = 800, delay = 0, suffix = '', prefix = '',}: CountUpProps) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let timeoutId: number;
    let animationFrameId: number;

    setDisplay(0);

    const startAnimation = () => {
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
    };

    timeoutId = window.setTimeout(startAnimation, delay);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrameId);
    };
  }, [value, duration, delay]);

  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}