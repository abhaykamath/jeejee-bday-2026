import { motion } from "framer-motion";

export function Signature() {
  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 md:bottom-6 md:right-6 text-[11px] sm:text-xs text-(--color-charcoal)/50 font-medium tracking-wide z-20 pointer-events-none"
    >
      with love from Shruti & Abhay
    </motion.p>
  );
}
