import type { TimelineEvent } from "./trasparenza";

/**
 * Initial, source-backed records for the work and automation timeline.
 * Monthly BLS observations use the first day of each month to fit the shared
 * date model; that day is an encoding convention, not a reported event date.
 */
export const workAutomationEvents: TimelineEvent[] = [
  {
    id: "work-1990-2025-us-manufacturing-employment",
    date: "1990-01-01",
    duration: { endDate: "2025-12-01" },
    type: "milestone",
    lens: "sectors",
    title: {
      it: "Occupazione manifatturiera negli Stati Uniti (serie mensile)",
      en: "U.S. manufacturing employment (monthly series)",
    },
    summary: {
      it: "La serie mensile BLS CES3000000001 registra 17,797 mila addetti a gennaio 1990 e 12,580 mila a dicembre 2025. Le date del pin codificano il mese, non un giorno specifico. La serie documenta l’andamento dell’occupazione manifatturiera, ma non ne attribuisce le variazioni all’automazione.",
      en: "BLS monthly series CES3000000001 records 17.797 million employees in January 1990 and 12.580 million in December 2025. The pin dates encode the month, not a specific day. The series documents manufacturing employment over time but does not attribute changes to automation.",
    },
    sourceLabel: { it: "U.S. Bureau of Labor Statistics", en: "U.S. Bureau of Labor Statistics" },
    sourceUrl: "https://api.bls.gov/publicAPI/v2/timeseries/data/CES3000000001?startyear=1990&endyear=2025",
  },
  {
    id: "work-2010-2025-us-truck-transportation-employment",
    date: "2010-01-01",
    duration: { endDate: "2025-12-01" },
    type: "milestone",
    lens: "sectors",
    title: {
      it: "Occupazione nel trasporto su strada negli Stati Uniti (serie mensile)",
      en: "U.S. truck transportation employment (monthly series)",
    },
    summary: {
      it: "La serie mensile BLS CES4348400001 registra 1,238.2 mila addetti a gennaio 2010 e 1,467.2 mila a dicembre 2025. Le date del pin codificano il mese, non un giorno specifico. La serie descrive l’occupazione nel trasporto su strada, senza attribuire il trend all’automazione.",
      en: "BLS monthly series CES4348400001 records 1.2382 million employees in January 2010 and 1.4672 million in December 2025. The pin dates encode the month, not a specific day. The series describes truck transportation employment without attributing the trend to automation.",
    },
    sourceLabel: { it: "U.S. Bureau of Labor Statistics", en: "U.S. Bureau of Labor Statistics" },
    sourceUrl: "https://api.bls.gov/publicAPI/v2/timeseries/data/CES4348400001?startyear=2010&endyear=2025",
  },
  {
    id: "work-1935-07-05-national-labor-relations-act",
    date: "1935-07-05",
    type: "legislative",
    lens: "rules",
    title: {
      it: "National Labor Relations Act (Stati Uniti)",
      en: "National Labor Relations Act (United States)",
    },
    summary: {
      it: "Il National Labor Relations Act, noto anche come Wagner Act, stabilisce diritti federali di organizzazione sindacale, contrattazione collettiva e azione concertata per i lavoratori negli Stati Uniti.",
      en: "The National Labor Relations Act, also known as the Wagner Act, establishes federal rights to organize, bargain collectively and engage in concerted activity for workers in the United States.",
    },
    sourceLabel: { it: "U.S. Government Publishing Office", en: "U.S. Government Publishing Office" },
    sourceUrl: "https://www.govinfo.gov/content/pkg/STATUTE-49/pdf/STATUTE-49-Pg449.pdf",
  },
  {
    id: "work-1970-12-29-occupational-safety-health-act",
    date: "1970-12-29",
    type: "legislative",
    lens: "rules",
    title: {
      it: "Occupational Safety and Health Act (Stati Uniti)",
      en: "Occupational Safety and Health Act (United States)",
    },
    summary: {
      it: "Il presidente Richard Nixon firma l’Occupational Safety and Health Act, che attribuisce al governo federale degli Stati Uniti il potere di fissare e far rispettare standard di sicurezza e salute per la maggior parte dei lavoratori.",
      en: "President Richard Nixon signs the Occupational Safety and Health Act, giving the U.S. federal government authority to set and enforce safety and health standards for most workers.",
    },
    sourceLabel: { it: "U.S. Department of Labor", en: "U.S. Department of Labor" },
    sourceUrl: "https://www.dol.gov/general/aboutdol/history/osha",
  },
  {
    id: "work-1981-08-12-ibm-pc-launch",
    date: "1981-08-12",
    type: "milestone",
    lens: "technologies",
    title: { it: "IBM presenta il Personal Computer", en: "IBM unveils the Personal Computer" },
    summary: {
      it: "IBM presenta il proprio Personal Computer a New York. Al lancio il sistema include programmi per fogli di calcolo e videoscrittura; il record documenta la presentazione del prodotto, non la sua successiva diffusione nei luoghi di lavoro.",
      en: "IBM unveils its Personal Computer in New York. At launch the system includes spreadsheet and word-processing programs; this record documents the product announcement, not its later adoption in workplaces.",
    },
    sourceLabel: { it: "IBM Archives", en: "IBM Archives" },
    sourceUrl: "https://www.ibm.com/history/personal-computer",
  },
  {
    id: "work-2022-11-30-chatgpt-research-preview",
    date: "2022-11-30",
    type: "milestone",
    lens: "technologies",
    title: { it: "ChatGPT viene presentato come research preview", en: "ChatGPT launches as a research preview" },
    summary: {
      it: "OpenAI rende disponibile ChatGPT come anteprima di ricerca. Il pin registra il lancio pubblico del prodotto, non una fase di adozione o una prova di effetti sull’occupazione.",
      en: "OpenAI makes ChatGPT available as a research preview. This pin records the public product launch, not an adoption phase or evidence of employment effects.",
    },
    sourceLabel: { it: "OpenAI", en: "OpenAI" },
    sourceUrl: "https://openai.com/index/chatgpt/",
  },
  {
    id: "work-2012-03-19-amazon-kiva-acquisition",
    date: "2012-03-19",
    type: "statement",
    lens: "companies",
    title: {
      it: "Amazon annuncia l’acquisizione di Kiva Systems",
      en: "Amazon announces its acquisition of Kiva Systems",
    },
    summary: {
      it: "Amazon annuncia un accordo per acquisire Kiva Systems per circa 775 milioni di dollari in contanti. La tecnologia di movimentazione dei materiali di Kiva porta i prodotti agli addetti per il prelievo, l’imballaggio e lo stoccaggio.",
      en: "Amazon announces an agreement to acquire Kiva Systems for approximately $775 million in cash. Kiva's material-handling technology brings products to employees for picking, packing and stowing.",
    },
    sourceLabel: { it: "Amazon News", en: "Amazon News" },
    sourceUrl: "https://press.aboutamazon.com/2012/3/amazon-com-to-acquire-kiva-systems-inc",
  },
  {
    id: "work-2012-03-19-amazon-automation-statement",
    date: "2012-03-19",
    type: "statement",
    lens: "discourse",
    sentiment: "optimism",
    title: {
      it: "Amazon descrive l’automazione nei centri di distribuzione",
      en: "Amazon describes automation in its fulfillment centers",
    },
    summary: {
      it: "Dave Clark, allora vicepresidente Amazon per il fulfillment globale, collega la tecnologia Kiva al miglioramento della produttività. Il tag di sentiment è una lettura editoriale della dichiarazione.",
      en: "Dave Clark, then Amazon's vice president for global customer fulfillment, links Kiva's technology to improving productivity. The sentiment tag is an editorial reading of the statement.",
    },
    quote: {
      it: "Amazon has long used automation in its fulfillment centers, and Kiva’s technology is another way to improve productivity by bringing the products directly to employees to pick, pack and stow.",
      en: "Amazon has long used automation in its fulfillment centers, and Kiva’s technology is another way to improve productivity by bringing the products directly to employees to pick, pack and stow.",
    },
    sourceLabel: { it: "Amazon News", en: "Amazon News" },
    sourceUrl: "https://press.aboutamazon.com/2012/3/amazon-com-to-acquire-kiva-systems-inc",
  },
];

