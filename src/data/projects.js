/**
 * Projects, in display order. Only language-independent data lives here;
 * texts (summary, meta) are in src/i18n/locales/*.js under `projects.items[id]`.
 *
 *  - repo:       GitHub repository -> "View on GitHub" button (omit for no button)
 *  - wide:       card spans the full grid width
 *  - inProgress: shows an "In progress" badge
 */
export const projects = [
  {
    id: 'music-depot',
    title: 'Music Depot',
    wide: true,
    tech: [
      'HTML',
      'CSS',
      'JavaScript',
      'PHP',
      'MySQL',
      'AJAX',
      'REST API',
      'Stripe',
      'PayPal',
      'PHPMailer',
    ],
  },
  {
    id: 'eigenfaces',
    title: 'Eigenfaces',
    repo: 'https://github.com/goncalotavares665/eigenfaces',
    tech: ['Java', 'Apache Commons Math', 'Maven', 'JUnit'],
  },
  {
    id: 'all-aboard',
    title: 'All Aboard',
    repo: 'https://github.com/goncalotavares665/all-aboard',
    tech: ['Java', 'JavaFX', 'Python', 'JUnit', 'UML'],
  },
  {
    id: 'logistics-on-rails',
    title: 'Logistics on Rails',
    repo: 'https://github.com/ivasduarte/logistics-on-rails',
    tech: ['Java', 'C++', 'Assembly RISC-V', 'Arduino', 'Oracle SQL', 'Visual Paradigm', 'UML'],
  },
  {
    id: 'campus-network',
    title: 'Campus Network',
    repo: 'https://github.com/ivasduarte/airport-campus-network',
    tech: ['Cisco Packet Tracer', 'Cisco IOS', 'OSPF', 'VLAN', 'VoIP', 'DNS', 'DHCP', 'NAT', 'ACL'],
  },
  {
    id: 'aisafe',
    title: 'AISafe',
    repo: 'https://github.com/ivasduarte/ai-safe',
    tech: [
      'Java',
      'Maven',
      'JPA',
      'Oracle SQL',
      'ANTLR4',
      'C',
      'POSIX',
      'Linux',
      'GitHub Actions',
      'UML',
    ],
  },
  {
    id: 'laprizza',
    title: 'LaPrizza',
    repo: 'https://github.com/ivasduarte/laprizza',
    inProgress: true,
    tech: [
      'JavaScript',
      'React',
      'Three.js',
      'Node.js',
      'MongoDB',
      'Redis',
      'Prolog',
      'OAuth',
      'Debian',
      'GitHub Actions',
    ],
  },
]
