import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Nuvin Solutions",
  description: "Learn how Nuvin Solutions collects, uses and protects information when you use our website or contact us.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what information we handle when you visit the Nuvin Solutions website or send us a project enquiry."
      sections={[
        {
          title: "Information you provide",
          content: (
            <p>
              If you use our contact form, we receive your name, email address, selected service and project message. You may also choose to provide your phone number and budget range. Please do not include passwords, payment card details or other sensitive information in your message.
            </p>
          ),
        },
        {
          title: "Information collected when you visit",
          content: (
            <p>
              We use Vercel Analytics and Speed Insights to understand website usage and performance. These tools may process technical information such as pages visited, referring page, browser or device details, and page performance measurements. Our hosting and security providers may also process technical logs needed to operate and protect the website.
            </p>
          ),
        },
        {
          title: "How we use information",
          content: (
            <ul>
              <li>To reply to your enquiry and discuss a possible project</li>
              <li>To understand and improve our website and its performance</li>
              <li>To protect the website, prevent misuse and meet legal obligations</li>
            </ul>
          ),
        },
        {
          title: "Who helps us process information",
          content: (
            <p>
              We use service providers to operate the website, measure its performance and deliver contact-form messages. Contact-form information is sent through Resend to our business inbox. These providers process information to provide their services and under their own privacy terms. We do not sell your contact-form information.
            </p>
          ),
        },
        {
          title: "How long we keep it",
          content: (
            <p>
              We keep enquiries for as long as needed to respond, manage our business records, meet legal requirements or resolve disputes. Technical data may be retained according to the settings and retention practices of the providers that process it.
            </p>
          ),
        },
        {
          title: "Your choices and requests",
          content: (
            <p>
              Depending on where you live, you may have rights to request access to, correction of or deletion of your personal information. To make a request or ask a question about this policy, email us at{" "}
              <a href={site.email ? `mailto:${site.email}` : "/contact"}>
                {site.email ?? "our contact form"}
              </a>.
            </p>
          ),
        },
        {
          title: "Third-party websites",
          content: (
            <p>
              Our website may link to other websites. Their privacy practices are governed by their own policies, so please review those policies before sharing information with them.
            </p>
          ),
        },
        {
          title: "Changes and contact",
          content: (
            <p>
              We may update this policy when our website or practices change. The latest version will appear on this page with its updated date. For privacy questions, contact{" "}
              <a href={site.email ? `mailto:${site.email}` : "/contact"}>
                {site.email ?? "our contact form"}
              </a>.
            </p>
          ),
        },
      ]}
    />
  );
}
