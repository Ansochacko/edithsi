// Quotable fact blocks for platform reviews and the Pay Index.
// Numbers mirror platforms.json and pay-index/2026-11.json (checked 2026-11-05).
// sv, de, fr, and es copy follows the site-wide "NEEDS NATIVE REVIEW" note.
import type { Lang } from '../i18n';
import type { PlatformSlug } from './platformContent';

export interface QuickFactsContent {
  heading: string;
  payLabel: string;
  requirementsLabel: string;
  prosLabel: string;
  consLabel: string;
  alsoLabel: string;
  pay: string;
  requirements: string;
  pros: string[];
  cons: string[];
  verdict: string;
}

interface Chrome {
  heading: string;
  payLabel: string;
  requirementsLabel: string;
  prosLabel: string;
  consLabel: string;
  alsoLabel: string;
}

interface Facts {
  pay: string;
  requirements: string;
  pros: string[];
  cons: string[];
  verdict: string;
}

const CHROME: Record<Lang, Chrome> = {
  en: {
    heading: 'Quick verdict',
    payLabel: 'Posted pay',
    requirementsLabel: 'Requirements',
    prosLabel: 'Pros',
    consLabel: 'Cons',
    alsoLabel: 'Related hubs',
  },
  fi: {
    heading: 'Lyhyt arvio',
    payLabel: 'Ilmoitettu palkka',
    requirementsLabel: 'Vaatimukset',
    prosLabel: 'Plussat',
    consLabel: 'Miinukset',
    alsoLabel: 'Aiheeseen liittyvät sivut',
  },
  sv: {
    heading: 'Kort omdöme',
    payLabel: 'Angiven ersättning',
    requirementsLabel: 'Krav',
    prosLabel: 'Fördelar',
    consLabel: 'Nackdelar',
    alsoLabel: 'Relaterade hubbar',
  },
  de: {
    heading: 'Kurzfazit',
    payLabel: 'Ausgeschriebenes Honorar',
    requirementsLabel: 'Voraussetzungen',
    prosLabel: 'Vorteile',
    consLabel: 'Nachteile',
    alsoLabel: 'Verwandte Seiten',
  },
  fr: {
    heading: 'Verdict rapide',
    payLabel: 'Tarif affiché',
    requirementsLabel: 'Conditions',
    prosLabel: 'Atouts',
    consLabel: 'Limites',
    alsoLabel: 'Pages liées',
  },
  es: {
    heading: 'Veredicto breve',
    payLabel: 'Tarifa publicada',
    requirementsLabel: 'Requisitos',
    prosLabel: 'A favor',
    consLabel: 'En contra',
    alsoLabel: 'Páginas relacionadas',
  },
};

