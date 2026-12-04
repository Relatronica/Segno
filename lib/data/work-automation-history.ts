import type { TimelineEvent } from '@/lib/data/trasparenza';

/**
 * Dati curati per la timeline "Lavoro e automazione" (2015 — oggi, focus USA).
 *
 * Ogni voce è ancorata a una fonte primaria o istituzionale verificata
 * (comunicati aziendali, U.S. Census Bureau, NBER, Stanford, NLRB, EEOC, NIST,
 * Federal Register, atti legislativi statali/municipali e accordi sindacali)
 * lungo cinque corsie: `robotica`, `ai_lavoro`, `settori`, `aziende`, `regole`.
 */
export const workAutomationEvents: TimelineEvent[] = ([
  {
    id: 'work-2015-10-20-waymo-austin-driverless',
    date: '2015-10-20',
    type: 'milestone',
    lens: 'robotica',
    actorId: 'waymo',
    title: {
      it: 'Prima corsa completamente senza conducente su strada pubblica a Austin',
      en: 'First fully driverless ride on U.S. public roads in Austin',
    },
    summary: {
      it: 'Il prototipo Firefly del progetto Google/Waymo trasporta Steve Mahan lungo strade pubbliche di Austin (Texas) senza autista di sicurezza né volante o pedali, segnando la prima corsa autonoma su viabilità ordinaria negli USA.',
      en: 'A Google/Waymo Firefly prototype drives Steve Mahan along public roads in Austin, Texas without a safety driver, steering wheel or pedals—the first fully driverless ride on U.S. public streets.',
    },
    detail: {
      it: 'La corsa viene documentata retrospettivamente da Waymo come punto di partenza del passaggio dai test sperimentali ai servizi commerciali.',
      en: 'Waymo later documents the trip as the starting milestone connecting early prototypes to commercial robotaxi operations.',
    },
    sourceLabel: { it: 'Waymo Blog', en: 'Waymo Blog' },
    sourceUrl: 'https://blog.waymo.com/2023/03/expanding-waymo-to-austin-texas.html',
  },
  {
    id: 'work-2016-12-20-white-house-ai-economy',
    date: '2016-12-20',
    type: 'statement',
    lens: 'settori',
    actorId: 'whitehouse',
    title: {
      it: 'La Casa Bianca pubblica "Artificial Intelligence, Automation, and the Economy"',
      en: 'White House publishes "Artificial Intelligence, Automation, and the Economy"',
    },
    summary: {
      it: 'Il Consiglio dei consulenti economici della Casa Bianca pubblica un rapporto federale sulle conseguenze dell’automazione basata sull’IA per occupazione, salari e riqualificazione professionale negli Stati Uniti.',
      en: 'The White House Council of Economic Advisers issues a federal report assessing how AI-driven automation could reshape U.S. jobs, wages and workforce retraining.',
    },
    detail: {
      it: 'Il documento individua i lavori ripetitivi a basso salario tra i più esposti e propone investimenti pubblici in istruzione, ammortizzatori e mobilità lavorativa.',
      en: 'The report flags lower-wage routine tasks as most exposed and calls for public investments in education, safety nets and worker transition.',
    },
    sourceLabel: { it: 'Obama White House Archives', en: 'Obama White House Archives' },
    sourceUrl:
      'https://obamawhitehouse.archives.gov/blog/2016/12/20/artificial-intelligence-automation-and-economy',
  },
  {
    id: 'work-2017-03-01-acemoglu-restrepo-robots',
    date: '2017-03-01',
    type: 'milestone',
    lens: 'settori',
    actorId: 'nber',
    title: {
      it: 'Studio NBER stima gli effetti dei robot sui mercati locali del lavoro USA',
      en: 'NBER study estimates industrial robot effects on U.S. local labour markets',
    },
    summary: {
      it: 'Nel working paper w23285, Daron Acemoglu e Pascual Restrepo stimano che tra il 1990 e il 2007 una maggiore esposizione ai robot industriali nelle aree locali USA abbia ridotto occupazione e salari. Il primo giorno del mese è una convenzione per un paper datato marzo 2017.',
      en: 'In working paper w23285, Daron Acemoglu and Pascual Restrepo estimate that higher exposure to industrial robots across U.S. commuting zones between 1990 and 2007 reduced employment and wages. The first of the month is a date convention for March 2017.',
    },
    detail: {
      it: 'È una stima riferita al disegno empirico e al periodo analizzato nello studio, non una legge valida per ogni ondata tecnologica.',
      en: 'The estimate applies to the study’s empirical design and period rather than serving as a universal rule across all technologies.',
    },
    sourceLabel: { it: 'NBER — Working Paper w23285', en: 'NBER — Working Paper w23285' },
    sourceUrl: 'https://www.nber.org/papers/w23285',
  },
  {
    id: 'work-2018-12-05-waymo-one-phoenix',
    date: '2018-12-05',
    type: 'milestone',
    lens: 'robotica',
    actorId: 'waymo',
    title: {
      it: 'Waymo One avvia il primo servizio commerciale di robotaxi a Phoenix',
      en: 'Waymo One launches commercial robotaxi service in Phoenix',
    },
    summary: {
      it: 'Waymo lancia Waymo One nell’area metropolitana di Phoenix (Arizona), aprendo un servizio di ride-hailing commerciale con veicoli autonomi dopo i test avviati nel 2017.',
      en: 'Waymo launches Waymo One in the Phoenix metropolitan area, opening a commercial autonomous ride-hailing service following its 2017 public trials.',
    },
    detail: {
      it: 'Il servizio parte con operatori di sicurezza a bordo in una fascia iniziale di utenti, prima di estendersi alle corse senza conducente.',
      en: 'Operations begin with trained safety drivers for early riders before transitioning to driverless commercial trips.',
    },
    sourceLabel: { it: 'Waymo Blog', en: 'Waymo Blog' },
    sourceUrl: 'https://blog.waymo.com/2018/12/waymo-one-next-step-on-our-self-driving.html',
  },
  {
    id: 'work-2019-06-05-amazon-200k-robots',
    date: '2019-06-05',
    type: 'milestone',
    lens: 'aziende',
    actorId: 'amazon',
    title: {
      it: 'Amazon supera i 200.000 robot mobili nei centri logistici',
      en: 'Amazon surpasses 200,000 mobile robots across fulfillment centres',
    },
    summary: {
      it: 'Alla conferenza re:MARS di Las Vegas, Amazon annuncia di aver superato i 200.000 robot operativi nei propri centri di distribuzione e smistamento, presentando nuove piattaforme mobili come Pegasus e Xanthus.',
      en: 'At its re:MARS conference in Las Vegas, Amazon announces it now operates more than 200,000 mobile robots across its fulfillment network alongside new Pegasus and Xanthus drive units.',
    },
    detail: {
      it: 'La flotta deriva dall’evoluzione della tecnologia Kiva acquisita nel 2012 e riorganizza il prelievo portando gli scaffali agli operatori.',
      en: 'The fleet builds on the 2012 Kiva acquisition, reorganising warehouse picking around goods-to-person mobile units.',
    },
    sourceLabel: { it: 'Amazon News — re:MARS 2019', en: 'Amazon News — re:MARS 2019' },
    sourceUrl: 'https://www.aboutamazon.com/news/company-news/live-from-las-vegas-its-remars-2019',
  },
  {
    id: 'work-2021-06-29-github-copilot-preview',
    date: '2021-06-29',
    type: 'milestone',
    lens: 'ai_lavoro',
    actorId: 'github',
    title: {
      it: 'GitHub lancia Copilot in anteprima tecnica per gli sviluppatori',
      en: 'GitHub introduces Copilot technical preview for developers',
    },
    summary: {
      it: 'GitHub e OpenAI presentano GitHub Copilot basato sul modello Codex, portando il completamento automatico di intere funzioni e righe di codice direttamente negli editor di sviluppo.',
      en: 'GitHub and OpenAI introduce the GitHub Copilot technical preview powered by Codex, bringing multi-line and function-level AI code generation into developer editors.',
    },
    detail: {
      it: 'È uno dei primi strumenti generativi pensati esplicitamente per una professione qualificata ad alta domanda.',
      en: 'It marks one of the first generative AI products built directly around a high-skill technical occupation.',
    },
    sourceLabel: { it: 'GitHub Blog', en: 'GitHub Blog' },
    sourceUrl:
      'https://github.blog/2021-06-29-introducing-github-copilot-your-ai-pair-programmer/',
  },
  {
    id: 'work-2021-09-22-california-ab701-quotas',
    date: '2021-09-22',
    type: 'legislative',
    lens: 'regole',
    actorId: 'california',
    title: {
      it: 'La California firma la legge AB 701 sulle quote nei magazzini',
      en: 'California signs AB 701 on warehouse productivity quotas',
    },
    summary: {
      it: 'La legge californiana AB 701 impone ai grandi centri logistici di comunicare per iscritto le quote di produttività agli addetti e vieta quote che impediscano pause o conformità alle norme di sicurezza.',
      en: 'California’s AB 701 requires large warehouse operators to disclose written productivity quotas to workers and bars quotas that interfere with breaks or health and safety standards.',
    },
    detail: {
      it: 'È il primo intervento legislativo statale USA mirato ai ritmi imposti dai sistemi algoritmici di gestione nei magazzini.',
      en: 'It is the first U.S. state statute specifically targeting algorithmic pace-setting and quota systems in warehousing.',
    },
    sourceLabel: { it: 'California Legislative Information', en: 'California Legislative Information' },
    sourceUrl: 'https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220AB701',
  },
  {
    id: 'work-2022-05-23-walmart-symbotic-42-dcs',
    date: '2022-05-23',
    type: 'spending',
    lens: 'aziende',
    actorId: 'walmart',
    title: {
      it: 'Walmart estende l’automazione Symbotic a tutti i 42 centri regionali USA',
      en: 'Walmart expands Symbotic robotics to all 42 U.S. regional distribution centres',
    },
    summary: {
      it: 'Walmart e Symbotic annunciano l’ampliamento dell’accordo commerciale per installare sistemi robotizzati ad alta densità e software AI di smistamento in tutti i 42 centri di distribuzione regionali statunitensi.',
      en: 'Walmart and Symbotic expand their commercial agreement to deploy high-density robotics and AI-enabled palletising systems across all 42 U.S. regional distribution centres.',
    },
    detail: {
      it: 'Il piano pluriennale porta l’automazione di magazzino su larga scala nella principale catena retail statunitense.',
      en: 'The multi-year rollout scales automated case-handling across the largest U.S. retail employer’s supply network.',
    },
    sourceLabel: { it: 'Walmart Corporate News', en: 'Walmart Corporate News' },
    sourceUrl:
      'https://corporate.walmart.com/news/2022/05/23/walmart-and-symbotic-expand-partnership-to-implement-industry-leading-automation-system',
  },
  {
    id: 'work-2022-06-21-amazon-proteus-robot',
    date: '2022-06-21',
    type: 'milestone',
    lens: 'robotica',
    actorId: 'amazon',
    title: {
      it: 'Amazon presenta Proteus, primo robot mobile autonomo libero da gabbie',
      en: 'Amazon unveils Proteus, its first fully autonomous warehouse robot',
    },
    summary: {
      it: 'Nel decennale di Amazon Robotics, l’azienda presenta Proteus: un robot autonomo dotato di percezione e navigazione di sicurezza progettato per operare negli stessi spazi dei lavoratori senza barriere fisiche.',
      en: 'Marking 10 years of Amazon Robotics, Amazon introduces Proteus, an autonomous mobile robot engineered to navigate open warehouse floors alongside human employees without safety cages.',
    },
    detail: {
      it: 'Accanto a Proteus debuttano il sistema di movimentazione Cardinal e la postazione ergonomica Robin.',
      en: 'Alongside Proteus, Amazon rolls out the Cardinal robotic workcell and expanded automated sorting.',
    },
    sourceLabel: { it: 'Amazon News — Operations', en: 'Amazon News — Operations' },
    sourceUrl:
      'https://www.aboutamazon.com/news/operations/10-years-of-amazon-robotics-how-robots-help-sort-packages-move-product-and-improve-safety',
  },
  {
    id: 'work-2022-06-21-github-copilot-ga',
    date: '2022-06-21',
    type: 'milestone',
    lens: 'ai_lavoro',
    actorId: 'github',
    title: {
      it: 'GitHub Copilot entra in disponibilità generale a pagamento',
      en: 'GitHub Copilot reaches general availability for developers',
    },
    summary: {
      it: 'Dopo un anno di anteprima tecnica con oltre 1,2 milioni di partecipanti, GitHub Copilot diventa un servizio commerciale a pagamento per sviluppatori e aziende.',
      en: 'Following a year-long technical preview with over 1.2 million participants, GitHub Copilot launches as a paid commercial subscription for individual developers and businesses.',
    },
    detail: {
      it: 'Segna la prima adozione commerciale di massa di un assistente AI integrato stabilmente in una professione intellettuale.',
      en: 'It marks the first mass-market commercial subscription for an AI coding assistant embedded in knowledge work.',
    },
    sourceLabel: { it: 'GitHub Blog', en: 'GitHub Blog' },
    sourceUrl:
      'https://github.blog/2022-06-21-github-copilot-is-generally-available-to-all-developers/',
  },
  {
    id: 'work-2022-10-31-nlrb-algorithmic-memo',
    date: '2022-10-31',
    type: 'statement',
    lens: 'regole',
    actorId: 'nlrb',
    title: {
      it: 'Il General Counsel NLRB pubblica il Memo 23-02 sulla gestione algoritmica',
      en: 'NLRB General Counsel issues Memo 23-02 on algorithmic management',
    },
    summary: {
      it: 'La consulenza legale del National Labor Relations Board pubblica il memorandum 23-02, chiarendo come sorveglianza elettronica e gestione algoritmica automatizzata possano violare i diritti sindacali previsti dal National Labor Relations Act.',
      en: 'The NLRB General Counsel releases Memorandum 23-02 explaining how electronic monitoring and automated algorithmic management can unlawfully interfere with workers’ rights under the National Labor Relations Act.',
    },
    detail: {
      it: 'È un atto di indirizzo dell’ufficio del General Counsel, non una nuova legge né una decisione vincolante del Board.',
      en: 'It represents prosecutorial guidance from the General Counsel rather than a new statute or Board ruling.',
    },
    sourceLabel: { it: 'National Labor Relations Board', en: 'National Labor Relations Board' },
    sourceUrl:
      'https://www.nlrb.gov/news-outreach/news-story/nlrb-general-counsel-issues-memo-on-unlawful-electronic-surveillance-and-algorithmic-management',
  },
  {
    id: 'work-2022-11-30-chatgpt-launch',
    date: '2022-11-30',
    type: 'milestone',
    lens: 'ai_lavoro',
    actorId: 'openai',
    title: {
      it: 'OpenAI pubblica ChatGPT come anteprima di ricerca',
      en: 'OpenAI releases ChatGPT as a research preview',
    },
    summary: {
      it: 'OpenAI rende accessibile al pubblico l’interfaccia conversazionale ChatGPT, portando rapidamente modelli linguistici generalisti nell’uso quotidiano di ufficio, scrittura, analisi e supporto.',
      en: 'OpenAI opens ChatGPT to the public, rapidly bringing general-purpose language models into everyday office writing, analysis and support tasks.',
    },
    detail: {
      it: 'Il pin registra il lancio pubblico dello strumento, distinto dalla misurazione della sua adozione aziendale o degli effetti occupazionali.',
      en: 'This records the public release, distinct from measured enterprise adoption or employment outcomes.',
    },
    sourceLabel: { it: 'OpenAI', en: 'OpenAI' },
    sourceUrl: 'https://openai.com/index/chatgpt/',
  },
  {
    id: 'work-2023-01-26-nist-ai-rmf',
    date: '2023-01-26',
    type: 'milestone',
    lens: 'regole',
    actorId: 'nist',
    title: {
      it: 'Il NIST pubblica l’AI Risk Management Framework 1.0',
      en: 'NIST publishes the AI Risk Management Framework 1.0',
    },
    summary: {
      it: 'Il National Institute of Standards and Technology pubblica il quadro volontario di riferimento statunitense per valutare affidabilità, equità e rischi dei sistemi di IA usati anche in ambito aziendale e lavorativo.',
      en: 'The National Institute of Standards and Technology releases its voluntary U.S. framework for governing risks, reliability and bias in AI systems deployed across enterprises and workplaces.',
    },
    detail: {
      it: 'È una guida tecnica volontaria spesso richiamata da appalti pubblici e leggi statali successive.',
      en: 'Though voluntary technical guidance, it becomes a standard reference in federal procurement and state AI bills.',
    },
    sourceLabel: { it: 'NIST', en: 'NIST' },
    sourceUrl: 'https://www.nist.gov/itl/ai-risk-management-framework',
  },
  {
    id: 'work-2023-03-16-microsoft-365-copilot',
    date: '2023-03-16',
    type: 'milestone',
    lens: 'ai_lavoro',
    actorId: 'microsoft',
    title: {
      it: 'Microsoft presenta Microsoft 365 Copilot per il lavoro d’ufficio',
      en: 'Microsoft introduces Microsoft 365 Copilot for office work',
    },
    summary: {
      it: 'Microsoft annuncia l’integrazione dei modelli linguistici dentro Word, Excel, PowerPoint, Outlook e Teams, portando l’IA generativa direttamente nella suite d’ufficio più diffusa nelle imprese USA.',
      en: 'Microsoft announces the integration of large language models into Word, Excel, PowerPoint, Outlook and Teams, embedding generative AI across enterprise office software.',
    },
    detail: {
      it: 'La presentazione apre la stagione dei copiloti aziendali su documenti, fogli di calcolo e riunioni.',
      en: 'The announcement kicks off widespread enterprise piloting of AI assistants across documents, spreadsheets and meetings.',
    },
    sourceLabel: { it: 'Microsoft Official Blog', en: 'Microsoft Official Blog' },
    sourceUrl:
      'https://blogs.microsoft.com/blog/2023/03/16/introducing-microsoft-365-copilot-your-copilot-for-work/',
  },
  {
    id: 'work-2023-04-01-nber-generative-ai-at-work',
    date: '2023-04-01',
    type: 'milestone',
    lens: 'settori',
    actorId: 'nber',
    title: {
      it: 'NBER "Generative AI at Work": +14% di produttività nel supporto clienti',
      en: 'NBER "Generative AI at Work": +14% productivity in customer support',
    },
    summary: {
      it: 'Nel working paper w31161, Brynjolfsson, Li e Raymond studiano oltre 5.100 addetti all’assistenza clienti di un’azienda software USA: l’assistente AI aumenta le risoluzioni orarie del 14% in media e fino al 34% per i lavoratori meno esperti. Il 1° aprile è convenzione per aprile 2023.',
      en: 'In NBER working paper w31161, Brynjolfsson, Li and Raymond study over 5,100 customer-support agents at a U.S. software firm, finding an average 14% gain in issues resolved per hour—and up to 34% for novice workers. 1 April is a convention for April 2023.',
    },
    detail: {
      it: 'È uno dei primi studi sul campo con dati operativi reali su come l’IA generativa comprima il divario tra junior e senior.',
      en: 'It is one of the earliest field studies using live operational data showing generative AI compressing skill gaps.',
    },
    sourceLabel: { it: 'NBER — Working Paper w31161', en: 'NBER — Working Paper w31161' },
    sourceUrl: 'https://www.nber.org/papers/w31161',
  },
  {
    id: 'work-2023-05-18-eeoc-ai-title-vii',
    date: '2023-05-18',
    type: 'statement',
    lens: 'regole',
    actorId: 'eeoc',
    title: {
      it: 'L’EEOC pubblica le linee guida su algoritmi di selezione e Title VII',
      en: 'EEOC issues guidance on algorithmic hiring and Title VII compliance',
    },
    summary: {
      it: 'La Equal Employment Opportunity Commission chiarisce come le norme federali antidiscriminazione (Title VII) si applichino a software, algoritmi e IA usati nelle assunzioni, promozioni e valutazioni dei dipendenti negli USA.',
      en: 'The U.S. Equal Employment Opportunity Commission issues technical assistance clarifying how Title VII anti-discrimination law applies to software, algorithms and AI used in hiring, promotion and selection.',
    },
    detail: {
      it: 'La guida stabilisce che i datori di lavoro restano responsabili dell’impatto discriminatorio anche quando usano software di fornitori terzi.',
      en: 'The guidance notes that employers may remain liable for disparate impact even when relying on third-party vendor tools.',
    },
    sourceLabel: { it: 'U.S. EEOC — Guidance (18 maggio 2023)', en: 'U.S. EEOC — Guidance (18 May 2023)' },
    sourceUrl:
      'https://www.eeoc.gov/laws/guidance/select-issues-assessing-adverse-impact-software-algorithms-and-artificial-intelligence',
  },
  {
    id: 'work-2023-07-05-nyc-local-law-144',
    date: '2023-07-05',
    type: 'legislative',
    lens: 'regole',
    actorId: 'nyc',
    title: {
      it: 'Entra in applicazione a New York la Local Law 144 sulle assunzioni AI',
      en: 'New York City begins enforcing Local Law 144 on automated hiring tools',
    },
    summary: {
      it: 'Diventa operativa a New York City la Local Law 144: i datori di lavoro che usano strumenti automatizzati di selezione (AEDT) devono sottoporli a un audit indipendente sui bias ogni anno e avvisare i candidati.',
      en: 'New York City begins enforcing Local Law 144, requiring employers using automated employment decision tools (AEDTs) to conduct annual independent bias audits and notify candidates.',
    },
    detail: {
      it: 'È la prima norma statunitense applicabile in concreto agli algoritmi di selezione del personale.',
      en: 'It becomes the first enforceable U.S. municipal mandate regulating automated hiring software.',
    },
    sourceLabel: { it: 'NYC Department of Consumer and Worker Protection', en: 'NYC Department of Consumer and Worker Protection' },
    sourceUrl:
      'https://www.nyc.gov/site/dca/workers/legal-resources/automated-employment-decision-tools.page',
  },
  {
    id: 'work-2023-10-09-wga-contract-ai',
    date: '2023-10-09',
    type: 'legislative',
    lens: 'regole',
    actorId: 'wga',
    title: {
      it: 'Gli sceneggiatori USA (WGA) ratificano il contratto con tutele sull’IA',
      en: 'WGA writers ratify contract establishing binding AI rules',
    },
    summary: {
      it: 'Con il 99% dei voti favorevoli, la Writers Guild of America ratifica il contratto triennale con gli studios di Hollywood: l’IA non può scrivere o riscrivere materiale letterario né sostituire i crediti o i compensi degli autori.',
      en: 'With 99% approval, the Writers Guild of America ratifies its 2023 Minimum Basic Agreement with Hollywood studios, barring AI from writing or rewriting literary material or diminishing writers’ credit and pay.',
    },
    detail: {
      it: 'È uno dei primi grandi accordi sindacali statunitensi a introdurre clausole contrattuali esplicite sull’IA generativa.',
      en: 'It stands as one of the first major U.S. collective bargaining agreements to establish explicit guardrails on generative AI.',
    },
    sourceLabel: { it: 'WGA Contract 2023 — Summary', en: 'WGA Contract 2023 — Summary' },
    sourceUrl: 'https://www.wgacontract2023.org/contract/summary-of-the-2023-wga-mba',
  },
  {
    id: 'work-2023-10-18-amazon-sequoia-digit',
    date: '2023-10-18',
    type: 'milestone',
    lens: 'robotica',
    actorId: 'amazon',
    title: {
      it: 'Amazon avvia i test del robot umanoide Digit e del sistema Sequoia',
      en: 'Amazon begins testing Digit humanoid robot and Sequoia warehouse system',
    },
    summary: {
      it: 'Amazon annuncia l’introduzione del sistema robotizzato Sequoia a Houston e l’avvio dei test operativi del robot bipede Digit (sviluppato con Agility Robotics) per spostare contenitori vuoti nei magazzini USA.',
      en: 'Amazon unveils its Sequoia inventory system in Houston and begins testing the bipedal robot Digit (built with Agility Robotics) to handle empty totes in U.S. fulfillment operations.',
    },
    detail: {
      it: 'Segna uno dei primi test industriali statunitensi di un robot umanoide in un’infrastruttura logistica reale.',
      en: 'The pilot represents one of the earliest U.S. industrial trials of a bipedal humanoid robot inside live warehouse workflows.',
    },
    sourceLabel: { it: 'Amazon News — Operations', en: 'Amazon News — Operations' },
    sourceUrl: 'https://www.aboutamazon.com/news/operations/amazon-announces-new-robotics-solutions',
  },
  {
    id: 'work-2023-10-30-us-eo-14110',
    date: '2023-10-30',
    type: 'legislative',
    lens: 'regole',
    actorId: 'whitehouse',
    title: {
      it: 'Executive Order 14110 sull’IA: inclusi sorveglianza lavorativa e mercato del lavoro',
      en: 'Executive Order 14110 sets federal AI directives including labour impacts',
    },
    summary: {
      it: 'La Casa Bianca emana l’ordine esecutivo 14110, incaricando il Dipartimento del Lavoro e le agenzie federali di predisporre principi su IA, sorveglianza sul lavoro, contrattazione e supporto ai lavoratori negli Stati Uniti.',
      en: 'The White House issues Executive Order 14110, directing the Department of Labor and federal agencies to draft principles on workplace AI, monitoring, bargaining and worker displacement.',
    },
    detail: {
      it: 'La voce registra l’atto alla data di emanazione; l’ordine verrà poi revocato nel gennaio 2025.',
      en: 'This records the order upon issuance; it is later rescinded in January 2025.',
    },
    sourceLabel: { it: 'Federal Register — EO 14110', en: 'Federal Register — EO 14110' },
    sourceUrl:
      'https://www.federalregister.gov/documents/2023/11/01/2023-24283/safe-secure-and-trustworthy-development-and-use-of-artificial-intelligence',
  },
  {
    id: 'work-2024-01-18-figure-bmw-spartanburg',
    date: '2024-01-18',
    type: 'milestone',
    lens: 'aziende',
    actorId: 'figure',
    title: {
      it: 'Figure AI e BMW avviano l’introduzione di robot umanoidi in South Carolina',
      en: 'Figure AI and BMW sign agreement to deploy humanoid robots in South Carolina',
    },
    summary: {
      it: 'La startup californiana Figure AI e BMW Manufacturing firmano un accordo commerciale per integrare robot umanoidi general-purpose nella linea produttiva dello stabilimento automobilistico di Spartanburg.',
      en: 'California startup Figure AI and BMW Manufacturing announce a commercial agreement to introduce general-purpose humanoid robots into production workflows at BMW’s Spartanburg plant.',
    },
    detail: {
      it: 'L’accordo prevede una fase iniziale di individuazione dei casi d’uso seguita dal dispiegamento graduale in fabbrica.',
      en: 'The partnership starts by identifying assembly-line use cases before staged on-site deployment.',
    },
    sourceLabel: { it: 'Figure AI — News', en: 'Figure AI — News' },
    sourceUrl: 'https://www.figure.ai/news/bmw-manufacturing',
  },
  {
    id: 'work-2024-03-28-census-btos-ai',
    date: '2024-03-28',
    type: 'milestone',
    lens: 'settori',
    actorId: 'census',
    title: {
      it: 'Il Census Bureau pubblica i primi dati BTOS sull’uso dell’IA nelle imprese USA',
      en: 'U.S. Census Bureau releases first BTOS data on business AI adoption',
    },
    summary: {
      it: 'Lo U.S. Census Bureau rilascia il supplemento sperimentale del Business Trends and Outlook Survey (BTOS): la quota di imprese statunitensi che dichiara di usare strumenti di IA nella produzione di beni o servizi si attesta al 5,4% a febbraio 2024, con forti divari tra settori.',
      en: 'The U.S. Census Bureau releases its experimental BTOS AI supplement, measuring 5.4% AI adoption across U.S. businesses producing goods or services as of February 2024, with wide variation by sector.',
    },
    detail: {
      it: 'L’indagine diventa la serie federale ad alta frequenza più citata per separare l’uso reale nelle imprese dall’entusiasmo mediatico.',
      en: 'The survey becomes the benchmark high-frequency U.S. dataset distinguishing actual firm-level adoption from hype.',
    },
    sourceLabel: { it: 'U.S. Census Bureau — BTOS AI Release', en: 'U.S. Census Bureau — BTOS AI Release' },
    sourceUrl: 'https://www.census.gov/newsroom/press-releases/2024/btos-ai.html',
  },
  {
    id: 'work-2024-04-17-boston-dynamics-electric-atlas',
    date: '2024-04-17',
    type: 'milestone',
    lens: 'robotica',
    actorId: 'bostondynamics',
    title: {
      it: 'Boston Dynamics presenta il nuovo Atlas completamente elettrico',
      en: 'Boston Dynamics unveils all-electric Atlas humanoid for commercial work',
    },
    summary: {
      it: 'Il giorno dopo aver ritirato lo storico prototipo idraulico, Boston Dynamics presenta la piattaforma Atlas completamente elettrica, progettata per applicazioni commerciali e manifatturiere a partire dagli stabilimenti Hyundai.',
      en: 'One day after retiring its hydraulic research robot, Boston Dynamics unveils a fully electric Atlas platform designed for commercial and manufacturing tasks starting with Hyundai facilities.',
    },
    detail: {
      it: 'Il passaggio dall’idraulica alla piattaforma elettrica segna la transizione dalla ricerca dimostrativa alla progettazione industriale.',
      en: 'Moving from hydraulics to electric actuators marks a pivot from research demos toward commercial factory deployment.',
    },
    sourceLabel: { it: 'Boston Dynamics Blog', en: 'Boston Dynamics Blog' },
    sourceUrl: 'https://bostondynamics.com/blog/an-electric-new-era-for-atlas/',
  },
  {
    id: 'work-2024-05-17-colorado-ai-act',
    date: '2024-05-17',
    type: 'legislative',
    lens: 'regole',
    actorId: 'colorado',
    title: {
      it: 'Il Colorado approva la SB 24-205, prima legge statale USA sui rischi IA sul lavoro',
      en: 'Colorado enacts SB 24-205, first broad U.S. state law on high-risk workplace AI',
    },
    summary: {
      it: 'Il governatore del Colorado firma la legge SB 24-205 (Colorado AI Act), imponendo a sviluppatori e aziende obblighi di diligenza e valutazione d’impatto contro la discriminazione algoritmica in assunzioni, finanza e servizi essenziali.',
      en: 'Colorado’s governor signs SB 24-205 (Colorado AI Act), imposing reasonable-care and impact-assessment duties on developers and deployers to prevent algorithmic discrimination in employment and high-risk decisions.',
    },
    detail: {
      it: 'La data di entrata in vigore viene poi rinviata da successive modifiche legislative fino al 2027.',
      en: 'Its effective date is later postponed by subsequent state legislation into 2027.',
    },
    sourceLabel: { it: 'Colorado General Assembly — SB24-205', en: 'Colorado General Assembly — SB24-205' },
    sourceUrl: 'https://leg.colorado.gov/bills/sb24-205',
  },
  {
    id: 'work-2025-01-08-ila-usmx-port-automation',
    date: '2025-01-08',
    type: 'meeting',
    lens: 'regole',
    actorId: 'ila',
    title: {
      it: 'Sindacato portuali ILA e operatori USMX raggiungono l’intesa sull’automazione dei porti',
      en: 'ILA dockworkers and USMX reach tentative agreement on U.S. port automation',
    },
    summary: {
      it: 'Dopo lo sciopero dell’autunno 2024, l’International Longshoremen’s Association e la United States Maritime Alliance trovano un accordo preliminare sul contratto esennale nei porti della costa Est e del Golfo, centrato su tutele occupazionali e limiti alle gru automatizzate.',
      en: 'Following the autumn 2024 strike, the ILA union and USMX port operators announce a tentative six-year master contract for U.S. East and Gulf Coast ports centred on job protections and rules for semi-automated cranes.',
    },
    detail: {
      it: 'Il nodo dell’automazione dei terminal è stato il principale punto di frizione della vertenza sindacale.',
      en: 'Terminal automation was the central sticking point throughout the port labour negotiations.',
    },
    sourceLabel: { it: 'International Longshoremen’s Association', en: 'International Longshoremen’s Association' },
    sourceUrl:
      'https://ilaunion.org/2025/01/international-longshoremens-association-ila-and-united-states-maritime-alliance-usmx-announce-tentative-agreement-on-new-six-year-master-contract/',
  },
  {
    id: 'work-2025-01-20-eo-14110-revoked',
    date: '2025-01-20',
    type: 'legislative',
    lens: 'regole',
    actorId: 'whitehouse',
    title: {
      it: 'La Casa Bianca revoca l’Executive Order 14110 sull’IA',
      en: 'White House rescinds Executive Order 14110 on AI',
    },
    summary: {
      it: 'Con uno dei primi atti del nuovo mandato, il presidente Trump revoca l’ordine esecutivo 14110 del 2023, azzerando gli indirizzi federali introdotti dall’amministrazione precedente su sicurezza AI e monitoraggio lavorativo.',
      en: 'In an inaugural-day presidential action, President Trump rescinds the 2023 Executive Order 14110, unwinding the prior administration’s federal framework on AI safety and workplace directives.',
    },
    detail: {
      it: 'La revoca sposta il baricentro normativo sul lavoro algoritmico verso gli Stati e le agenzie di settore.',
      en: 'The rescission shifts much of the active rulemaking on algorithmic workplace tools back toward U.S. states and individual agencies.',
    },
    sourceLabel: { it: 'The White House — Presidential Actions', en: 'The White House — Presidential Actions' },
    sourceUrl:
      'https://www.whitehouse.gov/presidential-actions/2025/01/initial-rescissions-of-harmful-executive-orders-and-actions/',
  },
  {
    id: 'work-2025-02-10-anthropic-economic-index',
    date: '2025-02-10',
    type: 'milestone',
    lens: 'ai_lavoro',
    actorId: 'anthropic',
    title: {
      it: 'Anthropic lancia l’Economic Index mappando l’uso reale dell’IA sulle mansioni O*NET',
      en: 'Anthropic launches Economic Index mapping real AI usage to O*NET tasks',
    },
    summary: {
      it: 'Anthropic pubblica il primo rapporto dell’Economic Index incrociando milioni di conversazioni anonimizzate con la tassonomia occupazionale statunitense O*NET: l’uso si concentra in sviluppo software e scrittura tecnica, con prevalenza di aumento (57%) rispetto all’automazione diretta (43%).',
      en: 'Anthropic publishes its inaugural Economic Index mapping anonymised Claude conversations onto the U.S. O*NET occupational taxonomy, finding heavy concentration in software and writing tasks with 57% augmentation versus 43% automation.',
    },
    detail: {
      it: 'L’indice diventa una serie periodica per osservare quali compiti professionali vengono affiancati o delegati.',
      en: 'The index becomes a recurring empirical series tracking which occupational tasks shift toward augmentation or delegation.',
    },
    sourceLabel: { it: 'Anthropic — Economic Index', en: 'Anthropic — Economic Index' },
    sourceUrl: 'https://www.anthropic.com/research/economic-index',
  },
  {
    id: 'work-2025-06-30-amazon-1m-robots-deepfleet',
    date: '2025-06-30',
    type: 'milestone',
    lens: 'aziende',
    actorId: 'amazon',
    title: {
      it: 'Amazon raggiunge 1 milione di robot operativi e presenta il modello DeepFleet',
      en: 'Amazon reaches 1 million operational robots and unveils DeepFleet AI model',
    },
    summary: {
      it: 'Amazon annuncia il dispiegamento del milionesimo robot nella propria rete logistica globale (con forte base nei centri USA) e introduce DeepFleet, modello fondazionale progettato per coordinare i movimenti della flotta e ridurre i tempi di percorrenza del 10%.',
      en: 'Amazon announces the deployment of its one-millionth robot across its fulfillment network and introduces DeepFleet, a foundation AI model coordinating fleet traffic to cut robot travel time by 10%.',
    },
    detail: {
      it: 'Il traguardo mostra la convergenza tra robotica fisica su larga scala e modelli fondazionali di coordinamento operativo.',
      en: 'The milestone marks the convergence of million-unit physical robotics with foundation models for warehouse orchestration.',
    },
    sourceLabel: { it: 'Amazon News — Operations (30 giugno 2025)', en: 'Amazon News — Operations (30 June 2025)' },
    sourceUrl:
      'https://www.aboutamazon.com/news/operations/amazon-million-robots-ai-foundation-model',
  },
  {
    id: 'work-2025-08-26-stanford-canaries-coal-mine',
    date: '2025-08-26',
    type: 'milestone',
    lens: 'settori',
    actorId: 'stanford',
    title: {
      it: 'Stanford Digital Economy Lab: primi segnali occupazionali USA nei ruoli junior esposti all’IA',
      en: 'Stanford Digital Economy Lab: early U.S. hiring drops for junior roles in AI-exposed jobs',
    },
    summary: {
      it: 'Nello studio "Canaries in the Coal Mine?", Brynjolfsson, Chandar e Chen analizzano i dati retributivi ADP negli USA rilevando un calo relativo dell’occupazione per i lavoratori di 22–25 anni nei settori più esposti all’IA (sviluppo software, customer service), a fronte di tenuta o crescita per i profili senior.',
      en: 'In "Canaries in the Coal Mine?", Brynjolfsson, Chandar and Chen analyse U.S. ADP payroll data, finding relative employment declines among workers aged 22–25 in AI-exposed roles such as software development and customer service while senior employment holds steady or grows.',
    },
    detail: {
      it: 'Gli autori distinguono gli effetti sui compiti automatizzabili da quelli in cui l’IA funge da complemento all’esperienza.',
      en: 'The authors distinguish roles where AI substitutes for codified entry-level tasks from areas where it complements experience.',
    },
    sourceLabel: { it: 'Stanford Digital Economy Lab', en: 'Stanford Digital Economy Lab' },
    sourceUrl:
      'https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/',
  },
  {
    id: 'work-2026-05-14-colorado-sb26-189',
    date: '2026-05-14',
    type: 'legislative',
    lens: 'regole',
    actorId: 'colorado',
    title: {
      it: 'Il Colorado approva la SB 26-189, fissando l’avvio del Colorado AI Act al 2027',
      en: 'Colorado enacts SB 26-189, revising AI Act timeline to January 2027',
    },
    summary: {
      it: 'Il governatore Jared Polis firma la legge SB 26-189 dopo il precedente rinvio del 2025 (SB 25B-004), rimodulando gli obblighi su sistemi algoritmici ad alto rischio — incluse le decisioni lavorative — con entrata in vigore generale fissata al 1° gennaio 2027.',
      en: 'Governor Jared Polis signs SB 26-189 following the 2025 delay (SB 25B-004), revising state obligations on high-risk algorithmic systems—including employment decisions—with general provisions taking effect on 1 January 2027.',
    },
    detail: {
      it: 'Il percorso triennale del Colorado mostra le difficoltà pratiche di attuazione delle leggi statali USA sull’IA nel lavoro.',
      en: 'Colorado’s three-year legislative path illustrates the practical friction of implementing U.S. state-level workplace AI laws.',
    },
    sourceLabel: { it: 'Colorado General Assembly — SB26-189', en: 'Colorado General Assembly — SB26-189' },
    sourceUrl: 'https://leg.colorado.gov/bills/sb26-189',
  },
] satisfies TimelineEvent[]).sort((a, b) => a.date.localeCompare(b.date));
