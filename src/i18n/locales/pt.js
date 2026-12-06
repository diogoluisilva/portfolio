/** Portuguese (Portugal) dictionary. Keep the structure identical to en.js. */
export default {
  htmlLang: 'pt-PT',
  label: 'Português',
  meta: {
    title: 'Diogo Silva - Portfolio',
    description:
      'Portefólio de Diogo Silva, estudante de Engenharia Informática no ISEP à procura de estágio curricular. Projetos em Java, C, SQL e mais.',
  },
  nav: {
    about: 'Sobre',
    skills: 'Competências',
    experience: 'Percurso',
    projects: 'Projetos',
    contact: 'Contacto',
    main: 'Principal',
    menu: 'Menu',
    closeMenu: 'Fechar menu',
    language: 'Idioma',
    skip: 'Saltar para o conteúdo',
    home: 'Voltar ao topo',
  },
  hero: {
    eyebrow: 'Estudante de Engenharia Informática @ ISEP',
    status: 'À procura de estágio curricular',
    lead: 'Desenvolvo software com Java e C e gosto de resolver problemas em equipa. Procuro um estágio curricular para concluir a licenciatura.',
    cta: 'Ver projetos',
    stats: {
      graduation: { value: 'Jun 2027', label: 'Conclusão prevista' },
      internship: { value: '8 meses', label: 'Estágio como programador web' },
      projects: { label: 'Projetos' },
    },
  },
  about: {
    title: 'Sobre mim',
    paragraphs: [
      'Sou estudante do último ano de Engenharia Informática no ISEP – Instituto Superior de Engenharia do Porto, em Portugal. A licenciatura termina em junho de 2027 e a maior parte dos projetos abaixo foram feitos em equipa, com Java, C, SQL e outras tecnologias.',
      'Antes da faculdade fiz um estágio na Webmóvel, onde desenvolvi a minha PAP (Music Depot) e trabalhei num software de gestão de encomendas para uma empresa cliente.',
    ],
    facts: [
      { label: 'Localização', value: 'Portugal' },
      { label: 'Formação', value: 'Licenciatura em Engenharia Informática · ISEP' },
      { label: 'Idiomas', value: 'Português (nativo) · Inglês (B1)' },
      { label: 'À procura de', value: 'Estágio curricular' },
    ],
  },
  skills: {
    title: 'Competências',
    main: 'Principais competências',
    groups: {
      languages: 'Linguagens',
      web: 'Web e back-end',
      databases: 'Bases de dados',
      tools: 'Ferramentas e infraestrutura',
    },
    soft: 'Forma de trabalhar',
    softItems: ['Trabalho em equipa', 'Resolução de problemas', 'Agilidade', 'Inglês'],
  },
  experience: {
    title: 'Percurso e formação',
    items: [
      {
        when: 'set. 2024 – jun. 2027 (previsto)',
        title: 'Licenciatura em Engenharia Informática',
        place: 'ISEP – Instituto Superior de Engenharia do Porto',
        text: 'Projetos em equipa com Java, C, SQL e redes, usando Scrum e Git.',
      },
      {
        when: 'set. 2023 – abr. 2024 · 8 meses',
        title: 'Programador Web (estágio)',
        place: 'Webmóvel',
        text: 'Desenvolvi a minha PAP (Music Depot) e trabalhei num software de gestão de encomendas para uma empresa cliente, com as consultas SQL e a ligação em PHP entre a base de dados e o site.',
      },
      {
        when: 'Antes',
        title: 'Informática',
        place: 'Colégio Internato dos Carvalhos',
        text: '',
      },
    ],
  },
  projects: {
    title: 'Projetos',
    intro: 'A maioria foi feita em equipa durante a licenciatura.',
    github: 'Ver no GitHub',
    inProgress: 'Em curso',
    items: {
      'music-depot': {
        meta: 'Projeto individual · PAP · out. 2023 – mai. 2024',
        summary:
          'Plataforma de e-commerce full-stack para uma loja de discos de vinil, desenvolvida como a minha PAP. Loja para clientes com autenticação de dois fatores, catálogo com filtros, carrinho e histórico de encomendas, e back office por perfis para stock, encomendas e produtos. Pagamentos com Stripe e PayPal e base de dados MySQL relacional com interações em AJAX.',
      },
      eigenfaces: {
        meta: 'Projeto em equipa · dez. 2024 – jan. 2025',
        summary:
          'Implementação em Java do algoritmo Eigenfaces para reconstrução e reconhecimento facial, com a biblioteca Apache Commons Math. A minha parte: o pipeline PCA manual, a identificação da imagem mais semelhante (distância euclidiana) e a geração de imagens sintéticas. Funciona em modo interativo e por linha de comandos, com testes unitários a validar as operações matriciais.',
      },
      'all-aboard': {
        meta: 'Projeto em equipa · mar. – jun. 2025',
        summary:
          'Jogo de simulação de gestão ferroviária em diferentes épocas históricas, em que as locomotivas, os edifícios e as taxas de produção disponíveis mudam com o ano do cenário. Os Editores criam mapas, cidades e cenários; os Jogadores constroem estações, compram locomotivas e atribuem comboios a rotas para entregar carga. Java com interface JavaFX e menu de editor na consola. A rede é modelada como um grafo, com Dijkstra para calcular rotas, gráficos em Python, documentação UML e manual de utilizador completo.',
      },
      'logistics-on-rails': {
        meta: 'Projeto em equipa · out. 2025 – jan. 2026',
        summary:
          'Sistema integrado de gestão de tráfego ferroviário e logística de armazém, com arquitetura DDD e Agile/Scrum. Algoritmos em Java para gestão de stock FEFO/FIFO e otimização de rotas de picking, base de dados Oracle modelada em Visual Paradigm e índices espaciais (árvores 2D e grafos) para análise da rede ferroviária. C++/Assembly num Arduino lê sensores de temperatura e humidade e controla sinalização luminosa. Documentado em UML.',
      },
      'campus-network': {
        meta: 'Projeto em equipa · fev. – mai. 2026',
        summary:
          'Desenho e simulação de uma rede de campus com vários edifícios. Cablagem estruturada com backbones de campus e de edifício e ligações redundantes, simulada em Cisco Packet Tracer nas camadas 2 e 3: planeamento de VLANs com VTP, endereçamento IPv4 e subnetting, OSPF multi-área, telefonia VoIP com reencaminhamento de chamadas por prefixo, DNS hierárquico, DHCP, NAT estático e ACLs.',
      },
      aisafe: {
        meta: 'Projeto em equipa · mar. – jun. 2026',
        summary:
          'Sistema de gestão de companhia aérea que combina arquitetura de software e infraestrutura de rede. Arquitetura DDD em camadas num projeto Maven multi-módulo, com persistência JPA numa base de dados Oracle. Gestão de planos de voo em Java, incluindo uma DSL baseada em ANTLR4 com importadores TXT, JSON e XML. Um simulador de voo POSIX em C cujo modelo de concorrência evoluiu de processos, pipes e sinais para threads, memória partilhada, mutexes e semáforos nomeados. Uma aplicação cliente-servidor TCP com autenticação por perfis e registo por UDP, e um pipeline de CI com GitHub Actions. Documentado em UML.',
      },
      laprizza: {
        meta: 'Projeto em equipa · set. 2026 – presente',
        summary:
          'Sistema de informação para um restaurante de pizzas. API REST em Node.js com MongoDB numa arquitetura DDD em camadas e cache Redis opcional, com autenticação local e Google OAuth e controlo de acessos por perfis. Aplicação React de página única com uma cozinha 3D interativa em Three.js para montar pizzas e visualizar a preparação. Módulo de IA em Prolog para lista de materiais, necessidades de stock e escalonamento da montagem e confeção das pizzas. Máquinas virtuais Debian com deploy e rollback automáticos, acesso SSH por chaves, backups e plano de recuperação de desastres.',
      },
    },
  },
  contact: {
    title: 'Vamos conversar',
    text: 'Fala comigo!',
    email: 'Email',
  },
  footer: { built: 'Feito com React' },
}
