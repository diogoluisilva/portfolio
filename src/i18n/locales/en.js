/** English dictionary. Keep the structure identical to pt.js. */
export default {
  htmlLang: 'en',
  label: 'English',
  meta: {
    title: 'Diogo Silva - Portfolio',
    description:
      'Portfolio of Diogo Silva, Informatics Engineering student at ISEP looking for a curricular internship. Projects in Java, C, SQL and more.',
  },
  nav: {
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
    main: 'Main',
    menu: 'Menu',
    closeMenu: 'Close menu',
    language: 'Language',
    skip: 'Skip to content',
    home: 'Back to top',
  },
  hero: {
    eyebrow: 'Informatics Engineering student @ ISEP',
    status: 'Seeking a curricular internship',
    lead: 'I build software with Java and C, and I enjoy solving problems as part of a team. I’m looking for a curricular internship to complete my degree.',
    cta: 'View projects',
    stats: {
      graduation: { value: 'Jun 2027', label: 'Expected graduation' },
      internship: { value: '8 months', label: 'Web developer internship' },
      projects: { label: 'Projects' },
    },
  },
  about: {
    title: 'About me',
    paragraphs: [
      'I’m a final-year Informatics Engineering student at ISEP – Instituto Superior de Engenharia do Porto, based in Portugal. The degree ends in June 2027, and most of the projects below were built in teams, using Java, C, SQL and more.',
      'Before university I did an internship at Webmóvel, where I developed my PAP (Music Depot) and worked on an order-management system for a client company.',
    ],
    facts: [
      { label: 'Location', value: 'Portugal' },
      { label: 'Education', value: 'BSc in Informatics Engineering · ISEP' },
      { label: 'Languages', value: 'Portuguese (native) · English (B1)' },
      { label: 'Looking for', value: 'Curricular internship' },
    ],
  },
  skills: {
    title: 'Skills',
    main: 'Main skills',
    also: 'Also used in projects',
    soft: 'Ways of working',
    softItems: ['Teamwork', 'Problem solving', 'Agile', 'English'],
  },
  experience: {
    title: 'Experience & education',
    items: [
      {
        when: 'Sep 2024 – Jun 2027 (expected)',
        title: 'BSc in Informatics Engineering',
        place: 'ISEP – Instituto Superior de Engenharia do Porto',
        text: 'Team projects in Java, C, SQL and networking, using Scrum and Git.',
      },
      {
        when: 'Sep 2023 – Apr 2024 · 8 months',
        title: 'Web Developer (internship)',
        place: 'Webmóvel',
        text: 'Developed my PAP (Music Depot) and worked on an order-management system for a client company, writing the SQL queries and the PHP connection between the database and the website.',
      },
      {
        when: 'Before',
        title: 'Informatics',
        place: 'Colégio Internato dos Carvalhos',
        text: '',
      },
    ],
  },
  projects: {
    title: 'Projects',
    intro: 'Most of these were built in teams during my degree. Each one links to its repository.',
    github: 'View on GitHub',
    inProgress: 'In progress',
    items: {
      'music-depot': {
        meta: 'Individual project · PAP',
        summary:
          'Full-stack e-commerce platform for vinyl records, developed as my PAP (Professional Aptitude Test), with online payments through Stripe and PayPal.',
      },
      eigenfaces: {
        meta: 'Team project · ISEP',
        summary:
          'Java implementation of the Eigenfaces algorithm for face reconstruction and recognition. My part: the manual PCA pipeline, finding the most similar image (Euclidean distance) and generating synthetic images.',
      },
      'all-aboard': {
        meta: 'Team project · ISEP',
        summary:
          'Railway management simulation game set in different historical eras, with Editor and Player roles. The network is modelled as a graph (Dijkstra), with a JavaFX interface, charts in Python, UML documentation and a user manual.',
      },
      'logistics-on-rails': {
        meta: 'Team project · Oct 2025 – Jan 2026',
        summary:
          'Integrated railway traffic and warehouse logistics system with a DDD architecture and Agile/Scrum. Java algorithms for FEFO/FIFO inventory and picking-route optimisation, 2D-tree and graph spatial indexes for the rail network, and C++/Assembly on an Arduino reading temperature and humidity sensors and controlling light signals.',
      },
      'campus-network': {
        meta: 'Team project · ISEP',
        summary: 'Design and configuration of the network infrastructure for an airport campus.',
      },
      aisafe: {
        meta: 'Team project · ISEP',
        summary:
          'Airline management system built with Scrum: flight plan registration and simulation on a layered Java architecture (Maven, DDD, Oracle SQL, GitHub Actions CI), plus a POSIX flight simulator in C that evolved from processes, pipes and signals to threads, shared memory and named semaphores.',
      },
      laprizza: {
        meta: 'Team project · 2026/27',
        summary:
          'Modular web-based system for a pizza restaurant, developed this semester across several course units: a Node.js back-end with a REST API, an AI component in Prolog and systems administration on virtual machines.',
      },
    },
  },
  contact: {
    title: 'Let’s talk',
    text: 'Feel free to reach out.',
    email: 'Email',
  },
  footer: { built: 'Built with React' },
}
