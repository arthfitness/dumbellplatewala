import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerLegalNav, mainNav } from "@/lib/content/nav";
import { site } from "@/lib/content/site";
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsappIcon, YoutubeIcon } from "@/components/shared/SocialIcons";

const socialLinks = [
  { href: site.social.facebook, icon: FacebookIcon, label: "Facebook" },
  { href: site.social.youtube, icon: YoutubeIcon, label: "YouTube" },
  { href: site.social.instagram, icon: InstagramIcon, label: "Instagram" },
  { href: site.social.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-16 w-16 items-center justify-center rounded-lg bg-white p-1.5">
                <Image
                  src="/images/hero/arthfitness-logo.png"
                  alt="ArthFitness"
                  width={992}
                  height={812}
                  className="h-full w-full object-contain"
                />
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Operating from Naresh Park Industrial Area, New Delhi, we ensure prompt delivery of
              strength-training equipment across states and cities.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-flame-500 hover:bg-flame-500 hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
              Navigate
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {mainNav.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition-colors hover:text-flame-400">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {footerLegalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-flame-400">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-flame-500" />
                <span>{site.address.full}</span>
              </li>
              {site.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-2">
                  <Phone size={15} className="shrink-0 text-flame-500" />
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-flame-400">
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2">
                <Mail size={15} className="shrink-0 text-flame-500" />
                <a href={`mailto:${site.email}`} className="hover:text-flame-400">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <WhatsappIcon size={15} className="shrink-0 text-flame-500" />
                <a href={site.whatsappLink} target="_blank" rel="noreferrer" className="hover:text-flame-400">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} {site.legalName}. All Rights Reserved.</p>
          <p>A recreation built for demonstration purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
