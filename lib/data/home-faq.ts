export type FaqItem = {
  id: string;
  question: { it: string; en: string };
  answer: { it: string; en: string };
};

export const homeFaqs: FaqItem[] = [
  {
    id: 'what',
    question: {
      it: 'Cos’è Segno?',
      en: 'What is Segno?',
    },
    answer: {
      it: 'Segno sta costruendo un’infrastruttura aperta per rappresentare e comprendere sistemi complessi nel tempo. Oggi lo fa con timeline dedicate a IA, cybersicurezza e data center: ogni dominio ha lenti proprie e ogni voce rimanda a una fonte verificabile.',
      en: 'Segno is building an open infrastructure for representing and understanding complex systems over time. Today it does this through dedicated timelines for AI, cybersecurity and data centres: each domain has its own lenses, and every entry points to a verifiable source.'
    },
  },
  {
    id: 'themes',
    question: {
      it: 'Cosa sono le “lenti” nella timeline?',
      en: 'What are timeline “lenses”?',
    },
    answer: {
      it: 'Sono assi espliciti che organizzano fatti dello stesso sistema secondo dimensioni diverse. Nell’IA, per esempio, distinguono modelli, capacità, ricerca, mercato, cultura e politica. Aiutano a confrontare cambiamenti e punti di vista; da sole non stabiliscono rapporti di causa.',
      en: 'They are explicit axes that organise facts about the same system across different dimensions. In AI, for example, they distinguish models, capabilities, research, business, culture and policy. They help compare changes and perspectives; they do not establish causal relationships on their own.'
    },
  },
  {
    id: 'sentiment',
    question: {
      it: 'Il “sentiment” è un punteggio oggettivo?',
      en: 'Is “sentiment” an objective score?',
    },
    answer: {
      it: 'No. Dove presente, come nella timeline IA, è una lettura editoriale delle citazioni verificate, non un punteggio scientifico né una caratteristica comune a tutte le timeline. Confronta soltanto il tono registrato nel testo citato.',
      en: 'No. Where present, as in the AI timeline, it is an editorial reading of verified quotes, not a scientific score or a feature shared by every timeline. It only compares the tone recorded in the cited text.'
    },
  },
  {
    id: 'causation',
    question: {
      it: 'Dimostrate che c’è un legame di causa tra gli eventi?',
      en: 'Do you prove a causal link between the events?',
    },
    answer: {
      it: 'No. Le timeline mettono in relazione temporale fatti verificabili; lenti e fonti aiutano a confrontarli e a formulare domande. La vicinanza o la successione tra eventi non dimostra un nesso causale e non sostituisce l’analisi tecnica o giuridica.',
      en: 'No. Timelines place verifiable facts in temporal relation; lenses and sources help compare them and raise questions. Proximity or sequence between events does not prove causation and does not replace technical or legal analysis.'
    },
  },
  {
    id: 'sources',
    question: {
      it: 'Da dove vengono le informazioni?',
      en: 'Where does the information come from?',
    },
    answer: {
      it: 'Ogni punto rimanda alla fonte usata per documentarlo. Privilegiamo fonti istituzionali, registri pubblici, documenti ottenuti con accesso agli atti e giornalismo citabile. Per le dichiarazioni riportiamo una citazione verificabile.',
      en: 'Every entry links to the source used to document it. We prioritise institutional sources, public registers, freedom-of-information documents and citable journalism. For statements, we include a verifiable quote.',
    },
  },
  {
    id: 'funding',
    question: {
      it: 'Come vi finanziate?',
      en: 'How are you funded?',
    },
    answer: {
      it: 'Donazioni, grant di fondazioni per i diritti digitali e, in prospettiva, licenza dei dati a redazioni. Nessuna pubblicità basata sul tracciamento.',
      en: 'Donations, grants from digital-rights foundations and, ahead, data licensing to newsrooms. No tracking-based advertising.',
    },
  },
  {
    id: 'contribute',
    question: {
      it: 'Come posso contribuire?',
      en: 'How can I contribute?',
    },
    answer: {
      it: 'Condividi le timeline e le fonti. Usa la pagina Segnala per errori o pezzi mancanti. Sostieni Relatronica. Se gestisci dati, documenti o una redazione su un nuovo dominio, scrivici: i dati devono circolare.',
      en: 'Share timelines and sources. Use the Report page for errors or missing pieces. Support Relatronica. If you manage data or documents or run a newsroom covering a new domain, write to us: the data should circulate.'
    },
  },
];
