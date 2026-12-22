import type { DashboardData, NewsItem, StarshipFlight } from '../types';

/** Curated Starship integrated-flight-test history (fallback when API unavailable).
 *  Sources: SpaceX flight pages, Launch Library 2, Wikipedia List of Starship launches, Next Spaceflight, Scientific American (as of 2026-12-22).
 */
export const FALLBACK_FLIGHTS: StarshipFlight[] = [
  {
    id: 'ift-1',
    flightNumber: 1,
    name: 'Flight 1 (IFT-1)',
    dateUtc: '2023-04-20T13:33:00Z',
    site: 'Starbase OLP-1',
    outcome: 'failure',
    summary:
      'First integrated flight (B7/S24). Multiple engine outages; loss of control before stage separation. Vehicle destroyed by flight termination.',
    milestones: ['First full-stack launch', 'Cleared the pad'],
    reachedSpace: false,
  },
  {
    id: 'ift-2',
    flightNumber: 2,
    name: 'Flight 2 (IFT-2)',
    dateUtc: '2023-11-18T13:02:00Z',
    site: 'Starbase OLP-1',
    outcome: 'failure',
    summary:
      'Hot-staging demonstrated; all 33 booster engines burned full duration. Booster lost after boostback; ship destroyed after reaching space.',
    milestones: ['Hot-staging', 'Reached space (~150 km)', 'Water deluge system'],
    reachedSpace: true,
  },
  {
    id: 'ift-3',
    flightNumber: 3,
    name: 'Flight 3 (IFT-3)',
    dateUtc: '2024-03-14T13:25:00Z',
    site: 'Starbase OLP-1',
    outcome: 'partial',
    summary:
      'Full-duration second-stage burn and suborbital trajectory. Payload door and propellant-transfer demos. Both stages lost on landing attempts.',
    milestones: ['Payload door demo', 'On-orbit propellant transfer demo', 'SECO'],
    reachedSpace: true,
  },
  {
    id: 'ift-4',
    flightNumber: 4,
    name: 'Flight 4 (IFT-4)',
    dateUtc: '2024-06-06T12:50:00Z',
    site: 'Starbase OLP-1',
    outcome: 'success',
    summary:
      'First controlled soft splashdowns of both stages. Ship survived reentry flap damage; booster soft-landed in the Gulf on a virtual-tower profile.',
    milestones: ['Controlled reentry', 'Booster soft splashdown', 'Ship soft splashdown'],
    reachedSpace: true,
  },
  {
    id: 'flight-5',
    flightNumber: 5,
    name: 'Flight 5',
    dateUtc: '2024-10-13T12:25:00Z',
    site: 'Starbase OLP-1',
    outcome: 'success',
    summary:
      'First Super Heavy tower catch at Mechazilla (B12). Ship soft-landed in the Indian Ocean. No engine failures on the full stack.',
    milestones: ['Tower catch (chopsticks)', 'Ship soft splashdown', 'Engine-out free flight'],
    reachedSpace: true,
  },
  {
    id: 'flight-6',
    flightNumber: 6,
    name: 'Flight 6',
    dateUtc: '2024-11-19T22:00:00Z',
    site: 'Starbase OLP-1',
    outcome: 'success',
    summary:
      'Final Block 1 ship. Booster diverted to Gulf after tower damage on liftoff. Ship completed in-space Raptor relight and daylight soft splashdown.',
    milestones: ['Raptor relight in space', 'Daylight ship splashdown', 'First payload (plush banana)'],
    reachedSpace: true,
  },
  {
    id: 'flight-7',
    flightNumber: 7,
    name: 'Flight 7',
    dateUtc: '2025-01-16T22:37:00Z',
    site: 'Starbase OLP-1',
    outcome: 'failure',
    summary:
      'Block 2 ship debut (S33). Booster catch succeeded. Ship lost ~8.5 min into flight after propellant leak and engine shutdowns during ascent burn.',
    milestones: ['Block 2 ship debut', 'Booster catch', 'Starlink simulators (not deployed)'],
    reachedSpace: true,
  },
  {
    id: 'flight-8',
    flightNumber: 8,
    name: 'Flight 8',
    dateUtc: '2025-03-06T23:31:00Z',
    site: 'Starbase OLP-1',
    outcome: 'failure',
    summary:
      'Ship (S34) lost control during ascent burn after multiple Raptor shutdowns. Booster (B15) successfully caught despite two boostback engine issues.',
    milestones: ['Booster catch', 'Block 2 path refinement'],
    reachedSpace: false,
  },
  {
    id: 'flight-9',
    flightNumber: 9,
    name: 'Flight 9',
    dateUtc: '2025-05-27T23:36:00Z',
    site: 'Starbase OLP-1',
    outcome: 'failure',
    summary:
      'First Super Heavy reflight (B14-2). Booster lost before Gulf splashdown; ship reached SECO but failed payload deploy and broke up on reentry.',
    milestones: ['First booster reflight', 'Ship SECO', 'Aggressive reentry profile'],
    reachedSpace: true,
  },
  {
    id: 'flight-10',
    flightNumber: 10,
    name: 'Flight 10',
    dateUtc: '2025-08-26T23:30:00Z',
    site: 'Starbase OLP-1',
    outcome: 'success',
    summary:
      'First Starlink simulator deployment (8 sats). In-space Raptor relight; ship soft splashdown ~3 m from target despite engine-section heat damage.',
    milestones: ['Starlink simulator deploy', 'Raptor relight', 'Ship soft splashdown'],
    reachedSpace: true,
  },
  {
    id: 'flight-11',
    flightNumber: 11,
    name: 'Flight 11',
    dateUtc: '2025-10-13T23:23:00Z',
    site: 'Starbase OLP-1',
    outcome: 'success',
    summary:
      'Final Block 2 flight and last launch from OLP-1 pre-retrofit. Eight simulators deployed; ship mostly undamaged through reentry with tiles intentionally removed. Soft splashdown on target.',
    milestones: ['Last Block 2 flight', 'Starlink simulators', 'Heat-shield tile removal test'],
    reachedSpace: true,
  },
  {
    id: 'flight-12',
    flightNumber: 12,
    name: 'Flight 12',
    dateUtc: '2026-05-22T22:30:00Z',
    site: 'Starbase OLP-2',
    outcome: 'partial',
    summary:
      'Block 3 debut (B19/S39) and first launch from Pad 2. Ship reached SECO, deployed 20 simulators + 2 Starlink V3 test sats, soft-landed in ocean. Booster boostback failed; high-speed Gulf impact.',
    milestones: [
      'Block 3 / V3 hardware debut',
      'First OLP-2 launch',
      'Starlink V3 test sats',
      'Ship soft splashdown',
    ],
    reachedSpace: true,
  },
  {
    id: 'flight-13',
    flightNumber: 13,
    name: 'Flight 13',
    dateUtc: '2026-07-24T22:51:00Z',
    site: 'Starbase OLP-2',
    outcome: 'success',
    summary:
      'Second V3 flight (B20/S40). First operational Starlink V3 satellite deployment (20 sats). Ship soft-splashdown intact in the Indian Ocean with first clear intact-heatshield views. Booster completed full 33-engine boostback; incomplete landing-burn relight led to a hard Gulf splashdown.',
    milestones: [
      'First Starlink V3 deploy',
      'Ship soft splashdown (intact)',
      'Intact heatshield imagery',
      'V3 full-duration boostback',
    ],
    reachedSpace: true,
  },
  {
    id: 'flight-14',
    flightNumber: 14,
    name: 'Flight 14',
    dateUtc: '2026-09-28T12:48:59Z',
    site: 'Starbase OLP-2',
    outcome: 'success',
    summary:
      'Third Block 3 flight (B21/S41) and the first Starship to reach orbit. Liftoff 12:48:59 UTC. One Raptor Vacuum shut down early, so a planned six-orbit, ~10-hour flight was cut to 3 hours 9 minutes. A single sea-level Raptor circularized into roughly 262 × 275 km. All 26 Starlink V3 satellites (Group 31-1) deployed and were reported operating. Booster soft-splashed in the Gulf on 11 of 13 landing engines. Ship deorbited, survived reentry, and soft-splashed north of Hawaii, then tipped over.',
    milestones: [
      'First sustained orbit',
      '26 operational Starlink V3 deployed',
      'Ship soft splashdown (North Pacific)',
      'Booster soft splashdown (Gulf)',
    ],
    reachedSpace: true,
  },
  {
    id: 'flight-15',
    flightNumber: 15,
    name: 'Flight 15',
    dateUtc: '2026-11-13T22:47:36Z',
    site: 'Starbase OLP-2',
    outcome: 'partial',
    summary:
      'Fourth Block 3 flight (B22/S42) and the second Starship to reach orbit. Liftoff 22:47:36 UTC on Nov 13 from Pad 2. After a nominal ascent, a single Raptor completed the orbital insertion burn. All 26 Starlink V3 satellites (Group 31-2) deployed, and SpaceX reported contact with every satellite. After more than 20 hours on orbit, the ship deorbited and 22.5 hours after liftoff was caught by the Pad 2 tower arms — the first Starship upper-stage catch. The booster relit 32 of 33 engines for boostback; the burn ended early due to low fuel mass (root cause under investigation). Guidance aborted the catch and diverted the booster offshore; after a landing burn over the Gulf, the flight termination system was triggered.',
    milestones: [
      'First ship tower catch',
      '26 operational Starlink V3 deployed',
      'Second sustained orbit',
      'Booster catch aborted (FTS over Gulf)',
    ],
    reachedSpace: true,
  },
  {
    id: 'flight-16',
    flightNumber: 16,
    name: 'Flight 16',
    dateUtc: '2026-12-21T21:13:57Z',
    site: 'Starbase OLP-2',
    outcome: 'success',
    summary:
      'Fifth Block 3 flight (B23/S43) and the third Starship to reach orbit. Liftoff 21:13:57 UTC on Dec 21 from Pad 2, a day after a Dec 20 attempt was scrubbed. Booster 23 returned to the launch site and was caught by the Pad 2 tower about 6.5 minutes after liftoff, the first V3 booster catch, even though one of its three central engines did not light for the landing burn. Ship 43 reached orbit and deployed all 24 Starlink V3 satellites (Group 31-3), three carrying heat-shield cameras. After more than 14 orbits, about 22.5 hours after liftoff, the ship was caught by the Pad 2 tower arms at about 19:45 UTC on Dec 22 — the first flight to recover both the booster and the ship.',
    milestones: [
      'First catch of both booster and ship',
      'First V3 booster tower catch',
      '24 Starlink V3 deployed',
      'Third sustained orbit',
    ],
    reachedSpace: true,
  },
];

