/**
 * Projects, in display order. Only language-independent data lives here;
 * texts (summary, meta) are in src/i18n/locales/*.js under `projects.items[id]`.
 *
 *  - repo:       GitHub repository -> "View on GitHub" button (omit for no button)
 *  - wide:       card spans the full grid width
 *  - inProgress: shows an "In progress" badge
 *
 * CHECK before publishing (written from the repository name only):
 *  - all-aboard:     assumed to be the railway management simulation game
 *  - campus-network: only the repo name was known; add what you actually did
 */
export const projects = [
  {
    id: 'music-depot',
    title: 'Music Depot',
    wide: true,
    tech: ['PHP', 'MySQL', 'JavaScript', 'AJAX', 'Stripe', 'PayPal'],
  },
  {
    id: 'eigenfaces',
    title: 'Eigenfaces',
    repo: 'https://github.com/goncalotavares665/eigenfaces',
    tech: ['Java', 'Apache Commons Math', 'PCA'],
  },
  {
    id: 'all-aboard',
    title: 'All Aboard',
    repo: 'https://github.com/goncalotavares665/all-aboard',
    tech: ['Java', 'JavaFX', 'Dijkstra', 'Python', 'UML'],
  },
  {
    id: 'logistics-on-rails',
    title: 'Logistics on Rails',
    repo: 'https://github.com/ivasduarte/logistics-on-rails',
    tech: ['Java', 'C++', 'Assembly', 'Arduino', 'Oracle', 'UML'],
  },
  {
    id: 'campus-network',
    title: 'Campus Network',
    repo: 'https://github.com/ivasduarte/airport-campus-network',
    tech: ['Cisco', 'Networking'],
  },
  {
    id: 'aisafe',
    title: 'AISafe',
    repo: 'https://github.com/ivasduarte/ai-safe',
    tech: ['Java', 'Maven', 'DDD', 'Oracle SQL', 'C', 'GitHub Actions'],
  },
  {
    id: 'laprizza',
    title: 'LaPrizza',
    repo: 'https://github.com/ivasduarte/laprizza',
    inProgress: true,
    tech: ['Node.js', 'REST API', 'Redis', 'Prolog'],
  },
]
