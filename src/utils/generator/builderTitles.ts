/**
 * Auto-generated builder title system
 * Inspired by the reference: LATENCY SHAMAN · REGEX MONK · etc.
 */

const TITLES = [
  'LATENCY SHAMAN',
  'REGEX MONK',
  'NULL WHISPERER',
  'SEGFAULT SOMMELIER',
  'RACE CONDITION MYSTIC',
  'MERGE CONFLICT ARCHITECT',
  'EDGE CASE DIPLOMAT',
  'BIG-O CARTOGRAPHER',
  'OFF-BY-ONE BOTANIST',
  'CACHE LIFEGUARD',
  'DEADLOCK LOCKSMITH',
  'RECURSION ORACLE',
  'IDEMPOTENT ALCHEMIST',
  'ASYNC NAVIGATOR',
  'BAREMETAL WRANGLER',
  'MONOREPO CUSTODIAN',
  'ROLLBACK SHAMAN',
  'TAIL-CALL MONK',
  'STACK OVERFLOW SAGE',
  'DEPENDENCY RANGER',
  'TOKEN LIMIT SHAMAN',
  'RUNTIME ERROR HEALER',
  'DARK MODE PROPHET',
  'HOT RELOAD ORACLE',
  'GIT BLAME EXORCIST',
  'CORS ERROR DIPLOMAT',
  'INFINITE LOOP MONK',
  'UNDEFINED NAVIGATOR',
  'API TIMEOUT MYSTIC',
  'MEMORY LEAK HUNTER',
];

/**
 * Generate a deterministic builder title based on name
 * Same name always gets the same title
 */
export function getBuilderTitle(name: string): string {
  if (!name) return TITLES[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash) + name.charCodeAt(i);
    hash |= 0;
  }
  return TITLES[Math.abs(hash) % TITLES.length];
}

export { TITLES };