/**
 * Unpublished technology map. Dates are year-level editorial placeholders,
 * not verified launch dates; replace the placeholder source and review each
 * record before making it visible.
 */
export const workAutomationTechnologyDrafts: TimelineEvent[] = [
  {
    id: "work-draft-1952-numerical-control",
    date: "1952-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "Controllo numerico delle macchine utensili", en: "Numerical control of machine tools" },
    summary: {
      it: "Bozza di mappatura: il controllo numerico collega istruzioni codificate al movimento delle macchine utensili. Anno indicativo (1952), da verificare con una fonte e una data più precise prima della pubblicazione.",
      en: "Mapping draft: numerical control links encoded instructions to machine-tool movement. Indicative year (1952), to be verified against a source and a more precise date before publication.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
  {
    id: "work-draft-1959-business-mainframe",
    date: "1959-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "Elaboratori mainframe per l’elaborazione aziendale", en: "Mainframes for business data processing" },
    summary: {
      it: "Bozza di mappatura: l’adozione degli elaboratori mainframe porta l’elaborazione elettronica dei dati nelle organizzazioni. Anno indicativo (1959), da verificare; il record non descrive una diffusione uniforme.",
      en: "Mapping draft: mainframe adoption brings electronic data processing into organisations. Indicative year (1959), to be verified; this record does not imply uniform adoption.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
  {
    id: "work-draft-1961-industrial-robot",
    date: "1961-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "Primo robot industriale installato in una linea produttiva", en: "First industrial robot installed on a production line" },
    summary: {
      it: "Bozza di mappatura: l’installazione di robot programmabili in una linea produttiva segna una tappa della robotica industriale. Anno indicativo (1961), da verificare con fonte primaria e data esatta.",
      en: "Mapping draft: installing programmable robots on a production line marks a milestone in industrial robotics. Indicative year (1961), to be verified with a primary source and exact date.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
  {
    id: "work-draft-1967-automated-teller-machine",
    date: "1967-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "Primo sportello automatico (ATM)", en: "First automated teller machine (ATM)" },
    summary: {
      it: "Bozza di mappatura: l’ATM automatizza alcune operazioni bancarie self-service fuori dallo sportello. Anno indicativo (1967), da verificare; non implica la sostituzione del lavoro bancario nel suo complesso.",
      en: "Mapping draft: the ATM automates some self-service banking transactions outside the teller counter. Indicative year (1967), to be verified; it does not imply the replacement of banking work as a whole.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
  {
    id: "work-draft-1969-programmable-logic-controller",
    date: "1969-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "Controllore logico programmabile (PLC)", en: "Programmable logic controller (PLC)" },
    summary: {
      it: "Bozza di mappatura: i controllori logici programmabili rendono riconfigurabile il controllo automatico delle sequenze industriali. Anno indicativo (1969), da verificare con una fonte primaria.",
      en: "Mapping draft: programmable logic controllers make industrial sequence control reconfigurable. Indicative year (1969), to be verified with a primary source.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
  {
    id: "work-draft-1971-network-email",
    date: "1971-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "Posta elettronica su rete informatica", en: "Email over a computer network" },
    summary: {
      it: "Bozza di mappatura: la posta elettronica in rete introduce una nuova forma di comunicazione asincrona tra utenti di computer. Anno indicativo (1971), da verificare con fonte e formulazione storica precise.",
      en: "Mapping draft: networked email introduces a new form of asynchronous communication between computer users. Indicative year (1971), to be verified with a precise source and historical wording.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
  {
    id: "work-draft-1974-retail-barcode-scanning",
    date: "1974-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "Lettura ottica dei codici a barre alle casse", en: "Optical barcode scanning at checkout" },
    summary: {
      it: "Bozza di mappatura: la scansione ottica dei codici a barre automatizza l’identificazione dei prodotti e la registrazione delle vendite al dettaglio. Anno indicativo (1974), da verificare con fonte primaria e ambito geografico.",
      en: "Mapping draft: optical barcode scanning automates product identification and retail sales recording. Indicative year (1974), to be verified with a primary source and geographic scope.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
  {
    id: "work-draft-1979-electronic-spreadsheet",
    date: "1979-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "Fogli di calcolo elettronici su personal computer", en: "Electronic spreadsheets on personal computers" },
    summary: {
      it: "Bozza di mappatura: i fogli di calcolo per personal computer automatizzano calcoli e aggiornamenti di modelli finanziari e amministrativi. Anno indicativo (1979), da verificare e distinguere dalla successiva adozione negli uffici.",
      en: "Mapping draft: personal-computer spreadsheets automate calculations and updates to financial and administrative models. Indicative year (1979), to be verified and distinguished from later office adoption.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
  {
    id: "work-draft-1991-world-wide-web",
    date: "1991-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "World Wide Web accessibile al di fuori del CERN", en: "The World Wide Web opens beyond CERN" },
    summary: {
      it: "Bozza di mappatura: la disponibilità pubblica del World Wide Web amplia l’accesso a documenti e servizi in rete. Anno indicativo (1991), da verificare; il record non equivale a una data di adozione nei luoghi di lavoro.",
      en: "Mapping draft: public availability of the World Wide Web broadens access to networked documents and services. Indicative year (1991), to be verified; this is not a workplace-adoption date.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
  {
    id: "work-draft-2006-cloud-computing",
    date: "2006-01-01",
    type: "milestone",
    lens: "technologies",
    title: { it: "Infrastruttura di calcolo in cloud on demand", en: "On-demand cloud computing infrastructure" },
    summary: {
      it: "Bozza di mappatura: l’accesso on demand a capacità di calcolo via rete riduce la necessità per le organizzazioni di gestire direttamente tutta l’infrastruttura. Anno indicativo (2006), da verificare e circoscrivere al servizio scelto.",
      en: "Mapping draft: on-demand access to computing capacity over a network reduces the need for organisations to manage all infrastructure directly. Indicative year (2006), to be verified and tied to a specific service.",
    },
    sourceLabel: { it: "Fonte da aggiungere (bozza)", en: "Source to add (draft)" },
    sourceUrl: "https://example.org/",
  },
];
