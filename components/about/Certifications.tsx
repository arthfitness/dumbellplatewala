import Image from "next/image";
import { ZoomIn } from "lucide-react";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

const certs = [1, 2, 3, 4].map((n) => ({
  id: n,
  image: `/images/about/certificate-${n}.jpg`,
}));

export default function Certifications() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Certified Quality" title="Our Certifications" />

        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {certs.map((cert, i) => (
            <RevealOnScroll key={cert.id} delay={i * 0.08}>
              <a
                href={cert.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`View certificate ${cert.id} full size`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-xl border border-border bg-white transition-shadow duration-300 hover:shadow-lg"
              >
                <Image
                  src={cert.image}
                  alt={`Certification ${cert.id}`}
                  fill
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 640px) 22vw, 45vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/40">
                  <ZoomIn
                    size={28}
                    className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
