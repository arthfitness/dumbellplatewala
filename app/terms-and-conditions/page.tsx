import type { Metadata } from "next";
import LegalLayout from "@/components/legal/LegalLayout";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      updated="20 July 2026"
      sections={[
        {
          heading: "Acceptance of Terms",
          body: [
            `By accessing and using this website, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please discontinue use of the site.`,
          ],
        },
        {
          heading: "Orders & Pricing",
          body: [
            "All orders are subject to confirmation and availability. Prices listed are indicative MRPs and may vary for bulk, export or customised orders. Final pricing will be confirmed in writing before dispatch.",
          ],
        },
        {
          heading: "Intellectual Property",
          body: [
            `All content on this website, including text, graphics, logos and images, is the property of ${site.legalName} unless otherwise stated, and may not be reproduced without written permission.`,
          ],
        },
        {
          heading: "Limitation of Liability",
          body: [
            `${site.legalName} shall not be liable for any indirect, incidental or consequential damages arising from the use of this website or its content.`,
          ],
        },
        {
          heading: "Governing Law",
          body: [
            "These terms are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts in New Delhi.",
          ],
        },
      ]}
    />
  );
}
