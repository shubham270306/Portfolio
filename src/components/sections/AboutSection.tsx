"use client";

import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { personalInfo } from "@/data/portfolio";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({
  value,
  suffix = "",
  decimals = 0,
}: {
  value: number;
  suffix: string;
  decimals?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      const progress = current / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * value);

      if (current >= steps) {
        setCount(value);
        clearInterval(timer);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : Math.round(count)}
      {suffix}
    </span>
  );
}

const quickStats = [
  { label: "Technologies", value: 15, suffix: "+" },
  { label: "Certifications", value: 3, suffix: "" },
  { label: "SPI Score", value: 8.65, suffix: "", decimals: 2 },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="The beginning of a passionate journey in technology"
          mileNumber="01"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar placeholder */}
          <ScrollReveal animation="fadeLeft">
            <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80">
              {/* Glowing ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sun-gold/30 via-sunset-orange/20 to-twilight-purple/30 animate-gentle-pulse" />
              <div className="absolute inset-2 rounded-full glass-warm flex items-center justify-center">
                <div className="text-center">
                  <span className="text-6xl md:text-7xl">👨‍💻</span>
                  <p className="text-warm-white/50 text-xs mt-2 font-medium">Shubham G.</p>
                </div>
              </div>
              {/* Decorative orbiting dot */}
              <motion.div
                className="absolute w-3 h-3 rounded-full bg-sun-gold shadow-[0_0_10px_rgba(255,179,71,0.6)]"
                style={{ top: "10%", left: "10%" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </ScrollReveal>

          {/* Bio text */}
          <div>
            <ScrollReveal animation="fadeRight">
              <p className="body-large mb-6 leading-relaxed">
                {personalInfo.about}
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fadeRight" delay={0.2}>
              <div className="glass-warm rounded-xl p-4 mb-6">
                <p className="text-sm text-sun-gold/80 font-medium mb-1 uppercase tracking-wide">
                  Career Objective
                </p>
                <p className="body-regular">
                  {personalInfo.careerObjective}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fadeRight" delay={0.3}>
              <div className="flex items-center gap-4 text-sm text-warm-white/60">
                <span className="flex items-center gap-1.5">
                  📍 {personalInfo.location}
                </span>
                <span className="w-1 h-1 rounded-full bg-sun-gold/40" />
                <span className="flex items-center gap-1.5">
                  ✉️ {personalInfo.email}
                </span>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Stats counters */}
        <div className="grid grid-cols-3 gap-6 mt-20">
          {quickStats.map((stat, i) => (
            <ScrollReveal key={stat.label} animation="fadeUp" delay={i * 0.1}>
              <div className="glass rounded-xl p-6 text-center hover:glass-warm transition-all duration-500">
                <div className="text-3xl md:text-4xl font-bold sunset-gradient-text mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <p className="text-warm-white/50 text-sm">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
