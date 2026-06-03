"use client";

import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { skills } from "@/data/portfolio";
import { motion } from "framer-motion";
import { useState } from "react";

const categoryLabels: Record<string, { label: string; color: string }> = {
  frontend: { label: "Frontend", color: "#FFB347" },
  backend: { label: "Backend", color: "#FF8C00" },
  databases: { label: "Databases", color: "#FF6B35" },
  languages: { label: "Languages", color: "#E8543E" },
  tools: { label: "Tools & Platforms", color: "#C97B63" },
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const allCategories = Object.entries(skills);

  return (
    <section id="skills" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="Tools in the toolkit for every stretch of road"
          mileNumber="03"
        />

        {/* Category filters */}
        <ScrollReveal animation="fadeUp" className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === null
                  ? "bg-gradient-to-r from-sun-gold to-amber-glow text-dark-surface shadow-[0_0_20px_rgba(255,179,71,0.3)]"
                  : "glass text-warm-white/60 hover:text-warm-white hover:bg-white/10"
              }`}
            >
              All
            </button>
            {Object.entries(categoryLabels).map(([key, { label }]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === key
                    ? "bg-gradient-to-r from-sun-gold to-amber-glow text-dark-surface shadow-[0_0_20px_rgba(255,179,71,0.3)]"
                    : "glass text-warm-white/60 hover:text-warm-white hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Skills grid */}
        <div className="space-y-12">
          {allCategories
            .filter(([key]) => !activeCategory || key === activeCategory)
            .map(([categoryKey, categorySkills], catIndex) => (
              <div key={categoryKey}>
                <ScrollReveal animation="fadeUp" delay={catIndex * 0.1}>
                  <h3
                    className="text-sm font-semibold tracking-[0.2em] uppercase mb-6 text-center"
                    style={{ color: categoryLabels[categoryKey].color }}
                  >
                    {categoryLabels[categoryKey].label}
                  </h3>
                </ScrollReveal>

                <div className="flex flex-wrap justify-center gap-4">
                  {categorySkills.map((skill, skillIndex) => (
                    <ScrollReveal
                      key={`${categoryKey}-${skill.name}`}
                      animation="scaleIn"
                      delay={catIndex * 0.1 + skillIndex * 0.05}
                    >
                      <motion.div
                        className="group relative"
                        whileHover={{ scale: 1.1, y: -5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      >
                        <div
                          className="glass-warm rounded-2xl px-5 py-4 flex flex-col items-center gap-2 min-w-[100px] cursor-default transition-all duration-500"
                          style={{
                            borderColor: `${categoryLabels[categoryKey].color}20`,
                          }}
                        >
                          {/* Glow effect on hover */}
                          <div
                            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                            style={{
                              boxShadow: `0 0 30px ${categoryLabels[categoryKey].color}30, 0 0 60px ${categoryLabels[categoryKey].color}15`,
                            }}
                          />

                          <span className="text-2xl">{skill.icon}</span>
                          <span className="text-xs font-medium text-warm-white/80 whitespace-nowrap">
                            {skill.name}
                          </span>
                        </div>

                        {/* Connector dot */}
                        <div
                          className="absolute -top-1 -right-1 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{ backgroundColor: categoryLabels[categoryKey].color }}
                        />
                      </motion.div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
