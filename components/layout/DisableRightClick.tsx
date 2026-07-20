"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Mirrors the common catalog-site pattern of blocking right-click/image-save,
 * with a brief toast so the behavior is visible rather than silently swallowed.
 */
export default function DisableRightClick() {
  const [toast, setToast] = useState(false);

  useEffect(() => {
    let toastTimer: ReturnType<typeof setTimeout>;
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setToast(true);
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => setToast(false), 1600);
    };
    document.addEventListener("contextmenu", onContextMenu);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      clearTimeout(toastTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm text-white shadow-lg"
        >
          Content is protected on this site.
        </motion.div>
      )}
    </AnimatePresence>
  );
}
