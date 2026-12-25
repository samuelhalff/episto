import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

const localeMessagePaths = {
  "de-CH": path.join(repoRoot, "frontend/src/messages/de-CH.json"),
  "en-CH": path.join(repoRoot, "frontend/src/messages/en-CH.json"),
  "fr-CH": path.join(repoRoot, "frontend/src/messages/fr-CH.json"),
  "it-CH": path.join(repoRoot, "frontend/src/messages/it-CH.json"),
} as const;

type LocaleKey = keyof typeof localeMessagePaths;
type MessageTree = Record<string, unknown>;

function readJsonFile(pathname: string) {
  return JSON.parse(readFileSync(pathname, "utf8")) as MessageTree;
}

function getNestedValue(source: unknown, keyPath: string) {
  return keyPath.split(".").reduce<unknown>((value, segment) => {
    if (!value || typeof value !== "object") {
      return undefined;
    }

    return (value as MessageTree)[segment];
  }, source);
}

function readLocaleMessages(locale: LocaleKey) {
  return readJsonFile(localeMessagePaths[locale]);
}

describe("marketing homepage locale copy", () => {
  it("uses plain-language trust strip copy across locales", () => {
    const expected: Record<string, Record<string, string>> = {
      "en-CH": {
        postal: "No post office, printer, or stamps",
        privacy: "Your details stay private",
        encryption: "Encrypted and stored securely",
        noAccount: "Start without an account",
      },
      "de-CH": {
        postal: "Ohne Poststelle, Drucker oder Briefmarken",
        privacy: "Ihre Angaben bleiben privat",
        encryption: "Verschlüsselt und sicher gespeichert",
        noAccount: "Ohne Konto starten",
      },
      "fr-CH": {
        postal: "Sans poste, imprimante ni timbres",
        privacy: "Vos données restent privées",
        encryption: "Données chiffrées et stockées en sécurité",
        noAccount: "Commencez sans compte",
      },
      "it-CH": {
        postal: "Senza posta, stampante o francobolli",
        privacy: "I Suoi dati restano riservati",
        encryption: "Crittografato e conservato in sicurezza",
        noAccount: "Iniziare senza account",
      },
    };

    for (const [locale, expectedMap] of Object.entries(expected)) {
      const messages = readLocaleMessages(locale as LocaleKey);
      expect(getNestedValue(messages, "marketing.homepage.trustStrip.postal")).toBe(
        expectedMap.postal,
      );
      expect(getNestedValue(messages, "marketing.homepage.trustStrip.privacy")).toBe(
        expectedMap.privacy,
      );
      expect(getNestedValue(messages, "marketing.homepage.trustStrip.encryption")).toBe(
        expectedMap.encryption,
      );
      expect(getNestedValue(messages, "marketing.homepage.trustStrip.noAccount")).toBe(
        expectedMap.noAccount,
      );
    }
  });

  it("uses customer-friendly homepage reassurance copy across locales", () => {
    const expectedByLocale: Record<string, Record<string, string>> = {
      "en-CH": {
        "marketing.homepage.hero.badge": "Built for important letters",
        "marketing.homepage.hero.title": "Send formal letters without the post office",
        "marketing.homepage.hero.subtitle":
          "Describe your situation. episto drafts the letter for you to review. Once you approve and pay, ePost prints it and hands it to Swiss Post. No printer or stamps needed.",
        "marketing.homepage.hero.proof.noAccount": "No account needed",
        "marketing.homepage.hero.proof.exactTotal": "Exact total before payment",
        "marketing.homepage.hero.proof.privacy": "Your details stay private",
        "marketing.homepage.howItWorks.steps.send.body":
          "Check the total and pay securely. We submit your letter to ePost, which prints it and hands it to Swiss Post.",
        "marketing.homepage.confidence.cards.review.body":
          "Check the wording, addresses, and attachments before you pay or send.",
        "marketing.homepage.confidence.cards.privacy.title":
          "Price and process stay clear",
      },
      "de-CH": {
        "marketing.homepage.hero.badge": "Für wichtige Briefe gemacht",
        "marketing.homepage.hero.title":
          "Formelle Briefe senden – ohne Gang zur Poststelle",
        "marketing.homepage.hero.subtitle":
          "Sie beschreiben Ihr Anliegen. episto schreibt den Brief, Sie prüfen ihn. Nach Ihrer Freigabe und Zahlung druckt ePost den Brief und übergibt ihn der Schweizerischen Post. Kein Drucker, keine Briefmarken.",
        "marketing.homepage.hero.proof.noAccount": "Kein Konto nötig",
        "marketing.homepage.hero.proof.exactTotal": "Genauer Gesamtpreis vor der Zahlung",
        "marketing.homepage.hero.proof.privacy": "Ihre Angaben bleiben privat",
        "marketing.homepage.howItWorks.steps.send.body":
          "Prüfen Sie den Gesamtpreis und bezahlen Sie sicher. Wir übermitteln den Brief an ePost, die ihn druckt und der Post übergibt.",
        "marketing.homepage.confidence.cards.review.body":
          "Prüfen Sie Formulierungen, Adressen und Beilagen, bevor Sie bezahlen oder den Brief versenden.",
      },
      "fr-CH": {
        "marketing.homepage.hero.badge": "Pensé pour les courriers importants",
        "marketing.homepage.hero.title":
          "Envoyez des lettres formelles sans passer à la poste",
        "marketing.homepage.hero.subtitle":
          "Décrivez votre situation. episto rédige la lettre, vous la relisez. Après votre validation et le paiement, ePost l’imprime et la remet à la Poste suisse. Sans imprimante ni timbres.",
        "marketing.homepage.hero.proof.noAccount": "Sans compte",
        "marketing.homepage.hero.proof.exactTotal": "Total exact avant paiement",
        "marketing.homepage.hero.proof.privacy": "Vos données restent privées",
        "marketing.homepage.howItWorks.steps.send.body":
          "Vérifiez le total et payez en toute sécurité. Nous transmettons votre courrier à ePost, qui l’imprime et le remet à la Poste suisse.",
        "marketing.homepage.confidence.cards.review.body":
          "Relisez le texte, les adresses et les pièces jointes avant de payer ou de lancer l’envoi.",
        "marketing.homepage.confidence.eyebrow": "Pourquoi utiliser episto",
        "marketing.homepage.useCases.intro":
          "On y a recours lorsque le sujet est important et qu’un simple message ne suffit plus.",
      },
      "it-CH": {
        "marketing.homepage.hero.badge": "Pensato per lettere importanti",
        "marketing.homepage.hero.title": "Invii lettere formali senza andare alla posta",
        "marketing.homepage.hero.subtitle":
          "Descriva la Sua situazione. episto redige la lettera e Lei la controlla. Dopo la conferma e il pagamento, ePost la stampa e la consegna alla Posta svizzera. Senza stampante né francobolli.",
        "marketing.homepage.hero.proof.noAccount": "Senza account",
        "marketing.homepage.hero.proof.exactTotal": "Totale esatto prima del pagamento",
        "marketing.homepage.hero.proof.privacy": "I Suoi dati restano riservati",
        "marketing.homepage.howItWorks.steps.send.body":
          "Verifichi il totale e paghi in modo sicuro. Trasmettiamo la lettera a ePost, che la stampa e la consegna alla Posta svizzera.",
        "marketing.homepage.confidence.cards.review.body":
          "Verifichi testo, indirizzi e allegati prima di pagare o spedire.",
      },
    };

    for (const [locale, expectedMap] of Object.entries(expectedByLocale)) {
      const messages = readLocaleMessages(locale as LocaleKey);
      for (const [key, expectedValue] of Object.entries(expectedMap)) {
        expect(String(getNestedValue(messages, key))).toBe(expectedValue);
      }
    }

    const messagesEn = readLocaleMessages("en-CH");
    expect(
      String(
        getNestedValue(messagesEn, "marketing.homepage.confidence.cards.privacy.title"),
      ),
    ).not.toBe("Costs and handling stay clear");
    expect(
      String(getNestedValue(messagesEn, "marketing.homepage.hero.proof.noAccount")),
    ).not.toBe("No account required");

    const messagesFr = readLocaleMessages("fr-CH");
    expect(
      String(getNestedValue(messagesFr, "marketing.homepage.confidence.eyebrow")),
    ).not.toBe("Pourquoi on lui fait confiance");
    expect(
      String(getNestedValue(messagesFr, "marketing.homepage.useCases.intro")),
    ).not.toBe(
      "On vient ici quand le sujet est important et qu'un simple message ne suffit plus.",
    );
  });
});
