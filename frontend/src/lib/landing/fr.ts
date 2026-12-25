import type { LandingPage } from "./types";

export const FR_LANDING_PAGES: LandingPage[] = [
  {
    slug: "wohnung-kuendigen",
    category: "Résiliation",
    metaTitle: "Résilier son appartement en Suisse – délai & forme",
    metaDescription:
      "Résiliez votre bail en Suisse dans les règles : délai, terme et forme. episto vous aide à rédiger ; une signature imprimée ne suffit pas.",
    h1: "Résilier son appartement : mettre fin au bail correctement et dans les délais",
    quickAnswer:
      "Pour résilier votre appartement en Suisse, adressez au bailleur une résiliation écrite qui lui parvient au plus tard le dernier jour avant le début du délai. Sauf accord contraire, le délai est de trois mois pour un terme fixé par l’usage local (art. 266c CO). La résiliation doit être signée à la main sur papier ou porter une signature électronique qualifiée avec horodatage qualifié (art. 266l et 14 CO) ; une signature imprimée ne suffit pas. Un recommandé déposé au guichet vous donne un numéro de suivi de la Poste. Le justificatif de la Poste permet de prouver que le recommandé est arrivé à temps.",
    steps: [
      {
        title: "Vérifier le délai et le terme",
        text: "Consultez votre bail pour connaître le délai de résiliation et les termes autorisés. En l’absence d’indication, le minimum légal de trois mois pour un terme usuel s’applique.",
      },
      {
        title: "Rassembler les informations",
        text: "Notez l’adresse du logement, la date de fin souhaitée ainsi que les noms de toutes les personnes ayant signé le bail.",
      },
      {
        title: "Rédiger la résiliation",
        text: "Formulez un courrier clair avec l’objet, la date de résiliation et la référence au bail. episto vous aide à en rédiger le texte en quelques minutes.",
      },
      {
        title: "Signer valablement et envoyer à temps",
        text: "Sur papier, tous les locataires signent la résiliation à la main ; envoyez-la vous-même suffisamment tôt, de préférence en recommandé. Une signature électronique qualifiée avec horodatage qualifié est assimilée à la signature manuscrite (art. 14, al. 2bis, CO). La signature imprimée qu’episto appose sur la lettre n’est ni l’une ni l’autre : une résiliation envoyée par episto est nulle pour un bail d’habitation (art. 266l et 266o CO).",
      },
    ],
    checklist: [
      "Adresse complète du bailleur et du logement concerné",
      "Date de résiliation précise (date de fin du bail)",
      "Référence au contrat de bail",
      "Signature de toutes les parties contractantes",
      "Demande de confirmation écrite",
    ],
    notes: [
      {
        title: "Logement de la famille : accord du conjoint",
        body: "Si l’appartement sert de logement de la famille, la résiliation requiert le consentement exprès du conjoint ou du partenaire enregistré, même si une seule personne figure dans le bail (art. 266m CO). Le plus simple est que les deux signent.",
      },
      {
        title: "C’est la réception dans les délais qui compte",
        body: "Ce n’est pas la date de la lettre qui fait foi, mais celle à laquelle la résiliation parvient au bailleur. Tenez compte du délai postal et envoyez suffisamment tôt.",
      },
      {
        title: "Forme écrite : signature manuscrite",
        body: "La résiliation d’un logement doit être faite par écrit (art. 266l CO), et la forme écrite exige en principe une signature écrite à la main (art. 14 CO). La signature dactylographiée ou dessinée qu’episto imprime sur la lettre ne remplit pas cette forme : une résiliation du logement envoyée ainsi est nulle (art. 266o CO). Ne comptez pas sur le fait que le bailleur l’accepte malgré tout. Envoyez donc vous-même la résiliation sur papier, signée à la main par tous les locataires, idéalement en recommandé.",
      },
    ],
    faqs: [
      {
        question: "Quel est le délai de résiliation pour un appartement ?",
        answer:
          "Pour les baux de durée indéterminée, le délai légal minimal est de trois mois pour le terme usuel. Le bail peut prévoir des délais plus longs – les indications du contrat priment.",
      },
      {
        question: "Dois-je envoyer la résiliation en recommandé ?",
        answer:
          "La loi ne prescrit aucun mode d’envoi particulier, mais elle exige la forme écrite (art. 266l CO). Un recommandé est conseillé, car il vous permet de prouver la réception dans les délais.",
      },
      {
        question: "Puis-je résilier le bail de manière anticipée ?",
        answer:
          "Oui. Vous pouvez résilier hors terme si vous proposez un locataire de remplacement solvable et disposé à reprendre le bail aux conditions existantes.",
      },
      {
        question: "episto peut-il envoyer la résiliation à ma place ?",
        answer:
          "Pas valablement pour un logement : la signature qu’episto imprime sur la lettre ne remplit pas la forme écrite, et une résiliation envoyée ainsi est nulle (art. 266l et 266o CO). Signez la résiliation à la main sur papier ou avec une signature électronique qualifiée avec horodatage qualifié, et envoyez-la vous-même.",
      },
    ],
    related: ["abo-kuendigen", "mietmangel-melden", "mietzins-senken"],
  },
  {
    slug: "einschreiben-online",
    category: "Envoi",
    metaTitle: "Envoyer un recommandé en ligne – sans guichet",
    metaDescription:
      "Envoyez un recommandé en ligne en quelques minutes, sans guichet. Preuve de distribution par la Poste. Numéro de suivi si ePost le fournit.",
    h1: "Envoyer un recommandé en ligne – sans passer par le bureau de poste",
    quickAnswer:
      "Vous rédigez la lettre en ligne et vérifiez le texte et l’adresse dans l’aperçu. Choisissez « Recommandé » et vérifiez le prix total avant de payer. ePost imprime la lettre et la remet à la Poste suisse en recommandé. Si ePost communique le numéro de suivi avec l’acceptation de la lettre, il figure avec son lien dans la confirmation d’envoi par e-mail et vous suivez la distribution dans le suivi des envois de la Poste. Pour un recommandé, les justificatifs de la Poste servent de preuve de dépôt et de distribution.",
    steps: [
      {
        title: "Créer la lettre en ligne",
        text: "Décrivez votre demande. episto en fait un courrier formel et soigné que vous pouvez vérifier et adapter.",
      },
      {
        title: "Choisir l’envoi recommandé",
        text: "Sélectionnez l’option « Recommandé » lors de l’envoi. Vous voyez le total exact avant de payer.",
      },
      {
        title: "Impression et remise",
        text: "episto transmet la lettre à ePost, qui l’imprime et la remet en recommandé à la Poste suisse.",
      },
      {
        title: "Suivre la distribution",
        text: "Pour un recommandé, les justificatifs de la Poste servent de preuve de dépôt et de distribution. Dans la confirmation d’envoi par e-mail, vous recevez le justificatif d’envoi d’episto et le numéro de suivi de la Poste si ePost le communique avec l’acceptation de la lettre. L’état de la distribution figure dans le suivi des envois de la Poste.",
      },
    ],
    checklist: [
      "Adresse complète du destinataire en Suisse",
      "Objet et demande clairs",
      "Date et signature",
      "Éventuelles annexes au format PDF",
      "Choix du mode « Recommandé » lors de l’envoi",
    ],
    notes: [
      {
        title: "Quand un recommandé est-il utile",
        body: "Un recommandé est conseillé chaque fois qu’un délai court ou que la réception est importante – par exemple pour les résiliations, les oppositions ou les rappels de paiement.",
      },
      {
        title: "Adresses en Suisse uniquement",
        body: "episto envoie des lettres à des adresses de destinataires en Suisse. Vous vérifiez l’adresse avant l’envoi.",
      },
    ],
    faqs: [
      {
        question: "Puis-je envoyer un recommandé sans aller à la poste ?",
        answer:
          "Oui. Vous rédigez la lettre en ligne, episto la transmet à ePost, qui l’imprime et la remet en recommandé à la Poste suisse. Aucun passage au guichet n’est nécessaire.",
      },
      {
        question: "Comment documenter l’envoi et la distribution ?",
        answer:
          "Pour un recommandé, les justificatifs de la Poste servent de preuve de dépôt et de distribution. Conservez les justificatifs de la Poste. episto vous remet le justificatif d’envoi avec la date de transmission et le numéro de suivi de la Poste si ePost le fournit. Si et quand la lettre a été distribuée, c’est le suivi des envois de la Poste qui l’indique ; episto ne confirme pas lui-même la distribution.",
      },
      {
        question: "Ai-je besoin d’un compte ?",
        answer:
          "Non. Vous pouvez commencer en tant qu’invité, vérifier la lettre et ne payer qu’ensuite.",
      },
      {
        question: "Combien coûte un recommandé ?",
        priceFacts: ["registered"],
        answer:
          "Le prix se compose de l’affranchissement recommandé et d’un forfait de service transparent. Vous voyez le total exact avant de payer. Un recommandé coûte un peu plus qu’une lettre standard.",
      },
    ],
    related: ["wohnung-kuendigen", "brief-online-versenden", "beschwerde-schreiben"],
  },
  {
    slug: "krankenkasse-kuendigen",
    category: "Résiliation",
    metaTitle: "Résilier sa caisse-maladie – lettre et délai",
    metaDescription:
      "Résilier l’assurance de base avant le 30 novembre et changer de caisse. episto rédige et envoie votre résiliation – en recommandé si vous le souhaitez.",
    h1: "Résilier et changer de caisse-maladie – dans les délais pour la fin d’année",
    quickAnswer:
      "La caisse doit vous communiquer la nouvelle prime approuvée par l’OFSP au moins deux mois avant son entrée en vigueur, soit fin octobre au plus tard pour le 1er janvier. Après cette communication, vous pouvez changer d’assurance de base moyennant un préavis d’un mois : votre résiliation écrite doit parvenir à la caisse-maladie au plus tard le 30 novembre, l’assurance prend alors fin le 31 décembre (art. 7, al. 2, LAMal). Inscrivez-vous simultanément auprès d’une nouvelle assurance de base ; elle est tenue de vous accepter. Avec un recommandé envoyé par episto, vous recevez le numéro de suivi de la Poste si ePost le fournit. Le justificatif de la Poste vaut preuve de distribution.",
    steps: [
      {
        title: "Choisir une nouvelle caisse en même temps",
        text: "Inscrivez-vous auprès d’une nouvelle assurance de base en même temps que vous résiliez l’ancienne. Chaque caisse est tenue de vous accepter. N’attendez pas une confirmation avant de résilier.",
      },
      {
        title: "Rédiger la résiliation",
        text: "Écrivez une résiliation avec le numéro d’assuré, le nom et la date de fin souhaitée (31 décembre). episto rédige la lettre en quelques minutes.",
      },
      {
        title: "Envoyer dans les délais",
        text: "La résiliation doit parvenir à la caisse au plus tard fin novembre. Envoyez suffisamment tôt – idéalement en recommandé.",
      },
      {
        title: "Conserver la confirmation",
        text: "Conservez la confirmation d’envoi et la confirmation de résiliation de la caisse.",
      },
    ],
    checklist: [
      "Numéro d’assuré et date de naissance",
      "Nom complet et adresse",
      "Date de fin souhaitée (31 décembre)",
      "Référence à l’assurance de base",
      "Signature",
    ],
    notes: [
      {
        title: "Délai : 30 novembre",
        body: "La caisse doit communiquer la nouvelle prime au moins deux mois avant son entrée en vigueur, soit fin octobre au plus tard pour le 1er janvier. Après cette communication, la résiliation de l’assurance de base doit parvenir à la caisse-maladie au plus tard le 30 novembre (art. 7, al. 2, LAMal). C’est la réception qui fait foi, pas le cachet postal ; envoyez donc à temps, idéalement d’ici mi-novembre. Vous pouvez en outre changer de caisse moyennant un préavis de trois mois pour la fin juin ou la fin décembre (art. 7, al. 1, LAMal) ; pour la fin juin, seulement dans l’assurance ordinaire avec franchise ordinaire, donc ni avec une franchise à option, ni dans l’assurance avec bonus, ni depuis un modèle limitant le choix des fournisseurs de prestations (art. 94, al. 2, OAMal, art. 97, al. 2, OAMal, art. 100, al. 3, OAMal).",
      },
      {
        title: "S’inscrire simultanément – ne pas attendre de confirmation",
        body: "Résiliez dans les délais et inscrivez-vous en même temps auprès de la nouvelle caisse. N’attendez pas de confirmation, sinon vous risquez de manquer le délai. L’ancienne assurance prend fin dès que la couverture sans interruption par la nouvelle assurance de base est notifiée.",
      },
      {
        title: "Comparer les primes avant d’écrire",
        body: "Avant de rédiger la résiliation, comparez les primes de votre canton selon votre franchise et votre modèle d’assurance. Vous savez ainsi vers quelle caisse partir, et l’inscription comme la résiliation peuvent être envoyées le même jour.",
        link: {
          href: "https://guide-assurance.ch/assurance-maladie/primes/",
          label: "Comparer les primes d’assurance-maladie sur guide-assurance.ch",
        },
      },
    ],
    faqs: [
      {
        question: "Jusqu’à quand dois-je résilier ma caisse-maladie ?",
        answer:
          "Après la communication de la nouvelle prime, la résiliation doit parvenir à la caisse au plus tard le 30 novembre ; l’assurance prend alors fin le 31 décembre (art. 7, al. 2, LAMal). C’est la réception, et non le cachet postal, qui fait foi. Inscrivez-vous simultanément auprès de la nouvelle caisse.",
      },
      {
        question: "Dois-je résilier par envoi recommandé ?",
        answer:
          "Un recommandé n’est pas obligatoire, mais il est conseillé. En raison du délai serré de fin novembre, la preuve de réception est particulièrement importante.",
      },
      {
        question: "Puis-je changer de caisse en cours d’année ?",
        answer:
          "Oui, pour la fin juin, si la résiliation parvient à la caisse moyennant un préavis de trois mois, soit au plus tard le 31 mars (art. 7, al. 1, LAMal). Cela ne vaut que pour l’assurance ordinaire avec franchise ordinaire : avec une franchise à option, dans l’assurance avec bonus ou dans un modèle limitant le choix des fournisseurs de prestations (par exemple médecin de famille ou HMO), le changement n’est possible, en règle générale, que pour la fin d’une année civile, moyennant les délais de l’art. 7, al. 1 et 2, LAMal (art. 94, al. 2, OAMal, art. 97, al. 2, OAMal, art. 100, al. 3, OAMal). Dans ces modèles aussi, vous pouvez donc résilier pour la fin de l’année jusqu’au 30 novembre après l’annonce de la nouvelle prime. Demeure réservé un changement en cours d’année lorsque la caisse annonce une modification de prime en cours d’année (art. 7, al. 2, LAMal), ainsi que dans les autres cas de l’art. 7 LAMal (art. 94, al. 3, OAMal, art. 97, al. 3, OAMal, art. 100, al. 4, OAMal).",
      },
      {
        question: "episto rédige-t-il la résiliation pour moi ?",
        answer:
          "Oui. Vous saisissez vos données, episto formule la résiliation et l’envoie, en recommandé si vous le souhaitez ; vous recevez le numéro de suivi de la Poste si ePost le fournit. Le justificatif de la Poste vaut preuve de distribution.",
      },
    ],
    related: ["versicherung-kuendigen", "abo-kuendigen", "einschreiben-online"],
  },
  {
    slug: "abo-kuendigen",
    category: "Résiliation",
    metaTitle: "Résilier un abonnement en Suisse – modèle & envoi",
    metaDescription:
      "Résilier un abonnement de streaming, à un magazine ou à une association : vérifiez délai, durée et preuve. episto rédige et envoie votre résiliation.",
    h1: "Résilier un abonnement : mettre fin au contrat à temps et de manière traçable",
    quickAnswer:
      "Pour résilier un abonnement, vérifiez d’abord la durée, le délai de résiliation et la forme exigée dans le contrat ou les CG. Indiquez votre numéro de client et la date de fin souhaitée et demandez une confirmation. En Suisse, il n’existe pas de droit général de rétractation pour les contrats conclus en ligne. Le droit de révocation légal ne vaut que dans certains cas, par exemple pour une offre faite à domicile ou par téléphone, si la prestation dépasse 100 CHF et que vous n’avez pas expressément demandé les négociations (art. 40a à 40c CO). episto formule votre résiliation et l’envoie pour vous.",
    steps: [
      {
        title: "Vérifier le contrat et les CG",
        text: "Recherchez la durée minimale, le délai de résiliation, le terme de résiliation et la forme admise dans votre confirmation ou dans les CG actuelles.",
      },
      {
        title: "Rassembler les données contractuelles",
        text: "Préparez l’adresse du prestataire, le numéro de client ou de membre, le nom du produit et la date de fin souhaitée.",
      },
      {
        title: "Formuler clairement la résiliation",
        text: "Résiliez pour le prochain terme possible et demandez une confirmation écrite. episto en fait une lettre soignée.",
      },
      {
        title: "Envoyer dans les délais",
        text: "Expédiez la résiliation à temps et, pour les abonnements importants ou coûteux, de manière traçable. episto prend en charge l’impression et l’envoi postal.",
      },
    ],
    checklist: [
      "Nom complet et adresse",
      "Prestataire et adresse du destinataire",
      "Numéro de client, de contrat ou de membre",
      "Désignation de l’abonnement et terme de résiliation souhaité",
      "Demande de confirmation écrite de résiliation",
    ],
    notes: [
      {
        title: "Le contrat et les CG sont déterminants",
        body: "Pour les abonnements streaming, magazines et membres, les durées et les voies de résiliation sont souvent différentes. Vérifiez aussi si le contrat se reconduit automatiquement.",
      },
      {
        title: "Pas de droit général de rétractation en ligne",
        body: "Le droit suisse ne connaît pas de droit général de rétractation pour les achats sur internet. Un prestataire peut toutefois accorder volontairement un tel droit dans ses CG.",
      },
    ],
    faqs: [
      {
        question: "Comment puis-je résilier mon abonnement ?",
        answer:
          "Vérifiez le délai et la forme dans le contrat, indiquez vos données contractuelles et résiliez clairement pour le prochain terme possible. Faites-vous confirmer la fin du contrat par écrit.",
      },
      {
        question: "Puis-je me rétracter d’un abonnement conclu en ligne ?",
        answer:
          "En Suisse, il n’existe pas de droit général de rétractation pour les contrats conclus en ligne. C’est le prestataire qui décide s’il accorde volontairement un droit de rétractation ou une période d’essai dans ses CG.",
      },
      {
        question: "Que se passe-t-il si je manque le délai de résiliation ?",
        answer:
          "Selon le contrat, l’abonnement se poursuit ou se reconduit. Résiliez tout de même immédiatement pour le prochain terme possible et demandez éventuellement au prestataire une résiliation anticipée à titre commercial.",
      },
      {
        question: "Dois-je résilier un abonnement par recommandé ?",
        answer:
          "Un recommandé n’est souvent pas exigé, mais peut être utile en cas de coûts élevés, de délais serrés ou de confirmation incertaine, car vous pouvez prouver l’envoi.",
      },
    ],
    related: ["handyabo-kuendigen", "fitnessabo-kuendigen", "einschreiben-online"],
  },
  {
    slug: "arbeitsvertrag-kuendigen",
    category: "Résiliation",
    metaTitle: "Résilier son contrat de travail – lettre & délai",
    metaDescription:
      "Résilier son contrat de travail en Suisse : délai, date de fin et notification. episto formule et envoie votre résiliation – en recommandé sur demande.",
    h1: "Résilier son contrat de travail : procéder correctement et professionnellement",
    quickAnswer:
      "Pour résilier votre contrat de travail, vérifiez le contrat et l’éventuelle convention collective de travail quant au délai et au terme de résiliation. La résiliation doit parvenir à l’employeur dans les délais ; la forme écrite est généralement conseillée pour des raisons de preuve. Indiquez la date de fin et demandez une confirmation ainsi qu’un certificat de travail. episto formule et envoie votre résiliation.",
    steps: [
      {
        title: "Vérifier les règles de résiliation",
        text: "Lisez le contrat de travail, le règlement du personnel et l’éventuelle convention collective de travail. Le délai de résiliation, le terme autorisé et une éventuelle forme écrite sont déterminants.",
      },
      {
        title: "Déterminer le dernier jour de travail",
        text: "Calculez la fin du contrat en tenant compte du moment où la résiliation doit parvenir à l’employeur. Clarifiez les vacances et les heures supplémentaires séparément.",
      },
      {
        title: "Rédiger la résiliation",
        text: "Formulez de manière brève, claire et professionnelle. Une motivation n’est en général pas nécessaire pour une démission ordinaire.",
      },
      {
        title: "Documenter la réception",
        text: "Remettez la lettre contre accusé de réception ou envoyez-la de manière traçable. Sur demande, episto prend en charge l’envoi en recommandé.",
      },
    ],
    checklist: [
      "Nom et adresse de l’employé et de l’employeur",
      "Date et phrase de résiliation claire",
      "Fin souhaitée des rapports de travail",
      "Demande de confirmation de résiliation et de certificat de travail",
      "Signature manuscrite lorsque la forme écrite est exigée",
    ],
    notes: [
      {
        title: "C’est la réception dans les délais qui compte",
        body: "La résiliation doit parvenir à l’employeur avant le début du délai de résiliation. La date d’envoi seule ne suffit en principe pas à prouver le respect du délai.",
      },
      {
        title: "Le contrat et la CCT peuvent déroger",
        body: "Les délais de résiliation dépendent notamment de la période d’essai, des années de service et des règles contractuelles. Les contrats de durée déterminée prennent souvent fin sans résiliation ordinaire, sauf convention contraire.",
      },
    ],
    faqs: [
      {
        question: "Comment dois-je résilier mon contrat de travail ?",
        answer:
          "Résiliez clairement et dans les délais pour le terme contractuellement autorisé. Si le contrat exige la forme écrite, une résiliation signée à la main dont vous pouvez prouver la réception est utile. Le justificatif de la Poste vaut preuve de distribution.",
      },
      {
        question: "Quel délai de résiliation s’applique à mon emploi ?",
        answer:
          "Vérifiez d’abord le contrat de travail, le règlement du personnel et la CCT. À défaut de règle différente, le délai après le temps d’essai est d’un mois pendant la première année de service, de deux mois de la deuxième à la neuvième année et de trois mois ensuite, chaque fois pour la fin d’un mois (art. 335c CO).",
      },
      {
        question: "Dois-je motiver ma démission ?",
        answer:
          "En cas de résiliation ordinaire, les travailleurs n’ont normalement pas à indiquer de motif. Un bref remerciement peut préserver un ton professionnel, mais reste facultatif.",
      },
      {
        question: "episto peut-il aussi demander un certificat de travail ?",
        answer:
          "Oui. episto peut intégrer directement dans la résiliation la demande d’un certificat de travail qualifié et d’une confirmation écrite de la date de sortie.",
      },
    ],
    related: ["abo-kuendigen", "einschreiben-online", "brief-an-behoerde"],
  },
  {
    slug: "versicherung-kuendigen",
    category: "Résiliation",
    metaTitle: "Résilier une assurance – lettre, délai & envoi",
    metaDescription:
      "Résilier correctement une assurance complémentaire, ménage ou RC : police, délai et année d’assurance. episto rédige et envoie la lettre en toute sécurité.",
    h1: "Résilier une assurance : mettre fin à la police dans les délais",
    quickAnswer:
      "Pour résilier une assurance, vérifiez la police et les conditions d’assurance quant à la durée, au délai de résiliation et à la fin de l’année d’assurance. Indiquez le numéro de police et le terme souhaité et faites-vous confirmer la résiliation. En cas de changement, la nouvelle couverture doit être assurée au préalable. episto formule votre résiliation et l’envoie, en recommandé si vous le souhaitez. Le justificatif de la Poste vaut preuve de distribution.",
    steps: [
      {
        title: "Lire la police et les conditions",
        text: "Vérifiez la durée du contrat, l’année d’assurance, le délai de résiliation et les éventuels droits de résiliation particuliers dans la police et les conditions générales d’assurance.",
      },
      {
        title: "Coordonner la nouvelle couverture",
        text: "Si la protection reste nécessaire, obtenez d’abord une confirmation d’admission ferme de la nouvelle assurance.",
      },
      {
        title: "Établir la résiliation",
        text: "Indiquez le type d’assurance, le numéro de police et le terme de fin. episto en fait une résiliation claire et formelle.",
      },
      {
        title: "Notifier dans les délais",
        text: "Tenez compte du délai postal et conservez la confirmation d’envoi et de résiliation. Sur demande, episto envoie en recommandé.",
      },
    ],
    checklist: [
      "Nom et adresse de la personne assurée",
      "Compagnie d’assurance et adresse du destinataire",
      "Numéro de police ou de contrat",
      "Type d’assurance et date de fin souhaitée",
      "Demande de confirmation écrite",
    ],
    notes: [
      {
        title: "L’année d’assurance n’est pas toujours l’année civile",
        body: "La fin du contrat peut varier d’une police à l’autre. Vérifiez donc l’année d’assurance concrète et le délai de résiliation au lieu de partir du principe du 31 décembre. Selon la loi, un contrat peut en règle générale être résilié pour la fin de la troisième année ou de chacune des années suivantes moyennant un préavis de trois mois ; la police peut permettre une résiliation plus tôt (art. 35a LCA).",
      },
      {
        title: "Distinguer assurance complémentaire et assurance de base",
        body: "Les assurances complémentaires maladie sont soumises à des règles différentes de celles de l’assurance de base obligatoire. Ne résiliez une assurance complémentaire que lorsqu’une nouvelle couverture souhaitée est confirmée.",
      },
    ],
    faqs: [
      {
        question: "Comment puis-je résilier mon assurance ?",
        answer:
          "Vérifiez la police et les conditions d’assurance, indiquez le numéro de police et le terme de fin et envoyez la résiliation suffisamment tôt pour qu’elle parvienne dans le délai convenu.",
      },
      {
        question: "Quand l’année d’assurance se termine-t-elle ?",
        answer:
          "L’année d’assurance ne correspond pas forcément à l’année civile. Vous trouverez la date déterminante dans la police, le dernier avis de prime ou les conditions d’assurance.",
      },
      {
        question: "Puis-je résilier après un sinistre ?",
        answer:
          "Selon le type d’assurance et les conditions, un droit de résiliation particulier peut exister après un sinistre réglé. Vérifiez-le dans la police et réagissez dans le délai qui y est indiqué.",
      },
      {
        question: "Dois-je avoir une nouvelle assurance avant de résilier ?",
        answer:
          "Si vous avez toujours besoin de la protection, c’est vivement recommandé. En particulier pour les assurances complémentaires, une nouvelle admission n’est pas garantie ; évitez donc une lacune de couverture involontaire.",
      },
    ],
    related: ["krankenkasse-kuendigen", "abo-kuendigen", "einschreiben-online"],
  },
  {
    slug: "handyabo-kuendigen",
    category: "Résiliation",
    metaTitle: "Résilier son abonnement mobile – modèle & délai",
    metaDescription:
      "Résilier correctement un abonnement mobile ou internet : durée, délai, numéro et frais d’appareil. episto rédige et envoie la résiliation en toute sécurité.",
    h1: "Résilier son abonnement mobile : maîtriser le délai, le numéro et le changement",
    quickAnswer:
      "Pour résilier un abonnement mobile, vérifiez la durée minimale du contrat, le délai de résiliation et les éventuels frais résiduels pour l’appareil ou les rabais. Indiquez le numéro de client, le numéro d’appel et le terme de fin souhaité. En cas de changement d’opérateur, le portage du numéro doit être coordonné. episto formule votre résiliation et l’envoie pour vous.",
    steps: [
      {
        title: "Vérifier la durée du contrat",
        text: "Contrôlez la durée minimale, le délai de résiliation, la reconduction et les éventuels frais en cas de résiliation anticipée dans le contrat ou l’espace client.",
      },
      {
        title: "Planifier le changement et le numéro",
        text: "Clarifiez avec le nouvel opérateur si et quand votre numéro d’appel est porté. Ne résiliez pas deux fois si le nouvel opérateur prend en charge le changement.",
      },
      {
        title: "Formuler la résiliation",
        text: "Indiquez le numéro de client, de contrat et d’appel ainsi que le terme souhaité. episto rédige une lettre de résiliation sans équivoque.",
      },
      {
        title: "Contrôler la confirmation",
        text: "Vérifiez la date de fin confirmée, les paiements d’appareil en cours et les obligations de restitution. Conservez la confirmation d’envoi et celle de l’opérateur.",
      },
    ],
    checklist: [
      "Nom complet et adresse de facturation",
      "Numéro de client et de contrat",
      "Numéro de mobile ou de ligne fixe concerné",
      "Terme de résiliation souhaité",
      "Mention du portage du numéro et souhait de confirmation",
    ],
    notes: [
      {
        title: "Durée minimale et frais résiduels",
        body: "Une résiliation avant la fin de la durée minimale peut entraîner des frais. Vérifiez aussi les mensualités pour un appareil, les rabais accordés et les éventuelles obligations de restitution.",
      },
      {
        title: "Coordonner le portage avec le nouvel opérateur",
        body: "Si vous souhaitez conserver votre numéro d’appel, clarifiez d’abord le processus de changement avec le nouvel opérateur. Une résiliation non coordonnée peut compliquer le portage.",
      },
    ],
    faqs: [
      {
        question: "Comment puis-je résilier mon abonnement mobile ?",
        answer:
          "Vérifiez la durée et le délai de résiliation, indiquez le numéro de client et d’appel et résiliez pour le prochain terme possible. Demandez une confirmation avec la date de fin.",
      },
      {
        question: "Puis-je résilier mon abonnement mobile de manière anticipée ?",
        answer:
          "Cela dépend du contrat. En cas de résiliation anticipée, des frais résiduels, des montants pour l’appareil ou la perte de rabais sont souvent dus ; faites-vous chiffrer les coûts au préalable.",
      },
      {
        question: "Comment conserver mon numéro de mobile ?",
        answer:
          "Chargez le nouvel opérateur du portage et coordonnez la date. Clarifiez s’il prend en charge la résiliation avant d’envoyer vous-même un courrier.",
      },
      {
        question: "Que faire en cas de litige avec l’opérateur ?",
        answer:
          "Adressez d’abord une réclamation écrite à l’opérateur et documentez le contrat, les factures et les réponses. Si le conflit persiste, le service de médiation ombudscom entre souvent en ligne de compte.",
      },
    ],
    related: ["abo-kuendigen", "beschwerde-schreiben", "einschreiben-online"],
  },
  {
    slug: "fitnessabo-kuendigen",
    category: "Résiliation",
    metaTitle: "Résilier son abonnement fitness – lettre & envoi",
    metaDescription:
      "Résilier son abonnement fitness : durée, reconduction, délai et cas particuliers. episto formule et envoie votre résiliation en toute sécurité par courrier.",
    h1: "Résilier son abonnement fitness : mettre fin à l’adhésion dans les délais",
    quickAnswer:
      "Pour résilier un abonnement fitness, vérifiez le contrat et les CG quant à la durée minimale, la reconduction automatique, le délai de résiliation et la forme exigée. Indiquez le numéro de membre et le terme de fin souhaité. Une maladie ou un déménagement n’entraîne pas automatiquement la résiliation du contrat ; des conditions particulières s’appliquent souvent. episto formule votre résiliation et l’envoie, en recommandé si vous le souhaitez. Le justificatif de la Poste vaut preuve de distribution.",
    steps: [
      {
        title: "Vérifier la durée et le délai",
        text: "Lisez le contrat et les CG et notez la durée minimale, la règle de reconduction, le délai de résiliation et la voie de résiliation autorisée.",
      },
      {
        title: "Justifier le cas particulier",
        text: "Si vous résiliez pour cause de maladie, de déménagement ou de modification des prestations, vérifiez la règle contractuelle et joignez le justificatif exigé.",
      },
      {
        title: "Rédiger la lettre de résiliation",
        text: "Indiquez le numéro de membre, le site et le terme de fin souhaité. episto formule le courrier de manière claire et courtoise.",
      },
      {
        title: "Sécuriser la confirmation",
        text: "Envoyez à temps et demandez la fin du contrat par écrit. En cas de délai serré, un envoi traçable est conseillé.",
      },
    ],
    checklist: [
      "Nom, adresse et date de naissance",
      "Numéro de membre ou de contrat",
      "Centre de fitness et site concerné",
      "Terme de résiliation souhaité",
      "Justificatif éventuel pour un motif de résiliation particulier",
    ],
    notes: [
      {
        title: "Attention à la reconduction automatique",
        body: "Selon les CG, les contrats de fitness se reconduisent souvent s’ils ne sont pas résiliés à temps. Ce sont les conditions convenues lors de la conclusion qui font foi.",
      },
      {
        title: "Examiner séparément la maladie ou le déménagement",
        body: "Une fin anticipée n’est pas due dans tous les cas. Certains studios prévoient, sur justificatif, un geste commercial, une suspension ou des règles particulières en cas de maladie durable ou de grande distance.",
      },
    ],
    faqs: [
      {
        question: "Comment puis-je résilier mon abonnement fitness ?",
        answer:
          "Vérifiez le contrat et les CG, indiquez le numéro de membre et le terme de fin et envoyez la résiliation dans le délai convenu et sous la forme exigée.",
      },
      {
        question: "Puis-je résilier de manière anticipée pour cause de maladie ?",
        answer:
          "Cela dépend du contrat, de la durée de l’empêchement et des CG. Le centre de fitness exige souvent un certificat médical et propose une résiliation ou une suspension.",
      },
      {
        question: "Puis-je résilier en cas de déménagement ?",
        answer:
          "Un déménagement ne donne pas automatiquement droit à la résiliation. Vérifiez si les CG contiennent une clause de distance et, dans le cas contraire, demandez un geste commercial avec une attestation de domicile.",
      },
      {
        question: "Que faire si le studio ne confirme pas la résiliation ?",
        answer:
          "Relancez par écrit en joignant votre preuve d’envoi. En cas de délai serré ou de réception contestée, un recommandé peut apporter une preuve supplémentaire.",
      },
    ],
    related: ["abo-kuendigen", "einschreiben-online", "beschwerde-schreiben"],
  },
  {
    slug: "beschwerde-schreiben",
    category: "Réclamation",
    metaTitle: "Rédiger une réclamation – modèle pour la Suisse",
    metaDescription:
      "Rédiger une réclamation objective, formuler clairement sa demande et joindre les preuves. episto formule et envoie votre lettre de réclamation – en recommandé.",
    h1: "Rédiger une réclamation : objectif, clair et convaincant",
    quickAnswer:
      "Pour rédiger une réclamation, décrivez les faits de manière chronologique, mentionnez le contrat, la commande ou la facture et formulez une solution concrète. Appuyez votre exposé sur des documents pertinents et fixez, si nécessaire, un délai de réponse raisonnable. episto en fait une lettre de réclamation professionnelle et l’envoie pour vous.",
    steps: [
      {
        title: "Ordonner les faits",
        text: "Notez la date, les personnes impliquées, la prestation promise et ce qui s’est réellement passé. Séparez les faits vérifiables de votre appréciation.",
      },
      {
        title: "Définir la solution",
        text: "Décidez de ce que vous attendez concrètement : correction, remplacement, remboursement, explication ou une autre solution appropriée.",
      },
      {
        title: "Rédiger la réclamation",
        text: "Restez courtois et déterminé, mentionnez les preuves et fixez, si nécessaire, un délai de réponse réaliste. episto structure la lettre.",
      },
      {
        title: "Documenter l’envoi",
        text: "Ne joignez que les copies nécessaires et conservez le courrier et la preuve d’envoi. Pour les demandes importantes, un recommandé est utile.",
      },
    ],
    checklist: [
      "Adresse complète de l’expéditeur et du destinataire",
      "Objet clair avec numéro de client, de commande ou de facture",
      "Exposé chronologique et objectif",
      "Solution concrète souhaitée et délai de réponse",
      "Preuves pertinentes en copie ou au format PDF",
    ],
    notes: [
      {
        title: "Des faits, pas des reproches",
        body: "Une chronologie précise, des données concrètes et des preuves compréhensibles sont souvent plus efficaces que des reproches généraux ou des formulations émotionnelles.",
      },
      {
        title: "Examiner la voie d’escalade",
        body: "De nombreuses branches connaissent des services de médiation ou de conciliation. Il faut souvent avoir d’abord réclamé sans succès directement auprès de l’entreprise et pouvoir prouver sa correspondance.",
      },
    ],
    faqs: [
      {
        question: "Comment rédiger une réclamation efficace ?",
        answer:
          "Décrivez les faits de manière concise et chronologique, mentionnez les références et les preuves et demandez une solution concrète et appropriée dans un délai réaliste.",
      },
      {
        question: "Comment formuler une réclamation poliment mais fermement ?",
        answer:
          "Utilisez des faits neutres, évitez les attaques personnelles et écrivez clairement quelle correction vous attendez. Un ton calme augmente les chances d’une réponse constructive.",
      },
      {
        question: "Quelles preuves dois-je joindre ?",
        answer:
          "Sont appropriés par exemple le contrat, la confirmation de commande, la facture, des photos et la correspondance antérieure. En principe, envoyez des copies et conservez les originaux chez vous.",
      },
      {
        question: "Une réclamation doit-elle être envoyée en recommandé ?",
        answer:
          "Non, pas toujours. Pour des montants élevés, des délais en cours ou une éventuelle escalade, un envoi traçable est toutefois souvent utile.",
      },
    ],
    related: ["einsprache-erheben", "mahnung-schreiben", "einschreiben-online"],
  },
  {
    slug: "mahnung-schreiben",
    category: "Créance",
    metaTitle: "Rappel de paiement – exiger le règlement dû",
    metaDescription:
      "Rédiger un rappel clair avec référence de facture, montant dû et nouveau délai de paiement. episto formule et envoie votre courrier – également en recommandé.",
    h1: "Rédiger un rappel de paiement : exiger un paiement ouvert de manière professionnelle",
    quickAnswer:
      "Pour rédiger un rappel de paiement, mentionnez la facture, le montant impayé, l’échéance initiale et un nouveau délai de paiement raisonnable. Restez factuel, indiquez les coordonnées de paiement et n’annoncez d’autres démarches que si vous comptez les examiner et les mettre en œuvre. episto rédige votre rappel et l’envoie, en recommandé si vous le souhaitez. Le justificatif de la Poste vaut preuve de distribution.",
    steps: [
      {
        title: "Vérifier la créance",
        text: "Contrôlez le contrat, la facture, l’échéance, les paiements antérieurs et l’adresse correcte du débiteur.",
      },
      {
        title: "Fixer un nouveau délai",
        text: "Fixez une date de paiement concrète et raisonnable et décidez si vous souhaitez d’abord un simple rappel ou déjà une mise en demeure formelle.",
      },
      {
        title: "Rédiger le rappel",
        text: "Indiquez clairement le montant, le numéro de facture, l’échéance et les informations de paiement. episto formule le courrier de manière professionnelle et ferme.",
      },
      {
        title: "Consigner l’envoi et la réaction",
        text: "Documentez l’envoi, la réception du paiement et les réponses. Pour un dernier rappel ou une créance plus importante, un recommandé est conseillé.",
      },
    ],
    checklist: [
      "Noms et adresses complets des deux parties",
      "Numéro de facture, date de facture et prestation",
      "Montant dû et échéance initiale",
      "Nouveau délai de paiement concret",
      "IBAN ou autres indications de paiement claires",
    ],
    notes: [
      {
        title: "La demeure dépend de l’échéance",
        body: "Pour une créance exigible, le débiteur n’est en principe mis en demeure que par l’interpellation du créancier. Si un jour déterminé a été convenu pour l’exécution, la demeure intervient dès l’expiration de ce jour (art. 102 CO). Examinez le cas concret.",
      },
      {
        title: "Ne pas inventer des frais et intérêts sans base",
        body: "Les frais de rappel doivent être convenus contractuellement et raisonnables. En cas de demeure, l’intérêt moratoire légal est de 5 % l’an, sauf si un taux plus élevé a été convenu (art. 104 CO). N’indiquez que des montants justifiables. Les autres frais dépendent de la convention et de la situation juridique.",
      },
    ],
    faqs: [
      {
        question: "Comment dois-je rédiger un rappel de paiement ?",
        answer:
          "Mentionnez la facture concrète, le montant dû, l’échéance et une nouvelle date de paiement. Ajoutez les informations de paiement et demandez un retour si le paiement a déjà été effectué.",
      },
      {
        question: "Quel délai de paiement dois-je fixer dans le rappel ?",
        answer:
          "Le délai doit être réaliste et indiqué sous forme de date concrète. Ce qui est raisonnable dépend du montant, des contacts antérieurs et des circonstances de la créance.",
      },
      {
        question: "Puis-je exiger des frais de rappel et des intérêts moratoires ?",
        answer:
          "Cela n’est pas automatiquement admissible dans n’importe quelle mesure. Vérifiez le contrat, les CG et la situation juridique concrète et n’indiquez que des montants justifiés de manière compréhensible.",
      },
      {
        question: "Quand dois-je envoyer un rappel en recommandé ?",
        answer:
          "Un recommandé est particulièrement utile pour une dernière demande de paiement, des montants élevés ou une éventuelle poursuite ultérieure, car vous pouvez documenter l’envoi.",
      },
    ],
    related: ["einschreiben-online", "beschwerde-schreiben", "brief-online-versenden"],
  },
  {
    slug: "einsprache-erheben",
    category: "Courrier soumis à un délai",
    metaTitle: "Faire opposition – délai & lettre pour la Suisse",
    metaDescription:
      "Faire opposition à une facture ou une décision administrative : vérifiez délai, autorité compétente, motifs et preuves. episto rédige et envoie la lettre.",
    h1: "Faire opposition : réagir dans les délais et de manière compréhensible",
    quickAnswer:
      "Pour faire opposition, vérifiez d’abord quel moyen de droit est admissible, quelle autorité est compétente et quand le délai expire. Désignez précisément la décision attaquée, formulez une demande claire et motivez-la avec des preuves. Pour les factures, une contestation écrite suffit souvent. episto formule et envoie votre courrier.",
    steps: [
      {
        title: "Vérifier le moyen de droit et le délai",
        text: "Lisez entièrement la facture ou la décision reçue. L’indication des voies de droit mentionne souvent la procédure, l’autorité compétente, la forme et le délai.",
      },
      {
        title: "Ordonner la demande et les motifs",
        text: "Notez ce qui doit être modifié ou annulé et quels faits, documents ou calculs étayent votre position.",
      },
      {
        title: "Rédiger le courrier",
        text: "Désignez le document avec sa date et son numéro de référence et formulez clairement la demande et les motifs. episto structure la lettre.",
      },
      {
        title: "Déposer dans les délais",
        text: "Signez le courrier, joignez les preuves et envoyez-le de manière traçable à l’autorité compétente. Conservez une copie complète.",
      },
    ],
    checklist: [
      "Autorité destinataire ou instance de recours compétente",
      "Date, numéro de référence et désignation de la décision",
      "Demande claire : que faut-il modifier ?",
      "Motivation compréhensible avec preuves",
      "Date, signature et preuve d’envoi dans les délais",
    ],
    notes: [
      {
        title: "Tous les courriers ne s’appellent pas opposition",
        body: "Selon le document, une opposition, une réclamation, un recours ou une simple contestation peut être prévu. Utilisez la procédure et l’autorité indiquées dans l’indication des voies de droit.",
      },
      {
        title: "Sécuriser les délais immédiatement",
        body: "Les délais de recours peuvent être courts et ne sont souvent pas prolongeables. Vérifiez le début, la fin et les exigences formelles dès réception du document.",
      },
    ],
    faqs: [
      {
        question: "Comment puis-je faire opposition ?",
        answer:
          "Suivez l’indication des voies de droit, désignez la décision attaquée, formulez une demande claire et déposez la motivation, la signature et les preuves dans les délais auprès de l’autorité compétente.",
      },
      {
        question: "Quel est le délai d’opposition ?",
        answer:
          "Le délai dépend de la procédure et de l’autorité. Ce sont la procédure applicable et l’indication des voies de droit figurant sur la décision concrète qui font foi ; vérifiez-les immédiatement.",
      },
      {
        question: "Puis-je faire opposition contre une facture incorrecte ?",
        answer:
          "Pour une facture privée, il ne s’agit généralement pas d’une opposition formelle, mais d’une contestation ou d’une réclamation écrite. Mentionnez les postes contestés et vos motifs.",
      },
      {
        question: "Un bref courrier sans motivation suffit-il ?",
        answer:
          "Cela dépend des règles de procédure et peut être risqué. Dans la mesure du possible, déposez une demande claire et une motivation compréhensible avec les preuves dans le délai imparti.",
      },
    ],
    related: ["brief-an-behoerde", "beschwerde-schreiben", "einschreiben-online"],
  },
  {
    slug: "mietzins-senken",
    category: "Droit du bail",
    metaTitle: "Baisser son loyer – rédiger une demande de baisse",
    metaDescription:
      "Demander une baisse de loyer après la baisse du taux d’intérêt de référence : base, terme et délais. episto rédige et envoie votre demande par courrier.",
    h1: "Baisser son loyer : déposer correctement une demande de baisse",
    quickAnswer:
      "Pour baisser son loyer, comparez le taux d’intérêt de référence sur lequel repose le loyer actuel avec le taux en vigueur aujourd’hui. S’il existe en principe un droit, adressez au bailleur une demande de baisse écrite pour le prochain terme de résiliation possible. D’autres facteurs de coûts peuvent influencer la réduction. episto formule et envoie votre demande.",
    steps: [
      {
        title: "Déterminer la situation de départ",
        text: "Consultez le bail et la dernière adaptation du loyer. Il y est souvent indiqué quel taux d’intérêt de référence est à la base du loyer net actuel.",
      },
      {
        title: "Estimer grossièrement le droit",
        text: "Comparez le taux d’intérêt de référence d’alors avec le taux actuel et tenez compte des éventuels facteurs contraires comme le renchérissement ou les hausses générales de coûts.",
      },
      {
        title: "Rédiger la demande de baisse",
        text: "Exigez l’adaptation du loyer net pour le prochain terme possible et demandez un calcul compréhensible. episto rédige la lettre.",
      },
      {
        title: "Surveiller la réponse et les délais",
        text: "Envoyez si possible en recommandé et notez la date d’envoi. Examinez sans tarder un refus ou un calcul compensatoire.",
      },
    ],
    checklist: [
      "Adresse complète des locataires et du bailleur",
      "Adresse du logement concerné",
      "Loyer net actuel",
      "Taux d’intérêt de référence précédent et actuel déterminant",
      "Terme d’adaptation demandé et demande de confirmation",
    ],
    notes: [
      {
        title: "Le taux d’intérêt de référence est déterminant",
        body: "Pour les baux en cours, c’est le taux d’intérêt de référence hypothécaire qui compte, et non directement le taux directeur de la Banque nationale. Le point de départ est généralement le taux en vigueur lors de la conclusion du bail ou de la dernière adaptation.",
      },
      {
        title: "Respecter les délais de réponse et de conciliation",
        body: "Le bailleur doit se prononcer dans les 30 jours. S’il refuse totalement ou partiellement ou ne répond pas dans le délai, vous pouvez saisir l’autorité de conciliation dans les 30 jours (art. 270a, al. 2, CO).",
      },
    ],
    faqs: [
      {
        question: "Comment puis-je baisser mon loyer ?",
        answer:
          "Vérifiez le taux d’intérêt de référence déterminant pour votre loyer et adressez au bailleur une demande de baisse écrite et motivée pour le prochain terme de résiliation possible.",
      },
      {
        question:
          "Toute baisse du taux d’intérêt de référence entraîne-t-elle une baisse de loyer ?",
        answer:
          "Pas nécessairement. C’est le taux sur lequel repose votre loyer actuel qui est décisif ; de plus, le bailleur peut, selon le cas, opposer le renchérissement ou des hausses de coûts.",
      },
      {
        question: "À partir de quand la baisse de loyer s’applique-t-elle ?",
        answer:
          "Une baisse n’a en principe pas d’effet rétroactif, mais au plus tôt pour un prochain terme de résiliation admissible. Envoyez donc la demande suffisamment tôt avant le début du délai de résiliation.",
      },
      {
        question: "Que faire si le bailleur refuse ?",
        answer:
          "Examinez immédiatement la motivation et le calcul. Si vous n’êtes pas d’accord ou si vous ne recevez pas de réponse, vous pouvez saisir l’autorité de conciliation compétente dans le délai déterminant.",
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
    category: "Courrier aux autorités",
    metaTitle: "Courrier aux autorités – rédiger et envoyer",
    metaDescription:
      "Rédiger un courrier clair à l’office, à la commune ou à l’administration : référence, demande, délai et preuves. episto vous aide à l’envoyer en toute sécurité.",
    h1: "Rédiger un courrier aux autorités : clair, complet et dans les délais",
    quickAnswer:
      "Pour rédiger un courrier à une autorité, mentionnez le service compétent, vos données personnelles et une éventuelle référence de dossier. Formulez votre demande de manière claire, motivez-la brièvement et joignez les preuves exigées. Respectez les délais et les exigences de forme. episto rédige et envoie votre courrier aux autorités.",
    steps: [
      {
        title: "Clarifier la compétence",
        text: "Vérifiez quel office ou quel service communal traite votre demande et si un formulaire ou une voie de dépôt particulière est prescrit.",
      },
      {
        title: "Rassembler les documents",
        text: "Préparez la référence du dossier, les dates pertinentes, les courriers antérieurs et les preuves exigées. Utilisez des copies bien lisibles.",
      },
      {
        title: "Formuler la demande",
        text: "Écrivez clairement ce que vous demandez ou souhaitez savoir, et classez les principaux motifs. episto met votre demande en forme professionnelle.",
      },
      {
        title: "Déposer dans les délais",
        text: "Signez, contrôlez les annexes et, en cas de délai en cours, choisissez un envoi traçable. Conservez une copie complète.",
      },
    ],
    checklist: [
      "Nom complet, adresse et coordonnées",
      "Autorité correcte et service compétent",
      "Numéro de dossier, de référence ou d’affaire",
      "Demande claire avec motivation",
      "Date, signature et annexes désignées",
    ],
    notes: [
      {
        title: "Le formulaire peut être obligatoire",
        body: "Pour certaines demandes, annonces ou moyens de droit, la Confédération, le canton ou la commune exigent un formulaire officiel ou un canal numérique déterminé. Vérifiez les prescriptions avant l’envoi.",
      },
      {
        title: "Documenter le délai et la notification",
        body: "Pour les décisions et les procédures en cours, des délais brefs peuvent s’appliquer. Respectez l’indication des voies de droit et conservez les preuves de dépôt ou de réception.",
      },
    ],
    faqs: [
      {
        question: "Comment puis-je rédiger un courrier à une autorité ?",
        answer:
          "Mentionnez le service compétent, vos données personnelles et la référence du dossier, formulez une demande claire et motivez-la avec les données et preuves nécessaires.",
      },
      {
        question: "Comment trouver la bonne autorité ?",
        answer:
          "Consultez le courrier reçu, le site internet de votre commune ou de votre canton ou renseignez-vous auprès de l’administration. Un envoi à la mauvaise autorité peut être risqué en cas de délai.",
      },
      {
        question: "Un courrier aux autorités nécessite-t-il une signature ?",
        answer:
          "Pour les demandes formelles et les moyens de droit, une signature est souvent requise. Respectez les prescriptions concrètes de procédure ou de formulaire du service compétent.",
      },
      {
        question: "Dois-je envoyer le courrier à l’office en recommandé ?",
        answer:
          "En cas de délai important ou de demande formelle, un envoi traçable est souvent utile. L’essentiel reste que le courrier soit déposé à temps auprès du service compétent.",
      },
    ],
    related: ["einsprache-erheben", "einschreiben-online", "brief-online-versenden"],
  },
  {
    slug: "brief-online-versenden",
    category: "Envoi",
    metaTitle: "Envoyer une lettre en ligne – impression & envoi",
    metaDescription:
      "Envoyer une lettre en ligne par La Poste Suisse, sans imprimante ni passage au guichet. episto prend en charge la rédaction, l’impression et l’envoi.",
    h1: "Envoyer une lettre en ligne – sans imprimante ni passage au bureau de poste",
    quickAnswer:
      "Pour envoyer une lettre en ligne, vous saisissez le contenu et le destinataire de manière numérique, vérifiez le courrier finalisé et mandatez l’impression, la mise sous enveloppe et le dépôt postal. Selon la demande, choisissez le courrier standard ou le recommandé. Vous économisez ainsi l’imprimante et le déplacement au guichet. Avec episto, vous faites tout en ligne en quelques minutes.",
    steps: [
      {
        title: "Saisir la demande",
        text: "Décrivez à qui vous écrivez et ce que vous souhaitez obtenir. episto en fait une lettre adaptée et professionnelle.",
      },
      {
        title: "Vérifier la lettre",
        text: "Contrôlez et modifiez le contenu, l’expéditeur, le destinataire, la date et les éventuelles annexes avant validation.",
      },
      {
        title: "Choisir le mode d’envoi",
        text: "Choisissez la lettre standard ou le recommandé selon le délai, l’importance et la preuve souhaitée. Le prix est affiché avant le paiement.",
      },
      {
        title: "Confier l’impression et l’envoi",
        text: "episto transmet votre courrier à ePost, qui l’imprime, le met sous enveloppe et le remet à la Poste suisse pour distribution. Vous n’avez ni à imprimer ni à vous rendre au guichet.",
      },
    ],
    checklist: [
      "Adresse complète de l’expéditeur",
      "Adresse correcte du destinataire en Suisse",
      "Objet clair et contenu de la lettre vérifié",
      "Éventuelles annexes au format PDF",
      "Mode d’envoi adapté : standard ou recommandé",
    ],
    notes: [
      {
        title: "Recommandé pour les délais importants",
        body: "Pour les résiliations, les oppositions ou d’autres déclarations importantes, un recommandé est souvent utile. Contrairement à la lettre standard, vous recevez pour un recommandé le numéro de suivi de la Poste si ePost le fournit, et voyez alors l’état de la distribution dans le suivi des envois. Pour un recommandé, les justificatifs de la Poste servent de preuve de dépôt et de distribution.",
      },
      {
        title: "Vérifier l’adresse avant validation",
        body: "episto envoie aux adresses de destinataires en Suisse. Contrôlez soigneusement le nom, la rue, le numéro, le NPA et la localité avant de confirmer la commande.",
      },
    ],
    faqs: [
      {
        question: "Comment puis-je envoyer une lettre en ligne ?",
        answer:
          "Vous saisissez le contenu et l’adresse en ligne, vérifiez la lettre finalisée et choisissez le mode d’envoi. ePost se charge, pour episto, de l’impression, de la mise sous enveloppe et de la remise à la Poste suisse.",
      },
      {
        question: "Ai-je besoin d’une imprimante ou de timbres ?",
        answer:
          "Non. Vous créez et payez la lettre en ligne ; ePost se charge, pour episto, du papier, de l’impression, de l’enveloppe, de l’affranchissement et du dépôt postal.",
      },
      {
        question: "Puis-je envoyer la lettre en recommandé ?",
        answer:
          "Oui. Choisissez l’option « Recommandé » avant le paiement. Vous recevez le numéro de suivi de la Poste si ePost le fournit ; il permet de suivre la distribution. Pour un recommandé, les justificatifs de la Poste servent de preuve de dépôt et de distribution.",
      },
      {
        question: "Puis-je joindre des annexes ?",
        answer:
          "Oui. Vous pouvez en principe ajouter les annexes pertinentes au format PDF. Vérifiez avant validation que toutes les pages sont complètes et bien lisibles.",
      },
    ],
    related: ["einschreiben-online", "brief-an-behoerde", "beschwerde-schreiben"],
  },
  {
    slug: "nebenkostenabrechnung-pruefen",
    category: "Droit du bail",
    metaTitle: "Contester un décompte de charges – lettre & envoi",
    metaDescription:
      "Vérifier le décompte de charges, demander les justificatifs et contester les postes peu clairs. episto rédige et envoie votre contestation par courrier.",
    h1: "Vérifier le décompte de charges et contester les irrégularités",
    quickAnswer:
      "Pour vérifier un décompte de charges, comparez la période de décompte, les types de frais convenus contractuellement, les acomptes versés et la clé de répartition. En cas de doute, demandez un relevé détaillé et la consultation des justificatifs. Contestez des postes concrets par écrit plutôt que de refuser globalement la facture. episto formule et envoie votre contestation.",
    steps: [
      {
        title: "Comparer avec le bail",
        text: "Vérifiez quels frais accessoires sont convenus séparément et si vous payez des acomptes, un forfait ou certains frais directement.",
      },
      {
        title: "Recalculer le décompte",
        text: "Contrôlez la période, le logement, les acomptes, les frais totaux, la clé de répartition et le solde qui en résulte.",
      },
      {
        title: "Demander les justificatifs et une explication",
        text: "Pour les postes qui ressortent, demandez une explication compréhensible et la consultation des factures ou des bases de calcul.",
      },
      {
        title: "Envoyer une contestation concrète",
        text: "Désignez précisément les postes litigieux et vos questions. episto en fait une lettre objective au bailleur ou à la régie.",
      },
    ],
    checklist: [
      "Bail et types de frais accessoires convenus",
      "Période de décompte et logement concerné",
      "Acomptes versés",
      "Postes et montants contestés",
      "Demande de consultation des justificatifs, d’explication et de décompte corrigé",
    ],
    notes: [
      {
        title: "Seuls les frais accessoires convenus sont facturés séparément",
        body: "Vous ne devez payer les frais accessoires que si vous en êtes spécialement convenu avec le bailleur (art. 257a, al. 2, CO). Des termes généraux dans le bail peuvent soulever des questions.",
      },
      {
        title: "La consultation des justificatifs apporte de la clarté",
        body: "Le bailleur doit vous permettre, sur demande, de consulter les pièces justificatives (art. 257b, al. 2, CO). Faites la demande rapidement et indiquez les postes peu clairs.",
      },
    ],
    faqs: [
      {
        question: "Comment puis-je vérifier mon décompte de charges ?",
        answer:
          "Comparez les types de frais avec le bail et contrôlez la période, les acomptes, la clé de répartition et le solde. Pour les montants peu clairs, demandez les justificatifs et des explications.",
      },
      {
        question: "Puis-je consulter les justificatifs du décompte de charges ?",
        answer:
          "Oui. Le bailleur doit, sur demande, permettre la consultation des pièces justificatives (art. 257b, al. 2, CO). Convenez de la manière et du lieu de la consultation.",
      },
      {
        question: "Quels frais accessoires le bailleur peut-il facturer ?",
        answer:
          "Ne peuvent être facturés séparément que les frais accessoires en lien avec l’usage du logement, concrètement convenus dans le bail. L’entretien et l’administration n’en font pas partie librement.",
      },
      {
        question: "Dois-je payer immédiatement un supplément contesté ?",
        answer:
          "N’ignorez pas la facture. Contestez immédiatement les postes concrets par écrit et clarifiez comment traiter les montants non contestés et contestés jusqu’à la vérification.",
      },
    ],
    related: ["mietzins-senken", "beschwerde-schreiben", "einschreiben-online"],
  },
  {
    slug: "rechtsvorschlag-erheben",
    category: "Poursuite",
    metaTitle: "Former opposition – délai et lettre",
    metaDescription:
      "Former opposition à un commandement de payer : délai de 10 jours, forme et effet à vérifier. episto rédige votre opposition et l’envoie par la poste.",
    h1: "Former opposition à un commandement de payer",
    quickAnswer:
      "Qui reçoit un commandement de payer de l’office des poursuites et ne reconnaît pas la créance peut former opposition dans les 10 jours dès la notification. L’opposition n’a pas à être motivée et suspend la poursuite. Le créancier doit alors passer par la mainlevée ou une action en justice. episto rédige votre opposition.",
    steps: [
      {
        title: "Vérifier le commandement et le délai",
        text: "Notez la date de notification du commandement de payer. Le délai pour former opposition est de 10 jours dès la notification – ne le manquez pas.",
      },
      {
        title: "Choisir la forme",
        text: "L’opposition peut être déclarée oralement ou par écrit à l’office des poursuites. L’écrit avec preuve est le plus sûr; une opposition partielle doit être chiffrée.",
      },
      {
        title: "Rédiger l’opposition",
        text: "Indiquez le numéro de poursuite, l’office et les parties, et déclarez clairement que vous formez opposition. episto rédige la lettre.",
      },
      {
        title: "Déposer dans le délai",
        text: "L’opposition doit parvenir à l’office des poursuites ou être remise à la Poste suisse au plus tard le dernier jour du délai, de préférence en recommandé. Avec episto, prévoyez au moins un jour après le paiement pour l’impression et la remise à la Poste. ePost détermine quand la lettre est remise à la Poste ; episto ne garantit aucune date. Si le délai est serré, déclarez l’opposition directement à l’office des poursuites. Conservez la preuve d’envoi.",
      },
    ],
    checklist: [
      "Adresse complète et coordonnées de la personne poursuivie",
      "Office des poursuites compétent et numéro de poursuite",
      "Date de notification du commandement de payer",
      "Déclaration que vous formez opposition (totale ou partielle)",
      "Date et signature",
    ],
    notes: [
      {
        title: "Délai de 10 jours (art. 74 LP)",
        body: "L’opposition doit être formée dans les 10 jours dès la notification du commandement de payer. Passé ce délai, la poursuite peut se poursuivre; une opposition tardive n’est admise qu’à titre exceptionnel.",
      },
      {
        title: "Effet et suite",
        body: "L’opposition n’a pas à être motivée et suspend la poursuite. Le créancier peut ensuite demander la mainlevée ou ouvrir action. Former opposition ne signifie pas qu’aucune créance n’existe.",
      },
    ],
    faqs: [
      {
        question: "Comment former opposition ?",
        answer:
          "Déclarez à l’office des poursuites, dans les 10 jours dès la notification du commandement de payer, oralement ou par écrit, que vous formez opposition. Aucune motivation n’est nécessaire.",
      },
      {
        question: "De combien de temps est-ce que je dispose ?",
        answer:
          "Le délai est de 10 jours dès la notification du commandement de payer (art. 74 LP). Il est respecté si votre courrier parvient à l’office ou est remis à la Poste suisse au plus tard le dernier jour (art. 31 LP avec art. 143 CPC). Avec episto, prévoyez au moins un jour après le paiement pour l’impression et la remise à la Poste. ePost détermine quand la lettre est remise à la Poste ; episto ne garantit aucune date.",
      },
      {
        question: "Dois-je motiver l’opposition ?",
        answer:
          "Non. L’opposition n’a pas à être motivée. Vous pouvez la former en totalité ou – en indiquant le montant reconnu – partiellement.",
      },
      {
        question: "Que se passe-t-il après l’opposition ?",
        answer:
          "La poursuite est suspendue. Le créancier doit la continuer par la mainlevée ou une action s’il maintient sa créance.",
      },
    ],
    related: ["einsprache-erheben", "mahnung-schreiben", "brief-an-behoerde"],
  },
  {
    slug: "mietmangel-melden",
    category: "Droit du bail",
    metaTitle: "Signaler un défaut du logement au bailleur",
    metaDescription:
      "Signaler un défaut du logement et exiger sa réparation : décrire le défaut, fixer un délai, vérifier ses droits. episto rédige votre avis de défaut et l’envoie.",
    h1: "Signaler un défaut du logement et exiger la réparation",
    quickAnswer:
      "Qui constate dans le logement loué un défaut dont le bailleur doit répondre le signale par écrit au plus vite et exige sa réparation dans un délai raisonnable. Selon la gravité, d’autres droits comme la réduction de loyer entrent en ligne de compte. episto rédige votre avis de défaut et l’envoie.",
    steps: [
      {
        title: "Documenter le défaut",
        text: "Notez la nature du défaut, son emplacement et depuis quand il existe. Des photos datées servent de preuve.",
      },
      {
        title: "Exiger la réparation et fixer un délai",
        text: "Demandez par écrit au bailleur de réparer le défaut dans un délai raisonnable et décrivez-le concrètement.",
      },
      {
        title: "Rédiger l’avis de défaut",
        text: "Décrivez le défaut, exigez la réparation et réservez vos autres droits. episto rédige la lettre.",
      },
      {
        title: "Suivre la réaction",
        text: "Envoyez de préférence en recommandé et notez la date. Si le bailleur ne réagit pas, examinez les étapes suivantes.",
      },
    ],
    checklist: [
      "Adresse complète du locataire et du bailleur",
      "Adresse du logement loué",
      "Description précise du défaut et depuis quand il existe",
      "Réparation exigée et délai raisonnable",
      "Réserve des autres droits, date et signature",
    ],
    notes: [
      {
        title: "Droit à la réparation du défaut (art. 259a/259b CO)",
        body: "Pour les défauts dont vous n’avez pas à répondre, vous pouvez exiger la réparation du bailleur. Signalez les défauts rapidement; un signalement tardif peut entraîner des inconvénients.",
      },
      {
        title: "Autres droits en cas de défaut",
        body: "Selon la gravité, la réduction de loyer, des dommages-intérêts ou – à des conditions particulières – la consignation du loyer entrent en ligne de compte. La consignation est soumise à des règles de forme strictes; vérifiez-les au préalable.",
      },
    ],
    faqs: [
      {
        question: "Comment signaler un défaut du logement ?",
        answer:
          "Décrivez le défaut par écrit, exigez sa réparation dans un délai raisonnable et réservez vos autres droits. Envoyez l’avis de préférence avec preuve.",
      },
      {
        question: "Dans quel délai dois-je signaler un défaut ?",
        answer:
          "Signalez les défauts dès que possible après leur découverte. Un signalement tardif peut réduire vos prétentions, surtout si un dommage plus important en résulte.",
      },
      {
        question: "Puis-je réduire le loyer à cause d’un défaut ?",
        answer:
          "En cas de défaut important, une réduction de loyer peut entrer en ligne de compte. Exigez d’abord la réparation; la réduction et d’autres démarches s’examinent selon le cas.",
      },
      {
        question: "Puis-je simplement retenir le loyer ?",
        answer:
          "Pas sans autre. Retenir le loyer de son propre chef est risqué. La consignation du loyer n’est admise qu’à des conditions et des formes strictes.",
      },
    ],
    related: ["mietzins-senken", "nebenkostenabrechnung-pruefen", "wohnung-kuendigen"],
  },
  {
    slug: "arbeitszeugnis-korrigieren",
    category: "Droit du travail",
    metaTitle: "Corriger un certificat de travail – lettre",
    metaDescription:
      "Faire corriger un certificat de travail inexact : désigner les points, exiger la correction, fixer un délai. episto rédige votre courrier et l’envoie.",
    h1: "Corriger un certificat de travail : exiger la rectification",
    quickAnswer:
      "Qui reçoit un certificat de travail inexact, incomplet ou formulé de façon ambiguë peut en exiger la correction de l’employeur. Un certificat doit être vrai et bienveillant et ne contenir aucune dévalorisation cachée. Désignez concrètement les points litigieux et proposez une formulation. episto rédige votre courrier de correction.",
    steps: [
      {
        title: "Vérifier le certificat",
        text: "Lisez le certificat attentivement et repérez les passages inexacts, incomplets ou ambigus ainsi que les tâches manquantes.",
      },
      {
        title: "Désigner la correction",
        text: "Notez ce qui est faux et comment cela devrait être formulé. Des preuves comme un cahier des charges ou d’anciennes évaluations aident.",
      },
      {
        title: "Rédiger la demande de correction",
        text: "Exigez l’adaptation des points cités dans un délai raisonnable et proposez des formulations. episto rédige la lettre.",
      },
      {
        title: "Suivre le délai et la réponse",
        text: "Envoyez de préférence en recommandé. Si l’employeur ne réagit pas ou refuse, examinez les étapes suivantes.",
      },
    ],
    checklist: [
      "Coordonnées complètes de l’employé et de l’employeur",
      "Fonction et durée des rapports de travail",
      "Passages litigieux du certificat désignés concrètement",
      "Correction souhaitée ou proposition de formulation",
      "Délai raisonnable, date et signature",
    ],
    notes: [
      {
        title: "Droit à un certificat vrai et bienveillant (art. 330a CO)",
        body: "Vous pouvez demander en tout temps un certificat portant sur la nature et la durée des rapports de travail ainsi que sur la qualité du travail et la conduite ; à votre demande, il se limite à la nature et à la durée (art. 330a CO). Selon la jurisprudence, il doit être véridique et bienveillant ; les dévalorisations cachées ne sont pas admises.",
      },
      {
        title: "Ne pas trop attendre",
        body: "Demandez la correction rapidement. Les prétentions découlant des rapports de travail peuvent se prescrire, et une réclamation tardive est plus difficile à faire valoir.",
      },
    ],
    faqs: [
      {
        question: "Puis-je faire corriger mon certificat de travail ?",
        answer:
          "Oui. Si le certificat est inexact, incomplet ou ambigu, vous pouvez en exiger la correction. Désignez les points concrètement et proposez une formulation correcte.",
      },
      {
        question: "À quoi ai-je droit ?",
        answer:
          "À un certificat portant sur la nature et la durée de l’emploi ainsi que sur la qualité du travail et la conduite ; à votre demande, uniquement sur la nature et la durée (art. 330a CO). Il doit être véridique et bienveillant ; les dévalorisations cachées ne sont pas admises.",
      },
      {
        question: "Dans quel délai puis-je demander une correction ?",
        answer:
          "Demandez la correction au plus vite. Les prétentions peuvent se prescrire avec le temps, et une réclamation tardive est plus difficile à prouver.",
      },
      {
        question: "Que faire si l’employeur refuse la correction ?",
        answer:
          "Examinez la motivation. Si l’employeur reste inactif ou refuse, vous pouvez au besoin faire valoir votre droit en justice.",
      },
    ],
    related: ["arbeitsvertrag-kuendigen", "beschwerde-schreiben", "brief-an-behoerde"],
  },
];
