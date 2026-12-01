import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use | Nuvin Solutions",
  description: "Read the terms that apply when you visit and use the Nuvin Solutions website.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="These terms cover your use of the Nuvin Solutions website. By using the website, you agree to use it responsibly and follow these terms."
      sections={[
        {
          title: "Website information",
          content: (
            <p>
              The website shares general information about Nuvin Solutions and our services. It is not a binding offer to provide services. Project scope, prices, timelines and other service terms are agreed separately in writing before work begins.
            </p>
          ),
        },
        {
          title: "Using this website",
          content: (
            <>
              <p>You agree not to misuse the website or interfere with its operation. In particular, do not:</p>
              <ul>
                <li>Use it for unlawful, fraudulent or harmful activity</li>
                <li>Attempt to gain unauthorised access to the website or its systems</li>
                <li>Upload malicious code or disrupt the website for other visitors</li>
                <li>Submit information that you do not have permission to share</li>
              </ul>
            </>
          ),
        },
        {
          title: "Our content and intellectual property",
          content: (
            <p>
              Unless stated otherwise, the website’s text, design, graphics and other materials belong to Nuvin Solutions or are used with permission. You may view and share links to public pages for personal or business reference, but you must not copy, republish, modify or commercially use our materials without our written permission. Third-party names and marks belong to their respective owners.
            </p>
          ),
        },
        {
          title: "Messages you send us",
          content: (
            <p>
              When you send an enquiry, you confirm that the information is accurate to the best of your knowledge and that you are allowed to share it. Sending an enquiry does not create a client relationship or guarantee that we will accept a project. Please do not send confidential or sensitive information through the website form.
            </p>
          ),
        },
        {
          title: "Availability and external links",
          content: (
            <p>
              We work to keep the website useful and available, but we do not guarantee that it will always be uninterrupted, error-free or completely up to date. Links to other websites are provided for convenience; we do not control or take responsibility for their content or practices.
            </p>
          ),
        },
        {
          title: "No warranties and limits of liability",
          content: (
            <p>
              To the extent allowed by applicable law, the website and its content are provided without guarantees of any kind. Nuvin Solutions is not responsible for losses arising from reliance on website information or inability to use the website, except where liability cannot legally be excluded or limited.
            </p>
          ),
        },
        {
          title: "Privacy and changes to these terms",
          content: (
            <p>
              Our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>
              {" "}explains how information is handled. We may update these terms from time to time; the latest version and its updated date will be posted here. Continued use of the website after a change means you accept the updated terms, to the extent allowed by law.
            </p>
          ),
        },
        {
          title: "Contact",
          content: (
            <p>
              If you have a question about these terms, contact us at{" "}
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
