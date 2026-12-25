import { Link } from "@/i18n/navigation";
import { getLandingPage, guideAction } from "@/lib/landing-content";
import { isSelfSendSlug } from "@/lib/landing-routes";
import { getDraftingHref } from "@/lib/drafting-url";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import {
  LegalEyebrow,
  LegalCallout,
  LegalList,
  LegalMailLink,
  LegalMutedText,
  LegalPageStack,
  LegalParagraph,
  LegalReferenceNotice,
  LegalSection,
} from "@/components/marketing/LegalContent";
import { LegalPageHeader, LegalPageLayout } from "@/components/marketing/LegalPageLayout";
import { LEGAL_OPERATOR, LEGAL_SERVICE_NAME } from "@/lib/legal-config";
import { fedlexUrl, legalReferenceLabel } from "@/lib/landing/legal-sources";
import { contentRevision } from "@/lib/content-revisions";
import { buildMarketingMetadata } from "@/lib/marketing-seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });

  return buildMarketingMetadata({
    locale,
    pathname: "/signature-requirements",
    title: t("signatureRequirements.title"),
    description: t("signatureRequirements.description"),
  });
}

export default async function SignatureRequirementsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams?: Promise<{ guide?: string | string[] }>;
}) {
  const { locale } = await params;
  const slug = (await searchParams)?.guide;
  const guide = typeof slug === "string" ? getLandingPage(locale, slug) : undefined;
  const draftHref =
    guide && !isSelfSendSlug(guide.slug) ? getDraftingHref(guide.slug) : undefined;
  const t = await getTranslations({ locale, namespace: "signatureRequirements" });
  const fedlexLanguage =
    locale === "en-CH" ? "en" : (locale.slice(0, 2) as "de" | "fr" | "it");
  const revision = contentRevision(locale, "/signature-requirements");
  const isEnglishReference = locale === "en-CH";

  return (
    <LegalPageLayout draftHref={draftHref} originGuide={guide?.slug}>
      {guide ? (
        <Link
          className="mb-4 inline-block underline underline-offset-4"
          href={`/vorlagen/${guide.slug}`}
        >
          ← {t("backToGuide")} · {guide.h1}
        </Link>
      ) : null}
      <LegalPageHeader
        title={t("pageTitle")}
        description={t("pageIntro", { service: LEGAL_SERVICE_NAME })}
        eyebrow={<LegalEyebrow>{t("informationalEyebrow")}</LegalEyebrow>}
        notice={
          !isEnglishReference ? (
            <LegalReferenceNotice>{t("translationNotice")}</LegalReferenceNotice>
          ) : undefined
        }
      />

      <LegalPageStack>
        <LegalCallout title={t("readThisFirst")}>
          <LegalList
            items={[
              t("callout.printedSignature"),
              t("callout.legalForm"),
              t("callout.notLegalAdvice"),
            ]}
          />
        </LegalCallout>

        <LegalSection title={t("sections.tiers.title")}>
          <LegalParagraph>{t("sections.tiers.intro")}</LegalParagraph>
          <LegalList
            items={[
              <span key="typed">
                <strong>{t("sections.tiers.typedName")}</strong> —{" "}
                {t("sections.tiers.typedBody")}
              </span>,
              <span key="drawn">
                <strong>{t("sections.tiers.drawnName")}</strong> —{" "}
                {t("sections.tiers.drawnBody")}
              </span>,
            ]}
          />
        </LegalSection>

        <LegalSection title={t("sections.whenRequired.title")}>
          <LegalParagraph>{t("sections.whenRequired.intro")}</LegalParagraph>
          <LegalParagraph>{t("sections.whenRequired.writtenForm")}</LegalParagraph>
          <LegalParagraph>
            <a
              href={fedlexUrl({ law: "OR", article: "14" }, fedlexLanguage)}
              className="underline underline-offset-4"
            >
              {t("sections.whenRequired.writtenFormSource")}
            </a>
            {/* Every article the paragraph cites links to its Fedlex text. */}
            {(["266l", "266o"] as const).map((article) => (
              <span key={article}>
                {" · "}
                <a
                  href={fedlexUrl({ law: "OR", article }, fedlexLanguage)}
                  className="underline underline-offset-4"
                >
                  {legalReferenceLabel({ law: "OR", article }, fedlexLanguage)}
                </a>
              </span>
            ))}
          </LegalParagraph>
          <LegalMutedText>{t("sections.whenRequired.disclaimer")}</LegalMutedText>
          {revision ? (
            <LegalMutedText>
              {t("sections.whenRequired.updated")}{" "}
              <time dateTime={revision}>{revision.split("-").reverse().join(".")}</time>
            </LegalMutedText>
          ) : null}
        </LegalSection>

        <LegalSection title={t("sections.contact.title")}>
          <LegalParagraph>
            {t("sections.contact.body", { service: LEGAL_SERVICE_NAME })}{" "}
            <LegalMailLink email={LEGAL_OPERATOR.supportEmail} />
          </LegalParagraph>
        </LegalSection>
        {guide ? (
          <div className="flex flex-wrap items-center gap-4">
            <Link
              className="underline underline-offset-4"
              href={`/vorlagen/${guide.slug}`}
            >
              ← {t("backToGuide")}
            </Link>
            {draftHref ? (
              <Link href={draftHref} className="btn-primary">
                {guideAction(locale, guide.slug)}
              </Link>
            ) : null}
          </div>
        ) : null}
      </LegalPageStack>
    </LegalPageLayout>
  );
}
