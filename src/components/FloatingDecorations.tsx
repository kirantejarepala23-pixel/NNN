import { motion } from "framer-motion";
import { useMemo } from "react";

interface FloatingDecorationsProps {
  category: string;
}

// Category-to-decoration mapping
const categoryDecorations: Record<string, { emojis: string[]; colors: string[] }> = {
  Beach: {
    emojis: ["🦋", "🐚", "🌊", "🏖️", "🌺"],
    colors: ["hsl(195 80% 55%)", "hsl(180 60% 50%)", "hsl(200 70% 60%)"],
  },
  Hill: {
    emojis: ["🦋", "🌸", "🌿", "🍃", "🌻"],
    colors: ["hsl(150 60% 45%)", "hsl(120 50% 50%)", "hsl(80 55% 55%)"],
  },
  Heritage: {
    emojis: ["🎈", "🏵️", "🪔", "✨", "🎇"],
    colors: ["hsl(35 80% 50%)", "hsl(25 85% 55%)", "hsl(45 90% 55%)"],
  },
  Temple: {
    emojis: ["🌺", "🪷", "🌸", "🪔", "✨"],
    colors: ["hsl(350 70% 55%)", "hsl(330 65% 50%)", "hsl(15 80% 55%)"],
  },
  Adventure: {
    emojis: ["🎈", "🦅", "⛰️", "🌟", "🎒"],
    colors: ["hsl(270 65% 55%)", "hsl(290 60% 50%)", "hsl(250 70% 60%)"],
  },
  Wildlife: {
    emojis: ["🦋", "🌿", "🍂", "🦜", "🌳"],
    colors: ["hsl(100 55% 40%)", "hsl(120 50% 45%)", "hsl(80 60% 50%)"],
  },
  Spiritual: {
    emojis: ["🪷", "🌺", "🪔", "✨", "🕉️"],
    colors: ["hsl(40 85% 55%)", "hsl(30 80% 50%)", "hsl(50 90% 55%)"],
  },
  Desert: {
    emojis: ["🎈", "🌵", "✨", "🐪", "🌅"],
    colors: ["hsl(25 85% 50%)", "hsl(35 80% 55%)", "hsl(15 75% 50%)"],
  },
  Lake: {
    emojis: ["🦋", "🌸", "🌊", "🦢", "💧"],
    colors: ["hsl(210 75% 55%)", "hsl(200 70% 50%)", "hsl(190 65% 55%)"],
  },
  General: {
    emojis: ["🦋", "🎈", "🌸", "✨", "🌺"],
    colors: ["hsl(30 85% 52%)", "hsl(180 35% 30%)", "hsl(14 70% 55%)"],
  },
};

const FloatingDecorations = ({ category }: FloatingDecorationsProps) => {
  const decorations = categoryDecorations[category] || categoryDecorations.General;

  const items = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      emoji: decorations.emojis[i % decorations.emojis.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 14 + Math.random() * 16,
      duration: 8 + Math.random() * 12,
      delay: Math.random() * 6,
    }));
  }, [category]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {items.map((item) => (
        <motion.span
          key={item.id}
          className="absolute select-none opacity-20"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: `${item.size}px`,
          }}
          animate={{
            y: [0, -30, 10, -20, 0],
            x: [0, 15, -10, 20, 0],
            rotate: [0, 15, -10, 8, 0],
            opacity: [0.15, 0.3, 0.2, 0.25, 0.15],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  );
};

export default FloatingDecorations;
