// sv, de, fr, and es copy follows the same "NEEDS NATIVE REVIEW" standard as the rest of the site.
import type { Lang } from '../i18n';
import type { SponsorPlacement } from './sponsors';

export interface AdvertisePlacement {
  id: SponsorPlacement;
  name: string;
  where: string;
  body: string;
}

export interface AdvertisePolicyPoint {
  title: string;
  body: string;
}

export interface AdvertiseContent {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  footerLabel: string;
  eyebrow: string;
  h1: string;
  lead: string;
  audienceHeading: string;
  audienceIntro: string;
  languagesHeading: string;
  languagesIntro: string;
  placementsHeading: string;
  placementsIntro: string;
  availabilityNote: string;
  placements: AdvertisePlacement[];
  inquiryHeading: string;
  inquiryBody: string;
  inquiryCta: string;
  policyHeading: string;
  policyPoints: AdvertisePolicyPoint[];
  editorialHeading: string;
  editorialBody: string;
}

const CONTENT: Record<Lang, AdvertiseContent> = {
  en: {
    metaTitle: 'Advertise on Edithsi — Sponsorships for AI-training guides',
    metaDescription:
      'Sponsor Edithsi, a six-language guide and pay index for credentialed professionals in Finland and Europe. See audience segments, four labelled placements, and the advertising disclosure.',
    breadcrumb: 'Advertise',
    footerLabel: 'Advertise & sponsorships',
    eyebrow: 'Sponsorships',
    h1: 'Advertise to credentialed professionals comparing AI-training work',
    lead: 'Edithsi is an independent guide I run from Helsinki. Readers are lawyers, clinicians, engineers, finance specialists, linguists, and other credentialed professionals in Finland and Europe. They read in English, Finnish, Swedish, German, French, or Spanish. Sponsorships are optional, labelled, and kept separate from the comparison tables and the pay index.',
    audienceHeading: 'Audience segments',
    audienceIntro:
      'Profession hubs group the same readers by credential. Each hub links to the platforms that hire in that field and to the practical guides on tax, interviews, and scams.',
    languagesHeading: 'Six languages',
    languagesIntro:
      'Every public guide is published in six languages with reciprocal hreflang. A placement can run in one language or in all six.',
    placementsHeading: 'Available placements',
    placementsIntro:
      'Four first-party slots are available. Each one is a static block on this site, labelled Sponsored and AD. There is no third-party ad script.',
    availabilityNote:
      'None of these placements is booked by an outside sponsor. The homepage and the profession hubs show an ad for Operor, my own business, and two open spots at $80 each.',
    placements: [
      {
        id: 'featured-platform',
        name: 'Featured platform row',
        where: 'Homepage, in the platform grid',
        body: 'One labelled row beside the six platform profiles. It suits a platform, tool, or service readers compare before they apply.',
      },
      {
        id: 'pay-index',
        name: 'Pay Index presenting sponsor',
        where: 'The pay index in every language',
        body: 'A single labelled credit above the posted-rate table. The sponsor does not edit rates, the methodology, or the CSV.',
      },
      {
        id: 'profession-hub',
        name: 'Profession hub sponsor',
        where: 'A profession hub, or all seven hubs',
        body: 'One labelled placement on software, medical, legal, finance, language, office, or generalist pages. Copy stays specific to that credential.',
      },
      {
        id: 'finland-services',
        name: 'Finland services block',
        where: 'The Finland tax guide and the unemployment-benefits guide',
        body: 'A labelled block for accountants, insurers, YEL pension, and other services used by independent contractors in Finland. It appears only on those two guides.',
      },
    ],
    inquiryHeading: 'Ask about a placement',
    inquiryBody:
      'Email me with the placement, the languages, and the month you have in mind. I reply from the address below. This site has no contact form.',
    inquiryCta: 'Email a sponsorship inquiry',
    policyHeading: 'Advertising disclosure',
    policyPoints: [
      {
        title: 'Every paid placement is labelled',
        body: 'A sponsored slot shows Sponsored and AD (or the equivalent in that language). Referral links already carry the sitewide AD stamp.',
      },
      {
        title: 'Sponsors do not buy a ranking',
        body: 'A sponsor cannot change a row in the comparison table or a number in the pay index. Those pages cite official public listings and the date they were checked.',
      },
      {
        title: 'Open spots are marked',
        body: 'On the homepage and the profession hubs, a free spot says “Your ad here” and links to this page. The pay index and the Finland guides show no box until a sponsor books them.',
      },
      {
        title: 'First-party assets only',
        body: 'Logos and copy are static files on Edithsi. Placements do not load a third-party ad script, cookie, or tracking pixel.',
      },
      {
        title: 'Referral links are separate',
        body: 'Links to Mercor and micro1 may include my referral code. I may earn a bonus if you are hired, at no cost to you. That is disclosed on every page.',
      },
    ],
    editorialHeading: 'Editorial independence',
    editorialBody:
      'I write the guides and compile the pay index myself. A sponsor can buy a labelled slot. A sponsor cannot change a rate, a comparison, or a warning.',
  },
  fi: {
    metaTitle: 'Mainosta Edithsissä — sponsorit tekoälytyön oppaille',
    metaDescription:
      'Sponsori Edithsiä, kuusikielistä opasta ja palkkioindeksiä, jota lukevat pätevät ammattilaiset Suomessa ja Euroopassa. Katso kohderyhmät, neljä merkittyä mainospaikkaa ja mainosten ilmoituskäytäntö.',
    breadcrumb: 'Mainostaminen',
    footerLabel: 'Mainostaminen ja sponsorit',
    eyebrow: 'Sponsorit',
    h1: 'Tavoita ammattilaiset, jotka vertailevat tekoälytyötä',
    lead: 'Edithsi on itsenäinen opas, jota ylläpidän Helsingistä. Lukijat ovat juristeja, kliinikkoja, insinöörejä, rahoituksen asiantuntijoita, kieliammattilaisia ja muita päteviä osaajia Suomessa ja Euroopassa. He lukevat suomeksi, englanniksi, ruotsiksi, saksaksi, ranskaksi tai espanjaksi. Sponsorit ovat vapaaehtoisia, selvästi merkittyjä ja erillään vertailutaulukoista ja palkkioindeksistä.',
    audienceHeading: 'Kohderyhmät',
    audienceIntro:
      'Ammattialasivut jakavat samat lukijat koulutuksen ja pätevyyden mukaan. Jokainen sivu linkittää alustoihin, jotka palkkaavat kyseiseltä alalta, sekä vero-, haastattelu- ja huijausoppaisiin.',
    languagesHeading: 'Kuusi kieltä',
    languagesIntro:
      'Jokainen julkinen opas julkaistaan kuudella kielellä ja vastavuoroisella hreflang-merkinnällä. Mainospaikka voi olla yhdellä kielellä tai kaikilla kuudella.',
    placementsHeading: 'Vapaat mainospaikat',
    placementsIntro:
      'Tarjolla on neljä oman sivuston paikkaa. Jokainen on staattinen lohko, jossa lukee Sponsoroitu ja MAINOS. Kolmannen osapuolen mainosskriptiä ei ole.',
    availabilityNote:
      'Ulkopuolinen sponsori ei ole varannut yhtään paikkaa. Etusivulla ja ammattialasivuilla näkyy oman yritykseni Operorin mainos ja kaksi vapaata paikkaa, 80 dollaria kappale.',
    placements: [
      {
        id: 'featured-platform',
        name: 'Nostettu alustarivi',
        where: 'Etusivu, alustaruudukossa',
        body: 'Yksi merkitty rivi kuuden alustaprofiilin yhteydessä. Sopii alustalle, työkalulle tai palvelulle, jota lukijat vertailevat ennen hakua.',
      },
      {
        id: 'pay-index',
        name: 'Palkkioindeksin esittelysponsori',
        where: 'Palkkioindeksi kaikilla kielillä',
        body: 'Yksi merkitty maininta palkkiotaulukon yläpuolella. Sponsori ei muokkaa lukuja, menetelmää eikä CSV-tiedostoa.',
      },
      {
        id: 'profession-hub',
        name: 'Ammattialasivun sponsori',
        where: 'Yksi ammattialasivu tai kaikki seitsemän',
        body: 'Yksi merkitty paikka ohjelmisto-, lääketiede-, laki-, rahoitus-, kieli-, toimisto- tai generalistisivulla. Teksti pysyy kyseisessä pätevyydessä.',
      },
      {
        id: 'finland-services',
        name: 'Suomen palvelulohko',
        where: 'Suomen vero-opas ja työttömyysturvaopas',
        body: 'Merkitty lohko kirjanpitäjille, vakuuttajille, YEL-palveluille ja muille itsenäisten ammatinharjoittajien palveluille Suomessa. Lohko näkyy vain näillä kahdella oppaalla.',
      },
    ],
    inquiryHeading: 'Kysy mainospaikasta',
    inquiryBody:
      'Lähetä sähköpostia ja kerro paikka, kielet ja kuukausi. Vastaan alla olevasta osoitteesta. Sivustolla ei ole yhteydenottolomaketta.',
    inquiryCta: 'Lähetä sponsorointikysely',
    policyHeading: 'Mainosten ilmoituskäytäntö',
    policyPoints: [
      {
        title: 'Jokainen maksettu paikka on merkitty',
        body: 'Sponsoripaikassa lukee Sponsoroitu ja MAINOS. Suosittelulinkeissä on jo sivustonlaajuinen MAINOS-merkintä.',
      },
      {
        title: 'Sponsori ei osta sijoitusta',
        body: 'Sponsori ei voi muuttaa vertailutaulukon riviä eikä palkkioindeksin lukua. Sivut viittaavat virallisiin julkisiin ilmoituksiin ja tarkistuspäivään.',
      },
      {
        title: 'Vapaat paikat on merkitty',
        body: 'Etusivulla ja ammattialasivuilla vapaassa paikassa lukee ”Sinun mainoksesi tähän”, ja se johtaa tälle sivulle. Palkkioindeksissä ja Suomi-oppaissa ei näy laatikkoa ennen varausta.',
      },
      {
        title: 'Vain sivuston omat aineistot',
        body: 'Logot ja tekstit ovat staattisia tiedostoja Edithsissä. Paikat eivät lataa kolmannen osapuolen mainosskriptiä, evästettä tai seurantapikseliä.',
      },
      {
        title: 'Suosittelulinkit ovat erillisiä',
        body: 'Mercor- ja micro1-linkeissä voi olla suosittelukoodini. Voin saada palkkion, jos sinut valitaan, ilman kuluja sinulle. Tämä kerrotaan jokaisella sivulla.',
      },
    ],
    editorialHeading: 'Toimituksellinen riippumattomuus',
    editorialBody:
      'Kirjoitan oppaat ja kokoan palkkioindeksin itse. Sponsori voi ostaa merkityn paikan. Sponsori ei voi muuttaa palkkiota, vertailua tai varoitusta.',
  },
  sv: {
    metaTitle: 'Annonsera på Edithsi — sponsring för AI-träningsguider',
    metaDescription:
      'Sponsra Edithsi, en sexspråkig guide och ersättningsindex för kvalificerade yrkespersoner i Finland och Europa. Se målgrupper, fyra märkta placeringar och reklamregeln.',
    breadcrumb: 'Annonsera',
    footerLabel: 'Annonsera och sponsring',
    eyebrow: 'Sponsring',
    h1: 'Nå yrkespersoner som jämför AI-träningsarbete',
    lead: 'Edithsi är en oberoende guide som jag driver från Helsingfors. Läsarna är jurister, kliniker, ingenjörer, finansexperter, språkproffs och andra kvalificerade yrkespersoner i Finland och Europa. De läser på engelska, finska, svenska, tyska, franska eller spanska. Sponsring är valfri, tydligt märkt och skild från jämförelsetabellerna och ersättningsindexet.',
    audienceHeading: 'Målgrupper',
    audienceIntro:
      'Yrkeshubbarna delar samma läsare efter kompetens. Varje hubb länkar till plattformarna som anlitar inom området och till guiderna om skatt, intervjuer och bluffannonser.',
    languagesHeading: 'Sex språk',
    languagesIntro:
      'Varje offentlig guide publiceras på sex språk med ömsesidig hreflang. En placering kan gälla ett språk eller alla sex.',
    placementsHeading: 'Lediga placeringar',
    placementsIntro:
      'Fyra egna platser finns. Var och en är ett statiskt block märkt Sponsrad och REKLAM. Ingen annonsskript från tredje part laddas.',
    availabilityNote:
      'Ingen placering är bokad av en extern sponsor. Startsidan och yrkessidorna visar en annons för Operor, mitt eget företag, och två lediga platser för 80 dollar styck.',
    placements: [
      {
        id: 'featured-platform',
        name: 'Utvald plattformsrad',
        where: 'Startsidan, i plattformsrutnätet',
        body: 'En märkt rad intill de sex plattformsprofilerna. Passar en plattform, ett verktyg eller en tjänst som läsarna jämför innan de ansöker.',
      },
      {
        id: 'pay-index',
        name: 'Presenterande sponsor för ersättningsindexet',
        where: 'Ersättningsindexet på alla språk',
        body: 'En enda märkt rad ovanför tabellen med publicerade arvoden. Sponsorn redigerar inte siffror, metod eller CSV.',
      },
      {
        id: 'profession-hub',
        name: 'Sponsor för yrkeshubb',
        where: 'En yrkeshubb eller alla sju',
        body: 'En märkt placering på sidorna för mjukvara, medicin, juridik, finans, språk, kontor eller generalister. Texten hålls vid den kompetensen.',
      },
      {
        id: 'finland-services',
        name: 'Tjänsteblock för Finland',
        where: 'Skatteguiden och guiden om arbetslöshetsersättning',
        body: 'Ett märkt block för revisorer, försäkringsbolag, YEL-pension och andra tjänster för egenföretagare i Finland. Det visas bara på de två guiderna.',
      },
    ],
    inquiryHeading: 'Fråga om en placering',
    inquiryBody:
      'Mejla vilken placering, vilka språk och vilken månad du tänker dig. Jag svarar från adressen nedan. Webbplatsen har inget kontaktformulär.',
    inquiryCta: 'Mejla en sponsringsförfrågan',
    policyHeading: 'Regler för reklam',
    policyPoints: [
      {
        title: 'Varje betald placering är märkt',
        body: 'En sponsrad ruta visar Sponsrad och REKLAM. Värvningslänkar har redan webbplatsens REKLAM-stämpel.',
      },
      {
        title: 'Sponsorer köper ingen rankning',
        body: 'En sponsor kan inte ändra en rad i jämförelsen eller en siffra i ersättningsindexet. De sidorna citerar officiella offentliga annonser och kontroll-datumet.',
      },
      {
        title: 'Lediga platser är markerade',
        body: 'På startsidan och yrkessidorna står det ”Din annons här” på en ledig plats, med länk till den här sidan. Ersättningsindexet och Finlandsguiderna visar ingen ruta förrän en sponsor har bokat.',
      },
      {
        title: 'Bara egna filer',
        body: 'Logotyper och texter är statiska filer på Edithsi. Placeringar laddar inget annonsskript, ingen kaka och ingen spårningspixel från tredje part.',
      },
      {
        title: 'Värvningslänkar är separata',
        body: 'Länkar till Mercor och micro1 kan innehålla min värvningskod. Jag kan få en bonus om du anlitas, utan kostnad för dig. Det framgår på varje sida.',
      },
    ],
    editorialHeading: 'Redaktionellt oberoende',
    editorialBody:
      'Jag skriver guiderna och sammanställer ersättningsindexet själv. En sponsor kan köpa en märkt ruta. En sponsor kan inte ändra ett arvode, en jämförelse eller en varning.',
  },
  de: {
    metaTitle: 'Werben auf Edithsi — Sponsoring für KI-Trainingsratgeber',
    metaDescription:
      'Sponsern Sie Edithsi, den sechssprachigen Ratgeber und Honorar-Index für qualifizierte Fachleute in Finnland und Europa. Zielgruppen, vier gekennzeichnete Plätze und die Werbereichlinie.',
    breadcrumb: 'Werben',
    footerLabel: 'Werbung und Sponsoring',
    eyebrow: 'Sponsoring',
    h1: 'Fachleute erreichen, die KI-Trainingsarbeit vergleichen',
    lead: 'Edithsi ist ein unabhängiger Ratgeber, den ich von Helsinki aus betreibe. Die Leserinnen und Leser sind Juristinnen und Juristen, Klinikerinnen und Kliniker, Ingenieurinnen und Ingenieure, Finanzfachleute, Sprachexpertinnen und Sprachexperten und andere qualifizierte Berufsgruppen in Finnland und Europa. Sie lesen auf Englisch, Finnisch, Schwedisch, Deutsch, Französisch oder Spanisch. Sponsoring ist freiwillig, klar gekennzeichnet und von den Vergleichstabellen und dem Honorar-Index getrennt.',
    audienceHeading: 'Zielgruppen',
    audienceIntro:
      'Die Berufsgruppen-Seiten bündeln dieselben Leser nach Qualifikation. Jede Seite verlinkt die Plattformen, die in diesem Feld beauftragen, und die Ratgeber zu Steuern, Interviews und Betrug.',
    languagesHeading: 'Sechs Sprachen',
    languagesIntro:
      'Jeder öffentliche Ratgeber erscheint in sechs Sprachen mit gegenseitigem hreflang. Ein Platz kann eine Sprache oder alle sechs abdecken.',
    placementsHeading: 'Verfügbare Plätze',
    placementsIntro:
      'Vier eigene Plätze sind buchbar. Jeder ist ein statischer Block mit der Kennzeichnung Gesponsert und WERBUNG. Es gibt kein Anzeigenskript eines Dritten.',
    availabilityNote:
      'Keiner dieser Plätze ist von einem externen Sponsor gebucht. Die Startseite und die Berufsseiten zeigen eine Anzeige für Operor, mein eigenes Unternehmen, und zwei freie Plätze für je 80 US-Dollar.',
    placements: [
      {
        id: 'featured-platform',
        name: 'Hervorgehobene Plattformzeile',
        where: 'Startseite, im Plattformraster',
        body: 'Eine gekennzeichnete Zeile neben den sechs Plattformprofilen. Geeignet für eine Plattform, ein Werkzeug oder einen Dienst, den Leser vor der Bewerbung vergleichen.',
      },
      {
        id: 'pay-index',
        name: 'Präsentierender Sponsor des Honorar-Index',
        where: 'Der Honorar-Index in jeder Sprache',
        body: 'Ein einzelner gekennzeichneter Hinweis über der Tabelle der veröffentlichten Sätze. Der Sponsor ändert keine Zahlen, keine Methode und keine CSV.',
      },
      {
        id: 'profession-hub',
        name: 'Sponsor einer Berufsgruppe',
        where: 'Eine Berufsgruppen-Seite oder alle sieben',
        body: 'Ein gekennzeichneter Platz auf den Seiten für Software, Medizin, Recht, Finanzen, Sprache, Büro oder Generalisten. Der Text bleibt bei dieser Qualifikation.',
      },
      {
        id: 'finland-services',
        name: 'Dienstleistungsblock Finnland',
        where: 'Der Steuerratgeber und der Ratgeber zur Arbeitslosigkeit',
        body: 'Ein gekennzeichneter Block für Steuerberatung, Versicherer, YEL-Rente und andere Dienste für Selbstständige in Finnland. Er erscheint nur auf diesen beiden Ratgebern.',
      },
    ],
    inquiryHeading: 'Einen Platz anfragen',
    inquiryBody:
      'Schreiben Sie mir, welchen Platz, welche Sprachen und welchen Monat Sie meinen. Ich antworte von der Adresse unten. Diese Website hat kein Kontaktformular.',
    inquiryCta: 'Sponsoring-Anfrage senden',
    policyHeading: 'Werbereichlinie',
    policyPoints: [
      {
        title: 'Jeder bezahlte Platz ist gekennzeichnet',
        body: 'Ein Sponsoring-Platz zeigt Gesponsert und WERBUNG. Empfehlungslinks tragen bereits den seitenweiten WERBUNG-Hinweis.',
      },
      {
        title: 'Sponsoren kaufen kein Ranking',
        body: 'Ein Sponsor kann keine Zeile in der Vergleichstabelle und keine Zahl im Honorar-Index ändern. Diese Seiten zitieren öffentliche Originalanzeigen und das Prüfdatum.',
      },
      {
        title: 'Freie Plätze sind gekennzeichnet',
        body: 'Auf der Startseite und den Berufsseiten steht an einem freien Platz „Ihre Anzeige hier“ mit Link auf diese Seite. Der Honorar-Index und die Finnland-Ratgeber zeigen ohne Buchung keinen Kasten.',
      },
      {
        title: 'Nur eigene Dateien',
        body: 'Logos und Texte sind statische Dateien auf Edithsi. Plätze laden kein Anzeigenskript, kein Cookie und kein Tracking-Pixel eines Dritten.',
      },
      {
        title: 'Empfehlungslinks sind getrennt',
        body: 'Links zu Mercor und micro1 können meinen Empfehlungscode enthalten. Ich erhalte möglicherweise einen Bonus, wenn Sie beauftragt werden, ohne Kosten für Sie. Das steht auf jeder Seite.',
      },
    ],
    editorialHeading: 'Redaktionelle Unabhängigkeit',
    editorialBody:
      'Ich schreibe die Ratgeber und stelle den Honorar-Index selbst zusammen. Ein Sponsor kann einen gekennzeichneten Platz buchen. Ein Sponsor kann keinen Satz, keinen Vergleich und keinen Warnhinweis ändern.',
  },
  fr: {
    metaTitle: 'Annoncer sur Edithsi — sponsoring des guides de travail IA',
    metaDescription:
      'Sponsorisez Edithsi, guide et indice de tarifs en six langues pour des professionnels qualifiés en Finlande et en Europe. Segments d’audience, quatre emplacements identifiés et règle publicitaire.',
    breadcrumb: 'Publicité',
    footerLabel: 'Publicité et sponsoring',
    eyebrow: 'Sponsoring',
    h1: 'Toucher des professionnels qui comparent le travail d’entraînement IA',
    lead: 'Edithsi est un guide indépendant que je tiens depuis Helsinki. Les lecteurs sont des juristes, des cliniciens, des ingénieurs, des spécialistes de la finance, des linguistes et d’autres professionnels qualifiés en Finlande et en Europe. Ils lisent en anglais, finnois, suédois, allemand, français ou espagnol. Le sponsoring est facultatif, clairement identifié et séparé des tableaux comparatifs et de l’indice des tarifs.',
    audienceHeading: 'Segments d’audience',
    audienceIntro:
      'Les pages métiers regroupent les mêmes lecteurs selon leur qualification. Chacune renvoie vers les plateformes qui recrutent dans ce domaine et vers les guides pratiques sur l’impôt, les entretiens et les arnaques.',
    languagesHeading: 'Six langues',
    languagesIntro:
      'Chaque guide public est publié en six langues avec un hreflang réciproque. Un emplacement peut couvrir une langue ou les six.',
    placementsHeading: 'Emplacements disponibles',
    placementsIntro:
      'Quatre emplacements internes sont proposés. Chacun est un bloc statique marqué Sponsorisé et PUBLICITÉ. Aucun script publicitaire tiers n’est chargé.',
    availabilityNote:
      'Aucun de ces emplacements n’est réservé par un sponsor externe. La page d’accueil et les pages métiers affichent une publicité pour Operor, ma propre entreprise, et deux espaces libres à 80 dollars chacun.',
    placements: [
      {
        id: 'featured-platform',
        name: 'Rangée de plateforme mise en avant',
        where: 'Page d’accueil, dans la grille des plateformes',
        body: 'Une rangée identifiée à côté des six profils de plateformes. Elle convient à une plateforme, un outil ou un service que les lecteurs comparent avant de postuler.',
      },
      {
        id: 'pay-index',
        name: 'Sponsor présentant de l’indice des tarifs',
        where: 'L’indice des tarifs dans chaque langue',
        body: 'Une seule mention identifiée au-dessus du tableau des tarifs publiés. Le sponsor ne modifie ni les chiffres, ni la méthode, ni le CSV.',
      },
      {
        id: 'profession-hub',
        name: 'Sponsor d’une page métier',
        where: 'Une page métier, ou les sept',
        body: 'Un emplacement identifié sur les pages logiciel, médecine, droit, finance, langues, bureautique ou généraliste. Le texte reste propre à cette qualification.',
      },
      {
        id: 'finland-services',
        name: 'Bloc services Finlande',
        where: 'Le guide fiscal finlandais et le guide sur les allocations chômage',
        body: 'Un bloc identifié pour les cabinets comptables, les assureurs, la retraite YEL et les autres services des indépendants en Finlande. Il n’apparaît que sur ces deux guides.',
      },
    ],
    inquiryHeading: 'Demander un emplacement',
    inquiryBody:
      'Écrivez-moi l’emplacement, les langues et le mois visés. Je réponds depuis l’adresse ci-dessous. Ce site n’a pas de formulaire de contact.',
    inquiryCta: 'Envoyer une demande de sponsoring',
    policyHeading: 'Règle de publicité',
    policyPoints: [
      {
        title: 'Chaque emplacement payant est identifié',
        body: 'Un emplacement sponsorisé affiche Sponsorisé et PUBLICITÉ. Les liens de parrainage portent déjà le bandeau PUBLICITÉ du site.',
      },
      {
        title: 'Un sponsor n’achète pas un classement',
        body: 'Un sponsor ne peut pas modifier une ligne du comparatif ni un chiffre de l’indice. Ces pages citent les annonces publiques officielles et la date de vérification.',
      },
      {
        title: 'Les espaces libres sont signalés',
        body: 'Sur la page d’accueil et les pages métiers, un espace libre porte la mention « Votre publicité ici » et renvoie à cette page. L’indice des tarifs et les guides Finlande n’affichent aucun cadre avant réservation.',
      },
      {
        title: 'Fichiers hébergés ici seulement',
        body: 'Les logos et les textes sont des fichiers statiques sur Edithsi. Les emplacements ne chargent ni script publicitaire, ni cookie, ni pixel de suivi d’un tiers.',
      },
      {
        title: 'Les liens de parrainage sont distincts',
        body: 'Les liens vers Mercor et micro1 peuvent contenir mon code de parrainage. Je peux percevoir une prime si vous êtes retenu, sans frais pour vous. Cela est indiqué sur chaque page.',
      },
    ],
    editorialHeading: 'Indépendance éditoriale',
    editorialBody:
      'J’écris les guides et je compile l’indice moi-même. Un sponsor peut acheter un emplacement identifié. Un sponsor ne peut pas changer un tarif, une comparaison ou un avertissement.',
  },
  es: {
    metaTitle: 'Anunciar en Edithsi — patrocinio de las guías de trabajo de IA',
    metaDescription:
      'Patrocina Edithsi, una guía y un índice salarial en seis idiomas para profesionales cualificados en Finlandia y Europa. Segmentos de audiencia, cuatro espacios identificados y la política de publicidad.',
    breadcrumb: 'Publicidad',
    footerLabel: 'Publicidad y patrocinios',
    eyebrow: 'Patrocinios',
    h1: 'Llegar a profesionales que comparan el trabajo de entrenamiento de IA',
    lead: 'Edithsi es una guía independiente que mantengo desde Helsinki. Quien lee son abogados, clínicos, ingenieros, especialistas financieros, lingüistas y otros profesionales cualificados en Finlandia y Europa. Leen en inglés, finés, sueco, alemán, francés o español. El patrocinio es opcional, está identificado y queda separado de las tablas comparativas y del índice salarial.',
    audienceHeading: 'Segmentos de audiencia',
    audienceIntro:
      'Las páginas de especialidad agrupan a los mismos lectores según su credencial. Cada una enlaza las plataformas que contratan en ese campo y las guías prácticas de impuestos, entrevistas y estafas.',
    languagesHeading: 'Seis idiomas',
    languagesIntro:
      'Cada guía pública se publica en seis idiomas con hreflang recíproco. Un espacio puede cubrir un idioma o los seis.',
    placementsHeading: 'Espacios disponibles',
    placementsIntro:
      'Hay cuatro espacios propios. Cada uno es un bloque estático marcado como Patrocinado y PUBLICIDAD. No se carga ningún script de anuncios de terceros.',
    availabilityNote:
      'Ningún patrocinador externo ha reservado estos espacios. La página de inicio y las páginas de profesiones muestran un anuncio de Operor, mi propia empresa, y dos espacios libres a 80 dólares cada uno.',
    placements: [
      {
        id: 'featured-platform',
        name: 'Fila de plataforma destacada',
        where: 'Portada, en la cuadrícula de plataformas',
        body: 'Una fila identificada junto a los seis perfiles de plataforma. Sirve para una plataforma, una herramienta o un servicio que los lectores comparan antes de solicitar.',
      },
      {
        id: 'pay-index',
        name: 'Patrocinador presentador del índice salarial',
        where: 'El índice salarial en todos los idiomas',
        body: 'Una sola mención identificada encima de la tabla de tarifas publicadas. El patrocinador no edita cifras, metodología ni el CSV.',
      },
      {
        id: 'profession-hub',
        name: 'Patrocinador de una especialidad',
        where: 'Una página de especialidad, o las siete',
        body: 'Un espacio identificado en software, medicina, derecho, finanzas, idiomas, oficina o generalista. El texto se mantiene en esa credencial.',
      },
      {
        id: 'finland-services',
        name: 'Bloque de servicios en Finlandia',
        where: 'La guía fiscal de Finlandia y la guía de prestación por desempleo',
        body: 'Un bloque identificado para asesorías, aseguradoras, pensión YEL y otros servicios de autónomos en Finlandia. Solo aparece en esas dos guías.',
      },
    ],
    inquiryHeading: 'Consultar un espacio',
    inquiryBody:
      'Escríbeme el espacio, los idiomas y el mes que te interesan. Respondo desde la dirección de abajo. Este sitio no tiene formulario de contacto.',
    inquiryCta: 'Enviar una consulta de patrocinio',
    policyHeading: 'Política de publicidad',
    policyPoints: [
      {
        title: 'Cada espacio de pago está identificado',
        body: 'Un espacio patrocinado muestra Patrocinado y PUBLICIDAD. Los enlaces de referido ya llevan el sello PUBLICIDAD de todo el sitio.',
      },
      {
        title: 'Un patrocinador no compra un puesto',
        body: 'Un patrocinador no puede cambiar una fila de la comparativa ni una cifra del índice. Esas páginas citan anuncios públicos oficiales y la fecha de verificación.',
      },
      {
        title: 'Los espacios libres están señalados',
        body: 'En la página de inicio y las páginas de profesiones, un espacio libre dice «Su anuncio aquí» y enlaza a esta página. El índice salarial y las guías de Finlandia no muestran ninguna caja hasta que se reserve.',
      },
      {
        title: 'Solo archivos de este sitio',
        body: 'Los logotipos y los textos son archivos estáticos en Edithsi. Los espacios no cargan un script de anuncios, una cookie ni un píxel de seguimiento de terceros.',
      },
      {
        title: 'Los enlaces de referido son aparte',
        body: 'Los enlaces a Mercor y micro1 pueden incluir mi código de referido. Puedo recibir una bonificación si te contratan, sin coste para ti. Eso se indica en cada página.',
      },
    ],
    editorialHeading: 'Independencia editorial',
    editorialBody:
      'Escribo las guías y compilo el índice yo mismo. Un patrocinador puede comprar un espacio identificado. Un patrocinador no puede cambiar una tarifa, una comparación o una advertencia.',
  },
};

export function getAdvertiseContent(lang: Lang): AdvertiseContent {
  return CONTENT[lang] ?? CONTENT.en;
}