const PLATFORM_FACTS: Record<Lang, Record<PlatformSlug, Facts>> = {
  en: {
    mercor: {
      pay: '$35–180/h posted across standing pools. Finance is set per project. Gross USD, not guaranteed hours. Checked 2026-11-05.',
      requirements:
        'Remote applicants in Finland, the EU/EEA, the UK, the US, and Canada. Specialist pools need matching credentials. Some client projects still require a US professional licence.',
      pros: [
        'Clearest published hourly ranges of the six platforms',
        'Weekly USD payouts via Stripe',
        'Standing pools open to specialists in Finland and the EU',
      ],
      cons: [
        'Hours and project matches are not guaranteed',
        'Some projects require a US licence',
        'Edithsi apply links use a disclosed Mercor referral code',
      ],
      verdict:
        'Mercor is a legitimate US talent platform with posted rates of $35–180/h and weekly Stripe payouts. Specialists in Finland and the EU can apply; joining a standing pool is not a job offer.',
    },
    mindrift: {
      pay: '$15–30/h for entry writing and $60–100+/h for domain experts, paid per completed task. Checked 2026-11-05.',
      requirements:
        'Remote contributors in 20+ languages, including Finland and the EU. The medicine track specifies licensed US physicians.',
      pros: [
        'Task reward is shown before you start',
        'Bi-weekly payouts; operated by Toloka AI BV',
        '90+ domains, with STEM, coding, law, and languages open in Europe',
      ],
      cons: [
        'Medicine track is limited to licensed US physicians',
        'The public page does not name the payment processor',
        'Task volume is not guaranteed',
      ],
      verdict:
        'Mindrift, operated by Toloka AI BV, posts task rates from $15/h to $100+/h and pays bi-weekly. European contributors can apply outside the US-physician medicine track. Hours are not guaranteed.',
    },
    alignerr: {
      pay: '$15–120/h on public role cards. The homepage cites an $80/hr platform average. Coding and STEM rates are often per project. Checked 2026-11-05.',
      requirements:
        'Alignerr’s Visa FAQ says Persona accepts only US driver’s licences, state IDs, work permits, or permanent-resident cards, and phone checks are US/Canada only. Confirm that rule before you apply from Europe.',
      pros: [
        'Public role cards list concrete ranges',
        'Operated by Labelbox',
        'Tracks span coding, STEM, languages, and ethics review',
      ],
      cons: [
        'The published ID rule can block European applicants',
        'Payout rail and frequency are not stated on the public FAQ',
        'Hours are not guaranteed',
      ],
      verdict:
        'Alignerr publishes role cards from $15/h to $120/h, but its own FAQ currently limits identity checks to US documents. Read that rule before spending time on the application if you live in Europe.',
    },
    outlier: {
      pay: 'No single public hourly range. The rate is shown on each project before you start and varies by expertise, project, and country. Checked 2026-11-05.',
      requirements:
        'Open in 50+ countries, including Finland and the EU. You need a government ID and a mobile number from your country of residence. Generalist work asks for at least an associate degree. No visa sponsorship.',
      pros: [
        'Weekly Tuesday payouts via PayPal, AirTM, or ACH',
        'Local, non-US government ID is accepted',
        'Operated by Scale AI, with coding, STEM, and language tracks',
      ],
      cons: [
        'No universal hourly rate on the public FAQ',
        'Task queues can sit empty between batches',
        'Hours are not guaranteed',
      ],
      verdict:
        'Outlier, operated by Scale AI, pays weekly on Tuesdays via PayPal, AirTM, or ACH and accepts applicants in 50+ countries, including Finland and the EU. It does not publish one hourly rate; you see the number on the project, and an empty queue is common.',
    },
    micro1: {
      pay: 'No single public hourly range. The overview says “competitive compensation”; each listing shows its own rate. Checked 2026-11-05.',
      requirements:
        'Remote experts in software, finance, healthcare, law, and research. Many listings are open in Finland and Europe; some restrict the country. There is an automated AI interview.',
      pros: [
        'Many listings are open to experts in Finland and Europe',
        'Official interview-prep page',
        'Named programs: Realm, Cortex, and Medical Index',
      ],
      cons: [
        'No sitewide posted hourly range',
        'Payout schedule is not stated on the public overview',
        'Edithsi links include a disclosed micro1 referral code',
      ],
      verdict:
        'micro1 is a legitimate expert marketplace with an automated AI interview and per-role pay. Do not expect one hourly number for the whole site; read the specific listing. Hours are not guaranteed.',
    },
    'handshake-ai': {
      pay: 'Up to $17–150/h by track: software up to $150/h, game and PCB up to $125/h, philosophy up to $120/h, finance and energy up to $80/h, generalist evaluation up to $17/h. Checked 2026-11-05.',
      requirements:
        'You must be based in the United States with work authorization Handshake can support. F-1 students on CPT or OPT may qualify. STEM OPT is not supported. Residents of Finland and Europe are not eligible.',
      pros: [
        'Concrete track ceilings, including up to $150/h for software',
        'Degree tracks from associate’s through postdoc',
        'The US-only rule is stated on the official page',
      ],
      cons: [
        'Closed to anyone who is not US-based',
        'Not a path for residents of Finland or Europe',
        'The public page does not name the payout rail',
      ],
      verdict:
        'Handshake AI posts real ceilings up to $150/h and is closed unless you are physically in the United States with eligible work authorization. If you live in Europe, skip it.',
    },
  },
  fi: {
    mercor: {
      pay: 'Ilmoitettu $35–180/h osaajapooleissa. Finance-rooleissa palkka määräytyy projektikohtaisesti. Brutto, USD, tunteja ei taata. Tarkistettu 2026-11-05.',
      requirements:
        'Etähaku Suomesta, EU/ETA-alueelta, Britanniasta, Yhdysvalloista ja Kanadasta. Erikoispoolit edellyttävät vastaavaa pätevyyttä. Osa asiakasprojekteista vaatii yhä yhdysvaltalaisen ammatinharjoittamisluvan.',
      pros: [
        'Kuuden alustan selkeimmät julkaistut tuntihaarukat',
        'Viikoittainen USD-maksu Stripen kautta',
        'Suomen ja EU:n asiantuntijat voivat hakea',
      ],
      cons: [
        'Tunteja tai projektia ei taata',
        'Osa projekteista vaatii US-luvan',
        'Edithsin hakulinkit käyttävät ilmoitettua Mercor-suosittelukoodia',
      ],
      verdict:
        'Mercor on aito yhdysvaltalainen osaaja-alusta, jonka ilmoitetut palkat ovat $35–180/h ja maksu kulkee viikoittain Stripen kautta. Suomessa ja EU:ssa voi hakea; pooliin pääsy ei ole työtarjous.',
    },
    mindrift: {
      pay: 'Aloitustason kirjoitus $15–30/h ja alan asiantuntijat $60–100+/h, maksetaan tehtäväkohtaisesti. Tarkistettu 2026-11-05.',
      requirements:
        'Etätyö yli 20 kielellä, myös Suomesta ja EU:sta. Lääketieteen linja on rajattu yhdysvaltalaisille laillistetuille lääkäreille.',
      pros: [
        'Tehtävän palkkio näkyy ennen aloitusta',
        'Maksu kahden viikon välein; ylläpitäjä Toloka AI BV',
        'Yli 90 alaa; STEM, koodaus, oikeustiede ja kielet ovat auki Euroopassa',
      ],
      cons: [
        'Lääketiede on vain US-lääkäreille',
        'Julkinen sivu ei nimeä maksunvälittäjää',
        'Tehtävämäärää ei taata',
      ],
      verdict:
        'Toloka AI BV:n Mindrift ilmoittaa tehtäväpalkkiot $15–100+/h ja maksaa kahden viikon välein. Euroopasta voi hakea muille kuin US-lääkäreille rajatulle lääketieteen linjalle. Tunteja ei taata.',
    },
    alignerr: {
      pay: 'Julkisilla roolikorteilla $15–120/h. Etusivu mainitsee $80/h keskiarvon. Koodauksen ja STEM:n hinnat ovat usein projektikohtaisia. Tarkistettu 2026-11-05.',
      requirements:
        'Alignerrin Visa-UKK:n mukaan Persona hyväksyy vain yhdysvaltalaisen ajokortin, osavaltion henkilökortin, työluvan tai pysyvän oleskeluluvan, ja puhelinvarmennus on vain USA/Kanada. Tarkista sääntö ennen hakua Euroopasta.',
      pros: [
        'Roolikorteilla on konkreettiset haarukat',
        'Ylläpitäjä on Labelbox',
        'Linjoja koodauksesta, STEM:stä, kielistä ja etiikasta',
      ],
      cons: [
        'Julkaistu henkilöllisyyssääntö voi estää eurooppalaisen hakijan',
        'Julkinen UKK ei kerro maksutapaa tai rytmiä',
        'Tunteja ei taata',
      ],
      verdict:
        'Alignerr julkaisee roolikortteja $15–120/h, mutta sen oma UKK rajaa henkilöllisyystarkistuksen yhdysvaltalaisiin asiakirjoihin. Lue sääntö ennen kuin käytät aikaa hakemukseen Euroopasta.',
    },
    outlier: {
      pay: 'Yhtä julkista tuntihaarukkaa ei ole. Hinta näkyy projektissa ennen aloitusta ja riippuu osaamisesta, tehtävästä ja maasta. Tarkistettu 2026-11-05.',
      requirements:
        'Avoinna yli 50 maassa, myös Suomessa ja EU:ssa. Tarvitset asuinmaasi virallisen henkilöllisyystodistuksen ja matkapuhelinnumeron. Generalistilinja edellyttää vähintään associate-tutkintoa. Viisumisponsorointia ei ole.',
      pros: [
        'Viikoittainen tiistaimaksu PayPalilla, AirTM:llä tai ACH:lla',
        'Paikallinen, ei-yhdysvaltalainen henkilöllisyystodistus käy',
        'Ylläpitäjä Scale AI; koodaus, STEM ja kielet',
      ],
      cons: [
        'Julkisessa UKK:ssa ei ole yhtä tuntihintaa',
        'Tehtäväjonot voivat olla tyhjiä erien välillä',
        'Tunteja ei taata',
      ],
      verdict:
        'Scale AI:n Outlier maksaa tiistaisin PayPalin, AirTM:n tai ACH:n kautta ja ottaa hakijoita yli 50 maasta, myös Suomesta ja EU:sta. Yhtä julkista tuntihintaa ei ole: summa näkyy projektissa, ja tyhjä jono on tavallinen.',
    },
    micro1: {
      pay: 'Yhtä julkista tuntihaarukkaa ei ole. Yleissivu puhuu kilpailukykyisestä palkkiosta; jokainen ilmoitus näyttää oman hintansa. Tarkistettu 2026-11-05.',
      requirements:
        'Etäasiantuntijoita ohjelmistoihin, rahoitukseen, terveydenhuoltoon, oikeuteen ja tutkimukseen. Monet ilmoitukset ovat auki Suomessa ja Euroopassa; osa rajaa maan. Hakuun kuuluu automaattinen tekoälyhaastattelu.',
      pros: [
        'Monet ilmoitukset ovat auki Suomen ja Euroopan asiantuntijoille',
        'Virallinen haastatteluun valmistautumissivu',
        'Ohjelmat Realm, Cortex ja Medical Index',
      ],
      cons: [
        'Koko sivuston yhteistä tuntihaarukkaa ei ole',
        'Julkinen yleissivu ei kerro maksuaikataulua',
        'Edithsin linkeissä on ilmoitettu micro1-suosittelukoodi',
      ],
      verdict:
        'micro1 on aito asiantuntijamarkkina, jossa on automaattinen tekoälyhaastattelu ja roolikohtainen palkka. Älä odota yhtä tuntihintaa koko sivustolle; lue yksittäinen ilmoitus. Tunteja ei taata.',
    },
    'handshake-ai': {
      pay: 'Linjasta riippuen jopa $17–150/h: ohjelmistot jopa $150/h, pelit ja PCB jopa $125/h, filosofia jopa $120/h, rahoitus ja energia jopa $80/h, generalistiarviointi jopa $17/h. Tarkistettu 2026-11-05.',
      requirements:
        'Sinun on asuttava Yhdysvalloissa ja sinulla on oltava työlupa, jonka Handshake voi tukea. F-1-opiskelijat CPT- tai OPT-luvalla voivat kelvata. STEM OPT ei kelpaa. Suomessa ja muualla Euroopassa asuvat eivät ole kelpoisia.',
      pros: [
        'Konkreettiset kattoluvut, ohjelmistoissa jopa $150/h',
        'Tutkintolinjat associate-tasosta postdoc-tasoon',
        'Vain-USA-sääntö on virallisella sivulla',
      ],
      cons: [
        'Kiinni kaikille, jotka eivät asu Yhdysvalloissa',
        'Ei polku Suomen tai Euroopan asukkaille',
        'Julkinen sivu ei nimeä maksukanavaa',
      ],
      verdict:
        'Handshake AI ilmoittaa todelliset katot jopa $150/h ja on kiinni, ellet asu fyysisesti Yhdysvalloissa kelpoisella työluvalla. Jos asut Euroopassa, ohita se.',
    },
  },
  sv: {
    mercor: {
      pay: 'Angivet $35–180/h i stående pooler. Finance sätts per projekt. Brutto i USD, timmar garanteras inte. Kontrollerat 2026-11-05.',
      requirements:
        'Distansansökan från Finland, EU/EES, Storbritannien, USA och Kanada. Specialistpooler kräver matchande meriter. Vissa kundprojekt kräver fortfarande en amerikansk yrkeslegitimation.',
      pros: [
        'Tydligaste publicerade timspannen av de sex plattformarna',
        'Veckovis utbetalning i USD via Stripe',
        'Öppet för specialister i Finland och EU',
      ],
      cons: [
        'Timmar och projektmatchning garanteras inte',
        'Vissa projekt kräver amerikansk legitimation',
        'Ansökningslänkar på Edithsi använder en redovisad Mercor-värvningskod',
      ],
      verdict:
        'Mercor är en seriös amerikansk talangplattform med angivna arvoden på $35–180/h och veckovis Stripe-utbetalning. Specialister i Finland och EU kan ansöka; en plats i poolen är inte ett jobberbjudande.',
    },
    mindrift: {
      pay: '$15–30/h för skrivuppgifter på ingångsnivå och $60–100+/h för ämnesexperter, betalt per godkänd uppgift. Kontrollerat 2026-11-05.',
      requirements:
        'Distans i 20+ språk, inklusive Finland och EU. Medicinspåret anger legitimerade läkare i USA.',
      pros: [
        'Uppgiftens ersättning visas innan du börjar',
        'Utbetalning varannan vecka; drivs av Toloka AI BV',
        '90+ områden; STEM, kod, juridik och språk är öppna i Europa',
      ],
      cons: [
        'Medicin är begränsat till legitimerade läkare i USA',
        'Den publika sidan namnger inte betalningsleverantören',
        'Uppgiftsvolymen garanteras inte',
      ],
      verdict:
        'Mindrift, som drivs av Toloka AI BV, anger uppgiftsarvoden från $15/h till $100+/h och betalar varannan vecka. Bidragsgivare i Europa kan ansöka utanför medicinspåret för amerikanska läkare. Timmar garanteras inte.',
    },
    alignerr: {
      pay: '$15–120/h på publika rollkort. Startsidan anger ett plattformssnitt på $80/h. Kod och STEM sätts ofta per projekt. Kontrollerat 2026-11-05.',
      requirements:
        'Alignerrs Visa-FAQ säger att Persona bara tar emot amerikanska körkort, delstats-ID, arbetstillstånd eller permanent uppehållstillstånd, och telefonkontrollen är bara USA/Kanada. Bekräfta regeln innan du ansöker från Europa.',
      pros: [
        'Rollkorten listar konkreta spann',
        'Drivs av Labelbox',
        'Spår för kod, STEM, språk och etikgranskning',
      ],
      cons: [
        'Den publicerade ID-regeln kan stoppa sökande i Europa',
        'Utbetalningssätt och frekvens saknas i den publika FAQ:n',
        'Timmar garanteras inte',
      ],
      verdict:
        'Alignerr publicerar rollkort från $15/h till $120/h, men den egna FAQ:n begränsar just nu identitetskontrollen till amerikanska handlingar. Läs regeln innan du lägger tid på ansökan om du bor i Europa.',
    },
    outlier: {
      pay: 'Inget enda publikt timspann. Arvodet visas på varje projekt innan du börjar och varierar med expertis, uppdrag och land. Kontrollerat 2026-11-05.',
      requirements:
        'Öppet i 50+ länder, inklusive Finland och EU. Du behöver ett myndighets-ID och ett mobilnummer från bosättningslandet. Generalistspåret kräver minst en associate-examen. Ingen visumsponsring.',
      pros: [
        'Veckovis tisdagsutbetalning via PayPal, AirTM eller ACH',
        'Lokalt myndighets-ID som inte är amerikanskt godtas',
        'Drivs av Scale AI, med spår för kod, STEM och språk',
      ],
      cons: [
        'Inget universellt timarvode i den publika FAQ:n',
        'Köer kan vara tomma mellan omgångar',
        'Timmar garanteras inte',
      ],
      verdict:
        'Outlier, som drivs av Scale AI, betalar veckovis på tisdagar via PayPal, AirTM eller ACH och tar emot sökande i 50+ länder, inklusive Sverige, Finland och EU. Plattformen publicerar inget enda timarvode; du ser beloppet på projektet, och en tom kö är vanlig.',
    },
    micro1: {
      pay: 'Inget enda publikt timspann. Översikten säger “konkurrenskraftig ersättning”; varje annons visar sitt eget arvode. Kontrollerat 2026-11-05.',
      requirements:
        'Distansspecialister inom mjukvara, finans, vård, juridik och forskning. Många annonser är öppna i Finland och Europa; vissa begränsar landet. Det finns en automatiserad AI-intervju.',
      pros: [
        'Många annonser är öppna för experter i Finland och Europa',
        'Officiell sida för intervjuförberedelse',
        'Namngivna program: Realm, Cortex och Medical Index',
      ],
      cons: [
        'Inget sajtövergripande publicerat timspann',
        'Utbetalningsschema saknas på den publika översikten',
        'Länkar på Edithsi innehåller en redovisad micro1-värvningskod',
      ],
      verdict:
        'micro1 är en seriös expertmarknad med automatiserad AI-intervju och arvode per roll. Räkna inte med ett enda timbelopp för hela sajten; läs den enskilda annonsen. Timmar garanteras inte.',
    },
    'handshake-ai': {
      pay: 'Upp till $17–150/h beroende på spår: mjukvara upp till $150/h, spel och PCB upp till $125/h, filosofi upp till $120/h, finans och energi upp till $80/h, generalistutvärdering upp till $17/h. Kontrollerat 2026-11-05.',
      requirements:
        'Du måste bo i USA med ett arbetstillstånd som Handshake kan stödja. F-1-studenter med CPT eller OPT kan kvalificera sig. STEM OPT stöds inte. Bosatta i Finland och Europa är inte behöriga.',
      pros: [
        'Konkreta tak, inklusive upp till $150/h för mjukvara',
        'Examensspår från associate till postdoc',
        'USA-kravet står på den officiella sidan',
      ],
      cons: [
        'Stängt för den som inte bor i USA',
        'Ingen väg för bosatta i Finland eller Europa',
        'Den publika sidan namnger inte utbetalningskanalen',
      ],
      verdict:
        'Handshake AI anger verkliga tak upp till $150/h och är stängt om du inte fysiskt befinner dig i USA med giltigt arbetstillstånd. Bor du i Europa ska du hoppa över det.',
    },
  },
  de: {
    mercor: {
      pay: 'Ausgeschrieben $35–180/h in stehenden Pools. Finance wird pro Projekt festgelegt. Brutto in USD, Stunden nicht garantiert. Geprüft am 2026-11-05.',
      requirements:
        'Remote-Bewerbung aus Finnland, dem EU/EWR, dem Vereinigten Königreich, den USA und Kanada. Fachpools brauchen passende Qualifikation. Manche Kundenprojekte verlangen weiterhin eine US-Berufszulassung.',
      pros: [
        'Klarste veröffentlichte Stundenspannen der sechs Plattformen',
        'Wöchentliche USD-Zahlung über Stripe',
        'Offen für Fachleute in Finnland und der EU',
      ],
      cons: [
        'Stunden und Projektzuordnung sind nicht garantiert',
        'Manche Projekte verlangen eine US-Zulassung',
        'Bewerbungslinks auf Edithsi nutzen einen offengelegten Mercor-Empfehlungscode',
      ],
      verdict:
        'Mercor ist eine seriöse US-Talentplattform mit ausgeschriebenen Sätzen von $35–180/h und wöchentlicher Stripe-Zahlung. Fachleute in Finnland und der EU können sich bewerben; ein Platz im Pool ist kein Jobangebot.',
    },
    mindrift: {
      pay: '$15–30/h für Texteinstieg und $60–100+/h für Fachexperten, bezahlt pro abgeschlossener Aufgabe. Geprüft am 2026-11-05.',
      requirements:
        'Remote in 20+ Sprachen, einschließlich Finnland und der EU. Die Medizin-Schiene nennt zugelassene Ärztinnen und Ärzte in den USA.',
      pros: [
        'Die Aufgabenvergütung steht fest, bevor Sie beginnen',
        'Zahlung alle zwei Wochen; betrieben von Toloka AI BV',
        '90+ Fächer; MINT, Code, Recht und Sprachen sind in Europa offen',
      ],
      cons: [
        'Medizin ist auf zugelassene US-Ärztinnen und Ärzte beschränkt',
        'Die öffentliche Seite nennt den Zahlungsdienst nicht',
        'Das Aufgabenvolumen ist nicht garantiert',
      ],
      verdict:
        'Mindrift, betrieben von Toloka AI BV, schreibt Aufgabensätze von $15/h bis $100+/h aus und zahlt zweiwöchentlich. Beitragende in Europa können sich außerhalb der US-Ärztinnen-Schiene bewerben. Stunden sind nicht garantiert.',
    },
    alignerr: {
      pay: '$15–120/h auf öffentlichen Rollenkarten. Die Startseite nennt einen Plattformschnitt von $80/h. Code und MINT oft pro Projekt. Geprüft am 2026-11-05.',
      requirements:
        'Die Visa-FAQ von Alignerr sagt, Persona akzeptiert nur US-Führerscheine, bundesstaatliche Ausweise, Arbeitserlaubnisse oder Daueraufenthaltskarten, und die Telefonprüfung gilt nur für USA/Kanada. Prüfen Sie die Regel, bevor Sie sich aus Europa bewerben.',
      pros: [
        'Rollenkarten nennen konkrete Spannen',
        'Betrieben von Labelbox',
        'Schienen für Code, MINT, Sprachen und Ethikprüfung',
      ],
      cons: [
        'Die veröffentlichte Ausweisregel kann Bewerbende in Europa stoppen',
        'Zahlweg und Rhythmus fehlen in der öffentlichen FAQ',
        'Stunden sind nicht garantiert',
      ],
      verdict:
        'Alignerr veröffentlicht Rollenkarten von $15/h bis $120/h, beschränkt die Identitätsprüfung in der eigenen FAQ aber derzeit auf US-Dokumente. Lesen Sie die Regel, bevor Sie aus Europa Zeit in die Bewerbung stecken.',
    },
    outlier: {
      pay: 'Keine einzelne öffentliche Stundenspanne. Der Satz steht vor Projektbeginn und hängt von Expertise, Auftrag und Land ab. Geprüft am 2026-11-05.',
      requirements:
        'Offen in 50+ Ländern, einschließlich Finnland und der EU. Sie brauchen einen amtlichen Ausweis und eine Mobilnummer aus dem Wohnsitzland. Die Generalisten-Schiene verlangt mindestens einen Associate-Abschluss. Kein Visumsponsoring.',
      pros: [
        'Wöchentliche Dienstagszahlung über PayPal, AirTM oder ACH',
        'Lokaler amtlicher Ausweis außerhalb der USA wird akzeptiert',
        'Betrieben von Scale AI, mit Code-, MINT- und Sprachschienen',
      ],
      cons: [
        'Kein universeller Stundensatz in der öffentlichen FAQ',
        'Warteschlangen können zwischen Chargen leer sein',
        'Stunden sind nicht garantiert',
      ],
      verdict:
        'Outlier, betrieben von Scale AI, zahlt wöchentlich dienstags über PayPal, AirTM oder ACH und nimmt Bewerbende in 50+ Ländern an, auch in Finnland und der EU. Einen einzelnen Stundensatz gibt es nicht; der Betrag steht am Projekt, und eine leere Warteschlange ist üblich.',
    },
    micro1: {
      pay: 'Keine einzelne öffentliche Stundenspanne. Die Übersicht spricht von wettbewerbsfähiger Vergütung; jede Anzeige nennt ihren Satz. Geprüft am 2026-11-05.',
      requirements:
        'Remote-Expertinnen und Experten in Software, Finanzen, Gesundheit, Recht und Forschung. Viele Anzeigen sind in Finnland und Europa offen; manche beschränken das Land. Es gibt ein automatisiertes KI-Interview.',
      pros: [
        'Viele Anzeigen sind für Fachleute in Finnland und Europa offen',
        'Offizielle Seite zur Interviewvorbereitung',
        'Benannte Programme: Realm, Cortex und Medical Index',
      ],
      cons: [
        'Keine seitenweite veröffentlichte Stundenspanne',
        'Der Auszahlungsrhythmus fehlt auf der öffentlichen Übersicht',
        'Links auf Edithsi enthalten einen offengelegten micro1-Empfehlungscode',
      ],
      verdict:
        'micro1 ist ein seriöser Expertenmarktplatz mit automatisiertem KI-Interview und Honorar pro Rolle. Erwarten Sie keine einzelne Stundenzahl für die ganze Seite; lesen Sie die konkrete Anzeige. Stunden sind nicht garantiert.',
    },
    'handshake-ai': {
      pay: 'Bis zu $17–150/h je nach Schiene: Software bis $150/h, Spiele und PCB bis $125/h, Philosophie bis $120/h, Finanzen und Energie bis $80/h, Generalistenevaluation bis $17/h. Geprüft am 2026-11-05.',
      requirements:
        'Sie müssen in den USA leben und eine Arbeitserlaubnis haben, die Handshake unterstützen kann. F-1-Studierende mit CPT oder OPT können infrage kommen. STEM OPT wird nicht unterstützt. Wer in Finnland oder Europa wohnt, ist nicht berechtigt.',
      pros: [
        'Konkrete Obergrenzen, bei Software bis $150/h',
        'Abschluss-Schienen vom Associate bis zum Postdoc',
        'Die Nur-USA-Regel steht auf der offiziellen Seite',
      ],
      cons: [
        'Geschlossen für alle, die nicht in den USA leben',
        'Kein Weg für Wohnsitz in Finnland oder Europa',
        'Die öffentliche Seite nennt den Zahlweg nicht',
      ],
      verdict:
        'Handshake AI schreibt echte Obergrenzen bis $150/h aus und ist geschlossen, wenn Sie nicht physisch in den USA mit gültiger Arbeitserlaubnis sind. Wohnen Sie in Europa, lassen Sie es aus.',
    },
  },
  fr: {
    mercor: {
      pay: 'Tarifs affichés de 35 à 180 $/h dans des viviers permanents. La finance est fixée par projet. Brut en USD, heures non garanties. Vérifié le 2026-11-05.',
      requirements:
        'Candidature à distance depuis la Finlande, l’UE/EEE, le Royaume-Uni, les États-Unis et le Canada. Les viviers spécialisés exigent une qualification correspondante. Certains projets clients exigent encore une autorisation d’exercer aux États-Unis.',
      pros: [
        'Fourchettes horaires publiées les plus claires des six plateformes',
        'Paiement hebdomadaire en USD via Stripe',
        'Ouvert aux spécialistes en Finlande et dans l’UE',
      ],
      cons: [
        'Les heures et les mises en relation ne sont pas garanties',
        'Certains projets exigent une autorisation américaine',
        'Les liens de candidature Edithsi utilisent un code de parrainage Mercor indiqué',
      ],
      verdict:
        'Mercor est une plateforme de talents américaine sérieuse, avec des tarifs affichés de 35 à 180 $/h et un paiement Stripe hebdomadaire. Les spécialistes en Finlande et dans l’UE peuvent candidater ; entrer dans un vivier n’est pas une offre d’emploi.',
    },
    mindrift: {
      pay: '15 à 30 $/h pour l’écriture d’entrée et 60 à 100+ $/h pour les experts, payé à la tâche validée. Vérifié le 2026-11-05.',
      requirements:
        'À distance dans plus de 20 langues, y compris depuis la Finlande et l’UE. La filière médecine vise des médecins titulaires d’une licence aux États-Unis.',
      pros: [
        'La rémunération de la tâche est affichée avant de commencer',
        'Paiement toutes les deux semaines ; opéré par Toloka AI BV',
        'Plus de 90 domaines ; STEM, code, droit et langues ouverts en Europe',
      ],
      cons: [
        'La médecine est limitée aux médecins licenciés aux États-Unis',
        'La page publique ne nomme pas le prestataire de paiement',
        'Le volume de tâches n’est pas garanti',
      ],
      verdict:
        'Mindrift, opéré par Toloka AI BV, affiche des tarifs à la tâche de 15 $/h à plus de 100 $/h et paie toutes les deux semaines. On peut candidater depuis l’Europe en dehors de la filière médecine réservée aux médecins américains. Les heures ne sont pas garanties.',
    },
    alignerr: {
      pay: '15 à 120 $/h sur les fiches publiques. La page d’accueil cite une moyenne de 80 $/h. Le code et les STEM sont souvent fixés par projet. Vérifié le 2026-11-05.',
      requirements:
        'La FAQ visa d’Alignerr indique que Persona n’accepte que les permis de conduire américains, les pièces d’identité d’État, les permis de travail ou les cartes de résident permanent, et la vérification téléphonique est limitée aux États-Unis et au Canada. Vérifiez cette règle avant de candidater depuis l’Europe.',
      pros: [
        'Les fiches de rôle indiquent des fourchettes concrètes',
        'Opéré par Labelbox',
        'Filières code, STEM, langues et revue éthique',
      ],
      cons: [
        'La règle d’identité publiée peut bloquer une candidature européenne',
        'Le mode et le rythme de paiement sont absents de la FAQ publique',
        'Les heures ne sont pas garanties',
      ],
      verdict:
        'Alignerr publie des fiches de 15 $/h à 120 $/h, mais sa propre FAQ limite pour l’instant le contrôle d’identité aux documents américains. Lisez cette règle avant d’y passer du temps si vous vivez en Europe.',
    },
    outlier: {
      pay: 'Pas de fourchette horaire publique unique. Le tarif apparaît sur chaque projet avant de commencer et varie selon l’expertise, la mission et le pays. Vérifié le 2026-11-05.',
      requirements:
        'Ouvert dans plus de 50 pays, dont la Finlande et l’UE. Il faut une pièce d’identité officielle et un numéro de mobile du pays de résidence. La filière généraliste demande au moins un diplôme d’associate. Pas de parrainage de visa.',
      pros: [
        'Paiement hebdomadaire le mardi via PayPal, AirTM ou ACH',
        'Une pièce d’identité locale non américaine est acceptée',
        'Opéré par Scale AI, avec des filières code, STEM et langues',
      ],
      cons: [
        'Pas de tarif horaire universel dans la FAQ publique',
        'Les files peuvent être vides entre les lots',
        'Les heures ne sont pas garanties',
      ],
      verdict:
        'Outlier, opéré par Scale AI, paie chaque mardi via PayPal, AirTM ou ACH et accepte des candidats dans plus de 50 pays, dont la Finlande et l’UE. Il ne publie pas un tarif horaire unique : le montant figure sur le projet, et une file vide est fréquente.',
    },
    micro1: {
      pay: 'Pas de fourchette horaire publique unique. La page d’ensemble parle d’une rémunération compétitive ; chaque annonce affiche son tarif. Vérifié le 2026-11-05.',
      requirements:
        'Experts à distance en logiciel, finance, santé, droit et recherche. Beaucoup d’annonces sont ouvertes en Finlande et en Europe ; certaines limitent le pays. Il y a un entretien IA automatisé.',
      pros: [
        'Beaucoup d’annonces sont ouvertes aux experts en Finlande et en Europe',
        'Page officielle de préparation à l’entretien',
        'Programmes nommés : Realm, Cortex et Medical Index',
      ],
      cons: [
        'Pas de fourchette horaire publiée pour tout le site',
        'Le calendrier de paiement n’est pas indiqué sur la page publique',
        'Les liens Edithsi incluent un code de parrainage micro1 indiqué',
      ],
      verdict:
        'micro1 est une place de marché d’experts sérieuse, avec un entretien IA automatisé et un tarif par rôle. N’attendez pas un seul montant horaire pour tout le site ; lisez l’annonce précise. Les heures ne sont pas garanties.',
    },
    'handshake-ai': {
      pay: 'Jusqu’à 17–150 $/h selon la filière : logiciel jusqu’à 150 $/h, jeu et PCB jusqu’à 125 $/h, philosophie jusqu’à 120 $/h, finance et énergie jusqu’à 80 $/h, évaluation généraliste jusqu’à 17 $/h. Vérifié le 2026-11-05.',
      requirements:
        'Il faut résider aux États-Unis avec une autorisation de travail que Handshake peut prendre en charge. Les étudiants F-1 en CPT ou OPT peuvent être éligibles. Le STEM OPT n’est pas pris en charge. Les résidents de Finlande et d’Europe ne sont pas éligibles.',
      pros: [
        'Plafonds concrets, dont 150 $/h pour le logiciel',
        'Filières du diplôme d’associate jusqu’au postdoc',
        'La règle réservée aux États-Unis figure sur la page officielle',
      ],
      cons: [
        'Fermé à quiconque ne réside pas aux États-Unis',
        'Pas une voie pour les résidents de Finlande ou d’Europe',
        'La page publique ne nomme pas le canal de paiement',
      ],
      verdict:
        'Handshake AI affiche de vrais plafonds jusqu’à 150 $/h et reste fermé si vous n’êtes pas physiquement aux États-Unis avec une autorisation de travail éligible. Si vous vivez en Europe, passez votre chemin.',
    },
  },
  es: {
    mercor: {
      pay: 'Tarifas publicadas de 35 a 180 $/h en bolsas permanentes. Finanzas se fija por proyecto. Bruto en USD, horas no garantizadas. Verificado el 2026-11-05.',
      requirements:
        'Solicitud en remoto desde Finlandia, la UE/EEE, el Reino Unido, EE. UU. y Canadá. Las bolsas especializadas exigen una credencial acorde. Algunos proyectos de cliente siguen pidiendo una licencia profesional de EE. UU.',
      pros: [
        'Los rangos por hora publicados más claros de las seis plataformas',
        'Pago semanal en USD por Stripe',
        'Abierto a especialistas en Finlandia y la UE',
      ],
      cons: [
        'Las horas y la asignación de proyectos no están garantizadas',
        'Algunos proyectos exigen una licencia de EE. UU.',
        'Los enlaces de solicitud de Edithsi usan un código de referido de Mercor declarado',
      ],
      verdict:
        'Mercor es una plataforma de talento estadounidense legítima, con tarifas publicadas de 35 a 180 $/h y pago semanal por Stripe. Quien tenga una especialidad en Finlandia o la UE puede solicitarla; entrar en una bolsa no es una oferta de trabajo.',
    },
    mindrift: {
      pay: '15 a 30 $/h para redacción de entrada y 60 a 100+ $/h para especialistas, pagado por tarea completada. Verificado el 2026-11-05.',
      requirements:
        'En remoto en más de 20 idiomas, también desde Finlandia y la UE. La vía de medicina indica médicos con licencia en EE. UU.',
      pros: [
        'La recompensa de la tarea se muestra antes de empezar',
        'Pago quincenal; lo opera Toloka AI BV',
        'Más de 90 áreas; STEM, código, derecho e idiomas están abiertos en Europa',
      ],
      cons: [
        'Medicina se limita a médicos con licencia en EE. UU.',
        'La página pública no nombra el procesador de pagos',
        'El volumen de tareas no está garantizado',
      ],
      verdict:
        'Mindrift, operado por Toloka AI BV, publica tarifas por tarea de 15 $/h a más de 100 $/h y paga cada dos semanas. Desde Europa se puede solicitar fuera de la vía de medicina para médicos de EE. UU. Las horas no están garantizadas.',
    },
    alignerr: {
      pay: '15 a 120 $/h en fichas públicas. La portada cita una media de 80 $/h. Código y STEM suelen fijarse por proyecto. Verificado el 2026-11-05.',
      requirements:
        'La FAQ de visados de Alignerr dice que Persona solo acepta licencias de conducir de EE. UU., identificaciones estatales, permisos de trabajo o tarjetas de residencia permanente, y la verificación telefónica es solo EE. UU./Canadá. Confirma esa regla antes de solicitar desde Europa.',
      pros: [
        'Las fichas de rol indican rangos concretos',
        'Lo opera Labelbox',
        'Vías de código, STEM, idiomas y revisión ética',
      ],
      cons: [
        'La regla de identidad publicada puede bloquear a quien solicita desde Europa',
        'La FAQ pública no indica el medio ni la frecuencia de pago',
        'Las horas no están garantizadas',
      ],
      verdict:
        'Alignerr publica fichas de 15 $/h a 120 $/h, pero su propia FAQ limita ahora la verificación de identidad a documentos de EE. UU. Lee esa regla antes de invertir tiempo si vives en Europa.',
    },
    outlier: {
      pay: 'No hay un único rango por hora público. La tarifa aparece en cada proyecto antes de empezar y varía según la experiencia, el encargo y el país. Verificado el 2026-11-05.',
      requirements:
        'Abierto en más de 50 países, incluidos Finlandia y la UE. Hace falta un documento oficial y un móvil del país de residencia. La vía generalista pide al menos un título de associate. No hay patrocinio de visado.',
      pros: [
        'Pago semanal los martes por PayPal, AirTM o ACH',
        'Se acepta un documento oficial local que no sea de EE. UU.',
        'Lo opera Scale AI, con vías de código, STEM e idiomas',
      ],
      cons: [
        'No hay una tarifa por hora universal en la FAQ pública',
        'Las colas pueden quedar vacías entre lotes',
        'Las horas no están garantizadas',
      ],
      verdict:
        'Outlier, operado por Scale AI, paga cada martes por PayPal, AirTM o ACH y acepta solicitudes en más de 50 países, incluidos Finlandia y la UE. No publica una sola tarifa por hora: la cifra está en el proyecto, y una cola vacía es habitual.',
    },
    micro1: {
      pay: 'No hay un único rango por hora público. La visión general habla de una compensación competitiva; cada anuncio muestra su tarifa. Verificado el 2026-11-05.',
      requirements:
        'Especialistas en remoto en software, finanzas, salud, derecho e investigación. Muchos anuncios están abiertos en Finlandia y Europa; algunos limitan el país. Hay una entrevista de IA automatizada.',
      pros: [
        'Muchos anuncios están abiertos a especialistas en Finlandia y Europa',
        'Página oficial de preparación para la entrevista',
        'Programas con nombre: Realm, Cortex y Medical Index',
      ],
      cons: [
        'No hay un rango por hora publicado para todo el sitio',
        'El calendario de pago no figura en la página pública',
        'Los enlaces de Edithsi incluyen un código de referido de micro1 declarado',
      ],
      verdict:
        'micro1 es un mercado de especialistas legítimo, con entrevista de IA automatizada y tarifa por rol. No esperes una sola cifra por hora para todo el sitio; lee el anuncio concreto. Las horas no están garantizadas.',
    },
    'handshake-ai': {
      pay: 'Hasta 17–150 $/h según la vía: software hasta 150 $/h, juegos y PCB hasta 125 $/h, filosofía hasta 120 $/h, finanzas y energía hasta 80 $/h, evaluación generalista hasta 17 $/h. Verificado el 2026-11-05.',
      requirements:
        'Hay que residir en EE. UU. con una autorización de trabajo que Handshake pueda respaldar. Estudiantes F-1 con CPT u OPT pueden cumplir. STEM OPT no se admite. Quien reside en Finlandia o en Europa no es elegible.',
      pros: [
        'Techos concretos, incluido hasta 150 $/h en software',
        'Vías desde un associate hasta un posdoctorado',
        'La regla de solo EE. UU. está en la página oficial',
      ],
      cons: [
        'Cerrado para quien no reside en EE. UU.',
        'No es una vía para residentes de Finlandia o Europa',
        'La página pública no nombra el canal de pago',
      ],
      verdict:
        'Handshake AI publica techos reales de hasta 150 $/h y está cerrado si no estás físicamente en EE. UU. con una autorización de trabajo válida. Si vives en Europa, sáltalo.',
    },
  },
};

