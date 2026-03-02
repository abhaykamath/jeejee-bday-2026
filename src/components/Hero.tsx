import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const itemScale = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

export function Hero() {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden">
      {/* Soft gradient orbs */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-(--color-rose)/20 blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-(--color-gold)/15 blur-[120px]" />
      </div>
      {/* Subtle floating accents */}
      <motion.span
        className="absolute top-[18%] left-[12%] text-(--color-rose)/30 text-2xl sm:text-3xl"
        aria-hidden
        animate={{ y: [0, -6, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        ♥
      </motion.span>
      <motion.span
        className="absolute top-[22%] right-[15%] text-(--color-gold)/40 text-xl sm:text-2xl"
        aria-hidden
        animate={{ y: [0, 6, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        ✦
      </motion.span>
      <motion.span
        className="absolute bottom-[28%] left-[10%] text-(--color-gold)/30 text-xl"
        aria-hidden
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        ✦
      </motion.span>
      <motion.span
        className="absolute bottom-[22%] right-[12%] text-(--color-rose)/25 text-2xl"
        aria-hidden
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      >
        ♥
      </motion.span>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center max-w-4xl mx-auto"
      >
        <motion.p
          variants={item}
          className="text-sm sm:text-base uppercase tracking-[0.35em] text-(--color-rose-deep) font-medium mb-4"
        >
          Happy Birthday
        </motion.p>
        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-(--color-ink) tracking-tight mb-2"
        >
          Bhavya Agrawal
        </motion.h1>
        <motion.div
          variants={itemScale}
          className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-(--color-gold) to-(--color-gold-light) text-(--color-ink) text-2xl sm:text-3xl font-bold shadow-lg mt-4"
        >
          26
        </motion.div>
        <motion.p
          variants={item}
          className="mt-6 text-lg sm:text-xl text-(--color-charcoal)/80"
        >
          Today you&apos;re 26 — here&apos;s to you!
        </motion.p>
      </motion.div>
    </section>
  );
}
