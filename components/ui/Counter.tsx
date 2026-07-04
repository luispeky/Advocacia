"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

type CounterProps = {
  end: number;
  suffix?: string;
  duration?: number;
};

export default function Counter({
  end,
  suffix = "",
  duration = 2.5,
}: CounterProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  return (
    <div ref={ref}>
      {inView && (
        <CountUp
          end={end}
          duration={duration}
          suffix={suffix}
        />
      )}
    </div>
  );
}