const PAY_INDEX_FACTS: Record<Lang, Facts> = {
  en: {
    pay: '$15–180/h posted across six platforms in the 2026-11 edition. Medicine reaches $180/h. Software reaches about $150/h. Language work is about $25–50/h.',
    requirements:
      'Every figure is a gross USD range copied from an official public listing or FAQ, checked 2026-11-05. If a platform publishes no number, the row stays TBD. Hours are never guaranteed.',
    pros: [
      'Each row links to its official source',
      'Free CSV under CC BY 4.0',
      'Covers Mercor, Mindrift, Alignerr, Outlier, micro1, and Handshake AI',
    ],
    cons: [
      'Posted ranges are not a promise of earnings or hours',
      'Outlier and micro1 stay TBD where no public number exists',
      'Net pay in Europe is lower after tax, social contributions, and fees',
    ],
    verdict:
      'The Edithsi AI Work Pay Index records posted gross USD ranges from $15/h to $180/h, checked on 2026-11-05. It is a dataset of official listings, not a salary survey and not a guarantee of work.',
  },
  fi: {
    pay: 'Ilmoitettu $15–180/h kuudella alustalla 2026-11-julkaisussa. Lääketiede yltää $180/h. Ohjelmistot noin $150/h. Kielityö noin $25–50/h.',
    requirements:
      'Jokainen luku on brutto-USD-haarukka virallisesta julkisesta ilmoituksesta tai UKK:sta, tarkistettu 2026-11-05. Jos alusta ei julkaise lukua, rivi on TBD. Tunteja ei koskaan taata.',
    pros: [
      'Jokainen rivi linkittää viralliseen lähteeseen',
      'Ilmainen CSV CC BY 4.0 -lisenssillä',
      'Kattaa Mercorin, Mindriftin, Alignerrin, Outlierin, micro1:n ja Handshake AI:n',
    ],
    cons: [
      'Ilmoitetut haarukat eivät lupaa ansioita tai tunteja',
      'Outlier ja micro1 pysyvät TBD, jos julkista lukua ei ole',
      'Nettotulo Euroopassa on pienempi verojen, sosiaalimaksujen ja kulujen jälkeen',
    ],
    verdict:
      'Edithsin tekoälytyön palkkioindeksi kirjaa ilmoitetut brutto-USD-haarukat $15–180/h, tarkistettu 2026-11-05. Se on virallisten ilmoitusten aineisto, ei palkkatutkimus eikä lupaus työstä.',
  },
  sv: {
    pay: 'Angivet $15–180/h på sex plattformar i utgåvan 2026-11. Medicin når $180/h. Mjukvara omkring $150/h. Språkarbete omkring $25–50/h.',
    requirements:
      'Varje siffra är ett bruttospann i USD från en officiell offentlig annons eller FAQ, kontrollerat 2026-11-05. Om plattformen inte publicerar ett tal står raden som TBD. Timmar garanteras aldrig.',
    pros: [
      'Varje rad länkar till sin officiella källa',
      'Gratis CSV under CC BY 4.0',
      'Täcker Mercor, Mindrift, Alignerr, Outlier, micro1 och Handshake AI',
    ],
    cons: [
      'Angivna spann är inte ett löfte om inkomst eller timmar',
      'Outlier och micro1 förblir TBD där inget publikt tal finns',
      'Netto i Europa är lägre efter skatt, avgifter och sociala avgifter',
    ],
    verdict:
      'Edithsi AI Work Pay Index registrerar angivna bruttospann i USD från $15/h till $180/h, kontrollerat 2026-11-05. Det är ett dataset av officiella annonser, inte en löneundersökning och inte en garanti om arbete.',
  },
  de: {
    pay: 'Ausgeschrieben $15–180/h auf sechs Plattformen in der Ausgabe 2026-11. Medizin bis $180/h. Software etwa $150/h. Sprachaufgaben etwa $25–50/h.',
    requirements:
      'Jede Zahl ist eine Brutto-USD-Spanne aus einer offiziellen öffentlichen Anzeige oder FAQ, geprüft am 2026-11-05. Fehlt eine Zahl, bleibt die Zeile TBD. Stunden sind nie garantiert.',
    pros: [
      'Jede Zeile verlinkt auf ihre offizielle Quelle',
      'Kostenlose CSV unter CC BY 4.0',
      'Umfasst Mercor, Mindrift, Alignerr, Outlier, micro1 und Handshake AI',
    ],
    cons: [
      'Ausgeschriebene Spannen sind kein Verdienst- oder Stundenversprechen',
      'Outlier und micro1 bleiben TBD, wo keine öffentliche Zahl existiert',
      'Netto in Europa ist nach Steuer, Sozialabgaben und Gebühren niedriger',
    ],
    verdict:
      'Der Edithsi AI Work Pay Index erfasst ausgeschriebene Brutto-USD-Spannen von $15/h bis $180/h, geprüft am 2026-11-05. Es ist ein Datensatz offizieller Anzeigen, keine Gehaltsumfrage und keine Arbeitsgarantie.',
  },
  fr: {
    pay: 'Tarifs affichés de 15 à 180 $/h sur six plateformes dans l’édition 2026-11. La médecine atteint 180 $/h. Le logiciel environ 150 $/h. Les langues environ 25 à 50 $/h.',
    requirements:
      'Chaque chiffre est une fourchette brute en USD copiée d’une annonce officielle publique ou d’une FAQ, vérifiée le 2026-11-05. Sans chiffre public, la ligne reste TBD. Les heures ne sont jamais garanties.',
    pros: [
      'Chaque ligne renvoie à sa source officielle',
      'CSV gratuit sous CC BY 4.0',
      'Couvre Mercor, Mindrift, Alignerr, Outlier, micro1 et Handshake AI',
    ],
    cons: [
      'Les fourchettes affichées ne promettent ni revenu ni heures',
      'Outlier et micro1 restent TBD lorsqu’aucun chiffre public n’existe',
      'Le net en Europe est plus bas après impôt, cotisations et frais',
    ],
    verdict:
      'L’Edithsi AI Work Pay Index enregistre des fourchettes brutes en USD de 15 $/h à 180 $/h, vérifiées le 2026-11-05. C’est un jeu de données d’annonces officielles, pas une enquête salariale et pas une garantie de travail.',
  },
  es: {
    pay: 'Tarifas publicadas de 15 a 180 $/h en seis plataformas en la edición 2026-11. Medicina llega a 180 $/h. Software, unos 150 $/h. Idiomas, unos 25 a 50 $/h.',
    requirements:
      'Cada cifra es un rango bruto en USD copiado de un anuncio oficial público o de una FAQ, verificado el 2026-11-05. Si no hay cifra pública, la fila queda en TBD. Las horas nunca están garantizadas.',
    pros: [
      'Cada fila enlaza a su fuente oficial',
      'CSV gratuito bajo CC BY 4.0',
      'Cubre Mercor, Mindrift, Alignerr, Outlier, micro1 y Handshake AI',
    ],
    cons: [
      'Los rangos publicados no prometen ingresos ni horas',
      'Outlier y micro1 siguen en TBD cuando no hay una cifra pública',
      'El neto en Europa es menor tras impuestos, cotizaciones y comisiones',
    ],
    verdict:
      'El Edithsi AI Work Pay Index registra rangos brutos publicados en USD de 15 $/h a 180 $/h, verificados el 2026-11-05. Es un conjunto de anuncios oficiales, no una encuesta salarial ni una garantía de trabajo.',
  },
};

function withChrome(lang: Lang, facts: Facts): QuickFactsContent {
  return { ...CHROME[lang], ...facts };
}

export function getPlatformQuickFacts(lang: Lang, slug: PlatformSlug): QuickFactsContent {
  const facts = PLATFORM_FACTS[lang]?.[slug] ?? PLATFORM_FACTS.en[slug];
  return withChrome(lang, facts);
}

export function getPayIndexQuickFacts(lang: Lang): QuickFactsContent {
  return withChrome(lang, PAY_INDEX_FACTS[lang] ?? PAY_INDEX_FACTS.en);
}
