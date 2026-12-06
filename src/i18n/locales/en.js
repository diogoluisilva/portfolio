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
    groups: {
      languages: 'Languages',
      web: 'Web & back-end',
      databases: 'Databases',
      tools: 'Tools & infrastructure',
    },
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
    intro: 'Most of these were built in teams during my degree.',
    github: 'View on GitHub',
    inProgress: 'In progress',
    items: {
      'music-depot': {
        meta: 'Individual project · PAP · Oct 2023 – May 2024',
        summary:
          'Full-stack e-commerce platform for a vinyl record store, built as my PAP. Customer storefront with two-factor authentication, filtered catalogue, cart and order history, plus a role-based back office for stock, orders and products. Stripe and PayPal payments, and a relational MySQL database with AJAX interactions.',
      },
      eigenfaces: {
        meta: 'Team project · Dec 2024 – Jan 2025',
        summary:
          'Java implementation of the Eigenfaces algorithm for facial reconstruction and recognition, built on the Apache Commons Math library. My part: the manual PCA pipeline, finding the most similar image (Euclidean distance) and generating synthetic images. Runs interactively or from the command line, with unit tests validating the matrix operations.',
      },
      'all-aboard': {
        meta: 'Team project · Mar – Jun 2025',
        summary:
          'Railway management simulation game set across different historical periods, where the available locomotives, buildings and production rates change with the scenario’s year. Editors create maps, cities and scenarios; Players build stations, buy locomotives and assign trains to routes to deliver cargo. Java with a JavaFX interface and a console editor menu. The network is modelled as a graph, with Dijkstra computing routes, charts generated in Python, UML documentation and a full user manual.',
      },
      'logistics-on-rails': {
        meta: 'Team project · Oct 2025 – Jan 2026',
        summary:
          'Integrated system for railway traffic management and warehouse logistics, with a DDD architecture and Agile/Scrum. Java algorithms for FEFO/FIFO inventory management and picking-route optimisation, an Oracle database modelled in Visual Paradigm, and 2D-tree and graph spatial indexes for railway network analysis. C++/Assembly on an Arduino reads temperature and humidity sensors and controls light signals. Documented in UML.',
      },
      'campus-network': {
        meta: 'Team project · Feb – May 2026',
        summary:
          'Design and simulation of a multi-building campus network. Structured cabling with campus and building backbones and redundant links, simulated in Cisco Packet Tracer at Layer 2 and Layer 3: VLAN planning with VTP, IPv4 addressing and subnetting, multi-area OSPF, VoIP telephony with prefix-based call forwarding, hierarchical DNS, DHCP, static NAT and ACLs.',
      },
      aisafe: {
        meta: 'Team project · Mar – Jun 2026',
        summary:
          'Airline management system combining software architecture and network infrastructure. Layered DDD architecture in a multi-module Maven project, with JPA persistence on an Oracle database. Flight plan management in Java, including an ANTLR4-based DSL with TXT, JSON and XML importers. A POSIX flight simulator in C whose concurrency model evolved from processes, pipes and signals to threads, shared memory, mutexes and named semaphores. A TCP client-server application with role-based authentication and UDP logging, plus a GitHub Actions CI pipeline. Documented in UML.',
      },
      laprizza: {
        meta: 'Team project · Sep 2026 – present',
        summary:
          'Information system for a pizza restaurant. REST API in Node.js with MongoDB on a layered DDD architecture and optional Redis caching, with local and Google OAuth authentication and role-based access control. React single-page application with an interactive 3D kitchen scene in Three.js for pizza building and food preparation. AI module in Prolog for bill of materials, stock requirements and scheduling of pizza assembly and cooking. Debian virtual machines with automated deployment and rollback, key-based SSH access, backups and a disaster recovery plan.',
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
