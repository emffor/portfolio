import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/legal/LegalDocumentView";
import { TERMS_DOCUMENT } from "@/data/legal";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: TERMS_DOCUMENT.metaTitle,
  description: TERMS_DOCUMENT.metaDescription,
  alternates: {
    canonical: "/termos",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TERMS_DOCUMENT.metaTitle,
    description: TERMS_DOCUMENT.metaDescription,
    url: `${SITE_URL}/termos`,
    type: "article",
    locale: "pt_BR",
    siteName: SITE_NAME,
  },
};

export default function TermsOfUsePage() {
  return <LegalDocumentView document={TERMS_DOCUMENT} />;
}
