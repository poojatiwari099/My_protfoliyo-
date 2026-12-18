import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed right-5 bottom-5 z-50 rounded-xl border border-[var(--border)] bg-surface/90 p-3 text-primary shadow-lg backdrop-blur-md transition hover:-translate-y-0.5"
          style={{ boxShadow: "0 10px 30px -12px var(--glow)" }}
        >
          <FiArrowUp size={18} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
