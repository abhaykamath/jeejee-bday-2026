import { motion } from "framer-motion";

// Add your photos to the public folder as photo1.jpg, photo2.jpg, … photo8.jpg
const PHOTOS = [
  "/photo1.JPG",
  "/photo2.JPG",
  "/photo3.JPG",
  "/photo4.JPG",
  "/photo9.JPG",
  "/photo5.JPG",
  "/photo6.JPG",
  "/photo7.JPG",
  "/photo8.JPG",
  "/photo10.jpg",
  "/photo11.jpg",
  "/photo12.jpg",
  "/photo13.jpg",
  "/photo14.jpg",
  "/photo15.jpg",
  "/photo16.jpg",
  "/photo17.jpg",
  "/photo18.jpg",
  "/photo19.jpg",
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const card = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function PhotoGallery() {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-(--color-blush)/40">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="text-center mb-10 sm:mb-12"
      >
        <h2 className="text-2xl sm:text-3xl font-semibold text-(--color-ink)">
          Some of our favourite moments
        </h2>
        <p className="mt-2 text-(--color-charcoal)/70 text-sm sm:text-base">
          Cheers to many more
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto"
      >
        {PHOTOS.map((src, i) => (
          <motion.article
            key={src}
            variants={card}
            className="group relative aspect-4/5 rounded-2xl overflow-hidden bg-(--color-rose)/10 shadow-md"
          >
            <img
              src={src}
              alt={`Bhavya ${i + 1}`}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = "flex";
              }}
            />
            <div
              className="absolute inset-0 flex items-center justify-center bg-(--color-blush) text-(--color-rose-deep) text-sm"
              style={{ display: "none" }}
              aria-hidden
            >
              Photo {i + 1}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
