"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function SunsetBackground() {
  const { scrollYProgress } = useScroll();

  // Much darker, more subdued sky — mostly near-black with very subtle warm tones
  const skyGradient = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35, 0.55, 0.75, 1],
    [
      "linear-gradient(180deg, #0a0808 0%, #0d0a09 20%, #15100c 45%, #1a120d 65%, #1f150e 85%, #24180f 100%)",
      "linear-gradient(180deg, #0a0808 0%, #0c0908 20%, #120e0b 45%, #17100c 65%, #1a120d 85%, #1f150e 100%)",
      "linear-gradient(180deg, #080707 0%, #0a0808 20%, #0e0b09 45%, #120e0b 65%, #15100c 85%, #17100c 100%)",
      "linear-gradient(180deg, #070606 0%, #090808 20%, #0c0a09 45%, #0e0b09 65%, #110e0b 85%, #120e0b 100%)",
      "linear-gradient(180deg, #060505 0%, #080707 20%, #0a0808 40%, #0c0a09 60%, #0e0b09 80%, #0f0c0a 100%)",
      "linear-gradient(180deg, #050404 0%, #060505 20%, #080707 40%, #0a0808 60%, #0b0909 80%, #0c0a09 100%)",
    ]
  );

  // Stars appear as we scroll deeper
  const starsOpacity = useTransform(scrollYProgress, [0, 0.5, 0.7, 1], [0, 0, 0.2, 0.5]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Sky gradient layer — dark and muted */}
      <motion.div className="absolute inset-0" style={{ background: skyGradient }} />

      {/* Very subtle warm ambient glow near bottom center (behind sun area) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 75%, rgba(180,100,30,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Stars layer */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: starsOpacity }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(1px 1px at 10% 10%, rgba(255,248,240,0.6) 50%, transparent 50%),
              radial-gradient(1.5px 1.5px at 25% 5%, rgba(255,248,240,0.4) 50%, transparent 50%),
              radial-gradient(1px 1px at 45% 15%, rgba(255,248,240,0.5) 50%, transparent 50%),
              radial-gradient(2px 2px at 60% 8%, rgba(255,248,240,0.3) 50%, transparent 50%),
              radial-gradient(1px 1px at 75% 20%, rgba(255,248,240,0.6) 50%, transparent 50%),
              radial-gradient(1.5px 1.5px at 90% 12%, rgba(255,248,240,0.4) 50%, transparent 50%),
              radial-gradient(1px 1px at 15% 25%, rgba(255,248,240,0.3) 50%, transparent 50%),
              radial-gradient(1px 1px at 35% 30%, rgba(255,248,240,0.5) 50%, transparent 50%),
              radial-gradient(1px 1px at 70% 28%, rgba(255,248,240,0.4) 50%, transparent 50%),
              radial-gradient(1.5px 1.5px at 85% 18%, rgba(255,248,240,0.3) 50%, transparent 50%),
              radial-gradient(1px 1px at 5% 35%, rgba(255,248,240,0.5) 50%, transparent 50%),
              radial-gradient(1px 1px at 50% 5%, rgba(255,248,240,0.6) 50%, transparent 50%),
              radial-gradient(1.5px 1.5px at 95% 25%, rgba(255,248,240,0.3) 50%, transparent 50%),
              radial-gradient(1px 1px at 30% 8%, rgba(255,248,240,0.4) 50%, transparent 50%)
            `,
          }}
        />
      </motion.div>
    </div>
  );
}
