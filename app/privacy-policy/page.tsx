import type { Metadata } from "next";
import LegalLayout from "@/components/legal/LegalLayout";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="20 July 2026"
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "When you use our contact form, we may collect your name, email address, phone number and any message you choose to share with us. We do not collect payment information through this website.",
          ],
        },
        {
          heading: "How We Use Your Information",
          body: [
            "Information submitted through our contact form is used solely to respond to your enquiry, prepare quotes, and follow up on orders. We do not sell or rent your personal information to third parties.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "This website may use basic cookies to improve browsing experience and understand site usage. You can disable cookies through your browser settings at any time.",
          ],
        },
        {
          heading: "Data Security",
          body: [
            `${site.legalName} takes reasonable measures to protect the information you share with us, but no method of transmission over the internet is completely secure.`,
          ],
        },
        {
          heading: "Contact Us",
          body: [
            `If you have questions about this Privacy Policy, please contact us at ${site.email}.`,
          ],
        },
      ]}
    />
  );
}
