import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms for the AURELIA demonstration website. Illustrative content for a fictional luxury resort concept.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms & Conditions"
      updated="1 November 2026"
      intro="These terms govern use of the AURELIA demonstration website. AURELIA is a fictional brand; no accommodation, dining, event, or travel service is offered or sold through this site."
      sections={[
        {
          heading: "Demonstration content",
          body: [
            "Room names, rates, amenities, guest stories, photography, contact details, and property descriptions are illustrative content created for a commercial web design demonstration. They do not describe an operating resort and should not be relied on for travel planning.",
          ],
        },
        {
          heading: "Enquiries are not bookings",
          body: [
            "Submitting the booking enquiry form sends a message to the demonstration's configured destination. It does not create a reservation, take payment, or guarantee availability. No contract for accommodation is formed through this website.",
          ],
        },
        {
          heading: "Acceptable use",
          body: [
            "You agree not to submit unlawful, misleading, or abusive content, attempt to interfere with the site's operation, or use automated tools to submit forms. Rate limiting and spam protection are applied to public form endpoints.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "The AURELIA name, written content, and design treatment are presented for demonstration purposes. Concept photography is AI-generated. No real resort, photographer, or brand is represented.",
          ],
        },
        {
          heading: "Liability and governing law",
          body: [
            "The site is provided as is, without warranties of any kind. To the extent permitted by law, no liability is accepted for losses arising from use of this demonstration. Any dispute would be governed by the laws applicable to the site operator, and these terms are illustrative only.",
          ],
        },
        {
          heading: "Contact",
          body: [
            "Questions about these terms can be directed to reservations@aurelia.example. This is a fictional address.",
          ],
        },
      ]}
    />
  );
}
