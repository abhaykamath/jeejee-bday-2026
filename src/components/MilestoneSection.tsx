import { motion } from "framer-motion";

export function MilestoneSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-(--color-gold)/20 text-(--color-gold) mb-6">
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M12 14l9-5-9-5-9 5 9 5z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
            />
          </svg>
        </div>
        <h2 className="text-xl sm:text-2xl font-semibold text-(--color-ink)">
          MBA · IIM Calcutta
        </h2>
        <p className="mt-2 text-(--color-charcoal)/80 text-base sm:text-lg">
          Congratulations on graduating — we&apos;re so proud of you!
        </p>
      </motion.div>
    </section>
  );
}
