import type { TimelineEvent } from '@/lib/data/trasparenza';

/**
 * Traccia "Guerre e tecnologia": sistemi autonomi, AI militare, reti e
 * infrastrutture critiche, industria defense-tech, controlli sulle filiere
 * dual-use e governance internazionale dal 2023 a oggi.
 *
 * Ogni voce è ancorata a una fonte primaria o istituzionale verificata
 * (DoD/WHS, BIS, ONU/OHCHR/OCHA, EUR-Lex/Commissione UE, ministeri e
 * comunicati ufficiali delle aziende coinvolte) in ordine cronologico.
 */
export const warTechEvents: TimelineEvent[] = [
  {
    id: 'war-2023-01-dodd-3000-09',
    date: '2023-01-25',
    type: 'legislative',
    lens: 'regole',
    actorId: 'dod',
    title: {
      it: 'Il Pentagono aggiorna la Direttiva 3000.09 sulle armi autonome',
      en: 'Pentagon updates DoD Directive 3000.09 on autonomous weapons',
    },
    summary: {
      it: 'Il Dipartimento della Difesa USA aggiorna dopo oltre dieci anni la Direttiva 3000.09 ("Autonomy in Weapon Systems"), integrando i principi etici sull’IA e fissando verifiche di vertice prima dello sviluppo e dell’impiego di sistemi autonomi e semi-autonomi.',
      en: 'The U.S. Department of Defense updates Directive 3000.09 ("Autonomy in Weapon Systems") for the first time in over a decade, integrating DoD AI ethical principles and senior-level review gates for autonomous and semi-autonomous systems.',
    },
    detail: {
      it: 'La direttiva non vieta i sistemi autonomi, ma richiede che siano progettati per consentire ai comandanti di esercitare livelli appropriati di giudizio umano sull’uso della forza.',
      en: 'The directive does not ban autonomous systems, but requires them to be designed so commanders and operators can exercise appropriate levels of human judgment over the use of force.',
    },
    sourceLabel: {
      it: 'US DoD — Directive 3000.09',
      en: 'US DoD — Directive 3000.09',
    },
    sourceUrl: 'https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodd/300009p.pdf',
  },
  {
    id: 'war-2023-04-brave1-ukraine',
    date: '2023-04-26',
    type: 'milestone',
    lens: 'sistemi',
    actorId: 'brave1',
    title: {
      it: 'L’Ucraina lancia Brave1 per coordinare droni, EW e AI tattica',
      en: 'Ukraine launches Brave1 cluster for drones, EW and tactical AI',
    },
    summary: {
      it: 'Il governo ucraino avvia Brave1, piattaforma statale unica per finanziare, testare e portare rapidamente al fronte tecnologie sviluppate da startup civili: droni a basso costo, guerra elettronica, robotica terrestre e software AI.',
      en: 'The Ukrainian government launches Brave1, a unified state platform to fund, test and accelerate battlefield adoption of civilian-built defence tech: low-cost drones, electronic warfare, ground robotics and AI software.',
    },
    detail: {
      it: 'Il modello accorcia il ciclo tra prototipo commerciale e impiego operativo, trasformando piccoli team ingegneristici in fornitori diretti delle unità militari.',
      en: 'The model compresses the cycle from commercial prototype to operational deployment, turning small engineering teams into direct suppliers for military units.',
    },
    sourceLabel: {
      it: 'Brave1 — Piattaforma ufficiale',
      en: 'Brave1 — Official portal',
    },
    sourceUrl: 'https://brave1.gov.ua/en',
  },
  {
    id: 'war-2023-05-chpl-dual-use',
    date: '2023-05-30',
    type: 'sanction',
    lens: 'filiere',
    actorId: 'bis',
    title: {
      it: 'USA, UE, UK e Giappone pubblicano la lista condivisa sui componenti dual-use',
      en: 'US, EU, UK and Japan publish Common High Priority List for dual-use parts',
    },
    summary: {
      it: 'Il Bureau of Industry and Security (BIS) e i partner della coalizione internazionale pubblicano la prima Common High Priority List, identificando i codici doganali dei semiconduttori e moduli radio ritrovati nei sistemi d’arma russi in Ucraina.',
      en: 'The U.S. Bureau of Industry and Security (BIS) and international coalition partners publish the first Common High Priority List, targeting customs codes for semiconductors and RF modules recovered from Russian weapons in Ukraine.',
    },
    detail: {
      it: 'La lista viene poi ampliata nel 2023 e nel febbraio 2024 fino a 50 codici HS, includendo macchine utensili CNC e linee guida G7 contro la triangolazione commerciale.',
      en: 'The list is later expanded through 2023 and February 2024 to 50 HS codes, adding CNC machine tools and G7 industry guidance against third-country transshipment.',
    },
    sourceLabel: {
      it: 'US BIS — Common High Priority Items',
      en: 'US BIS — Common High Priority Items',
    },
    sourceUrl:
      'https://www.bis.doc.gov/index.php/all-articles/13-policy-guidance/country-guidance/2172-russia-export-controls-list-of-common-high-priority-items',
  },
  {
    id: 'war-2023-06-pentagon-starlink',
    date: '2023-06-08',
    type: 'spending',
    lens: 'infrastrutture',
    actorId: 'spacex',
    title: {
      it: 'Il Pentagono conferma il contratto con SpaceX per Starlink in Ucraina',
      en: 'Pentagon confirms contract with SpaceX for Starlink service in Ukraine',
    },
    summary: {
      it: 'Nel briefing ufficiale dell’8 giugno, il portavoce del Pentagono conferma l’accordo (annunciato il 1° giugno) per garantire i terminali e la connettività satellitare Starlink alle forze armate ucraine, istituzionalizzando un’infrastruttura privata in zona di guerra.',
      en: 'In an official June 8 briefing, the Pentagon press secretary confirms the contract (disclosed on June 1) securing Starlink terminals and satellite connectivity for Ukrainian forces, formalising a private network inside active warfare.',
    },
    detail: {
      it: 'Il Dipartimento della Difesa evita di pubblicare i dettagli economici e contrattuali per motivi di sicurezza operativa.',
      en: 'The Department of Defense declines to release contract values or specific terms, citing operational security.',
    },
    sourceLabel: {
      it: 'US DoD — Press Briefing Transcript (8 giugno 2023)',
      en: 'US DoD — Press Briefing Transcript (8 June 2023)',
    },
    sourceUrl:
      'https://www.defense.gov/News/Transcripts/Transcript/Article/3422706/pentagon-press-secretary-air-force-brig-gen-pat-ryder-holds-a-press-briefing/',
  },
  {
    id: 'war-2023-08-dod-replicator',
    date: '2023-08-28',
    type: 'milestone',
    lens: 'sistemi',
    actorId: 'dod',
    title: {
      it: 'Il DoD presenta Replicator: migliaia di sistemi autonomi a basso costo',
      en: 'DoD unveils Replicator: thousands of attritable autonomous systems',
    },
    summary: {
      it: 'La vicesegretaria alla Difesa Kathleen Hicks lancia l’iniziativa Replicator per schierare entro 18–24 mesi migliaia di sistemi autonomi "attritable" (a basso costo e sacrificabili) in più domini, rispondendo al vantaggio numerico della Cina.',
      en: 'Deputy Defense Secretary Kathleen Hicks unveils the Replicator initiative to field multiple thousands of attritable, low-cost autonomous systems across domains within 18–24 months to counter China’s mass advantage.',
    },
    detail: {
      it: 'Il programma punta su software commerciale e produzione rapida attraverso la Defense Innovation Unit (DIU), invece che su grandi piattaforme tradizionali pluriennali.',
      en: 'The effort relies on commercial innovation and rapid procurement through the Defense Innovation Unit (DIU) rather than traditional multi-year platform programmes.',
    },
    sourceLabel: {
      it: 'US DoD — Discorso di Kathleen Hicks',
      en: 'US DoD — Kathleen Hicks Keynote',
    },
    sourceUrl:
      'https://www.defense.gov/News/Speeches/Speech/Article/3507616/deputy-secretary-of-defense-kathleen-hicks-keynote-address-the-urgency-to-inno/',
  },
  {
    id: 'war-2023-10-ocha-gaza-blackout',
    date: '2023-10-27',
    type: 'milestone',
    lens: 'infrastrutture',
    actorId: 'un',
    title: {
      it: 'OCHA documenta il collasso delle telecomunicazioni a Gaza',
      en: 'UN OCHA documents telecommunications collapse in Gaza',
    },
    summary: {
      it: 'Nel Flash Update #21, l’ufficio umanitario ONU (OCHA) registra l’interruzione pressoché totale delle reti fisse, mobili e internet nella Striscia di Gaza dopo i danni alle infrastrutture e l’esaurimento del carburante per i generatori.',
      en: 'In Flash Update #21, UN OCHA records a near-total collapse of fixed-line, mobile and internet connectivity across the Gaza Strip following infrastructure damage and fuel depletion for generators.',
    },
    detail: {
      it: 'Il blackout isola ospedali, squadre di soccorso e agenzie umanitarie, rendendo impossibile coordinare le ambulanze e verificare gli eventi in tempo reale.',
      en: 'The communications blackout isolates hospitals, rescue teams and humanitarian agencies, halting ambulance coordination and real-time reporting.',
    },
    sourceLabel: {
      it: 'UN OCHA — Flash Update #21',
      en: 'UN OCHA — Flash Update #21',
    },
    sourceUrl: 'https://www.ochaopt.org/content/hostilities-gaza-strip-and-israel-flash-update-21',
  },
  {
    id: 'war-2023-12-unga-res-78-241',
    date: '2023-12-22',
    type: 'legislative',
    lens: 'regole',
    actorId: 'un',
    title: {
      it: 'Prima risoluzione dell’Assemblea Generale ONU sulle armi autonome letali',
      en: 'First UN General Assembly resolution on lethal autonomous weapons',
    },
    summary: {
      it: 'L’Assemblea Generale ONU adotta la risoluzione 78/241 (152 voti a favore, 4 contrari, 11 astenuti), riconoscendo le sfide umanitarie, legali ed etiche poste dall’IA e dall’autonomia nei sistemi d’arma e ribadendo l’applicabilità del diritto internazionale umanitario.',
      en: 'The UN General Assembly adopts resolution 78/241 (152 in favour, 4 against, 11 abstentions), underscoring the humanitarian, legal and ethical challenges of AI and autonomy in weapon systems and reaffirming international humanitarian law.',
    },
    detail: {
      it: 'La risoluzione incarica il Segretario Generale di raccogliere le posizioni ufficiali degli Stati membri sulle armi autonome letali (LAWS).',
      en: 'The resolution tasks the UN Secretary-General with soliciting member states’ formal views on addressing lethal autonomous weapons systems (LAWS).',
    },
    sourceLabel: {
      it: 'ONU — Risoluzione A/RES/78/241',
      en: 'UN — Resolution A/RES/78/241',
    },
    sourceUrl: 'https://digitallibrary.un.org/record/4033027',
  },
  {
    id: 'war-2024-04-un-gaza-ai-targeting',
    date: '2024-04-05',
    type: 'statement',
    lens: 'impiego',
    actorId: 'un',
    title: {
      it: 'Guterres interviene sui rapporti sull’uso dell’IA per i bersagli a Gaza',
      en: 'UN Secretary-General warns on reported AI targeting in Gaza',
    },
    summary: {
      it: 'Dopo le inchieste giornalistiche sui sistemi algoritmici di identificazione dei bersagli (come Lavender), il Segretario Generale ONU António Guterres dichiara che nessuna decisione di vita o di morte che colpisce intere famiglie dovrebbe essere delegata al calcolo freddo di un algoritmo.',
      en: 'Following investigative reports on algorithmic target-identification tools (such as Lavender), UN Secretary-General António Guterres states that no part of life-and-death decisions affecting entire families should be delegated to the cold calculation of algorithms.',
    },
    detail: {
      it: 'Guterres segnala il rischio che la guerra automatizzata su scala industriale diluisca la responsabilità umana e aumenti le vittime civili nelle aree urbane dense.',
      en: 'Guterres warns that industrial-scale automated targeting blurs human accountability and elevates civilian harm in densely populated urban areas.',
    },
    sourceLabel: {
      it: 'ONU — Dichiarazione del Segretario Generale (5 aprile 2024)',
      en: 'UN — Secretary-General Press Remarks (5 April 2024)',
    },
    sourceUrl: 'https://www.un.org/press/en/2024/sgsm22184.doc.htm',
  },
  {
    id: 'war-2024-05-palantir-maven-480m',
    date: '2024-05-29',
    type: 'spending',
    lens: 'sistemi',
    actorId: 'palantir',
    title: {
      it: 'Contratto da 480 milioni $ a Palantir per il Maven Smart System',
      en: 'Palantir awarded $480M Pentagon contract for Maven Smart System',
    },
    summary: {
      it: 'Il Dipartimento della Difesa USA assegna a Palantir un contratto fino a 480 milioni di dollari per estendere il Maven Smart System (MSS) a più comandi combattenti, integrando dati ISR, visione artificiale e supporto alle decisioni operative.',
      en: 'The U.S. Department of Defense awards Palantir a contract worth up to $480 million to scale the Maven Smart System (MSS) across combatant commands, fusing ISR feeds, computer vision and operational decision-support workflows.',
    },
    detail: {
      it: 'Gestito tramite il Chief Digital and Artificial Intelligence Office (CDAO), l’accordo trasforma un prototipo nato per l’analisi video in piattaforma aziendale di comando e controllo.',
      en: 'Managed through the DoD Chief Digital and Artificial Intelligence Office (CDAO), the five-year award transitions the prototype into an enterprise-wide C2 capability.',
    },
    sourceLabel: {
      it: 'US DoD — Contracts (29 maggio 2024)',
      en: 'US DoD — Contracts (29 May 2024)',
    },
    sourceUrl: 'https://www.defense.gov/News/Contracts/Contract/Article/3788734/',
  },
  {
    id: 'war-2024-09-reaim-seoul-blueprint',
    date: '2024-09-10',
    type: 'meeting',
    lens: 'regole',
    actorId: 'reaim',
    title: {
      it: 'Summit REAIM 2024 a Seul: adottato il Blueprint for Action',
      en: 'REAIM 2024 Summit in Seoul adopts the Blueprint for Action',
    },
    summary: {
      it: 'Al termine del secondo vertice globale sull’IA responsabile in ambito militare (REAIM 2024, 9–10 settembre a Seul), oltre 60 Stati approvano il Blueprint for Action su responsabilità umana, valutazione dei rischi e governance dell’IA militare.',
      en: 'At the close of the second Summit on Responsible Artificial Intelligence in the Military Domain (REAIM 2024, 9–10 September in Seoul), over 60 nations endorse a Blueprint for Action on human accountability, risk assessment and military AI governance.',
    },
    detail: {
      it: 'Il documento non è giuridicamente vincolante e non viene sottoscritto da tutte le principali potenze presenti, tra cui la Cina, confermando la frammentazione normativa.',
      en: 'The framework is non-binding and was not endorsed by all major attendees, including China, highlighting persistent diplomatic divides.',
    },
    sourceLabel: {
      it: 'REAIM 2024 — Portale ufficiale del Summit',
      en: 'REAIM 2024 — Official Summit Portal',
    },
    sourceUrl: 'https://www.reaim2024.kr',
  },
  {
    id: 'war-2024-09-ohchr-lebanon-devices',
    date: '2024-09-18',
    type: 'statement',
    lens: 'impiego',
    actorId: 'un',
    title: {
      it: 'L’Alto Commissario ONU sui dispositivi esplosivi nella filiera in Libano',
      en: 'UN human rights chief addresses booby-trapped devices across Lebanon',
    },
    summary: {
      it: 'Dopo le esplosioni simultanee di cercapersone e apparecchi radio in Libano, l’Alto Commissario ONU per i diritti umani Volker Türk chiede un’indagine indipendente e ricorda che colpire simultaneamente migliaia di dispositivi viola il diritto internazionale umanitario se non distingue tra combattenti e civili.',
      en: 'Following simultaneous explosions of pagers and walkie-talkies across Lebanon, UN High Commissioner Volker Türk calls for an independent investigation, warning that detonating thousands of compromised devices violates international humanitarian law unless combatants and civilians are distinguished.',
    },
    detail: {
      it: 'L’episodio espone la vulnerabilità delle catene di fornitura hardware civili trasformate in vettori d’attacco fisico distribuito.',
      en: 'The incident highlights the vulnerability of commercial hardware supply chains repurposed into distributed physical attack vectors.',
    },
    sourceLabel: {
      it: 'OHCHR — Dichiarazione di Volker Türk (18 settembre 2024)',
      en: 'OHCHR — Statement by Volker Türk (18 September 2024)',
    },
    sourceUrl:
      'https://www.ohchr.org/en/statements/2024/09/comment-un-high-commissioner-human-rights-volker-turk-explosions-across-lebanon',
  },
  {
    id: 'war-2024-11-meta-llama-defense',
    date: '2024-11-04',
    type: 'statement',
    lens: 'aziende',
    actorId: 'meta',
    title: {
      it: 'Meta apre i modelli Llama alle agenzie USA di difesa e sicurezza nazionale',
      en: 'Meta opens Llama models to US defence and national security agencies',
    },
    summary: {
      it: 'Meta annuncia che i modelli open-weight Llama diventano disponibili per agenzie federali USA, alleati (UK, Canada, Australia, Nuova Zelanda) e appaltatori della difesa tra cui Lockheed Martin, Palantir, AWS, Microsoft e Anduril partner.',
      en: 'Meta announces that its open-weight Llama models are now available to U.S. national security agencies, Five Eyes allies and defence contractors including Lockheed Martin, Palantir, AWS and Microsoft.',
    },
    detail: {
      it: 'La mossa introduce un’eccezione esplicita alla policy di utilizzo accettabile che in precedenza vietava applicazioni militari e belliche.',
      en: 'The decision carves out a formal defence and national security exception to Meta’s acceptable-use restrictions on military applications.',
    },
    sourceLabel: {
      it: 'Meta Newsroom — 4 novembre 2024',
      en: 'Meta Newsroom — 4 November 2024',
    },
    sourceUrl:
      'https://about.fb.com/news/2024/11/open-source-ai-can-help-america-lead-in-ai-and-strengthen-global-security/',
  },
  {
    id: 'war-2024-12-anduril-openai-cuas',
    date: '2024-12-04',
    type: 'milestone',
    lens: 'aziende',
    actorId: 'anduril',
    title: {
      it: 'Partnership Anduril–OpenAI per la difesa anti-drone (C-UAS)',
      en: 'Anduril and OpenAI partner on counter-drone air defence (C-UAS)',
    },
    summary: {
      it: 'Anduril Industries e OpenAI annunciano una partnership strategica per integrare modelli di frontiera nella piattaforma Lattice, migliorando rilevamento, valutazione e risposta in tempo reale contro sciami e minacce aeree senza equipaggio.',
      en: 'Anduril Industries and OpenAI announce a strategic partnership to integrate frontier AI models into the Lattice software platform to improve real-time detection, assessment and response against unmanned aerial threats.',
    },
    detail: {
      it: 'Le aziende specificano che la collaborazione riguarda la difesa aerea anti-drone (C-UAS) e la riduzione del carico cognitivo per gli operatori umani.',
      en: 'Both companies state the integration focuses on counter-UAS air defence and reducing cognitive burden on human operators.',
    },
    sourceLabel: {
      it: 'Anduril — Comunicato ufficiale (4 dicembre 2024)',
      en: 'Anduril — Official Press Release (4 December 2024)',
    },
    sourceUrl:
      'https://www.anduril.com/news/anduril-partners-with-openai-to-advance-u-s-artificial-intelligence-leadership-and-protect-u-s-and-allied-forces/',
  },
  {
    id: 'war-2025-02-google-ai-principles',
    date: '2025-02-04',
    type: 'statement',
    lens: 'aziende',
    actorId: 'google',
    title: {
      it: 'Google rimuove il divieto su armi e sorveglianza dai Principi sull’IA',
      en: 'Google removes weapons and surveillance ban from AI Principles',
    },
    summary: {
      it: 'Google aggiorna i propri Principi sull’IA eliminando la sezione del 2018 ("Applications we will not pursue") che escludeva lo sviluppo di IA per armi e sorveglianza, motivando la scelta con la competizione geopolitica e il supporto alla sicurezza nazionale.',
      en: 'Google updates its AI Principles, removing the 2018 "Applications we will not pursue" pledge that barred AI for weapons and surveillance, citing geopolitical competition and democratic national security.',
    },
    detail: {
      it: 'Il divieto era stato introdotto nel 2018 dopo le proteste interne dei dipendenti contro la partecipazione di Google al programma Project Maven.',
      en: 'The original pledge had been adopted in 2018 following employee protests over Google’s involvement in the Pentagon’s Project Maven.',
    },
    sourceLabel: {
      it: 'Google — Responsible AI 2024 Report & Principles Update',
      en: 'Google — Responsible AI 2024 Report & Principles Update',
    },
    sourceUrl:
      'https://blog.google/technology/ai/responsible-ai-2024-report-and-ongoing-work/',
  },
  {
    id: 'war-2025-03-eu-readiness-2030',
    date: '2025-03-19',
    type: 'legislative',
    lens: 'regole',
    actorId: 'eu',
    title: {
      it: 'Commissione UE: Libro bianco per la difesa europea – Readiness 2030',
      en: 'European Commission presents White Paper on Defence – Readiness 2030',
    },
    summary: {
      it: 'La Commissione europea e l’Alta Rappresentante presentano il Libro bianco "Readiness 2030" e il piano ReArm Europe, individuando droni, difesa aerea, spazio, guerra elettronica e AI militare tra le lacune critiche su cui concentrare gli appalti europei.',
      en: 'The European Commission and High Representative unveil the White Paper "Readiness 2030" and ReArm Europe plan, identifying drones, air defence, space, electronic warfare and military AI as priority capability gaps.',
    },
    detail: {
      it: 'Il documento prepara la base politica e industriale per gli strumenti finanziari europei di riarmo congiunto introdotti nei mesi successivi.',
      en: 'The White Paper sets the industrial and policy baseline for joint European defence procurement instruments launched later in 2025.',
    },
    sourceLabel: {
      it: 'Commissione europea — Defence Industry and Space',
      en: 'European Commission — Defence Industry and Space',
    },
    sourceUrl:
      'https://defence-industry-space.ec.europa.eu/eu-defence-industry/introducing-white-paper-european-defence-readiness-2030_en',
  },
  {
    id: 'war-2025-05-eu-safe-regulation',
    date: '2025-05-27',
    type: 'spending',
    lens: 'filiere',
    actorId: 'eu',
    title: {
      it: 'Entra in vigore il regolamento UE SAFE da 150 miliardi di euro',
      en: 'EU SAFE Regulation (150B EUR defence procurement) enters into force',
    },
    summary: {
      it: 'Il Regolamento (UE) 2025/1106 istituisce lo strumento SAFE (Security Action for Europe), mettendo a disposizione fino a 150 miliardi di euro in prestiti a lungo termine agli Stati membri per appalti congiunti su droni, anti-drone, sistemi AI/cyber e difesa aerea.',
      en: 'Council Regulation (EU) 2025/1106 establishes the SAFE (Security Action for Europe) instrument, providing up to €150 billion in long-maturity loans for joint member-state procurement in drones, counter-drone, AI/cyber and air defence.',
    },
    detail: {
      it: 'Il regolamento fissa soglie di contenuto industriale europeo nella filiera, spingendo la collaborazione tra industrie UE e ucraine.',
      en: 'The regulation sets European supply-chain origin rules and enables joint procurement integrating EU and Ukrainian defence manufacturers.',
    },
    sourceLabel: {
      it: 'EUR-Lex — Regolamento (UE) 2025/1106 (SAFE)',
      en: 'EUR-Lex — Regulation (EU) 2025/1106 (SAFE)',
    },
    sourceUrl: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R1106',
  },
  {
    id: 'war-2025-06-ukraine-spiderweb',
    date: '2025-06-01',
    type: 'milestone',
    lens: 'impiego',
    actorId: 'sbu',
    title: {
      it: 'Operazione Spiderweb: droni FPV ucraini colpiscono basi aeree strategiche russe',
      en: 'Operation Spiderweb: Ukrainian FPV drones strike Russian strategic airbases',
    },
    summary: {
      it: 'Il servizio di sicurezza ucraino (SBU) lancia 117 droni FPV contrabbandati in camion civili vicino a cinque basi aeree in territorio russo — fino alla Siberia — danneggiando o distruggendo bombardieri strategici Tu-95MS e Tu-22M3 a migliaia di chilometri dal fronte.',
      en: 'Ukraine’s SBU launches 117 FPV drones concealed inside civilian trucks near five Russian airbases—reaching as far as Siberia—damaging or destroying strategic Tu-95MS and Tu-22M3 bombers thousands of kilometres from the frontline.',
    },
    detail: {
      it: 'Le analisi di Chatham House e del Lieber Institute (West Point) la indicano come una svolta asimmetrica: componenti commerciali a basso costo aggirano le difese radar tradizionali.',
      en: 'Assessments by Chatham House and West Point’s Lieber Institute cite the strike as an asymmetric watershed showing low-cost commercial drone hardware bypassing deep air-defence perimeters.',
    },
    sourceLabel: {
      it: 'Chatham House — Analisi su Operation Spiderweb',
      en: 'Chatham House — Analysis on Operation Spider’s Web',
    },
    sourceUrl:
      'https://www.chathamhouse.org/2025/06/ukraines-operation-spiders-web-game-changer-modern-drone-warfare-nato-should-pay-attention',
  },
  {
    id: 'war-2025-06-anduril-series-g',
    date: '2025-06-05',
    type: 'spending',
    lens: 'aziende',
    actorId: 'anduril',
    title: {
      it: 'Anduril raccoglie 2,5 miliardi $ in Serie G a valutazione di 30,5 miliardi',
      en: 'Anduril raises $2.5B Series G at $30.5B valuation',
    },
    summary: {
      it: 'La startup defense-tech statunitense Anduril Industries chiude un round Serie G da 2,5 miliardi di dollari guidato da Founders Fund (1 miliardo), raddoppiando la valutazione a 30,5 miliardi di dollari per scalare sistemi autonomi e fabbriche Arsenal.',
      en: 'U.S. defense-tech company Anduril Industries closes a $2.5 billion Series G led by Founders Fund ($1B), more than doubling its valuation to $30.5 billion to scale autonomous hardware and Arsenal manufacturing.',
    },
    detail: {
      it: 'È uno dei maggiori round privati di sempre nel settore difesa, segnale dell’afflusso di capitale venture verso l’hardware autonomo.',
      en: 'One of the largest private venture financings in defence history, underscoring venture capital’s shift toward autonomous military hardware.',
    },
    sourceLabel: {
      it: 'TechCrunch — Anduril $2.5B Series G (5 giugno 2025)',
      en: 'TechCrunch — Anduril $2.5B Series G (5 June 2025)',
    },
    sourceUrl:
      'https://techcrunch.com/2025/06/05/anduril-raises-2-5b-at-30-5b-valuation-led-by-founders-fund/',
  },
  {
    id: 'war-2025-06-openai-dod-200m',
    date: '2025-06-16',
    type: 'spending',
    lens: 'aziende',
    actorId: 'openai',
    title: {
      it: 'OpenAI ottiene un contratto prototipo da 200M$ dal Pentagono (CDAO)',
      en: 'OpenAI wins $200M Pentagon prototype contract through CDAO',
    },
    summary: {
      it: 'Il Dipartimento della Difesa USA assegna a OpenAI Public Sector un accordo prototipo annuale da 200 milioni di dollari tramite il CDAO per sviluppare capacità di IA di frontiera in ambiti operativi, cyber e amministrativi, in parallelo al lancio di OpenAI for Government.',
      en: 'The U.S. Department of Defense awards OpenAI Public Sector a one-year $200 million prototype agreement via CDAO to develop frontier AI capabilities across warfighting, cyber defence and enterprise operations alongside OpenAI for Government.',
    },
    detail: {
      it: 'È il primo grande contratto diretto di OpenAI con il Pentagono dopo il cambio di policy sull’uso militare del 2024.',
      en: 'The award marks OpenAI’s first major direct Pentagon contract following its 2024 policy shift on military applications.',
    },
    sourceLabel: {
      it: 'Breaking Defense — OpenAI $200M CDAO Award (16 giugno 2025)',
      en: 'Breaking Defense — OpenAI $200M CDAO Award (16 June 2025)',
    },
    sourceUrl:
      'https://breakingdefense.com/2025/06/openai-for-government-launches-with-200m-win-from-pentagon-cdao/',
  },
  {
    id: 'war-2025-06-helsing-600m',
    date: '2025-06-17',
    type: 'spending',
    lens: 'aziende',
    actorId: 'helsing',
    title: {
      it: 'L’europea Helsing raccoglie 600 milioni € in Serie D per AI e droni',
      en: 'European defence-AI firm Helsing raises €600M Series D',
    },
    summary: {
      it: 'L’azienda europea di AI per la difesa Helsing annuncia un round Serie D da 600 milioni di euro guidato da Prima Materia (Daniel Ek) con Saab, Accel e Lightspeed, raggiungendo una valutazione intorno ai 12 miliardi di euro.',
      en: 'European defence AI company Helsing announces a €600 million Series D led by Prima Materia alongside Saab, Accel and Lightspeed, reaching an estimated €12 billion valuation.',
    },
    detail: {
      it: 'Il capitale sostiene lo sviluppo di software di comando, sensori e droni d’attacco autonomi prodotti in Europa.',
      en: 'The funding backs European-built battlefield AI software, sensor fusion and autonomous strike drones.',
    },
    sourceLabel: {
      it: 'Helsing — Comunicato ufficiale (17 giugno 2025)',
      en: 'Helsing — Official Release (17 June 2025)',
    },
    sourceUrl:
      'https://www.helsing.ai/news/helsing-raises-600m-to-invest-in-european-technological-sovereignty',
  },
  {
    id: 'war-2026-02-reaim-coruna',
    date: '2026-02-05',
    type: 'meeting',
    lens: 'regole',
    actorId: 'reaim',
    title: {
      it: 'Terzo summit REAIM a La Coruña sulla governance dell’IA militare',
      en: 'Third REAIM Summit in A Coruña on military AI governance',
    },
    summary: {
      it: 'Si tiene a La Coruña (4–5 febbraio 2026) il terzo vertice globale REAIM sulla gestione responsabile dell’intelligenza artificiale in ambito militare, proseguendo il percorso avviato da L’Aia (2023) e Seul (2024).',
      en: 'The third global REAIM Summit takes place in A Coruña, Spain (4–5 February 2026), continuing diplomatic work on responsible military AI started in The Hague (2023) and Seoul (2024).',
    },
    detail: {
      it: 'Il vertice mette al centro verifica operativa, responsabilità di comando e prevenzione di escalation accidentali nei sistemi autonomi.',
      en: 'Discussions centre on operational verification, command accountability and preventing unintended escalation in autonomous systems.',
    },
    sourceLabel: {
      it: 'Ministerio de Asuntos Exteriores (Spagna) — REAIM 2026',
      en: 'Spanish Ministry of Foreign Affairs — REAIM 2026',
    },
    sourceUrl: 'https://www.exteriores.gob.es/en/REAIM2026/Pages/default.aspx',
  },
  {
    id: 'war-2026-02-eu-drone-action-plan',
    date: '2026-02-11',
    type: 'legislative',
    lens: 'infrastrutture',
    actorId: 'eu',
    title: {
      it: 'Piano d’azione UE su droni, reti 5G e difesa anti-drone (COM(2026) 81)',
      en: 'EU Action Plan on Drone and Counter-Drone Security (COM(2026) 81)',
    },
    summary: {
      it: 'La Commissione europea adotta il Piano d’azione sulla sicurezza dei droni e anti-drone, collegando protezione delle infrastrutture critiche, rilevamento dello spazio aereo tramite reti 5G (ISAC), sistemi collaborativi basati su AI e sandbox dual-use.',
      en: 'The European Commission adopts the Action Plan on Drone and Counter-Drone Security, linking critical infrastructure protection, 5G-based airspace sensing (ISAC), AI-enabled counter-drone systems and dual-use regulatory sandboxes.',
    },
    detail: {
      it: 'Il piano integra sicurezza civile e prontezza difensiva europea in risposta alle incursioni di droni su aeroporti, reti energetiche e siti industriali.',
      en: 'The framework bridges civil security and European defence readiness following drone intrusions over airports, energy grids and industrial sites.',
    },
    sourceLabel: {
      it: 'Commissione europea — Action Plan on Drone Security',
      en: 'European Commission — Action Plan on Drone Security',
    },
    sourceUrl:
      'https://digital-strategy.ec.europa.eu/en/policies/action-plan-drone-and-counter-drone-security',
  },
  {
    id: 'war-2026-02-anthropic-openai-pentagon',
    date: '2026-02-28',
    type: 'statement',
    lens: 'aziende',
    actorId: 'openai',
    title: {
      it: 'Rottura Anthropic–Pentagono sulle clausole autonome; OpenAI entra sulle reti classificate',
      en: 'Anthropic–Pentagon standoff over autonomous limits; OpenAI signs classified deal',
    },
    summary: {
      it: 'Dopo il rifiuto di Anthropic di rimuovere i vincoli contrattuali contro armi autonome letali e sorveglianza di massa domestica — seguito il 27 febbraio dal divieto federale verso Anthropic — OpenAI pubblica i termini del proprio accordo per portare modelli su reti classificate del Pentagono.',
      en: 'After Anthropic refuses to drop contractual red lines against fully autonomous lethal weapons and domestic mass surveillance—prompting a February 27 federal ban—OpenAI publishes terms of its agreement to deploy models on classified Pentagon networks.',
    },
    detail: {
      it: 'OpenAI sostiene che il contratto mantiene i limiti legali sul controllo umano dell’uso della forza; la vicenda segna la prima frattura aperta tra laboratori AI americani sulle clausole militari.',
      en: 'OpenAI states its agreement preserves legal limits requiring human control over lethal force; the clash marks the sharpest divide yet among frontier AI labs over military terms.',
    },
    sourceLabel: {
      it: 'OpenAI — Our agreement with the Department of War',
      en: 'OpenAI — Our agreement with the Department of War',
    },
    sourceUrl: 'https://openai.com/index/our-agreement-with-the-department-of-war/',
  },
];

