"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const shapeEntrance: Variants = {
  hidden: { opacity: 0, y: -150 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 2.4, delay, ease: [0.23, 0.86, 0.39, 0.96], opacity: { duration: 1.2 } },
  }),
};

function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-white/[0.08]",
}: {
  className?: string;
  delay?: number;
  width?: number;
  height?: number;
  rotate?: number;
  gradient?: string;
}) {
  return (
    <motion.div
      custom={delay}
      initial="hidden"
      animate="visible"
      variants={shapeEntrance}
      style={{ rotate }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        style={{ width, height }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            "bg-gradient-to-r to-transparent",
            gradient,
            "backdrop-blur-[2px] border-2 border-white/[0.15]",
            "shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]",
            "after:absolute after:inset-0 after:rounded-full",
            "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]"
          )}
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Animated floating-shapes background (adapted from the "shape-landing-hero"
 * pattern) — five soft pill shapes drifting in, then bobbing forever, in
 * OtimizIA's purple palette instead of the original's rainbow gradients.
 * Absolutely positioned; drop it inside a `relative overflow-hidden` parent.
 */
export function AnimatedShapesBackground({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <ElegantShape
        delay={0.3}
        width={600}
        height={140}
        rotate={12}
        gradient="from-[#5c22e8]/[0.18]"
        className="left-[-10%] top-[10%] md:left-[-5%] md:top-[15%]"
      />
      <ElegantShape
        delay={0.5}
        width={500}
        height={120}
        rotate={-15}
        gradient="from-[#8b5cf6]/[0.16]"
        className="right-[-5%] top-[65%] md:right-[0%] md:top-[70%]"
      />
      <ElegantShape
        delay={0.4}
        width={300}
        height={80}
        rotate={-8}
        gradient="from-[#a78bfa]/[0.14]"
        className="bottom-[2%] left-[5%] md:bottom-[6%] md:left-[10%]"
      />
      <ElegantShape
        delay={0.6}
        width={200}
        height={60}
        rotate={20}
        gradient="from-[#6d3ef0]/[0.16]"
        className="right-[15%] top-[6%] md:right-[20%] md:top-[10%]"
      />
      <ElegantShape
        delay={0.7}
        width={150}
        height={40}
        rotate={-25}
        gradient="from-[#5c22e8]/[0.12]"
        className="left-[20%] top-[2%] md:left-[25%] md:top-[6%]"
      />
    </div>
  );
}
