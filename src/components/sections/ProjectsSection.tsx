"use client";

import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/portfolio";
import { motion } from "framer-motion";

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Projects"
          subtitle="Landmarks built along the route"
          mileNumber="04"
        />

        <div className="space-y-20">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              animation={index % 2 === 0 ? "fadeLeft" : "fadeRight"}
              delay={0.1}
            >
              <motion.div
                className={`flex flex-col ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } gap-8 items-center`}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.4 }}
              >
                {/* Project visual */}
                <div className="flex-1 w-full">
                  <div
                    className="relative rounded-2xl overflow-hidden aspect-video glass"
                    style={{
                      boxShadow: `0 0 40px ${project.color}15, 0 20px 60px rgba(0,0,0,0.3)`,
                    }}
                  >
                    {/* Gradient background as project visual */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${project.color}20 0%, ${project.color}05 50%, rgba(13,10,26,0.8) 100%)`,
                      }}
                    />

                    {/* Project icon/number */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <span
                          className="text-7xl md:text-8xl font-black opacity-10"
                          style={{
                            fontFamily: "var(--font-heading)",
                            color: project.color,
                          }}
                        >
                          0{project.id}
                        </span>
                      </div>
                    </div>

                    {/* Shimmer effect */}
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        background: `linear-gradient(45deg, transparent 30%, ${project.color}10 50%, transparent 70%)`,
                      }}
                    />

                    {/* Reflection at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />

                    {/* Road-themed corner badge */}
                    <div className="absolute top-4 left-4">
                      <span className="mile-marker text-[0.6rem]">
                        Stop {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project info */}
                <div className="flex-1 w-full">
                  {/* Project number */}
                  <span
                    className="text-xs font-bold tracking-[0.3em] uppercase mb-2 block"
                    style={{ color: project.color }}
                  >
                    Project 0{project.id}
                  </span>

                  <h3 className="heading-card text-warm-white text-xl md:text-2xl mb-4">
                    {project.title}
                  </h3>

                  <p className="body-regular mb-6">{project.description}</p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1.5 rounded-full font-medium"
                        style={{
                          backgroundColor: `${project.color}15`,
                          color: project.color,
                          border: `1px solid ${project.color}25`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-warm-white/60 hover:text-sun-gold transition-colors duration-300 group"
                    >
                      <svg
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-warm-white/60 hover:text-sun-gold transition-colors duration-300 group"
                    >
                      <svg
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                        />
                      </svg>
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
