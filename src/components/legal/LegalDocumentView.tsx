import Link from "next/link";
import {
  EMFSYSTEM_ENTITY,
  LEGAL_DOCUMENTS_NAV,
  type LegalDocument,
} from "@/data/legal";

interface LegalDocumentViewProps {
  document: LegalDocument;
}

function renderParagraphWithLinks(text: string) {
  const email = EMFSYSTEM_ENTITY.contactEmail;
  const deletionToken = "Exclusão de Dados (/exclusao-de-dados)";

  if (text.includes(email)) {
    const [before, ...rest] = text.split(email);
    const after = rest.join(email);
    return (
      <>
        {before}
        <a
          href={`mailto:${email}`}
          className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
        >
          {email}
        </a>
        {after}
      </>
    );
  }

  if (text.includes(deletionToken)) {
    const [before, ...rest] = text.split(deletionToken);
    const after = rest.join(deletionToken);
    return (
      <>
        {before}
        <Link
          href="/exclusao-de-dados"
          className="font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
        >
          Exclusão de Dados
        </Link>
        {after}
      </>
    );
  }

  return text;
}

export function LegalDocumentView({ document }: LegalDocumentViewProps) {
  return (
    <article className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            {EMFSYSTEM_ENTITY.brand} · Documentos Institucionais
          </p>
          <p className="font-mono text-xs text-muted">
            Última atualização: {document.lastUpdated}
          </p>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {document.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          {document.intro}
        </p>

        <nav
          aria-label="Documentos legais do EMFSYSTEM"
          className="mt-6 flex flex-wrap gap-2"
        >
          {LEGAL_DOCUMENTS_NAV.map((item) => {
            const isCurrent = item.href === document.slug;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={
                  isCurrent
                    ? "inline-flex min-h-10 items-center rounded-md border border-accent bg-accent-soft px-3.5 py-2 text-sm font-semibold text-foreground transition-colors"
                    : "inline-flex min-h-10 items-center rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:border-accent/60 hover:text-foreground"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <nav
        aria-label="Índice de seções"
        className="mt-8 rounded-xl border border-border bg-surface p-5 sm:p-6"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
          Navegação rápida
        </p>
        <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          {document.sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="inline-block py-0.5 text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-10 space-y-10">
        {document.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`heading-${section.id}`}
            className="scroll-mt-24 border-b border-border/70 pb-8 last:border-b-0 last:pb-0"
          >
            <h2
              id={`heading-${section.id}`}
              className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
            >
              {section.title}
            </h2>

            {section.paragraphs && (
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{renderParagraphWithLinks(paragraph)}</p>
                ))}
              </div>
            )}

            {section.list && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
                {section.list.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}

            {section.subsections && (
              <div className="mt-5 space-y-5">
                {section.subsections.map((subsection) => (
                  <div
                    key={subsection.title}
                    className="rounded-lg border border-border bg-surface/60 p-4 sm:p-5"
                  >
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {subsection.title}
                    </h3>
                    {subsection.paragraphs && (
                      <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                        {subsection.paragraphs.map((paragraph, index) => (
                          <p key={index}>{renderParagraphWithLinks(paragraph)}</p>
                        ))}
                      </div>
                    )}
                    {subsection.list && (
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
                        {subsection.list.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      <footer className="mt-12 rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-semibold text-foreground">
              {EMFSYSTEM_ENTITY.brand} · Responsável: {EMFSYSTEM_ENTITY.operatorName}
            </p>
            <p className="mt-1 text-xs text-muted">
              Contato para privacidade e suporte institucional:{" "}
              <a
                href={`mailto:${EMFSYSTEM_ENTITY.contactEmail}`}
                className="underline underline-offset-4 transition-colors hover:text-accent"
              >
                {EMFSYSTEM_ENTITY.contactEmail}
              </a>
            </p>
          </div>

          <nav
            aria-label="Outros documentos institucionais"
            className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium"
          >
            {LEGAL_DOCUMENTS_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.href === document.slug
                    ? "text-foreground underline underline-offset-4"
                    : "text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
                }
              >
                {item.shortLabel}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </article>
  );
}
