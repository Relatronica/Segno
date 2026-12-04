import { theses, thesisReadings, unifiedTheme } from '@/lib/data/trasparenza';
import { cyberEvents } from '@/lib/data/cyber-history';
import { dcEvents } from '@/lib/data/dc-history';
import {
  workAutomationEvents,
  workAutomationTechnologyEvents,
} from '@/lib/data/work-automation-history';
import { warTechEvents } from '@/lib/data/war-tech-history';
import { aiSpec } from '@/specs/ai';
import { cybersecuritySpec } from '@/specs/cybersecurity';
import { datacenterSpec } from '@/specs/datacenter';
import { workAutomationSpec } from '@/specs/work-automation';
import { warTechSpec } from '@/specs/war-tech';
import { deleteEvent, getStoredEvent, seedEvents, type SeedEvent } from '@/lib/db/events';
import { seedSpec } from '@/lib/db/spec';
import { seedThesisReadings } from '@/lib/db/theses';
import {
  CYBERSECURITY_SLUG,
  DATACENTER_SLUG,
  ensureTenant,
  ensureTimeline,
  TIMELINE_SLUG,
  WAR_TECH_SLUG,
  WORK_AUTOMATION_SLUG,
} from '@/lib/db/timeline';

/**
 * Fase B — porta il contenuto dell'IA sul primo tenant Postgres (§5).
 * Fase C — porta anche lo spec: assi, bande, attori, persone e tesi. E con lo
 * spec nel database si semina una seconda timeline, la cybersicurezza, perché
 * il criterio di uscita è che una timeline nuova non richieda codice nuovo.
 *
 * Idempotente e rilanciabile: workspace, archetipo e timeline sono upsert;
 * assi, attori, persone e tesi sono upsert sulla loro chiave (l'identità resta,
 * la presentazione si aggiorna); eventi e letture entrano solo se mancano,
 * quindi una seconda esecuzione non cancella le correzioni fatte in redazione
 * dopo la migrazione.
 *
 * I file in `specs/` e in `lib/data/` sono la sorgente: da qui in poi il
 * database è l'unica sede di spec e pin, e le correzioni vivono nelle sue
 * colonne.
 *
 * Uso:  npm run seed
 */
async function main() {
  const timelineId = await ensureTenant();
  console.log(`tenant pronto · timeline "${TIMELINE_SLUG}" = ${timelineId}`);

  const spec = await seedSpec(timelineId, aiSpec);
  console.log(`spec · ${spec.axes} assi · ${spec.bands} bande`);

  const curated: SeedEvent[] = unifiedTheme.events.map((event) => ({ event }));
  const events = await seedEvents(curated);
  console.log(`events · ${events} righe`);

  const themeTheses = theses.filter((thesis) => thesis.themeId === TIMELINE_SLUG);
  const themeThesisIds = new Set(themeTheses.map((thesis) => thesis.id));
  const readings = thesisReadings.filter((reading) => themeThesisIds.has(reading.thesisId));

  // Le letture seguono eventi e tesi: la foreign key punta a entrambi.
  await seedThesisReadings(readings);
  console.log(`readings · ${readings.length}`);

  // La seconda timeline: stesso motore, corsie sue. Se il registro non la
  // contiene ancora, è `ensureTimeline` a crearla.
  const cyberId = await ensureTimeline(CYBERSECURITY_SLUG, cybersecuritySpec.track.name);
  console.log(`tenant pronto · timeline "${CYBERSECURITY_SLUG}" = ${cyberId}`);

  const cyberSpecResult = await seedSpec(cyberId, cybersecuritySpec);
  console.log(`cyber spec · ${cyberSpecResult.axes} assi · ${cyberSpecResult.bands} bande`);

  const cyberPins: SeedEvent[] = cyberEvents.map((event) => ({ event }));
  const cyberPinsWritten = await seedEvents(cyberPins, CYBERSECURITY_SLUG);
  console.log(`cyber events · ${cyberPinsWritten} righe`);

  // La terza timeline: i data center in Italia. Stesso motore, corsie sue.
  const dcId = await ensureTimeline(DATACENTER_SLUG, datacenterSpec.track.name);
  console.log(`tenant pronto · timeline "${DATACENTER_SLUG}" = ${dcId}`);

  const dcSpecResult = await seedSpec(dcId, datacenterSpec);
  console.log(`datacenter spec · ${dcSpecResult.axes} assi · ${dcSpecResult.bands} bande`);

  const dcPins: SeedEvent[] = dcEvents.map((event) => ({ event }));
  const dcPinsWritten = await seedEvents(dcPins, DATACENTER_SLUG);
  console.log(`datacenter events · ${dcPinsWritten} righe`);

  // The fourth timeline maps global technology milestones and US-focused
  // work impacts and responses.
  const workId = await ensureTimeline(WORK_AUTOMATION_SLUG, workAutomationSpec.track.name);
  console.log(`tenant pronto · timeline "${WORK_AUTOMATION_SLUG}" = ${workId}`);

  const workSpecResult = await seedSpec(workId, workAutomationSpec);
  console.log(`work automation spec · ${workSpecResult.axes} assi · ${workSpecResult.bands} bande`);

  const retiredDraftIds = [
    'work-draft-1952-numerical-control',
    'work-draft-1959-business-mainframe',
    'work-draft-1961-industrial-robot',
    'work-draft-1967-automated-teller-machine',
    'work-draft-1969-programmable-logic-controller',
    'work-draft-1971-network-email',
    'work-draft-1974-retail-barcode-scanning',
    'work-draft-1979-electronic-spreadsheet',
    'work-draft-1991-world-wide-web',
    'work-draft-2006-cloud-computing',
  ];
  let retiredDrafts = 0;
  for (const id of retiredDraftIds) {
    const stored = await getStoredEvent(id, WORK_AUTOMATION_SLUG);
    if (stored?.hidden && !stored.edited && stored.event.sourceUrl === 'https://example.org/') {
      if (await deleteEvent(id, WORK_AUTOMATION_SLUG)) retiredDrafts += 1;
    }
  }
  console.log(`work automation retired placeholder drafts · ${retiredDrafts} righe`);

  const workPins: SeedEvent[] = workAutomationEvents.map((event) => ({ event }));
  const workPinsWritten = await seedEvents(workPins, WORK_AUTOMATION_SLUG);
  console.log(`work automation events · ${workPinsWritten} righe`);

  const technologyEvents: SeedEvent[] = workAutomationTechnologyEvents.map((event) => ({ event }));
  const technologyEventsWritten = await seedEvents(technologyEvents, WORK_AUTOMATION_SLUG);
  console.log(`work automation technology map · ${technologyEventsWritten} righe`);

  // The fifth timeline: wars and technology.
  const warTechId = await ensureTimeline(WAR_TECH_SLUG, warTechSpec.track.name);
  console.log(`tenant pronto · timeline "${WAR_TECH_SLUG}" = ${warTechId}`);

  const warTechSpecResult = await seedSpec(warTechId, warTechSpec);
  console.log(`war-tech spec · ${warTechSpecResult.axes} assi · ${warTechSpecResult.bands} bande`);

  const warTechPins: SeedEvent[] = warTechEvents.map((event) => ({ event }));
  const warTechPinsWritten = await seedEvents(warTechPins, WAR_TECH_SLUG);
  console.log(`war-tech events · ${warTechPinsWritten} righe`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