export const FALLBACK_NEWS: NewsItem[] = [
  {
    id: 'n11',
    title:
      'Flight 16: Booster 23 and Ship 43 both caught at the Pad 2 tower — first recovery of both Starship stages from one flight; 24 Starlink V3 deployed',
    date: '2026-12-22',
    source: 'SpaceX',
    url: 'https://www.spacex.com/launches/starship-flight-16',
    tag: 'flight',
  },
  {
    id: 'n10',
    title:
      'Flight 15 reaches orbit, deploys all 26 Starlink V3 satellites, and makes the first ship tower catch at Starbase; booster catch aborted',
    date: '2026-11-14',
    source: 'SpaceX',
    url: 'https://www.spacex.com/launches/starship-flight-15',
    tag: 'flight',
  },
  {
    id: 'n8',
    title:
      'Flight 14 reaches orbit, deploys all 26 Starlink V3 satellites, and splashes down north of Hawaii after an engine-out',
    date: '2026-09-28',
    source: 'SpaceX',
    url: 'https://www.spacex.com/launches/starship-flight-14',
    tag: 'flight',
  },
  {
    id: 'n7',
    title: 'Booster 21 completes full-duration 33-engine static fire ahead of Flight 14',
    date: '2026-08-29',
    source: 'Space.com',
    url: 'https://www.space.com/space-exploration/launches-spacecraft/spacex-test-fires-starship-super-heavy-booster-ahead-of-key-test-flight',
    tag: 'update',
  },
  {
    id: 'n0',
    title: 'Starbase Louisiana: $100B, 10-pad Starship spaceport on the Gulf Coast',
    date: '2026-08-25',
    source: 'SpaceNews',
    url: 'https://spacenews.com/spacex-to-develop-starship-launch-site-in-louisiana/',
    tag: 'infrastructure',
  },
  {
    id: 'n1',
    title: 'Ship 41 completes six-engine static fire ahead of Flight 14',
    date: '2026-08-21',
    source: 'NASASpaceflight',
    url: 'https://www.nasaspaceflight.com/2026/08/ship-41-engine-testing-flight-14/',
    tag: 'update',
  },
  {
    id: 'n2',
    title:
      'Flight 14 ship catch deferred — Musk: “in a few months”; first ship reflight NET late 2026 / early 2027',
    date: '2026-08-20',
    source: 'SpaceNews',
    url: 'https://spacenews.com/spacex-scales-back-plans-for-next-starship-launch/',
    tag: 'update',
  },
  {
    id: 'n3',
    title: 'Ship 40 towed to Christmas Island after 24-day ocean recovery',
    date: '2026-08-18',
    source: 'Space.com',
    url: 'https://www.space.com/space-exploration/launches-spacecraft/starship-lives-spacex-craft-arrives-at-christmas-island-after-24-day-ocean-ordeal',
    tag: 'milestone',
  },
  {
    id: 'n4',
    title: 'Flight 13: Starlink V3 deploy + soft ship splashdown with intact heatshield',
    date: '2026-07-24',
    source: 'SpaceX',
    url: 'https://www.spacex.com/launches/starship-flight-13',
    tag: 'flight',
  },
  {
    id: 'n5',
    title: 'Flight 12: Block 3 debut — ship success, booster lost on landing',
    date: '2026-05-22',
    source: 'SpaceX',
    url: 'https://www.spacex.com/launches',
    tag: 'flight',
  },
  {
    id: 'n6',
    title: 'Pad 2 (OLP-2) hosts first Starship launch on Flight 12',
    date: '2026-05-22',
    source: 'NASASpaceflight',
    url: 'https://www.youtube.com/@NASASpaceflight',
    tag: 'infrastructure',
  },
];

