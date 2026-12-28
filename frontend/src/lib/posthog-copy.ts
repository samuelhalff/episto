// Localised provider notice, kept separate from browser-side capture.
type Copy = [string, string, string];
const copy: Record<string, Copy> & { en: Copy } = {
  "fr": [
    "PostHog (hébergement UE) mesure les visites après votre accord.",
    "Avec votre accord, PostHog mesure la fréquentation des pages publiques et les interactions autorisées sur des serveurs européens. Un identifiant aléatoire de session est conservé dans le navigateur (30 minutes d’inactivité). Aucun contenu de formulaire, paramètre d’URL ou enregistrement de session n’est envoyé. Vous pouvez retirer votre accord dans les paramètres analytiques.",
    "Paramètres analytiques"
  ],
  "en": [
    "PostHog (EU hosting) measures visits after you consent.",
    "With your consent, PostHog measures visits to public pages and permitted interactions using European hosting. A random session identifier is stored in the browser (30 minutes of inactivity). No form content, URL parameters or session recordings are sent. You can withdraw consent in analytics settings.",
    "Analytics settings"
  ],
  "de": [
    "PostHog (EU-Hosting) misst Besuche nach Ihrer Einwilligung.",
    "Mit Ihrer Einwilligung misst PostHog Besuche öffentlicher Seiten und zulässige Interaktionen auf europäischen Servern. Eine zufällige Sitzungskennung wird im Browser gespeichert (30 Minuten Inaktivität). Formularinhalte, URL-Parameter und Sitzungsaufzeichnungen werden nicht übermittelt. Sie können Ihre Einwilligung in den Analyse-Einstellungen widerrufen.",
    "Analyse-Einstellungen"
  ],
  "it": [
    "PostHog (hosting UE) misura le visite dopo il consenso.",
    "Con il consenso, PostHog misura le visite alle pagine pubbliche e le interazioni autorizzate su server europei. Un identificatore di sessione casuale è conservato nel browser (30 minuti di inattività). Non vengono inviati contenuti dei moduli, parametri URL o registrazioni delle sessioni. È possibile revocare il consenso nelle impostazioni di analisi.",
    "Impostazioni di analisi"
  ]
};
export function posthogCopy(locale: string) {
  const [banner, policy, settings] = copy[locale.split("-")[0] ?? "en"] ?? copy.en;
  return { banner, policy, settings };
}
