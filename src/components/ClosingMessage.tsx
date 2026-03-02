import { motion } from "framer-motion";

export function ClosingMessage() {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-(--color-cream) to-(--color-blush)/60">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-2xl mx-auto text-center"
      >
        <p className="text-lg sm:text-xl md:text-2xl text-(--color-ink)/90 font-medium leading-relaxed">
          Here&apos;s to an amazing year ahead — may it be full of joy, success &
          everything you wish for.
        </p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-2xl sm:text-3xl text-(--color-rose-deep)"
        >
          ♥
        </motion.p>
      </motion.div>
    </section>
  );
}
