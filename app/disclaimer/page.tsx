import type { Metadata } from "next";
import LegalLayout from "@/components/legal/LegalLayout";
import { site } from "@/lib/content/site";

export const metadata: Metadata = { title: "Disclaimer", alternates: { canonical: "/disclaimer" } };

export default function DisclaimerPage() {
  return (
    <LegalLayout
      title="Disclaimer"
      updated="20 July 2026"
      sections={[
        {
          heading: "General Information",
          body: [
            `The information provided on this website by ${site.legalName} is for general informational purposes only. All product specifications, weights, dimensions and pricing are indicative and may change without prior notice.`,
          ],
        },
        {
          heading: "Product Images & Illustrations",
          body: [
            "Product images used across this website are for illustrative purposes and may vary slightly from the actual product in colour, finish or packaging. Please confirm exact specifications with our sales team before placing an order.",
          ],
        },
        {
          heading: "No Warranty",
          body: [
            "While we strive to keep all information accurate and up to date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability or availability of the content on this website.",
          ],
        },
        {
          heading: "External Links",
          body: [
            "This website may contain links to external sites. We have no control over the content and nature of those sites and are not responsible for their content or practices.",
          ],
        },
      ]}
    />
  );
}
