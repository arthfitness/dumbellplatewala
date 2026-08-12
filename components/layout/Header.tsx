"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { mainNav } from "@/lib/content/nav";
import { site } from "@/lib/content/site";
import { cn } from "@/lib/utils";
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsappIcon, YoutubeIcon } from "@/components/shared/SocialIcons";

const socialLinks = [
  { href: site.social.facebook, icon: FacebookIcon, label: "Facebook" },
  { href: site.social.youtube, icon: YoutubeIcon, label: "YouTube" },
  { href: site.social.instagram, icon: InstagramIcon, label: "Instagram" },
  { href: site.social.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile drawer on route change (adjusting state during render,
  // per React's guidance, instead of an effect that fires a redundant extra render).
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top contact bar */}
      <div className="hidden bg-ink text-white/80 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <div className="flex items-center gap-6">
            <a href={`tel:${site.phones[0].replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-flame-400">
              <Phone size={13} /> {site.phones[0]}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-flame-400">
              <Mail size={13} /> {site.email}
            </a>
            <a
              href={site.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-flame-400"
            >
              <WhatsappIcon size={13} /> WhatsApp
            </a>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-flame-400"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={cn(
          "bg-ink/95 backdrop-blur transition-all duration-300",
          scrolled ? "shadow-lg shadow-black/20" : "",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8",
            scrolled ? "py-3" : "py-5",
          )}
        >
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-16 w-16 items-center justify-center rounded-lg bg-white p-1.5">
              <Image
                src="/images/hero/arthfitness-logo.png"
                alt="ArthFitness"
                width={992}
                height={812}
                priority
                sizes="64px"
                className="h-full w-full object-contain"
              />
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {mainNav.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDesktopDropdown(true)}
                  onMouseLeave={() => setDesktopDropdown(false)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium uppercase tracking-wide text-white/85 transition-colors hover:text-flame-400",
                      pathname.startsWith("/products") && "text-flame-400",
                    )}
                  >
                    {item.label}
                    <ChevronDown size={14} className={cn("transition-transform", desktopDropdown && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {desktopDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full w-56 -translate-x-1/2 overflow-hidden rounded-lg border border-white/10 bg-ink-soft p-2 shadow-xl"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-md px-3 py-2 text-sm text-white/80 transition-colors hover:bg-flame-500/15 hover:text-flame-400"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium uppercase tracking-wide text-white/85 transition-colors hover:text-flame-400",
                    pathname === item.href && "text-flame-400",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={site.paymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border-2 border-white/25 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 active:translate-y-0"
            >
              Pay Now
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-flame-500 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-flame-600 hover:shadow-lg hover:shadow-flame-500/30 active:translate-y-0"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-md text-white lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed right-0 top-0 z-40 h-full w-[82%] max-w-sm overflow-y-auto bg-ink p-6 pt-24 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            >
              <nav className="flex flex-col gap-1">
                {mainNav.map((item) =>
                  item.children ? (
                    <div key={item.label}>
                      <button
                        onClick={() => setMobileProductsOpen((v) => !v)}
                        className="flex w-full items-center justify-between rounded-md px-2 py-3 text-left text-base font-medium uppercase tracking-wide text-white"
                      >
                        {item.label}
                        <ChevronDown size={16} className={cn("transition-transform", mobileProductsOpen && "rotate-180")} />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileProductsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="block rounded-md px-2 py-2 text-sm text-white/70 hover:text-flame-400"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-md px-2 py-3 text-base font-medium uppercase tracking-wide text-white hover:text-flame-400"
                    >
                      {item.label}
                    </Link>
                  ),
                )}
              </nav>
              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70">
                <a href={`tel:${site.phones[0].replace(/\s/g, "")}`} className="flex items-center gap-2">
                  <Phone size={14} /> {site.phones[0]}
                </a>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2">
                  <Mail size={14} /> {site.email}
                </a>
                <div className="flex items-center gap-4 pt-2">
                  {socialLinks.map(({ href, icon: Icon, label }) => (
                    <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
