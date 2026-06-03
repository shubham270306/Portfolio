"use client";

import { useScroll, useTransform, MotionValue } from "framer-motion";
import { useEffect, useState } from "react";

export function useScrollProgress(): {
  scrollY: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
} {
  const { scrollY, scrollYProgress } = useScroll();
  return { scrollY, scrollYProgress };
}

export function useSunsetStage(): number {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent =
        window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight);
      setStage(Math.min(scrollPercent, 1));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return stage;
}

export function useActiveSection(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.3, rootMargin: "-10% 0px -10% 0px" }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sectionIds]);

  return activeSection;
}
