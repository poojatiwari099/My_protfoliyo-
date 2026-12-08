import { motion } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import CountUp from "./CountUp";

export default function StatCard({
  index,
  label,
  value,
  suffix = "",
  active = false,
}) {
  const reducedMotion = usePrefersReducedMotion();
  const paddedIndex = String(index).padStart(2, "0");

  return (
    <motion.div
      className="glass-glow flex h-full min-h-[120px] flex-col justify-between rounded-2xl p-5 sm:min-h-[136px] sm:p-6"
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -4,
              boxShadow: "0 16px 36px -18px var(--glow)",
            }
      }
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
    >
      <span className="text-[11px] font-semibold tracking-[0.18em] text-primary/80">
        {paddedIndex}
      </span>

      <p className="font-display text-3xl leading-none font-bold text-gradient sm:text-4xl">
        <CountUp value={value} suffix={suffix} active={active} />
      </p>

      <p className="text-xs font-semibold tracking-wide text-muted uppercase">
        {label}
      </p>
    </motion.div>
  );
}
