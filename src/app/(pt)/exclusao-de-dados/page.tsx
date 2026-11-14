import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/legal/LegalDocumentView";
import { DATA_DELETION_DOCUMENT } from "@/data/legal";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: DATA_DELETION_DOCUMENT.metaTitle,
  description: DATA_DELETION_DOCUMENT.metaDescription,
  alternates: {
    canonical: "/exclusao-de-dados",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: DATA_DELETION_DOCUMENT.metaTitle,
    description: DATA_DELETION_DOCUMENT.metaDescription,
    url: `${SITE_URL}/exclusao-de-dados`,
    type: "article",
    locale: "pt_BR",
    siteName: SITE_NAME,
  },
};

export default function DataDeletionPage() {
  return <LegalDocumentView document={DATA_DELETION_DOCUMENT} />;
}
