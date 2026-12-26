import React, { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaHeart, FaRegHeart, FaRegEye } from "react-icons/fa";

// Remembers in the visitor's browser what they have viewed and hearted.
const remember = {
  get: (key) => {
    try { return localStorage.getItem(key) === "1"; } catch { return false; }
  },
  set: (key, on) => {
    try { on ? localStorage.setItem(key, "1") : localStorage.removeItem(key); } catch {}
  },
};

export function useBonusStats(viewedSlug) {
  const [stats, setStats] = useState(null);
  const [hearted, setHearted] = useState({});

  const send = useCallback(async (body) => {
    try {
      const response = await fetch("/api/bonus-stats", body && {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (data.enabled) setStats(data.stats);
      return Boolean(data.enabled);
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const key = `bonus-viewed:${viewedSlug}`;
    if (viewedSlug && !remember.get(key)) {
      remember.set(key, true); // count each visitor once
      send({ slug: viewedSlug, action: "view" }).then((ok) => ok || remember.set(key, false));
    } else {
      send();
    }
  }, [viewedSlug, send]);

  useEffect(() => {
    if (!stats) return;
    setHearted(Object.fromEntries(Object.keys(stats).map((slug) => [slug, remember.get(`bonus-hearted:${slug}`)])));
  }, [stats]);

  const toggleHeart = async (slug) => {
    const key = `bonus-hearted:${slug}`;
    const on = !remember.get(key);
    remember.set(key, on);
    setHearted((current) => ({ ...current, [slug]: on }));
    if (!(await send({ slug, action: on ? "heart" : "unheart" }))) {
      remember.set(key, !on);
      setHearted((current) => ({ ...current, [slug]: !on }));
    }
  };

  return { stats, hearted, toggleHeart };
}

const PINKS = ["#e0529c", "#ff7ac6", "#ffb3da", "#d178b0", "#f472b6"];

// A burst of pink sparkles and confetti flying out from the heart.
const Burst = ({ onDone }) => {
  const [pieces] = useState(() =>
    Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + Math.random() * 0.4;
      const distance = 30 + Math.random() * 50;
      return {
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        size: 6 + Math.random() * 8,
        spin: Math.random() * 360 - 180,
        duration: 0.8 + Math.random() * 0.5,
        color: PINKS[i % PINKS.length],
        shape: i % 3, // 0 sparkle, 1 confetti strip, 2 dot
      };
    })
  );

  useEffect(() => {
    const timer = setTimeout(onDone, 1400);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-10">
      {pieces.map(({ x, y, size, spin, duration, color, shape }, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={{
            width: shape === 1 ? size / 2.5 : size,
            height: size,
            marginLeft: -size / 2,
            marginTop: -size / 2,
            backgroundColor: color,
            borderRadius: shape === 2 ? "50%" : 1,
            clipPath: shape === 0 ? "polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)" : undefined,
          }}
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{ x, y: [0, y, y + 18], scale: [0, 1.3, 0.6], rotate: spin, opacity: [1, 1, 0] }}
          transition={{ duration, ease: "easeOut" }}
        />
      ))}
    </span>
  );
};

// The heart button. Sparkles only when a heart is added, not when it is removed.
const HeartButton = ({ on, count, onToggle }) => {
  const [burst, setBurst] = useState(0);
  const reduceMotion = useReducedMotion();
  const clearBurst = useCallback(() => setBurst(0), []);

  return (
    <span className="relative inline-flex">
      <motion.button
        type="button"
        onClick={() => {
          setBurst(on || reduceMotion ? 0 : Date.now());
          onToggle();
        }}
        whileTap={{ scale: 1.3 }}
        aria-pressed={on}
        aria-label={on ? "Remove your heart" : "Heart this bonus"}
        className="flex items-center gap-1.5 rounded-full px-2 py-1 hover:bg-[#fdf0ff]"
      >
        {on ? <FaHeart className="text-[#e0529c]" /> : <FaRegHeart />}
        {count.toLocaleString()}
      </motion.button>
      {burst > 0 && <Burst key={burst} onDone={clearBurst} />}
    </span>
  );
};

// Shows nothing until the counts have loaded.
const BonusStats = ({ slug, stats, hearted, toggleHeart }) => {
  if (!stats?.[slug]) return null;
  const { views, hearts } = stats[slug];
  const on = Boolean(hearted[slug]);

  return (
    <div className="flex items-center gap-4 font-poppins text-sm text-gray-500">
      <span className="flex items-center gap-1.5">
        <FaRegEye aria-hidden="true" />
        {views.toLocaleString()} {views === 1 ? "view" : "views"}
      </span>
      <HeartButton on={on} count={hearts} onToggle={() => toggleHeart(slug)} />
    </div>
  );
};

export default BonusStats;
