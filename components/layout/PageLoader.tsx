"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { markPageLoaderDone } from "@/lib/loader-state";

const PRESS_DURATION = 1.05;
const HIDE_DELAY = 1450;
const EASE = "circOut" as const;

type FigureProps = {
  stroke: string;
  fill: string;
  clipPath?: string;
};

function Dumbbell({ x, y, fill }: { x: number[]; y: number[]; fill: string }) {
  return (
    <motion.g
      initial={{ x: x[0], y: y[0] }}
      animate={{ x: x[1], y: y[1] }}
      transition={{ duration: PRESS_DURATION, ease: EASE }}
    >
      <rect x={-9} y={-2.5} width={18} height={5} rx={2} fill={fill} stroke="none" />
      <circle cx={-9} cy={0} r={6.5} fill={fill} stroke="none" />
      <circle cx={9} cy={0} r={6.5} fill={fill} stroke="none" />
    </motion.g>
  );
}

function LifterFigure({ stroke, fill, clipPath }: FigureProps) {
  return (
    <g clipPath={clipPath} strokeLinecap="round" strokeLinejoin="round">
      {/* ground shadow */}
      <ellipse cx="70" cy="159" rx="30" ry="5" fill={stroke} opacity={0.15} stroke="none" />

      {/* legs */}
      <line x1="70" y1="96" x2="53" y2="156" stroke={stroke} strokeWidth={8} />
      <line x1="70" y1="96" x2="87" y2="152" stroke={stroke} strokeWidth={8} />

      {/* torso */}
      <line x1="70" y1="34" x2="70" y2="96" stroke={stroke} strokeWidth={9} />

      {/* head */}
      <circle cx="70" cy="23" r="11" fill={fill} stroke="none" />

      {/* left arm: shoulder -> elbow -> hand, rack position rising to overhead lockout */}
      <motion.line
        x1="58"
        y1="40"
        stroke={stroke}
        strokeWidth={7}
        initial={{ x2: 38, y2: 58 }}
        animate={{ x2: 50, y2: 28 }}
        transition={{ duration: PRESS_DURATION, ease: EASE }}
      />
      <motion.line
        stroke={stroke}
        strokeWidth={7}
        initial={{ x1: 38, y1: 58, x2: 46, y2: 30 }}
        animate={{ x1: 50, y1: 28, x2: 56, y2: 4 }}
        transition={{ duration: PRESS_DURATION, ease: EASE }}
      />
      <Dumbbell x={[46, 56]} y={[30, 4]} fill={fill} />

      {/* right arm: mirrored */}
      <motion.line
        x1="82"
        y1="40"
        stroke={stroke}
        strokeWidth={7}
        initial={{ x2: 102, y2: 58 }}
        animate={{ x2: 90, y2: 28 }}
        transition={{ duration: PRESS_DURATION, ease: EASE }}
      />
      <motion.line
        stroke={stroke}
        strokeWidth={7}
        initial={{ x1: 102, y1: 58, x2: 94, y2: 30 }}
        animate={{ x1: 90, y1: 28, x2: 84, y2: 4 }}
        transition={{ duration: PRESS_DURATION, ease: EASE }}
      />
      <Dumbbell x={[94, 84]} y={[30, 4]} fill={fill} />
    </g>
  );
}

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), HIDE_DELAY);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={markPageLoaderDone}>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative h-[170px] w-[140px]"
          >
            <svg viewBox="0 0 140 170" className="h-full w-full overflow-visible">
              <defs>
                <clipPath id="loaderFillClip" clipPathUnits="userSpaceOnUse">
                  <motion.rect
                    x="0"
                    width="140"
                    initial={{ y: 170, height: 0 }}
                    animate={{ y: 0, height: 170 }}
                    transition={{ duration: PRESS_DURATION, ease: EASE, delay: 0.05 }}
                  />
                </clipPath>
              </defs>

              {/* outline figure, always visible */}
              <LifterFigure stroke="rgba(255,255,255,0.3)" fill="rgba(255,255,255,0.3)" />

              {/* colour fill rises up the figure as the press completes */}
              <LifterFigure stroke="#ff5a1f" fill="#ff5a1f" clipPath="url(#loaderFillClip)" />
            </svg>
          </motion.div>

          <motion.div
            className="flex items-baseline gap-1 font-heading text-3xl font-bold uppercase tracking-wide text-white"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Arth<span className="text-flame-500">Fitness</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
