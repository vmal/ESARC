/**
 * Single source of truth for company logos. Every logo is drawn by
 * <CompanyLogo> as a one-colour silhouette (CSS mask on currentColor), so
 * artwork colour never matters and any logo can go graphite, white or orange.
 *
 * Sources: official SVGs from each company's site (or Wikimedia for Meta and
 * Amazon), cropped to a tight viewBox with no other change. Wrangle and Scrubs
 * Co-Pilot marks are redrawn geometry of ESARC-owned marks. Companies with no
 * official vector (MyMethod, Spicychat, DataRobot, Nebullam, ClearProp) are
 * shown as a text wordmark rather than a look-alike.
 */
export type LogoSpec = {
  name: string
  /** Path under /public, a tight-cropped single-colour-safe SVG. */
  file?: string
  /** viewBox width / height of `file`. Keeps width explicit: no layout shift. */
  ratio?: number
  /** Optical height of the mark in units of --u (1 = one unit). Tuned per
   * logo so wide wordmarks and square marks carry the same visual weight. */
  scale?: number
  /** Company name set beside a mark that doesn't contain it, or on its own. */
  label?: string
  /** Label font size in units of --u. */
  labelScale?: number
}

export const logos: Record<string, LogoSpec> = {
  meta: { name: 'Meta', file: '/logos/meta.svg', ratio: 4.963, scale: 0.9 },
  amazon: {
    name: 'Amazon',
    file: '/logos/amazon.svg',
    ratio: 3.318,
    scale: 1.1,
  },
  'mcgraw hill': {
    name: 'McGraw Hill',
    file: '/logos/mcgraw-hill-mark.svg',
    ratio: 1.021,
    scale: 1.7,
  },
  'stuf storage': {
    name: 'Stuf Storage',
    file: '/logos/stuf.svg',
    ratio: 3.798,
    scale: 1,
  },
  springhouse: {
    name: 'Springhouse',
    file: '/logos/springhouse.svg',
    ratio: 12.797,
    scale: 0.7,
  },
  benchsci: {
    name: 'BenchSci',
    file: '/logos/benchsci.svg',
    ratio: 7.386,
    scale: 0.8,
  },
  kitchenmate: {
    name: 'KitchenMate',
    file: '/logos/kitchenmate.svg',
    ratio: 7.826,
    scale: 0.85,
  },
  preply: { name: 'Preply', file: '/logos/preply.svg', ratio: 3.674, scale: 1 },
  pitchly: {
    name: 'Pitchly',
    file: '/logos/pitchly.svg',
    ratio: 3.252,
    scale: 1.05,
  },
  wrangle: {
    name: 'Wrangle',
    file: '/logos/wrangle-mark.svg',
    ratio: 1.63,
    scale: 1,
    label: 'Wrangle',
    labelScale: 1,
  },
  'scrubs co-pilot': {
    name: 'Scrubs Co-Pilot',
    file: '/logos/scrubs-co-pilot-mark.svg',
    ratio: 0.7445,
    scale: 1.7,
    label: 'Scrubs Co-Pilot',
    labelScale: 0.8,
  },
  mymethod: { name: 'MyMethod', label: 'MyMethod', labelScale: 1.1 },
  spicychat: { name: 'Spicychat', label: 'Spicychat', labelScale: 1.1 },
  datarobot: { name: 'DataRobot', label: 'DataRobot', labelScale: 1.1 },
  nebullam: { name: 'Nebullam', label: 'Nebullam', labelScale: 1.1 },
  clearprop: { name: 'ClearProp', label: 'ClearProp', labelScale: 1.1 },
}

/** Case-study client strings carry suffixes, e.g. "Meta (Superintelligence Labs)". */
export function findLogo(client: string): LogoSpec {
  let key = client.replace(/\s*\(.*\)\s*$/, '').trim()
  return logos[key.toLowerCase()] ?? { name: key, label: key, labelScale: 1.1 }
}
