"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/content/site";
import { WhatsappIcon } from "@/components/shared/SocialIcons";
import { analytics } from "@/lib/analytics";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={site.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onClick={() => analytics.whatsappClick("floating_button")}
      initial={{ opacity: 0, y: 16, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="fixed bottom-6 left-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-colors hover:bg-[#1fbd5a]"
    >
      <WhatsappIcon size={24} />
    </motion.a>
  );
}
