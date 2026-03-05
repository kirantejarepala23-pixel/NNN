import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroCarouselProps {
  images: string[];
  alt: string;
  className?: string;
}

const kenBurnsVariants = [
  { scale: 1.15, x: "-3%", y: "-2%" },
  { scale: 1.2, x: "3%", y: "2%" },
  { scale: 1.18, x: "-2%", y: "3%" },
  { scale: 1.22, x: "2%", y: "-3%" },
  { scale: 1.16, x: "0%", y: "-2%" },
];

const HeroCarousel = ({ images, alt, className = "" }: HeroCarouselProps) => {
  const [current, setCurrent] = useState(0);
  const len = images.length;

  const next = useCallback(() => setCurrent((p) => (p + 1) % len), [len]);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + len) % len), [len]);

  useEffect(() => {
    if (len <= 1) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next, len]);

  if (len === 0) return null;

  const variant = kenBurnsVariants[current % kenBurnsVariants.length];

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <AnimatePresence mode="sync">
        <motion.img
          key={`${current}-${images[current]}`}
          src={images[current]}
          alt={`${alt} - Photo ${current + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.0 }}
          animate={{
            opacity: 1,
            scale: variant.scale,
            x: variant.x,
            y: variant.y,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.2, ease: "easeInOut" },
            scale: { duration: 8, ease: "easeOut" },
            x: { duration: 8, ease: "easeOut" },
            y: { duration: 8, ease: "easeOut" },
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&h=600&fit=crop";
          }}
        />
      </AnimatePresence>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent z-[1]" />

      {/* Navigation dots */}
      {len > 1 && (
        <>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[15] flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-primary-foreground w-6"
                    : "bg-primary-foreground/40 hover:bg-primary-foreground/70"
                }`}
                aria-label={`Go to photo ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-[15] p-2 rounded-full bg-card/60 backdrop-blur-md text-foreground hover:bg-card/90 transition-colors"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-[15] p-2 rounded-full bg-card/60 backdrop-blur-md text-foreground hover:bg-card/90 transition-colors"
            aria-label="Next photo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}
    </div>
  );
};

export default HeroCarousel;
