"use client";

import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  mileNumber?: string;
  mileLabel?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  className = "",
  mileNumber,
  mileLabel,
}: SectionHeadingProps) {
  return (
    <div className={`text-center mb-16 ${className}`}>
      {/* Mile marker badge */}
      {mileNumber && (
        <ScrollReveal animation="scaleIn">
          <div className="flex justify-center mb-5">
            <span className="mile-marker">
              <svg
                className="w-3 h-3"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              {mileLabel || `Mile ${mileNumber}`}
            </span>
          </div>
        </ScrollReveal>
      )}

      <ScrollReveal animation="fadeUp">
        <h2 className="heading-section sunset-gradient-text mb-4">{title}</h2>
      </ScrollReveal>

      {subtitle && (
        <ScrollReveal animation="fadeUp" delay={0.15}>
          <p className="body-large max-w-2xl mx-auto">{subtitle}</p>
        </ScrollReveal>
      )}

      <ScrollReveal animation="scaleIn" delay={0.3}>
        <div className="road-line-horizontal max-w-xs mx-auto mt-6" />
      </ScrollReveal>
    </div>
  );
}
