import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How the AURELIA demonstration website handles enquiry information. Illustrative policy content for a fictional resort.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy Policy"
      updated="1 November 2026"
      intro="AURELIA is a fictional resort brand created for this design demonstration. This policy describes how the demonstration website handles information you choose to share, and is provided as illustrative content rather than a live legal document."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "When you submit a booking enquiry or contact form, the site asks for your name, email address, phone number, country, travel dates, guest numbers, preferred suite, and any special requests. Newsletter sign-ups collect only an email address.",
            "The site does not use advertising cookies, third-party analytics, or tracking pixels in this demonstration.",
          ],
        },
        {
          heading: "How information is used",
          body: [
            "Enquiry details are used only to respond to your request. In the demonstration, enquiries are either forwarded to a configured email or webhook destination, or written to a local demo inbox. The confirmation screen always states which happened.",
            "We do not sell, rent, or share enquiry information with third parties for marketing.",
          ],
        },
        {
          heading: "Storage and retention",
          body: [
            "In local development, enquiries are stored as plain JSON lines in the project's .data directory, which is excluded from version control. In a connected deployment, delivery is handled by the configured email or automation provider under its own retention terms.",
            "Demonstration enquiries should not contain sensitive personal, financial, or health information.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            "You may ask for an enquiry to be corrected or removed by contacting the reservations address listed on the Contact page. Newsletter subscribers may unsubscribe at any time; the demonstration form does not send marketing email.",
          ],
        },
        {
          heading: "Contact",
          body: [
            "For privacy questions relating to this demonstration, write to reservations@aurelia.example. This address is fictional and does not reach an operating resort.",
          ],
        },
      ]}
    />
  );
}
