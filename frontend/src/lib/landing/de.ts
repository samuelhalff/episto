import type { LandingPage } from "./types";

export const DE_LANDING_PAGES: LandingPage[] = [
  {
    slug: "wohnung-kuendigen",
    category: "Kündigung",
    metaTitle: "Wohnung kündigen in der Schweiz – Frist & Form",
    metaDescription:
      "Mietvertrag in der Schweiz korrekt kündigen: Frist, Termin und Form. episto hilft beim Formulieren; eine gedruckte Unterschrift genügt nicht.",
    h1: "Wohnung kündigen: Mietvertrag korrekt und fristgerecht beenden",
    quickAnswer:
      "Um Ihre Wohnung in der Schweiz zu kündigen, senden Sie dem Vermieter eine schriftliche Kündigung, die spätestens am letzten Tag vor Fristbeginn eintrifft. Ohne abweichende Vereinbarung gilt eine Frist von drei Monaten auf einen ortsüblichen Termin (Art. 266c OR). Die Kündigung muss auf Papier eigenhändig unterschrieben sein oder eine qualifizierte elektronische Signatur mit qualifiziertem Zeitstempel tragen (Art. 266l und 14 OR); eine gedruckte Unterschrift genügt nicht. Geben Sie die Kündigung am Postschalter als Einschreiben auf, erhalten Sie dort eine Sendungsnummer. Mit dem Beleg der Post können Sie die rechtzeitige Zustellung des Einschreibens nachweisen.",
    steps: [
      {
        title: "Frist und Termin prüfen",
        text: "Schauen Sie im Mietvertrag nach Kündigungsfrist und zulässigen Terminen. Fehlt eine Angabe, gilt das gesetzliche Minimum von drei Monaten auf einen ortsüblichen Termin.",
      },
      {
        title: "Angaben zusammentragen",
        text: "Notieren Sie Adresse der Mietsache, gewünschtes Enddatum sowie Namen aller Personen, die den Vertrag unterschrieben haben.",
      },
      {
        title: "Kündigung verfassen",
        text: "Formulieren Sie ein klares Schreiben mit Betreff, Kündigungsdatum und Bezug auf den Mietvertrag. episto hilft Ihnen, den Text in wenigen Minuten zu formulieren.",
      },
      {
        title: "Gültig unterschreiben und rechtzeitig versenden",
        text: "Auf Papier unterschreiben alle Mieterinnen und Mieter die Kündigung von Hand; senden Sie sie früh genug selbst ab, am besten als Einschreiben. Gleichgestellt ist eine qualifizierte elektronische Signatur mit qualifiziertem Zeitstempel (Art. 14 Abs. 2bis OR). Die gedruckte Unterschrift, die episto auf den Brief setzt, ist keines von beiden: Eine über episto versandte Kündigung ist bei der Wohnungsmiete nichtig (Art. 266l und 266o OR).",
      },
    ],
    checklist: [
      "Vollständige Adresse von Vermieter und Mietobjekt",
      "Eindeutiges Kündigungsdatum (Enddatum des Mietverhältnisses)",
      "Bezug auf den Mietvertrag",
      "Unterschrift aller Vertragsparteien",
      "Bitte um schriftliche Bestätigung",
    ],
    notes: [
      {
        title: "Familienwohnung: Zustimmung des Partners",
        body: "Dient die Wohnung als Familienwohnung, braucht die Kündigung die ausdrückliche Zustimmung des Ehe- bzw. eingetragenen Partners, auch wenn nur eine Person im Vertrag steht (Art. 266m OR). Am einfachsten unterschreiben beide.",
      },
      {
        title: "Fristgerechter Zugang zählt",
        body: "Massgebend ist nicht das Datum des Briefes, sondern wann die Kündigung beim Vermieter eintrifft. Planen Sie den Postweg ein und versenden Sie früh genug.",
      },
      {
        title: "Schriftform: eigenhändige Unterschrift",
        body: "Die Kündigung einer Wohnung muss schriftlich erfolgen (Art. 266l OR), und die Schriftform verlangt grundsätzlich eine eigenhändige Unterschrift (Art. 14 OR). Die getippte oder gezeichnete Unterschrift, die episto auf den Brief druckt, erfüllt diese Form nicht: Eine so versandte Kündigung der Wohnung ist nichtig (Art. 266o OR). Verlassen Sie sich nicht darauf, dass die Vermieterschaft sie trotzdem akzeptiert. Senden Sie die Kündigung deshalb selbst auf Papier, von allen Mietparteien von Hand unterschrieben, idealerweise als Einschreiben.",
      },
    ],
    faqs: [
      {
        question: "Wie lange ist die Kündigungsfrist für eine Wohnung?",
        answer:
          "Bei unbefristeten Mietverträgen beträgt die gesetzliche Mindestfrist drei Monate auf den ortsüblichen Termin. Im Mietvertrag können längere Fristen vereinbart sein – die Angabe im Vertrag geht vor.",
      },
      {
        question: "Muss ich die Kündigung per Einschreiben senden?",
        answer:
          "Gesetzlich ist keine bestimmte Versandart vorgeschrieben, wohl aber die Schriftform (Art. 266l OR). Ein Einschreiben wird empfohlen, weil Sie damit den fristgerechten Zugang beweisen können.",
      },
      {
        question: "Kann ich vorzeitig aus dem Mietvertrag aussteigen?",
        answer:
          "Ja. Sie können ausserterminlich kündigen, wenn Sie einen zumutbaren Nachmieter vorschlagen, der bereit und zahlungsfähig ist und den Vertrag zu den bestehenden Bedingungen übernimmt.",
      },
      {
        question: "Kann episto die Kündigung für mich versenden?",
        answer:
          "Für eine Wohnung nicht gültig: Die Unterschrift, die episto auf den Brief druckt, erfüllt die Schriftform nicht, und eine so versandte Kündigung ist nichtig (Art. 266l und 266o OR). Unterschreiben Sie die Kündigung auf Papier von Hand oder mit einer qualifizierten elektronischen Signatur mit qualifiziertem Zeitstempel und senden Sie sie selbst.",
      },
    ],
    related: ["abo-kuendigen", "mietmangel-melden", "mietzins-senken"],
  },
  {
    slug: "einschreiben-online",
    category: "Versand",
    metaTitle: "Einschreiben online versenden – ohne Poststelle",
    metaDescription:
      "Einschreiben online in wenigen Minuten, ohne Gang zur Poststelle. Mit Zustellnachweis der Post. Die Sendungsnummer erhalten Sie, falls ePost sie liefert.",
    h1: "Einschreiben online versenden – ohne Gang zur Poststelle",
    quickAnswer:
      "Prüfen Sie Ihren Brief in der Vorschau und bestätigen Sie die Versandart. ePost druckt den Brief und übergibt ihn der Schweizerischen Post als Einschreiben. Beim Einschreiben dient der Nachweis der Post als Beleg für Aufgabe und Zustellung. Wenn ePost bei der Annahme eine Sendungsnummer meldet, erhalten Sie den Link zur Verfolgung per E-Mail.",
    steps: [
      {
        title: "Brief digital erstellen",
        text: "Beschreiben Sie Ihr Anliegen. episto formuliert daraus ein sauberes, formelles Schreiben, das Sie prüfen und anpassen können.",
      },
      {
        title: "Einschreiben wählen",
        text: "Wählen Sie beim Versand die Option «Einschreiben». Sie sehen den Gesamtpreis vor der Zahlung.",
      },
      {
        title: "Druck und Übergabe",
        text: "episto übermittelt den Brief an ePost, die ihn druckt und als Einschreiben der Schweizerischen Post übergibt.",
      },
      {
        title: "Zustellung verfolgen",
        text: "Beim Einschreiben dient der Nachweis der Post als Beleg für Aufgabe und Zustellung. In der Versandbestätigung per E-Mail erhalten Sie den Versandnachweis von episto und die Sendungsnummer der Post, falls ePost sie mit der Annahme des Briefes meldet. Den Zustellstatus zeigt die Sendungsverfolgung der Post.",
      },
    ],
    checklist: [
      "Vollständige Empfängeradresse in der Schweiz",
      "Klarer Betreff und Anliegen",
      "Datum und Unterschrift",
      "Beilagen in einem PDF bis 5 MB",
      "Auswahl «Einschreiben» beim Versand",
    ],
    notes: [
      {
        title: "Wann sich ein Einschreiben lohnt",
        body: "Ein Einschreiben empfiehlt sich immer dann, wenn eine Frist läuft oder der Zugang wichtig ist – etwa bei Kündigungen, Einsprachen oder Mahnungen.",
      },
      {
        title: "Nur an Schweizer Adressen",
        body: "episto versendet Briefe an Empfängeradressen in der Schweiz. Die Adresse prüfen Sie vor dem Versand.",
      },
    ],
    faqs: [
      {
        question: "Kann ich ein Einschreiben versenden, ohne zur Post zu gehen?",
        answer:
          "Ja. Sie schreiben den Brief online, episto übermittelt ihn an ePost, die ihn druckt und als Einschreiben der Schweizerischen Post übergibt. Ein Gang zur Poststelle ist nicht nötig.",
      },
      {
        question: "Wie belege ich Versand und Zustellung?",
        answer:
          "Beim Einschreiben dient der Nachweis der Post als Beleg für Aufgabe und Zustellung. Bewahren Sie die Belege der Post auf. Von episto erhalten Sie den Versandnachweis mit dem Übermittlungsdatum und die Sendungsnummer der Post, falls ePost sie liefert. Ob und wann der Brief zugestellt wurde, zeigt die Sendungsverfolgung der Post; episto selbst bestätigt keine Zustellung.",
      },
      {
        question: "Brauche ich ein Konto?",
        answer:
          "Nein. Sie können als Gast starten, den Brief prüfen und erst danach bezahlen.",
      },
      {
        question: "Was kostet ein Einschreiben?",
        priceFacts: ["registered"],
        answer:
          "Der Preis setzt sich aus dem Einschreiben-Porto und einer transparenten Servicepauschale zusammen. Den genauen Gesamtpreis sehen Sie vor der Zahlung. Ein Einschreiben kostet etwas mehr als ein Standardbrief.",
      },
    ],
    related: ["wohnung-kuendigen", "brief-online-versenden", "beschwerde-schreiben"],
  },
  {
    slug: "krankenkasse-kuendigen",
    category: "Kündigung",
    metaTitle: "Krankenkasse kündigen & wechseln – Brief & Frist",
    metaDescription:
      "Zum Jahreswechsel muss die Kündigung bis 30. November bei der Kasse eintreffen. episto verfasst und versendet sie, auch als Einschreiben.",
    h1: "Krankenkasse kündigen und wechseln – fristgerecht zum Jahresende",
    quickAnswer:
      "Die Krankenkasse muss Ihnen die neue, vom BAG genehmigte Prämie mindestens zwei Monate vor deren Gültigkeit mitteilen, für den 1. Januar also spätestens Ende Oktober. Nach dieser Mitteilung können Sie die Grundversicherung mit einer Frist von einem Monat wechseln: Ihre schriftliche Kündigung muss bis am 30. November bei der Krankenkasse eintreffen, die Versicherung endet dann per 31. Dezember (Art. 7 Abs. 2 KVG). Melden Sie sich gleichzeitig bei einer neuen Grundversicherung an; sie muss Sie aufnehmen. Bei einem Einschreiben über episto erhalten Sie die Sendungsnummer der Post, falls ePost sie liefert. Ein Einschreiben der Post belegt die Zustellung.",
    steps: [
      {
        title: "Neue Kasse zeitgleich wählen",
        text: "Melden Sie sich zeitgleich mit der Kündigung bei einer neuen Grundversicherung an. Dort gilt Aufnahmepflicht – jede Kasse muss Sie aufnehmen. Warten Sie mit dem Kündigen nicht auf eine Bestätigung.",
      },
      {
        title: "Kündigung verfassen",
        text: "Schreiben Sie eine Kündigung mit Versichertennummer, Namen und dem gewünschten Enddatum (31. Dezember). episto erstellt den Brief in Minuten.",
      },
      {
        title: "Rechtzeitig versenden",
        text: "Die Kündigung muss bis spätestens Ende November bei der Kasse eintreffen. Versenden Sie früh genug – idealerweise als Einschreiben.",
      },
      {
        title: "Bestätigung ablegen",
        text: "Bewahren Sie die Versandbestätigung und die Kündigungsbestätigung der Kasse auf.",
      },
    ],
    checklist: [
      "Versichertennummer und Geburtsdatum",
      "Vollständiger Name und Adresse",
      "Gewünschtes Enddatum (31. Dezember)",
      "Bezug auf die Grundversicherung",
      "Unterschrift",
    ],
    notes: [
      {
        title: "Frist: 30. November",
        body: "Die Kasse muss die neue Prämie mindestens zwei Monate vor deren Gültigkeit mitteilen, für den 1. Januar also spätestens Ende Oktober. Nach dieser Mitteilung muss die Kündigung der Grundversicherung bis am 30. November bei der Krankenkasse eingetroffen sein (Art. 7 Abs. 2 KVG). Massgebend ist der Eingang, nicht der Poststempel; versenden Sie deshalb rechtzeitig, idealerweise bis Mitte November. Daneben können Sie mit einer Frist von drei Monaten auf Ende Juni oder Ende Dezember wechseln (Art. 7 Abs. 1 KVG); auf Ende Juni allerdings nur in der ordentlichen Versicherung mit ordentlicher Franchise, also nicht mit Wahlfranchise, nicht in der Bonusversicherung und nicht aus einem Modell mit eingeschränkter Wahl der Leistungserbringer (Art. 94 Abs. 2 KVV, Art. 97 Abs. 2 KVV, Art. 100 Abs. 3 KVV).",
      },
      {
        title: "Gleichzeitig anmelden – nicht auf Bestätigung warten",
        body: "Kündigen Sie fristgerecht und melden Sie sich gleichzeitig bei der neuen Kasse an. Warten Sie nicht auf eine Bestätigung, sonst verpassen Sie die Frist. Die alte Versicherung endet, sobald die lückenlose Deckung durch die neue Grundversicherung gemeldet ist.",
      },
    ],
    faqs: [
      {
        question: "Bis wann muss ich die Krankenkasse kündigen?",
        answer:
          "Nach der Mitteilung der neuen Prämie muss die Kündigung bis am 30. November bei der Kasse eintreffen; die Versicherung endet dann per 31. Dezember (Art. 7 Abs. 2 KVG). Massgebend ist der Eingang, nicht der Poststempel. Melden Sie sich gleichzeitig bei der neuen Kasse an.",
      },
      {
        question: "Muss ich per Einschreiben kündigen?",
        answer:
          "Ein Einschreiben ist nicht zwingend, wird aber empfohlen. Wegen der knappen Frist Ende November ist der nachweisbare Zugang besonders wichtig.",
      },
      {
        question: "Kann ich unterjährig wechseln?",
        answer:
          "Ja, auf Ende Juni, wenn die Kündigung mit einer Frist von drei Monaten, also bis am 31. März, bei der Kasse eintrifft (Art. 7 Abs. 1 KVG). Das gilt nur in der ordentlichen Versicherung mit ordentlicher Franchise: Mit einer Wahlfranchise, in der Bonusversicherung oder in einem Modell mit eingeschränkter Wahl der Leistungserbringer (etwa Hausarzt- oder HMO-Modell) ist der Wechsel ordentlicherweise nur auf das Ende eines Kalenderjahres möglich, mit den Fristen von Art. 7 Abs. 1 und 2 KVG (Art. 94 Abs. 2 KVV, Art. 97 Abs. 2 KVV, Art. 100 Abs. 3 KVV). Auch in diesen Modellen können Sie also nach der Mitteilung der neuen Prämie bis am 30. November auf Ende Jahr kündigen. Vorbehalten bleibt ein Wechsel während des Jahres, wenn die Kasse eine Prämienänderung während des Jahres mitteilt (Art. 7 Abs. 2 KVG), sowie in den weiteren Fällen von Art. 7 KVG (Art. 94 Abs. 3 KVV, Art. 97 Abs. 3 KVV, Art. 100 Abs. 4 KVV).",
      },
      {
        question: "Schreibt episto die Kündigung für mich?",
        answer:
          "Ja. Sie geben Ihre Angaben ein, episto formuliert die Kündigung und versendet sie, auf Wunsch als Einschreiben; die Sendungsnummer der Post erhalten Sie, falls ePost sie liefert. Ein Einschreiben der Post belegt die Zustellung.",
      },
    ],
    related: ["versicherung-kuendigen", "abo-kuendigen", "einschreiben-online"],
  },
  {
    slug: "abo-kuendigen",
    category: "Kündigung",
    metaTitle: "Abo kündigen in der Schweiz – Vorlage & Versand",
    metaDescription:
      "Streaming-, Magazin- oder Mitglieder-Abo korrekt kündigen: Frist, Laufzeit und Nachweis prüfen. episto schreibt und versendet Ihre Kündigung – sicher per Post.",
    h1: "Abo kündigen: Vertrag rechtzeitig und nachweisbar beenden",
    quickAnswer:
      "Wenn Sie ein Abo kündigen, prüfen Sie zuerst Laufzeit, Kündigungsfrist und die verlangte Form in Vertrag oder AGB. Nennen Sie Kundennummer und gewünschtes Enddatum und verlangen Sie eine Bestätigung. episto formuliert Ihre Kündigung und versendet sie für Sie.",
    steps: [
      {
        title: "Vertrag und AGB prüfen",
        text: "Suchen Sie Mindestlaufzeit, Kündigungsfrist, Kündigungstermin und die zugelassene Form in Ihrer Bestätigung oder in den aktuellen AGB.",
      },
      {
        title: "Vertragsangaben sammeln",
        text: "Halten Sie Anbieteradresse, Kunden- oder Mitgliedsnummer, Produktname und das gewünschte Vertragsende bereit.",
      },
      {
        title: "Kündigung klar formulieren",
        text: "Kündigen Sie auf den nächstmöglichen Termin und bitten Sie um eine schriftliche Bestätigung. episto erstellt daraus einen sauberen Brief.",
      },
      {
        title: "Fristgerecht versenden",
        text: "Senden Sie die Kündigung rechtzeitig und bei wichtigen oder teuren Abos nachweisbar. ePost übernimmt für episto Druck und Postaufgabe.",
      },
    ],
    checklist: [
      "Vollständiger Name und Adresse",
      "Anbieter und Empfängeradresse",
      "Kunden-, Vertrags- oder Mitgliedsnummer",
      "Abo-Bezeichnung und gewünschter Kündigungstermin",
      "Bitte um schriftliche Kündigungsbestätigung",
    ],
    notes: [
      {
        title: "Vertrag und AGB sind entscheidend",
        body: "Für Streaming-, Magazin- und Mitglieder-Abos gelten häufig unterschiedliche Laufzeiten und Kündigungswege. Prüfen Sie auch, ob sich der Vertrag automatisch verlängert.",
      },
      {
        title: "Kein allgemeines Online-Widerrufsrecht",
        body: "Das Schweizer Recht kennt bei Internetkäufen kein allgemeines Widerrufsrecht. Ein Anbieter kann ein solches Recht freiwillig in seinen AGB einräumen.",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich mein Abo kündigen?",
        answer:
          "Prüfen Sie Frist und Form im Vertrag, nennen Sie Ihre Vertragsdaten und kündigen Sie eindeutig auf den nächstmöglichen Termin. Lassen Sie sich das Vertragsende schriftlich bestätigen.",
      },
      {
        question: "Kann ich ein online abgeschlossenes Abo widerrufen?",
        answer:
          "In der Schweiz gibt es für Online-Abschlüsse kein allgemeines Widerrufsrecht. Massgebend ist, ob der Anbieter in den AGB freiwillig eine Rücktritts- oder Testfrist gewährt. Das gesetzliche Widerrufsrecht gilt nur in bestimmten Fällen, etwa bei einem Angebot an der Haustür oder am Telefon, wenn die Leistung mehr als 100 Franken kostet und Sie die Vertragsverhandlungen nicht ausdrücklich gewünscht haben (Art. 40a–40c OR).",
      },
      {
        question: "Was passiert, wenn ich die Kündigungsfrist verpasse?",
        answer:
          "Das Abo läuft je nach Vertrag weiter oder verlängert sich. Kündigen Sie trotzdem sofort auf den nächstmöglichen Termin und bitten Sie den Anbieter allenfalls um eine kulante frühere Auflösung.",
      },
      {
        question: "Soll ich ein Abo per Einschreiben kündigen?",
        answer:
          "Ein Einschreiben ist häufig nicht vorgeschrieben, kann aber bei hohen Kosten, knappen Fristen oder unklarer Bestätigung sinnvoll sein, weil Sie den Versand nachweisen können.",
      },
    ],
    related: ["handyabo-kuendigen", "fitnessabo-kuendigen", "einschreiben-online"],
  },
  {
    slug: "arbeitsvertrag-kuendigen",
    category: "Kündigung",
    metaTitle: "Arbeitsvertrag kündigen – Brief, Frist & Versand",
    metaDescription:
      "Arbeitsvertrag in der Schweiz korrekt kündigen: Frist, Enddatum und Zustellung beachten. episto formuliert und versendet Ihre Kündigung – auch als Einschreiben.",
    h1: "Arbeitsvertrag kündigen: korrekt und professionell vorgehen",
    quickAnswer:
      "Wenn Sie Ihren Arbeitsvertrag kündigen, prüfen Sie Vertrag und allfälligen Gesamtarbeitsvertrag auf Kündigungsfrist und Termin. Die Kündigung muss dem Arbeitgeber rechtzeitig zugehen; schriftlich ist sie aus Beweisgründen meist sinnvoll. Nennen Sie das Enddatum und bitten Sie um Bestätigung sowie Arbeitszeugnis. episto formuliert und versendet Ihre Kündigung.",
    steps: [
      {
        title: "Kündigungsregeln prüfen",
        text: "Lesen Sie Arbeitsvertrag, Personalreglement und allfälligen Gesamtarbeitsvertrag. Entscheidend sind Kündigungsfrist, zulässiger Termin und eine vereinbarte Schriftform.",
      },
      {
        title: "Letzten Arbeitstag bestimmen",
        text: "Berechnen Sie das Vertragsende und berücksichtigen Sie, wann die Kündigung beim Arbeitgeber eintreffen muss. Klären Sie Ferien und Überstunden separat.",
      },
      {
        title: "Kündigung verfassen",
        text: "Formulieren Sie kurz, eindeutig und professionell. Eine Begründung ist bei einer ordentlichen Eigenkündigung in der Regel nicht nötig.",
      },
      {
        title: "Zugang dokumentieren",
        text: "Übergeben Sie den Brief gegen Empfangsbestätigung oder versenden Sie ihn nachweisbar. episto übernimmt auf Wunsch den Versand als Einschreiben.",
      },
    ],
    checklist: [
      "Name und Adresse von Arbeitnehmer und Arbeitgeber",
      "Datum und klarer Kündigungssatz",
      "Gewünschtes Ende des Arbeitsverhältnisses",
      "Bitte um Kündigungsbestätigung und Arbeitszeugnis",
      "Eigenhändige Unterschrift bei verlangter Schriftform",
    ],
    notes: [
      {
        title: "Der rechtzeitige Zugang zählt",
        body: "Die Kündigung sollte vor Beginn der Kündigungsfrist beim Arbeitgeber eintreffen. Das Absendedatum allein genügt für den Fristnachweis in der Regel nicht.",
      },
      {
        title: "Vertrag und GAV können abweichen",
        body: "Kündigungsfristen hängen unter anderem von Probezeit, Dienstjahren und vertraglichen Regeln ab. Befristete Verträge enden häufig ohne ordentliche Kündigung, sofern nichts anderes vereinbart ist.",
      },
    ],
    faqs: [
      {
        question: "Wie muss ich meinen Arbeitsvertrag kündigen?",
        answer:
          "Kündigen Sie eindeutig und rechtzeitig auf den vertraglich zulässigen Termin. Verlangt der Vertrag Schriftform, ist eine eigenhändig unterschriebene Kündigung sinnvoll, deren Zugang Sie belegen können. Ein Einschreiben der Post belegt die Zustellung.",
      },
      {
        question: "Welche Kündigungsfrist gilt für meinen Job?",
        answer:
          "Prüfen Sie zuerst Arbeitsvertrag, Personalreglement und GAV. Fehlt eine abweichende Regel, gilt nach der Probezeit im ersten Dienstjahr ein Monat, im zweiten bis neunten Dienstjahr zwei Monate und danach drei Monate, jeweils auf Ende eines Monats (Art. 335c OR).",
      },
      {
        question: "Muss ich meine Eigenkündigung begründen?",
        answer:
          "Bei einer ordentlichen Kündigung müssen Arbeitnehmerinnen und Arbeitnehmer normalerweise keinen Grund nennen. Ein kurzer Dank kann den professionellen Ton wahren, ist aber freiwillig.",
      },
      {
        question: "Kann episto auch um ein Arbeitszeugnis bitten?",
        answer:
          "Ja. episto kann die Bitte um ein qualifiziertes Arbeitszeugnis und eine schriftliche Bestätigung des Austrittsdatums direkt in die Kündigung aufnehmen.",
      },
    ],
    related: ["abo-kuendigen", "einschreiben-online", "brief-an-behoerde"],
  },
  {
    slug: "versicherung-kuendigen",
    category: "Kündigung",
    metaTitle: "Versicherung kündigen – Brief, Frist & Versand",
    metaDescription:
      "Zusatz-, Hausrat- oder Haftpflichtversicherung korrekt kündigen: Police, Frist und Versicherungsjahr prüfen. episto schreibt und versendet den Brief sicher.",
    h1: "Versicherung kündigen: Police fristgerecht beenden",
    quickAnswer:
      "Wenn Sie eine Versicherung kündigen, prüfen Sie Police und Versicherungsbedingungen auf Laufzeit, Kündigungsfrist und Ende des Versicherungsjahres. Nennen Sie Policennummer und gewünschten Termin und lassen Sie sich die Auflösung bestätigen. Bei einem Wechsel sollte die neue Deckung vorher gesichert sein. episto formuliert Ihre Kündigung und versendet sie, auf Wunsch als Einschreiben. Ein Einschreiben der Post belegt die Zustellung.",
    steps: [
      {
        title: "Police und Bedingungen lesen",
        text: "Prüfen Sie Vertragsdauer, Versicherungsjahr, Kündigungsfrist und mögliche besondere Kündigungsrechte in Police und Allgemeinen Versicherungsbedingungen.",
      },
      {
        title: "Neue Deckung abstimmen",
        text: "Wenn der Schutz weiter nötig ist, holen Sie zuerst eine verbindliche Aufnahmebestätigung der neuen Versicherung ein.",
      },
      {
        title: "Kündigung erstellen",
        text: "Nennen Sie Versicherungsart, Policennummer und Endtermin. episto formuliert daraus eine klare, formelle Kündigung.",
      },
      {
        title: "Rechtzeitig zustellen",
        text: "Planen Sie den Postweg ein und bewahren Sie Versand- und Kündigungsbestätigung auf. episto versendet auf Wunsch als Einschreiben.",
      },
    ],
    checklist: [
      "Name und Adresse der versicherten Person",
      "Versicherungsgesellschaft und Empfängeradresse",
      "Policen- oder Vertragsnummer",
      "Versicherungsart und gewünschtes Enddatum",
      "Bitte um schriftliche Bestätigung",
    ],
    notes: [
      {
        title: "Versicherungsjahr ist nicht immer Kalenderjahr",
        body: "Das Vertragsende kann von Police zu Police variieren. Prüfen Sie deshalb das konkrete Versicherungsjahr und die Kündigungsfrist statt pauschal vom 31. Dezember auszugehen. Von Gesetzes wegen ist ein Vertrag in der Regel auf Ende des dritten oder jedes folgenden Jahres mit drei Monaten Frist kündbar; die Police kann eine frühere Kündigung erlauben (Art. 35a VVG).",
      },
      {
        title: "Zusatz- und Grundversicherung trennen",
        body: "Für Krankenzusatzversicherungen gelten andere Regeln als für die obligatorische Grundversicherung. Kündigen Sie eine Zusatzversicherung erst, wenn eine gewünschte neue Deckung bestätigt ist.",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich meine Versicherung kündigen?",
        answer:
          "Prüfen Sie Police und Versicherungsbedingungen, nennen Sie Policennummer und Endtermin und senden Sie die Kündigung so früh, dass sie innerhalb der vereinbarten Frist eintrifft.",
      },
      {
        question: "Wann endet das Versicherungsjahr?",
        answer:
          "Das Versicherungsjahr entspricht nicht zwingend dem Kalenderjahr. Das massgebende Datum finden Sie in der Police, der letzten Prämienrechnung oder den Versicherungsbedingungen.",
      },
      {
        question: "Kann ich nach einem Schadenfall kündigen?",
        answer:
          "Je nach Versicherungsart und Bedingungen kann nach einem erledigten Schadenfall ein besonderes Kündigungsrecht bestehen. Prüfen Sie dafür die Police und reagieren Sie innerhalb der dort genannten Frist.",
      },
      {
        question: "Muss ich eine neue Versicherung vor der Kündigung haben?",
        answer:
          "Wenn Sie den Schutz weiterhin benötigen, ist das sehr empfehlenswert. Besonders bei Zusatzversicherungen ist eine neue Aufnahme nicht garantiert; vermeiden Sie deshalb eine unbeabsichtigte Deckungslücke.",
      },
    ],
    related: ["krankenkasse-kuendigen", "abo-kuendigen", "einschreiben-online"],
  },
  {
    slug: "handyabo-kuendigen",
    category: "Kündigung",
    metaTitle: "Handyabo kündigen – Vorlage, Frist & Versand",
    metaDescription:
      "Handy- oder Internetabo korrekt kündigen: Mindestlaufzeit, Frist, Rufnummer und Gerätegebühren prüfen. episto schreibt und versendet die Kündigung sicher.",
    h1: "Handyabo kündigen: Frist, Rufnummer und Wechsel im Griff",
    quickAnswer:
      "Wenn Sie ein Handyabo kündigen, prüfen Sie Mindestvertragsdauer, Kündigungsfrist und mögliche Restkosten für Geräte oder Rabatte. Geben Sie Kunden- und Rufnummer sowie den gewünschten Endtermin an. Bei einem Anbieterwechsel sollte die Rufnummernportierung abgestimmt sein. episto formuliert Ihre Kündigung und versendet sie für Sie.",
    steps: [
      {
        title: "Vertragslaufzeit prüfen",
        text: "Kontrollieren Sie Mindestdauer, Kündigungsfrist, Verlängerung und mögliche Gebühren bei vorzeitiger Auflösung in Vertrag oder Kundenkonto.",
      },
      {
        title: "Wechsel und Nummer planen",
        text: "Klären Sie mit dem neuen Anbieter, ob und wann Ihre Rufnummer portiert wird. Kündigen Sie nicht doppelt, wenn der neue Anbieter den Wechsel übernimmt.",
      },
      {
        title: "Kündigung formulieren",
        text: "Nennen Sie Kunden-, Vertrags- und Rufnummer sowie den gewünschten Termin. episto erstellt einen eindeutigen Kündigungsbrief.",
      },
      {
        title: "Bestätigung kontrollieren",
        text: "Prüfen Sie das bestätigte Enddatum, offene Gerätezahlungen und Rückgabepflichten. Bewahren Sie Versand- und Anbieterbestätigung auf.",
      },
    ],
    checklist: [
      "Vollständiger Name und Rechnungsadresse",
      "Kunden- und Vertragsnummer",
      "Betroffene Mobil- oder Festnetznummer",
      "Gewünschter Kündigungstermin",
      "Hinweis zur Rufnummernportierung und Bestätigungswunsch",
    ],
    notes: [
      {
        title: "Mindestlaufzeit und Restkosten",
        body: "Eine Kündigung vor Ablauf der Mindestdauer kann Kosten auslösen. Prüfen Sie auch Raten für ein Gerät, gewährte Rabatte und allfällige Rückgabepflichten.",
      },
      {
        title: "Portierung mit neuem Anbieter abstimmen",
        body: "Wer die Rufnummer behalten möchte, sollte den Wechselprozess zuerst mit dem neuen Anbieter klären. Eine unkoordinierte Kündigung kann die Portierung erschweren.",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich mein Handyabo kündigen?",
        answer:
          "Prüfen Sie Laufzeit und Kündigungsfrist, nennen Sie Kunden- und Rufnummer und kündigen Sie auf den nächstmöglichen Termin. Verlangen Sie eine Bestätigung mit Enddatum.",
      },
      {
        question: "Kann ich mein Handyabo vorzeitig beenden?",
        answer:
          "Das hängt vom Vertrag ab. Häufig werden bei einer vorzeitigen Auflösung Restgebühren, Gerätebeträge oder entfallende Rabatte fällig; lassen Sie sich die Kosten vorab beziffern.",
      },
      {
        question: "Wie behalte ich meine Handynummer?",
        answer:
          "Beauftragen Sie den neuen Anbieter mit der Portierung und stimmen Sie den Termin ab. Klären Sie, ob er die Kündigung übernimmt, bevor Sie selbst ein Schreiben versenden.",
      },
      {
        question: "Was kann ich bei Streit mit dem Anbieter tun?",
        answer:
          "Reklamieren Sie zuerst schriftlich beim Anbieter und dokumentieren Sie Vertrag, Rechnungen und Antworten. Bleibt der Konflikt ungelöst, kommt häufig die Schlichtungsstelle ombudscom infrage.",
      },
    ],
    related: ["abo-kuendigen", "beschwerde-schreiben", "einschreiben-online"],
  },
  {
    slug: "fitnessabo-kuendigen",
    category: "Kündigung",
    metaTitle: "Fitnessabo kündigen – Brief, Frist & Versand",
    metaDescription:
      "Fitnessabo korrekt kündigen: Laufzeit, Verlängerung, Frist und Sonderfälle prüfen. episto formuliert und versendet Ihre Kündigung sicher und bequem per Post.",
    h1: "Fitnessabo kündigen: Mitgliedschaft fristgerecht beenden",
    quickAnswer:
      "Wenn Sie ein Fitnessabo kündigen, prüfen Sie Vertrag und AGB auf Mindestlaufzeit, automatische Verlängerung, Kündigungsfrist und verlangte Form. Nennen Sie Mitgliedsnummer und gewünschten Endtermin. Krankheit oder Umzug führen nicht automatisch zur Vertragsauflösung; oft gelten besondere Bedingungen. episto formuliert Ihre Kündigung und versendet sie, auf Wunsch als Einschreiben. Ein Einschreiben der Post belegt die Zustellung.",
    steps: [
      {
        title: "Laufzeit und Frist prüfen",
        text: "Lesen Sie Vertrag und AGB und notieren Sie Mindestlaufzeit, Verlängerungsregel, Kündigungsfrist und zulässigen Kündigungsweg.",
      },
      {
        title: "Sonderfall belegen",
        text: "Falls Sie wegen Krankheit, Umzug oder einer Leistungsänderung kündigen, prüfen Sie die Vertragsregel und legen Sie den verlangten Nachweis bei.",
      },
      {
        title: "Kündigungsbrief erstellen",
        text: "Nennen Sie Mitgliedsnummer, Standort und gewünschten Endtermin. episto formuliert das Schreiben klar und höflich.",
      },
      {
        title: "Bestätigung sichern",
        text: "Versenden Sie rechtzeitig und verlangen Sie das Vertragsende schriftlich. Bei knapper Frist empfiehlt sich ein nachweisbarer Versand.",
      },
    ],
    checklist: [
      "Name, Adresse und Geburtsdatum",
      "Mitglieds- oder Vertragsnummer",
      "Fitnesscenter und betroffener Standort",
      "Gewünschter Kündigungstermin",
      "Allfälliger Nachweis für einen besonderen Kündigungsgrund",
    ],
    notes: [
      {
        title: "Automatische Verlängerung beachten",
        body: "Fitnessverträge verlängern sich je nach AGB häufig, wenn nicht rechtzeitig gekündigt wird. Massgebend sind die Bedingungen, die beim Abschluss vereinbart wurden.",
      },
      {
        title: "Krankheit oder Umzug separat prüfen",
        body: "Ein vorzeitiges Ende ist nicht in jedem Fall geschuldet. Manche Studios sehen bei dauerhafter Krankheit oder grosser Distanz Kulanz, Pausen oder Sonderregeln mit Nachweis vor.",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich mein Fitnessabo kündigen?",
        answer:
          "Prüfen Sie Vertrag und AGB, nennen Sie Mitgliedsnummer und Endtermin und senden Sie die Kündigung innerhalb der vereinbarten Frist in der verlangten Form.",
      },
      {
        question: "Kann ich wegen Krankheit vorzeitig kündigen?",
        answer:
          "Das hängt von Vertrag, Dauer der Einschränkung und den AGB ab. Häufig verlangt das Fitnesscenter ein ärztliches Zeugnis und bietet eine Auflösung oder Sistierung an.",
      },
      {
        question: "Kann ich bei einem Umzug aus dem Vertrag aussteigen?",
        answer:
          "Ein Umzug berechtigt nicht automatisch zur Kündigung. Prüfen Sie, ob die AGB eine Distanzregel enthalten, und bitten Sie andernfalls mit einem Wohnsitznachweis um Kulanz.",
      },
      {
        question: "Was mache ich, wenn das Studio die Kündigung nicht bestätigt?",
        answer:
          "Fragen Sie schriftlich nach und legen Sie Ihren Versandnachweis bei. Bei knappen Fristen oder strittiger Zustellung kann ein Einschreiben zusätzlichen Beweis schaffen.",
      },
    ],
    related: ["abo-kuendigen", "einschreiben-online", "beschwerde-schreiben"],
  },
  {
    slug: "beschwerde-schreiben",
    category: "Reklamation",
    metaTitle: "Beschwerde schreiben – Vorlage für die Schweiz",
    metaDescription:
      "Eine sachliche Beschwerde schreiben, Forderung klar nennen und Belege beifügen. episto formuliert und versendet Ihren Reklamationsbrief – auch als Einschreiben.",
    h1: "Beschwerde schreiben: sachlich, klar und überzeugend",
    quickAnswer:
      "Wenn Sie eine Beschwerde schreiben, schildern Sie den Vorfall chronologisch, nennen Sie Vertrag, Bestellung oder Rechnung und formulieren Sie eine konkrete Lösung. Belegen Sie Ihre Darstellung mit relevanten Unterlagen und setzen Sie bei Bedarf eine angemessene Antwortfrist. episto macht daraus einen professionellen Beschwerdebrief und versendet ihn für Sie.",
    steps: [
      {
        title: "Sachverhalt ordnen",
        text: "Notieren Sie Datum, Beteiligte, versprochene Leistung und was tatsächlich passiert ist. Trennen Sie überprüfbare Fakten von Ihrer Bewertung.",
      },
      {
        title: "Lösung festlegen",
        text: "Entscheiden Sie, was Sie konkret erwarten: Korrektur, Ersatz, Rückzahlung, Erklärung oder eine andere angemessene Lösung.",
      },
      {
        title: "Beschwerde verfassen",
        text: "Bleiben Sie höflich und bestimmt, nennen Sie Belege und setzen Sie bei Bedarf eine realistische Antwortfrist. episto strukturiert den Brief.",
      },
      {
        title: "Versand dokumentieren",
        text: "Fügen Sie nur nötige Kopien bei und bewahren Sie Schreiben und Versandnachweis auf. Bei wichtigen Forderungen ist ein Einschreiben sinnvoll.",
      },
    ],
    checklist: [
      "Vollständige Absender- und Empfängeradresse",
      "Klarer Betreff mit Kunden-, Bestell- oder Rechnungsnummer",
      "Chronologische und sachliche Schilderung",
      "Konkrete gewünschte Lösung und Antwortfrist",
      "Für den Versand mit episto alle Belege und Fotos in einem einzigen PDF bis 5 MB zusammenfassen",
    ],
    notes: [
      {
        title: "Fakten statt Vorwürfe",
        body: "Eine präzise Chronologie, konkrete Daten und nachvollziehbare Belege wirken meist stärker als pauschale Vorwürfe oder emotionale Formulierungen.",
      },
      {
        title: "Eskalationsweg prüfen",
        body: "Viele Branchen kennen Ombuds- oder Schlichtungsstellen. Häufig müssen Sie zuerst erfolglos direkt beim Unternehmen reklamiert haben und Ihre Korrespondenz belegen können.",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich eine wirksame Beschwerde schreiben?",
        answer:
          "Beschreiben Sie den Sachverhalt knapp und chronologisch, nennen Sie Referenzen und Belege und verlangen Sie eine konkrete, angemessene Lösung innerhalb einer realistischen Frist.",
      },
      {
        question: "Wie formuliere ich eine Beschwerde höflich, aber bestimmt?",
        answer:
          "Verwenden Sie neutrale Tatsachen, vermeiden Sie persönliche Angriffe und schreiben Sie klar, welche Korrektur Sie erwarten. Ein ruhiger Ton erhöht die Chance auf eine konstruktive Antwort.",
      },
      {
        question: "Welche Belege sollte ich beifügen?",
        answer:
          "Geeignet sind etwa Vertrag, Bestellbestätigung, Rechnung, Fotos und bisherige Korrespondenz. Versenden Sie grundsätzlich Kopien und bewahren Sie Originale bei sich auf.",
      },
      {
        question: "Muss eine Beschwerde per Einschreiben versendet werden?",
        answer:
          "Nein, nicht immer. Bei hohen Beträgen, laufenden Fristen oder einer möglichen Eskalation ist ein nachweisbarer Versand jedoch häufig sinnvoll.",
      },
    ],
    related: ["einsprache-erheben", "mahnung-schreiben", "einschreiben-online"],
  },
  {
    slug: "mahnung-schreiben",
    category: "Forderung",
    metaTitle: "Mahnung schreiben – Zahlung wirksam einfordern",
    metaDescription:
      "Eine klare Mahnung mit Rechnungsbezug, offenem Betrag und neuer Zahlungsfrist schreiben. episto formuliert und versendet Ihren Brief – auch als Einschreiben.",
    h1: "Mahnung schreiben: offene Zahlung professionell einfordern",
    quickAnswer:
      "Wenn Sie eine Mahnung schreiben, nennen Sie Rechnung, offenen Betrag, ursprüngliche Fälligkeit und eine neue angemessene Zahlungsfrist. Formulieren Sie sachlich, geben Sie die Zahlungsverbindung an und kündigen Sie weitere Schritte nur an, wenn Sie diese prüfen und umsetzen wollen. episto erstellt Ihre Mahnung und versendet sie, auf Wunsch als Einschreiben. Ein Einschreiben der Post belegt die Zustellung.",
    steps: [
      {
        title: "Forderung kontrollieren",
        text: "Prüfen Sie Vertrag, Rechnung, Fälligkeit, bisherige Zahlungen und die korrekte Adresse der Schuldnerin oder des Schuldners.",
      },
      {
        title: "Neue Frist bestimmen",
        text: "Setzen Sie ein konkretes, angemessenes Zahlungsdatum und entscheiden Sie, ob Sie zunächst freundlich erinnern oder bereits formell mahnen.",
      },
      {
        title: "Mahnung verfassen",
        text: "Führen Sie Betrag, Rechnungsnummer, Fälligkeit und Zahlungsangaben klar auf. episto formuliert das Schreiben professionell und bestimmt.",
      },
      {
        title: "Versand und Reaktion festhalten",
        text: "Dokumentieren Sie Versand, Zahlungseingang und Antworten. Bei einer letzten Mahnung oder grösseren Forderung empfiehlt sich ein Einschreiben.",
      },
    ],
    checklist: [
      "Vollständige Namen und Adressen beider Parteien",
      "Rechnungsnummer, Rechnungsdatum und Leistung",
      "Offener Betrag und ursprüngliche Fälligkeit",
      "Konkrete neue Zahlungsfrist",
      "IBAN oder andere eindeutige Zahlungsangaben",
    ],
    notes: [
      {
        title: "Verzug hängt von der Fälligkeit ab",
        body: "Eine fällige Forderung setzt die Schuldnerin oder den Schuldner grundsätzlich erst mit der Mahnung in Verzug. War ein bestimmter Verfalltag vereinbart, tritt der Verzug bereits mit Ablauf dieses Tages ein (Art. 102 OR). Prüfen Sie den Einzelfall.",
      },
      {
        title: "Gebühren und Zinsen nicht pauschal erfinden",
        body: "Mahngebühren müssen vertraglich vereinbart und angemessen sein. Bei Zahlungsverzug beträgt der gesetzliche Verzugszins 5 Prozent pro Jahr, sofern vertraglich nicht mehr vereinbart ist (Art. 104 OR). Führen Sie nur nachvollziehbare Beträge auf. Die übrigen Kosten richten sich nach der Vereinbarung und der Rechtslage.",
      },
    ],
    faqs: [
      {
        question: "Wie muss ich eine Mahnung schreiben?",
        answer:
          "Nennen Sie die konkrete Rechnung, den offenen Betrag, die Fälligkeit und ein neues Zahlungsdatum. Ergänzen Sie Zahlungsangaben und bitten Sie um Rückmeldung, falls bereits bezahlt wurde.",
      },
      {
        question: "Welche Zahlungsfrist soll ich in der Mahnung setzen?",
        answer:
          "Die Frist sollte realistisch und als konkretes Datum angegeben sein. Was angemessen ist, hängt von Betrag, bisherigem Kontakt und den Umständen der Forderung ab.",
      },
      {
        question: "Darf ich Mahngebühren und Verzugszins verlangen?",
        answer:
          "Das ist nicht automatisch in jeder Höhe zulässig. Prüfen Sie Vertrag, AGB und die konkrete Rechtslage und weisen Sie nur Beträge aus, die nachvollziehbar begründet sind.",
      },
      {
        question: "Wann sollte ich eine Mahnung per Einschreiben senden?",
        answer:
          "Ein Einschreiben ist besonders bei einer letzten Zahlungsaufforderung, hohen Beträgen oder einer später möglichen Betreibung sinnvoll, weil Sie den Versand dokumentieren können.",
      },
    ],
    related: ["einschreiben-online", "beschwerde-schreiben", "brief-online-versenden"],
  },
  {
    slug: "einsprache-erheben",
    category: "Fristbrief",
    metaTitle: "Einsprache erheben – Frist & Brief für die Schweiz",
    metaDescription:
      "Einsprache gegen Rechnung, Entscheid oder Verfügung. Prüfen Sie Frist, Form und Belege. episto formuliert den Brief korrekt nach Ihren Angaben.",
    h1: "Einsprache erheben: fristgerecht und nachvollziehbar reagieren",
    quickAnswer:
      "Wenn Sie Einsprache erheben, prüfen Sie zuerst, welches Rechtsmittel zulässig ist, welche Stelle zuständig ist und wann die Frist endet. Bezeichnen Sie den angefochtenen Entscheid genau, stellen Sie einen klaren Antrag und begründen Sie ihn mit Belegen. Bei Rechnungen genügt häufig ein schriftlicher Einwand. episto formuliert und versendet Ihr Schreiben.",
    steps: [
      {
        title: "Rechtsmittel und Frist prüfen",
        text: "Lesen Sie Entscheid, Verfügung oder Rechnung vollständig. Eine Rechtsmittelbelehrung nennt häufig Verfahren, zuständige Stelle, Form und Frist.",
      },
      {
        title: "Antrag und Gründe ordnen",
        text: "Halten Sie fest, was geändert oder aufgehoben werden soll und welche Tatsachen, Unterlagen oder Berechnungen Ihren Standpunkt stützen.",
      },
      {
        title: "Schreiben verfassen",
        text: "Bezeichnen Sie das Dokument mit Datum und Aktenzeichen und formulieren Sie Antrag und Begründung klar. episto strukturiert den Brief.",
      },
      {
        title: "Fristgerecht einreichen",
        text: "Unterschreiben Sie das Schreiben, fügen Sie Belege bei und versenden Sie es nachweisbar an die richtige Stelle. Bewahren Sie eine vollständige Kopie auf.",
      },
    ],
    checklist: [
      "Zuständige Empfänger- oder Rechtsmittelstelle",
      "Datum, Aktenzeichen und Bezeichnung des Entscheids",
      "Klarer Antrag: was soll geändert werden?",
      "Nachvollziehbare Begründung mit Belegen",
      "Für den Versand mit episto alle Belege und Fotos in einem einzigen PDF bis 5 MB zusammenfassen",
      "Datum, Unterschrift und fristgerechter Versandnachweis",
    ],
    notes: [
      {
        title: "Nicht jedes Schreiben heisst Einsprache",
        body: "Je nach Dokument kann Einsprache, Beschwerde, Rekurs oder ein einfacher Einwand vorgesehen sein. Verwenden Sie das Verfahren und die Stelle aus der Rechtsmittelbelehrung.",
      },
      {
        title: "Fristen sofort sichern",
        body: "Rechtsmittelfristen können kurz sein und lassen sich häufig nicht verlängern. Prüfen Sie Beginn, Ende und formelle Anforderungen sofort nach Erhalt des Dokuments.",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich Einsprache erheben?",
        answer:
          "Befolgen Sie die Rechtsmittelbelehrung, bezeichnen Sie den angefochtenen Entscheid, stellen Sie einen klaren Antrag und reichen Sie Begründung, Unterschrift und Belege fristgerecht bei der zuständigen Stelle ein.",
      },
      {
        question: "Wie lange ist die Einsprachefrist?",
        answer:
          "Die Frist hängt vom Verfahren und der Behörde ab. Massgebend sind das anwendbare Verfahren und die Rechtsmittelbelehrung auf dem konkreten Entscheid; prüfen Sie diese sofort.",
      },
      {
        question: "Kann ich gegen eine falsche Rechnung Einsprache machen?",
        answer:
          "Bei einer privaten Rechnung handelt es sich meist nicht um eine formelle Einsprache, sondern um einen schriftlichen Einwand oder eine Beanstandung. Nennen Sie die bestrittenen Positionen und Ihre Gründe.",
      },
      {
        question: "Reicht ein kurzer Brief ohne Begründung?",
        answer:
          "Das hängt von den Verfahrensregeln ab und kann riskant sein. Reichen Sie nach Möglichkeit einen klaren Antrag und eine nachvollziehbare Begründung samt Belegen innerhalb der Frist ein.",
      },
    ],
    related: ["brief-an-behoerde", "beschwerde-schreiben", "einschreiben-online"],
  },
  {
    slug: "mietzins-senken",
    category: "Mietrecht",
    metaTitle: "Mietzins senken – Senkungsbegehren schreiben",
    metaDescription:
      "Mietzinssenkung wegen tieferem Referenzzinssatz verlangen: Grundlage, Termin und Fristen prüfen. episto schreibt Ihr Begehren und versendet es per Post.",
    h1: "Mietzins senken: Senkungsbegehren korrekt stellen",
    quickAnswer:
      "Wer den Mietzins senken will, vergleicht den Referenzzinssatz, auf dem der aktuelle Mietzins beruht, mit dem heute massgebenden Stand. Besteht grundsätzlich ein Anspruch, stellen Sie der Vermieterschaft ein schriftliches Senkungsbegehren auf den nächstmöglichen Kündigungstermin. Weitere Kostenfaktoren können die Reduktion beeinflussen. episto formuliert und versendet Ihr Begehren.",
    steps: [
      {
        title: "Ausgangslage bestimmen",
        text: "Prüfen Sie Mietvertrag und letzte Mietzinsanpassung. Dort ist häufig vermerkt, welcher Referenzzinssatz dem aktuellen Nettomietzins zugrunde liegt.",
      },
      {
        title: "Anspruch grob berechnen",
        text: "Vergleichen Sie den damaligen mit dem aktuellen Referenzzinssatz und berücksichtigen Sie mögliche Gegenfaktoren wie Teuerung oder allgemeine Kostensteigerungen.",
      },
      {
        title: "Senkungsbegehren verfassen",
        text: "Verlangen Sie die Anpassung des Nettomietzinses auf den nächstmöglichen Termin und bitten Sie um eine nachvollziehbare Berechnung. episto erstellt den Brief.",
      },
      {
        title: "Antwort und Fristen überwachen",
        text: "Versenden Sie möglichst als Einschreiben und notieren Sie das Versanddatum. Prüfen Sie eine Ablehnung oder Gegenrechnung rechtzeitig.",
      },
    ],
    checklist: [
      "Vollständige Adresse der Mietparteien und Vermieterschaft",
      "Adresse des Mietobjekts",
      "Aktueller Nettomietzins",
      "Massgebender bisheriger und aktueller Referenzzinssatz",
      "Verlangter Anpassungstermin und Bitte um Bestätigung",
    ],
    notes: [
      {
        title: "Der Referenzzinssatz ist massgebend",
        body: "Für laufende Mietverhältnisse zählt der hypothekarische Referenzzinssatz, nicht direkt der Leitzins der Nationalbank. Ausgangspunkt ist meist der Stand bei Vertragsabschluss oder letzter Anpassung.",
      },
      {
        title: "Antwort- und Schlichtungsfristen beachten",
        body: "Die Vermieterschaft muss innert 30 Tagen Stellung nehmen. Lehnt sie ganz oder teilweise ab oder antwortet sie nicht fristgemäss, können Sie innert 30 Tagen die Schlichtungsbehörde anrufen (Art. 270a Abs. 2 OR).",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich meinen Mietzins senken?",
        answer:
          "Prüfen Sie den für Ihren Mietzins massgebenden Referenzzinssatz und stellen Sie der Vermieterschaft schriftlich ein begründetes Senkungsbegehren auf den nächstmöglichen Kündigungstermin.",
      },
      {
        question: "Führt jeder tiefere Referenzzinssatz zu einer Mietzinssenkung?",
        answer:
          "Nicht zwingend. Entscheidend ist der Stand, auf dem Ihr aktueller Mietzins beruht; zudem kann die Vermieterschaft je nach Fall Teuerung oder Kostensteigerungen gegenrechnen.",
      },
      {
        question: "Ab wann gilt die Mietzinssenkung?",
        answer:
          "Eine Senkung wirkt in der Regel nicht rückwirkend, sondern frühestens auf einen zulässigen künftigen Kündigungstermin. Senden Sie das Begehren deshalb rechtzeitig vor Beginn der Kündigungsfrist.",
      },
      {
        question: "Was tun, wenn die Vermieterschaft ablehnt?",
        answer:
          "Prüfen Sie Begründung und Berechnung sofort. Wenn Sie nicht einverstanden sind oder keine Antwort erhalten, können Sie innert der massgebenden Frist die zuständige Schlichtungsbehörde anrufen.",
      },
    ],
    related: [
      "wohnung-kuendigen",
      "nebenkostenabrechnung-pruefen",
      "einschreiben-online",
    ],
  },
  {
    slug: "brief-an-behoerde",
    category: "Behördenbrief",
    metaTitle: "Brief an Behörde schreiben & online versenden",
    metaDescription:
      "Einen klaren Brief an Amt, Gemeinde oder Verwaltung schreiben: Aktenzeichen, Antrag, Frist und Belege richtig aufführen. episto hilft beim sicheren Versand.",
    h1: "Brief an Behörde schreiben: klar, vollständig und fristgerecht",
    quickAnswer:
      "Wenn Sie einen Brief an eine Behörde schreiben, nennen Sie die zuständige Stelle, Ihre Personalien und ein vorhandenes Aktenzeichen. Formulieren Sie Ihr Anliegen oder Ihren Antrag eindeutig, begründen Sie ihn knapp und fügen Sie verlangte Belege bei. Beachten Sie Fristen und Formvorgaben. episto erstellt und versendet Ihren Behördenbrief.",
    steps: [
      {
        title: "Zuständigkeit klären",
        text: "Prüfen Sie, welches Amt oder welche Gemeindeabteilung Ihr Anliegen bearbeitet und ob ein Formular oder ein bestimmter Einreichungsweg vorgeschrieben ist.",
      },
      {
        title: "Unterlagen zusammentragen",
        text: "Halten Sie Aktenzeichen, relevante Daten, frühere Schreiben und verlangte Nachweise bereit. Verwenden Sie gut lesbare Kopien.",
      },
      {
        title: "Anliegen formulieren",
        text: "Schreiben Sie klar, was Sie beantragen oder wissen möchten, und ordnen Sie die wichtigsten Gründe. episto bringt Ihr Anliegen in eine professionelle Form.",
      },
      {
        title: "Fristgerecht einreichen",
        text: "Unterschreiben Sie, kontrollieren Sie die Beilagen und wählen Sie bei laufenden Fristen einen nachweisbaren Versand. Bewahren Sie eine vollständige Kopie auf.",
      },
    ],
    checklist: [
      "Vollständiger Name, Adresse und Kontaktangaben",
      "Korrekte Behörde und zuständige Abteilung",
      "Akten-, Dossier- oder Referenznummer",
      "Klares Anliegen mit Begründung",
      "Datum, Unterschrift und bezeichnete Beilagen",
    ],
    notes: [
      {
        title: "Formular kann Pflicht sein",
        body: "Für gewisse Gesuche, Meldungen oder Rechtsmittel verlangen Bund, Kanton oder Gemeinde ein offizielles Formular oder einen bestimmten digitalen Kanal. Prüfen Sie die Vorgaben vor dem Versand.",
      },
      {
        title: "Frist und Zustellung dokumentieren",
        body: "Bei Verfügungen und laufenden Verfahren können kurze Fristen gelten. Beachten Sie die Rechtsmittelbelehrung und bewahren Sie Aufgabe- oder Empfangsnachweise auf.",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich einen Brief an eine Behörde schreiben?",
        answer:
          "Nennen Sie zuständige Stelle, Personalien und Aktenzeichen, formulieren Sie einen eindeutigen Antrag und begründen Sie ihn mit den nötigen Daten und Belegen.",
      },
      {
        question: "Wie finde ich die richtige Behörde?",
        answer:
          "Prüfen Sie das erhaltene Schreiben, die Website Ihrer Gemeinde oder Ihres Kantons oder fragen Sie bei der Verwaltung nach. Eine falsche Zustellung kann bei Fristen riskant sein.",
      },
      {
        question: "Braucht ein Behördenbrief eine Unterschrift?",
        answer:
          "Bei formellen Gesuchen und Rechtsmitteln ist eine Unterschrift häufig erforderlich. Beachten Sie die konkrete Verfahrens- oder Formularvorgabe der zuständigen Stelle.",
      },
      {
        question: "Soll ich den Brief an das Amt per Einschreiben senden?",
        answer:
          "Bei einer wichtigen Frist oder einem formellen Antrag ist ein nachweisbarer Versand oft sinnvoll. Entscheidend bleibt, dass das Schreiben rechtzeitig bei der richtigen Stelle eingereicht wird.",
      },
    ],
    related: ["einsprache-erheben", "einschreiben-online", "brief-online-versenden"],
  },
  {
    slug: "brief-online-versenden",
    category: "Versand",
    metaTitle: "Brief online versenden – Druck & Schweizer Post",
    metaDescription:
      "Brief online versenden, ohne Drucker oder Poststellenbesuch. episto formuliert den Brief, ePost druckt ihn und übergibt ihn der Schweizerischen Post.",
    h1: "Brief online versenden – ohne Drucker oder Poststellenbesuch",
    quickAnswer:
      "Wer einen Brief online versenden möchte, erfasst Inhalt und Empfänger digital, prüft das fertige Schreiben und beauftragt Druck, Kuvertierung und Postaufgabe. Je nach Anliegen wählen Sie Standardpost oder Einschreiben. So sparen Sie Drucker und Weg zur Poststelle. Mit episto erledigen Sie alles online in wenigen Minuten.",
    steps: [
      {
        title: "Anliegen eingeben",
        text: "Beschreiben Sie, an wen Sie schreiben und was Sie erreichen möchten. episto formuliert daraus einen passenden, professionellen Brief.",
      },
      {
        title: "Brief prüfen",
        text: "Kontrollieren und bearbeiten Sie Inhalt, Absender, Empfänger, Datum und allfällige Beilagen vor der Freigabe.",
      },
      {
        title: "Versandart wählen",
        text: "Wählen Sie Standardbrief oder Einschreiben passend zu Frist, Bedeutung und gewünschtem Nachweis. Der Preis wird vor der Zahlung angezeigt.",
      },
      {
        title: "Druck und Versand übergeben",
        text: "episto übermittelt Ihr Schreiben an ePost, die es druckt, kuvertiert und der Schweizerischen Post zur Zustellung übergibt. Sie müssen weder drucken noch zur Poststelle gehen.",
      },
    ],
    checklist: [
      "Vollständige Absenderadresse",
      "Korrekte Schweizer Empfängeradresse",
      "Klarer Betreff und geprüfter Briefinhalt",
      "Beilagen in einem PDF bis 5 MB",
      "Passende Versandart: Standard oder Einschreiben",
    ],
    notes: [
      {
        title: "Einschreiben bei wichtigen Fristen",
        body: "Für Kündigungen, Einsprachen oder andere wichtige Erklärungen ist ein Einschreiben häufig sinnvoll. Anders als beim Standardbrief erhalten Sie bei einem Einschreiben die Sendungsnummer der Post, falls ePost sie liefert, und sehen damit den Zustellstatus in der Sendungsverfolgung der Post. Beim Einschreiben dient der Nachweis der Post als Beleg für Aufgabe und Zustellung.",
      },
      {
        title: "Adresse vor Freigabe prüfen",
        body: "episto versendet an Empfängeradressen in der Schweiz. Kontrollieren Sie Name, Strasse, Hausnummer, PLZ und Ort sorgfältig, bevor Sie den Auftrag bestätigen.",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich einen Brief online versenden?",
        answer:
          "Sie geben Inhalt und Adresse digital ein, prüfen den fertigen Brief und wählen die Versandart. ePost übernimmt im Auftrag von episto Druck, Kuvertierung und Übergabe an die Schweizerische Post.",
      },
      {
        question: "Brauche ich dafür einen Drucker oder Briefmarken?",
        answer:
          "Nein. Sie erstellen und bezahlen den Brief online; ePost übernimmt im Auftrag von episto Papier, Druck, Couvert, Frankierung und Postaufgabe.",
      },
      {
        question: "Kann ich den Brief als Einschreiben senden?",
        answer:
          "Ja. Wählen Sie vor der Zahlung die Option «Einschreiben». Die Sendungsnummer der Post erhalten Sie, falls ePost sie liefert; damit verfolgen Sie die Zustellung. Beim Einschreiben dient der Nachweis der Post als Beleg für Aufgabe und Zustellung.",
      },
      {
        question: "Kann ich Beilagen mitversenden?",
        answer:
          "Für den Versand über ePost können Sie ein PDF bis 5 MB beilegen. Fassen Sie mehrere Dokumente oder Bilder (PNG, JPEG) vor dem Hochladen in einem PDF zusammen. Prüfen Sie vor der Freigabe, ob alle Seiten vollständig und gut lesbar sind.",
      },
    ],
    related: ["einschreiben-online", "brief-an-behoerde", "beschwerde-schreiben"],
  },
  {
    slug: "nebenkostenabrechnung-pruefen",
    category: "Mietrecht",
    metaTitle: "Nebenkostenabrechnung prüfen & Einwand schreiben",
    metaDescription:
      "Nebenkostenabrechnung prüfen, Belege verlangen und unklare Positionen schriftlich beanstanden. episto formuliert und versendet Ihren Einwand per Schweizer Post.",
    h1: "Nebenkostenabrechnung prüfen und Unstimmigkeiten beanstanden",
    quickAnswer:
      "Wenn Sie eine Nebenkostenabrechnung prüfen, vergleichen Sie Abrechnungsperiode, vertraglich vereinbarte Kostenarten, Akontozahlungen und Verteilschlüssel. Verlangen Sie bei Unklarheiten eine detaillierte Aufstellung und Einsicht in die Belege. Beanstanden Sie konkrete Positionen schriftlich, statt die ganze Rechnung pauschal abzulehnen. episto formuliert und versendet Ihren Einwand.",
    steps: [
      {
        title: "Mietvertrag vergleichen",
        text: "Prüfen Sie, welche Nebenkosten separat vereinbart sind und ob Sie Akontobeiträge, eine Pauschale oder einzelne Kosten direkt bezahlen.",
      },
      {
        title: "Abrechnung nachrechnen",
        text: "Kontrollieren Sie Zeitraum, Objekt, Akontozahlungen, Gesamtkosten, Verteilschlüssel und den daraus resultierenden Saldo.",
      },
      {
        title: "Belege und Erklärung verlangen",
        text: "Bitten Sie bei auffälligen Positionen um eine nachvollziehbare Erläuterung und Einsicht in Rechnungen oder Abrechnungsgrundlagen.",
      },
      {
        title: "Einwand konkret versenden",
        text: "Bezeichnen Sie strittige Positionen und Ihre Fragen präzise. episto formuliert daraus einen sachlichen Brief an die Vermieterschaft oder Verwaltung.",
      },
    ],
    checklist: [
      "Mietvertrag und vereinbarte Nebenkostenarten",
      "Abrechnungsperiode und betroffenes Mietobjekt",
      "Geleistete Akontozahlungen",
      "Beanstandete Positionen und Beträge",
      "Bitte um Belegeinsicht, Erklärung und korrigierte Abrechnung",
    ],
    notes: [
      {
        title: "Nur vereinbarte Nebenkosten separat",
        body: "Nebenkosten müssen Sie nur bezahlen, wenn Sie dies mit der Vermieterschaft besonders vereinbart haben (Art. 257a Abs. 2 OR). Allgemeine Sammelbegriffe im Mietvertrag können Fragen aufwerfen.",
      },
      {
        title: "Belegeinsicht schafft Klarheit",
        body: "Die Vermieterschaft muss Ihnen auf Verlangen Einsicht in die Belege gewähren (Art. 257b Abs. 2 OR). Stellen Sie die Anfrage zeitnah und nennen Sie die unklaren Positionen.",
      },
    ],
    faqs: [
      {
        question: "Wie kann ich meine Nebenkostenabrechnung prüfen?",
        answer:
          "Vergleichen Sie die Kostenarten mit dem Mietvertrag und kontrollieren Sie Zeitraum, Akontozahlungen, Verteilschlüssel und Saldo. Verlangen Sie für unklare Beträge Belege und Erläuterungen.",
      },
      {
        question: "Darf ich Belege zur Nebenkostenabrechnung einsehen?",
        answer:
          "Ja. Die Vermieterschaft muss auf Verlangen Einsicht in die Belege gewähren (Art. 257b Abs. 2 OR). Vereinbaren Sie, wie und wo die Einsicht erfolgt.",
      },
      {
        question: "Welche Nebenkosten darf die Vermieterschaft verrechnen?",
        answer:
          "Separat verrechnet werden dürfen grundsätzlich die im Mietvertrag konkret vereinbarten, mit dem Gebrauch der Mietsache zusammenhängenden Nebenkosten. Unterhalt und Verwaltung gehören nicht beliebig dazu.",
      },
      {
        question: "Muss ich eine strittige Nachzahlung sofort begleichen?",
        answer:
          "Ignorieren Sie die Rechnung nicht. Beanstanden Sie konkrete Positionen umgehend schriftlich und klären Sie, wie mit unbestrittenen und bestrittenen Beträgen bis zur Prüfung umzugehen ist.",
      },
    ],
    related: ["mietzins-senken", "beschwerde-schreiben", "einschreiben-online"],
  },
  {
    slug: "rechtsvorschlag-erheben",
    category: "Betreibung",
    metaTitle: "Rechtsvorschlag erheben – Frist und Brief",
    metaDescription:
      "Gegen einen Zahlungsbefehl Rechtsvorschlag erheben: Frist von 10 Tagen, Form und Wirkung prüfen. episto formuliert Ihren Rechtsvorschlag und versendet ihn.",
    h1: "Rechtsvorschlag erheben: Zahlungsbefehl bestreiten",
    quickAnswer:
      "Wer einen Zahlungsbefehl des Betreibungsamts erhält und die Forderung nicht anerkennt, kann innert 10 Tagen seit Zustellung Rechtsvorschlag erheben. Der Rechtsvorschlag muss nicht begründet werden und stoppt die Betreibung vorläufig. Die Gläubigerin muss dann den Weg über Rechtsöffnung oder Klage gehen. episto formuliert Ihren Rechtsvorschlag.",
    steps: [
      {
        title: "Zahlungsbefehl und Frist prüfen",
        text: "Notieren Sie das Zustelldatum des Zahlungsbefehls. Die Frist für den Rechtsvorschlag beträgt 10 Tage ab Zustellung – verpassen Sie sie nicht.",
      },
      {
        title: "Form wählen",
        text: "Der Rechtsvorschlag kann mündlich oder schriftlich beim Betreibungsamt erklärt werden. Schriftlich mit Nachweis ist am sichersten; einen teilweisen Rechtsvorschlag müssen Sie beziffern.",
      },
      {
        title: "Rechtsvorschlag verfassen",
        text: "Geben Sie Betreibungsnummer, Betreibungsamt und die Parteien an und erklären Sie klar, dass Sie Rechtsvorschlag erheben. episto erstellt den Brief.",
      },
      {
        title: "Fristgerecht einreichen",
        text: "Der Rechtsvorschlag muss spätestens am letzten Tag der Frist beim Betreibungsamt eingehen oder der Schweizerischen Post übergeben sein, am besten als Einschreiben. Bei episto sollten Sie nach der Zahlung mindestens einen Tag für Druck und Übergabe an die Post einplanen. ePost bestimmt, wann der Brief der Post übergeben wird; episto garantiert keinen Termin. Bei knapper Frist erklären Sie den Rechtsvorschlag direkt beim Betreibungsamt. Bewahren Sie den Versandbeleg auf.",
      },
    ],
    checklist: [
      "Vollständige Adresse und Angaben der betriebenen Person",
      "Zuständiges Betreibungsamt und Betreibungsnummer",
      "Zustelldatum des Zahlungsbefehls",
      "Erklärung, dass Rechtsvorschlag erhoben wird (ganz oder teilweise)",
      "Datum und Unterschrift",
    ],
    notes: [
      {
        title: "Frist von 10 Tagen (Art. 74 SchKG)",
        body: "Der Rechtsvorschlag ist innert 10 Tagen seit Zustellung des Zahlungsbefehls zu erklären. Wird die Frist verpasst, kann die Betreibung fortgesetzt werden; eine spätere Erklärung ist nur ausnahmsweise möglich.",
      },
      {
        title: "Wirkung und weiteres Vorgehen",
        body: "Der Rechtsvorschlag muss nicht begründet werden und hält die Betreibung an. Die Gläubigerin kann anschliessend Rechtsöffnung verlangen oder Klage einreichen. Ein Rechtsvorschlag bedeutet nicht, dass keine Forderung besteht.",
      },
    ],
    faqs: [
      {
        question: "Wie erhebe ich Rechtsvorschlag?",
        answer:
          "Erklären Sie innert 10 Tagen seit Zustellung des Zahlungsbefehls gegenüber dem Betreibungsamt – mündlich oder schriftlich – dass Sie Rechtsvorschlag erheben. Eine Begründung ist nicht nötig.",
      },
      {
        question: "Wie lange habe ich Zeit?",
        answer:
          "Die Frist beträgt 10 Tage ab Zustellung des Zahlungsbefehls (Art. 74 SchKG). Sie ist eingehalten, wenn Ihr Schreiben spätestens am letzten Tag beim Betreibungsamt eingeht oder der Schweizerischen Post übergeben wird (Art. 31 SchKG mit Art. 143 ZPO). Bei episto sollten Sie nach der Zahlung mindestens einen Tag für Druck und Übergabe an die Post einplanen. ePost bestimmt, wann der Brief der Post übergeben wird; episto garantiert keinen Termin.",
      },
      {
        question: "Muss ich den Rechtsvorschlag begründen?",
        answer:
          "Nein. Der Rechtsvorschlag muss nicht begründet werden. Sie können ihn ganz oder – unter Angabe des anerkannten Betrags – teilweise erheben.",
      },
      {
        question: "Was passiert nach dem Rechtsvorschlag?",
        answer:
          "Die Betreibung wird vorläufig gestoppt. Die Gläubigerin muss die Betreibung mit Rechtsöffnung oder Klage fortsetzen, wenn sie an der Forderung festhält.",
      },
    ],
    related: ["einsprache-erheben", "mahnung-schreiben", "brief-an-behoerde"],
  },
  {
    slug: "mietmangel-melden",
    category: "Mietrecht",
    metaTitle: "Mietmangel melden – Mängelrüge schreiben",
    metaDescription:
      "Einen Mangel in der Mietwohnung rügen und Behebung verlangen: beschreiben, Frist setzen, Rechte prüfen. episto schreibt Ihre Mängelrüge und versendet sie.",
    h1: "Mietmangel melden: Mängel rügen und Frist setzen",
    quickAnswer:
      "Wer in der Mietwohnung einen Mangel feststellt, den die Vermieterschaft zu vertreten hat, meldet ihn möglichst rasch schriftlich und verlangt die Behebung innert angemessener Frist. Je nach Schwere kommen weitere Rechte wie eine Mietzinsherabsetzung in Betracht. episto formuliert Ihre Mängelrüge und versendet sie.",
    steps: [
      {
        title: "Mangel dokumentieren",
        text: "Halten Sie Art und Ort des Mangels fest sowie seit wann er besteht. Fotos mit Datum helfen als Nachweis.",
      },
      {
        title: "Behebung verlangen und Frist setzen",
        text: "Fordern Sie die Vermieterschaft schriftlich auf, den Mangel innert angemessener Frist zu beheben, und beschreiben Sie ihn konkret.",
      },
      {
        title: "Mängelrüge verfassen",
        text: "Beschreiben Sie den Mangel, verlangen Sie die Behebung und behalten Sie sich weitere Rechte vor. episto erstellt den Brief.",
      },
      {
        title: "Reaktion überwachen",
        text: "Versenden Sie möglichst als Einschreiben und notieren Sie das Datum. Reagiert die Vermieterschaft nicht, prüfen Sie weitere Schritte.",
      },
    ],
    checklist: [
      "Vollständige Adresse der Miet- und Vermieterparteien",
      "Adresse des Mietobjekts",
      "Genaue Beschreibung des Mangels und seit wann er besteht",
      "Verlangte Behebung und angemessene Frist",
      "Vorbehalt weiterer Mängelrechte, Datum und Unterschrift",
    ],
    notes: [
      {
        title: "Recht auf Mängelbeseitigung (Art. 259a/259b OR)",
        body: "Für Mängel, die nicht Sie zu vertreten haben, können Sie von der Vermieterschaft die Behebung verlangen. Melden Sie Mängel rasch; bei verspäteter Meldung können Nachteile entstehen.",
      },
      {
        title: "Weitere Rechte bei Mängeln",
        body: "Je nach Schwere kommen Mietzinsherabsetzung, Schadenersatz oder – unter besonderen Voraussetzungen – die Hinterlegung des Mietzinses in Betracht. Die Hinterlegung ist an strenge Formvorschriften gebunden; prüfen Sie diese vorher.",
      },
    ],
    faqs: [
      {
        question: "Wie melde ich einen Mangel in der Mietwohnung?",
        answer:
          "Beschreiben Sie den Mangel schriftlich, verlangen Sie die Behebung innert angemessener Frist und behalten Sie sich weitere Rechte vor. Versenden Sie die Rüge möglichst mit Nachweis.",
      },
      {
        question: "Bis wann muss ich einen Mangel melden?",
        answer:
          "Melden Sie Mängel möglichst rasch nach Entdeckung. Eine verspätete Meldung kann Ihre Ansprüche schmälern, besonders wenn dadurch ein grösserer Schaden entsteht.",
      },
      {
        question: "Kann ich den Mietzins wegen eines Mangels kürzen?",
        answer:
          "Bei erheblichen Mängeln kann eine Mietzinsherabsetzung in Betracht kommen. Verlangen Sie zuerst die Behebung; Herabsetzung und weitere Schritte prüfen Sie je nach Fall.",
      },
      {
        question: "Darf ich den Mietzins einfach zurückbehalten?",
        answer:
          "Nicht ohne Weiteres. Ein eigenmächtiges Zurückbehalten ist riskant. Die Hinterlegung des Mietzinses ist nur unter strengen Voraussetzungen und Formvorschriften zulässig.",
      },
    ],
    related: ["mietzins-senken", "nebenkostenabrechnung-pruefen", "wohnung-kuendigen"],
  },
  {
    slug: "arbeitszeugnis-korrigieren",
    category: "Arbeitsrecht",
    metaTitle: "Arbeitszeugnis korrigieren – Korrektur verlangen",
    metaDescription:
      "Ein unrichtiges Arbeitszeugnis korrigieren lassen: Punkte benennen, Korrektur verlangen, Frist setzen. episto formuliert Ihr Schreiben und versendet es.",
    h1: "Arbeitszeugnis korrigieren: Korrektur richtig verlangen",
    quickAnswer:
      "Wer ein unrichtiges, unvollständiges oder mehrdeutig formuliertes Arbeitszeugnis erhält, kann von der Arbeitgeberschaft eine Korrektur verlangen. Ein Zeugnis muss wahr und wohlwollend sein und darf keine versteckten Abwertungen enthalten. Benennen Sie die strittigen Punkte konkret und schlagen Sie eine Formulierung vor. episto formuliert Ihr Korrekturschreiben.",
    steps: [
      {
        title: "Zeugnis prüfen",
        text: "Lesen Sie das Zeugnis genau und markieren Sie unrichtige, unvollständige oder missverständliche Stellen sowie fehlende Aufgaben.",
      },
      {
        title: "Korrektur konkret benennen",
        text: "Halten Sie fest, was falsch ist und wie es richtig lauten soll. Belege wie Aufgabenlisten oder frühere Beurteilungen helfen.",
      },
      {
        title: "Korrekturschreiben verfassen",
        text: "Verlangen Sie die Anpassung der genannten Punkte innert angemessener Frist und schlagen Sie Formulierungen vor. episto erstellt den Brief.",
      },
      {
        title: "Frist und Antwort überwachen",
        text: "Versenden Sie möglichst als Einschreiben. Reagiert die Arbeitgeberschaft nicht oder ablehnend, prüfen Sie weitere Schritte.",
      },
    ],
    checklist: [
      "Vollständige Angaben zu Arbeitnehmer- und Arbeitgeberschaft",
      "Funktion und Dauer des Arbeitsverhältnisses",
      "Konkret bezeichnete strittige Stellen im Zeugnis",
      "Gewünschte Korrektur oder Formulierungsvorschlag",
      "Angemessene Frist, Datum und Unterschrift",
    ],
    notes: [
      {
        title: "Anspruch auf ein wahres, wohlwollendes Zeugnis (Art. 330a OR)",
        body: "Sie können jederzeit ein Zeugnis über Art und Dauer des Arbeitsverhältnisses sowie über Leistung und Verhalten verlangen; auf Ihren Wunsch beschränkt es sich auf Art und Dauer (Art. 330a OR). Nach der Rechtsprechung muss es wahr und wohlwollend formuliert sein; versteckte Abwertungen sind unzulässig.",
      },
      {
        title: "Nicht zu lange warten",
        body: "Verlangen Sie die Korrektur zeitnah. Ansprüche aus dem Arbeitsverhältnis können verjähren; zudem wird eine späte Beanstandung schwieriger durchzusetzen.",
      },
    ],
    faqs: [
      {
        question: "Kann ich mein Arbeitszeugnis korrigieren lassen?",
        answer:
          "Ja. Ist das Zeugnis unrichtig, unvollständig oder mehrdeutig, können Sie eine Korrektur verlangen. Benennen Sie die Punkte konkret und schlagen Sie eine richtige Formulierung vor.",
      },
      {
        question: "Worauf habe ich Anspruch?",
        answer:
          "Auf ein Zeugnis über Art und Dauer der Anstellung sowie über Leistung und Verhalten; auf Wunsch nur über Art und Dauer (Art. 330a OR). Es muss wahr und wohlwollend sein; versteckte Abwertungen sind nicht zulässig.",
      },
      {
        question: "Bis wann kann ich eine Korrektur verlangen?",
        answer:
          "Verlangen Sie die Korrektur möglichst rasch. Ansprüche können mit der Zeit verjähren, und eine späte Beanstandung ist schwieriger zu belegen.",
      },
      {
        question: "Was, wenn die Arbeitgeberschaft die Korrektur ablehnt?",
        answer:
          "Prüfen Sie die Begründung. Bleibt die Arbeitgeberschaft untätig oder ablehnend, können Sie den Anspruch nötigenfalls gerichtlich geltend machen.",
      },
    ],
    related: ["arbeitsvertrag-kuendigen", "beschwerde-schreiben", "brief-an-behoerde"],
  },
];
