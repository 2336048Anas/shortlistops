import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShortlistOps | AI automations for UK recruitment agencies",
  description:
    "ShortlistOps helps UK recruitment agencies cut consultant admin and speed submissions with safe, approval-first AI workflow automations.",
  openGraph: {
    title: "ShortlistOps | AI automations for UK recruitment agencies",
    description:
      "We install safe AI automations for UK recruitment agencies in 14 days. Approvals and audit logs are built in.",
    url: "https://shortlistops.co.uk",
    siteName: "ShortlistOps",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "ShortlistOps",
    url: "https://shortlistops.co.uk",
    email: "hello@shortlistops.co.uk",
    address: {
      "@type": "PostalAddress",
      addressLocality: "London",
      addressCountry: "GB",
    },
    areaServed: "United Kingdom",
    sameAs: ["https://shortlistops.co.uk"],
  };

  return (
    <html lang="en-GB">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
