import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/legal/LegalDocumentView";
import { PRIVACY_DOCUMENT } from "@/data/legal";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: PRIVACY_DOCUMENT.metaTitle,
  description: PRIVACY_DOCUMENT.metaDescription,
  alternates: {
    canonical: "/privacidade",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: PRIVACY_DOCUMENT.metaTitle,
    description: PRIVACY_DOCUMENT.metaDescription,
    url: `${SITE_URL}/privacidade`,
    type: "article",
    locale: "pt_BR",
    siteName: SITE_NAME,
  },
};

export default function PrivacyPolicyPage() {
  return <LegalDocumentView document={PRIVACY_DOCUMENT} />;
}
