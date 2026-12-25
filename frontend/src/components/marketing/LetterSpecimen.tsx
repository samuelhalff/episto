import type { Locale } from "../../i18n/routing";

/**
 * Homepage hero visual: an actual Episto letter produced by the real PDF render
 * pipeline (registered / EINSCHREIBEN sample), shown per UI language and cropped
 * to A4 content, with its text as the image alternative and a link to the
 * full-resolution file. The recipient block is blurred in the PNG and all WebP
 * sizes. The caption identifies the letter type and labels it as an example.
 *
 * SPECIMEN_COPY keeps the small per-locale labels still used by UseCaseGrid.
 */
export const SPECIMEN_COPY: Record<Locale, { subjectLabel: string; signatory: string }> =
  {
    "de-CH": { subjectLabel: "Betreff", signatory: "Martin Keller" },
    "fr-CH": { subjectLabel: "Objet", signatory: "Martin Rochat" },
    "it-CH": { subjectLabel: "Oggetto", signatory: "Martin Bernasconi" },
    "en-CH": { subjectLabel: "Subject", signatory: "Martin Keller" },
  };

const HERO_CAPTION: Record<Locale, string> = {
  "de-CH": "Einschreiben · Beispiel Kündigung",
  "fr-CH": "Lettre recommandée · exemple de résiliation",
  "it-CH": "Raccomandata · esempio di disdetta",
  "en-CH": "Registered letter · cancellation example",
};

// Text equivalent of each specimen (WCAG 1.1.1): what the letter says, not
// just that there is one. Keep in sync with /public/hero/letter-<locale>.png.
const HERO_ALT: Record<Locale, string> = {
  "de-CH":
    "Beispielbrief als Einschreiben von Martin Keller, Zürich, 24. Juli 2026, an eine Versicherung mit unkenntlich gemachter Adresse. Betreff: Kündigung Zusatzversicherung, Police-Nr. 84-229-100. Er kündigt die Zusatzversicherung ordentlich und fristgerecht auf den nächstmöglichen Termin, spätestens per 31. Dezember 2026, und bittet um schriftliche Bestätigung der Kündigung und des genauen Vertragsendes. Mit Unterschrift.",
  "fr-CH":
    "Exemple de lettre recommandée de Martin Rochat, Genève, 24 juillet 2026, à une assurance dont l’adresse est floutée. Objet : résiliation assurance complémentaire, police n° 84-229-100. Il résilie l’assurance complémentaire dans les délais ordinaires pour la prochaine échéance possible, au plus tard le 31 décembre 2026, et demande une confirmation écrite de la résiliation et de la date exacte de fin du contrat. Avec signature.",
  "it-CH":
    "Esempio di raccomandata di Martin Bernasconi, Lugano, 24 luglio 2026, a un’assicurazione con indirizzo oscurato. Oggetto: disdetta assicurazione complementare, polizza n. 84-229-100. Disdice l’assicurazione complementare nei termini ordinari per la prima scadenza utile, al più tardi entro il 31 dicembre 2026, e chiede conferma scritta della disdetta e della data esatta di fine contratto. Con firma.",
  "en-CH":
    "Example registered letter from Martin Keller, Zurich, 24 July 2026, to an insurer whose address is blurred. Subject: cancellation of supplementary insurance, policy no. 84-229-100. It cancels the supplementary insurance with ordinary notice, effective at the next possible date and no later than 31 December 2026, and asks for written confirmation of the cancellation and the exact end date of the contract. Signed.",
};

const HERO_ENLARGE: Record<Locale, string> = {
  "de-CH": "Brief vergrössern",
  "fr-CH": "Agrandir la lettre",
  "it-CH": "Ingrandire la lettera",
  "en-CH": "Enlarge letter",
};

// Intrinsic sizes of the rendered PNGs, so the hero reserves its space.
const HERO_SIZE: Record<Locale, { width: number; height: number }> = {
  "de-CH": { width: 1452, height: 1728 },
  "fr-CH": { width: 1454, height: 1770 },
  "it-CH": { width: 1486, height: 1728 },
  "en-CH": { width: 1452, height: 1728 },
};

/**
 * Widths of the WebP renditions in /public/hero/letter-<locale>-<width>.webp
 * (resized from the PNG, quality 80). The figure is at most 26rem (416 px)
 * wide; 832 covers it at 2x. On phones this image is the LCP element: it is
 * fetched with high priority and weighs 9-30 KB instead of the 113-124 KB PNG,
 * which stays the full-resolution file behind the link.
 */
export const HERO_WEBP_WIDTHS = [416, 640, 832] as const;

export function heroImageSources(locale: Locale) {
  const key: Locale = locale in HERO_CAPTION ? locale : "de-CH";
  const webp = (width: number) => `/hero/letter-${key}-${width}.webp`;
  return {
    full: `/hero/letter-${key}.png`,
    src: webp(640),
    srcSet: HERO_WEBP_WIDTHS.map((width) => `${webp(width)} ${width}w`).join(", "),
    sizes: "(min-width: 448px) 416px, calc(100vw - 2rem)",
  };
}

export function LetterSpecimen({ locale }: { locale: Locale }) {
  const key: Locale = locale in HERO_CAPTION ? locale : "de-CH";
  const image = heroImageSources(key);
  const src = image.full;

  // The full-resolution sample opens on its own (pinch-zoomable on phones);
  // the link names the action, the image carries the letter's text.
  return (
    <figure className="mx-auto w-full max-w-[26rem]">
      <a
        href={src}
        target="_blank"
        rel="noopener"
        className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--app-bg)]"
      >
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={image.sizes}
          fetchPriority="high"
          decoding="async"
          alt={HERO_ALT[key]}
          width={HERO_SIZE[key].width}
          height={HERO_SIZE[key].height}
          className="h-auto w-full cursor-zoom-in rounded-sm border border-[var(--app-border)] bg-white shadow-[0_10px_30px_rgba(22,22,22,0.10)] transition-shadow group-hover:shadow-[0_14px_36px_rgba(22,22,22,0.16)]"
        />
        <span className="mt-3 flex items-baseline justify-between gap-4 text-[11px]">
          <span className="font-mono tracking-normal text-[var(--app-muted)]">
            {HERO_CAPTION[key]}
          </span>
          <span className="shrink-0 font-semibold text-[var(--app-muted-strong)] underline underline-offset-4 group-hover:text-[var(--app-fg)]">
            {HERO_ENLARGE[key]}
          </span>
        </span>
      </a>
    </figure>
  );
}
