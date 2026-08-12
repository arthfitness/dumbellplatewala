import Image from "next/image";
import { ZoomIn } from "lucide-react";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

const certs = [
  {
    id: 1,
    image: "/images/about/certificate-1.jpg",
    name: "ISO 14001:2015",
    scope: "Environmental Management Systems",
    issuingBody: "RAPL (Royal Assessments Pvt. Ltd.)",
    number: "E2024017131",
    validUntil: "28 Jan 2027",
  },
  {
    id: 2,
    image: "/images/about/certificate-2.jpg",
    name: "ISO 9001:2015",
    scope: "Quality Management Systems",
    issuingBody: "RAPL (Royal Assessments Pvt. Ltd.)",
    number: "E2024017130",
    validUntil: "28 Jan 2027",
  },
  {
    id: 3,
    image: "/images/about/certificate-3.jpg",
    name: "ISO 45001:2018",
    scope: "Occupational Health and Safety Management Systems",
    issuingBody: "RAPL (Royal Assessments Pvt. Ltd.)",
    number: "E2024017132",
    validUntil: "28 Jan 2027",
  },
  {
    id: 4,
    image: "/images/about/certificate-4.jpg",
    name: "MSME ZED Bronze",
    scope: "Zero Defect Zero Effect Certification Scheme",
    issuingBody: "Ministry of Micro, Small & Medium Enterprises",
    number: "UDYAM-DL-11-0012063",
    validUntil: "19 Aug 2027",
  },
];

export default function Certifications() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Certified Quality" title="Our Certifications" />

        <RevealOnScroll className="mt-10">
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="bg-ink text-white">
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Certificate Name</th>
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Issuing Body</th>
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Number</th>
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Scope</th>
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Valid Until</th>
                </tr>
              </thead>
              <tbody>
                {certs.map((cert, idx) => (
                  <tr
                    key={cert.id}
                    className={`transition-colors hover:bg-flame-50 ${idx % 2 === 0 ? "bg-surface" : "bg-surface-alt"}`}
                  >
                    <td className="px-4 py-2.5 font-semibold text-ink">{cert.name}</td>
                    <td className="px-4 py-2.5 text-muted">{cert.issuingBody}</td>
                    <td className="px-4 py-2.5 text-muted">{cert.number}</td>
                    <td className="px-4 py-2.5 text-muted">{cert.scope}</td>
                    <td className="px-4 py-2.5 text-muted">{cert.validUntil}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {certs.map((cert, i) => (
            <RevealOnScroll key={cert.id} delay={i * 0.08}>
              <a
                href={cert.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${cert.name} certificate full size`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-xl border border-border bg-white transition-shadow duration-300 hover:shadow-lg"
              >
                <Image
                  src={cert.image}
                  alt={`${cert.name} certificate — ${cert.scope}, issued by ${cert.issuingBody}`}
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