export function buildFallbackDashboard(): DashboardData {
  const completed = FALLBACK_FLIGHTS.filter((f) => f.outcome !== 'upcoming');
  const successes = completed.filter((f) => f.outcome === 'success').length;
  const partials = completed.filter((f) => f.outcome === 'partial').length;
  const reachedSpace = completed.filter((f) => f.reachedSpace).length;
  const year = new Date().getFullYear();
  const upcoming = FALLBACK_FLIGHTS.find((f) => f.outcome === 'upcoming');

  return {
    flights: FALLBACK_FLIGHTS,
    metrics: {
      totalFlights: FALLBACK_FLIGHTS.length,
      completedFlights: completed.length,
      reachedSpace,
      successRate: completed.length
        ? Math.round(((successes + partials * 0.5) / completed.length) * 100)
        : 0,
      flights2026: FALLBACK_FLIGHTS.filter(
        (f) => new Date(f.dateUtc).getFullYear() === year && f.outcome !== 'upcoming',
      ).length,
      nextFlightNumber: upcoming?.flightNumber ?? completed.length + 1,
    },
    news: FALLBACK_NEWS,
    nextLaunchDate: upcoming?.dateUtc ?? null,
    rocketName: 'Starship',
    dataSource: 'fallback',
    lastUpdated: new Date().toISOString(),
  };
}
