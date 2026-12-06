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
    also: 'Também usadas em projetos',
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
    intro:
      'A maioria foi feita em equipa durante a licenciatura. Cada um tem ligação para o repositório.',
    github: 'Ver no GitHub',
    inProgress: 'Em curso',
    items: {
      'music-depot': {
        meta: 'Projeto individual · PAP',
        summary:
          'Plataforma de e-commerce full-stack de discos de vinil, desenvolvida como a minha PAP (Prova de Aptidão Profissional), com pagamentos online através de Stripe e PayPal.',
      },
      eigenfaces: {
        meta: 'Projeto em equipa · ISEP',
        summary:
          'Implementação em Java do algoritmo Eigenfaces para reconstrução e reconhecimento facial. A minha parte: o pipeline PCA manual, a identificação da imagem mais semelhante (distância euclidiana) e a geração de imagens sintéticas.',
      },
      'all-aboard': {
        meta: 'Projeto em equipa · ISEP',
        summary:
          'Jogo de simulação de gestão ferroviária em diferentes épocas históricas, com papéis de Editor e Jogador. A rede é modelada como um grafo (Dijkstra), com interface em JavaFX, gráficos em Python, documentação UML e manual de utilizador.',
      },
      'logistics-on-rails': {
        meta: 'Projeto em equipa · out. 2025 – jan. 2026',
        summary:
          'Sistema integrado de tráfego ferroviário e logística de armazém com arquitetura DDD e Agile/Scrum. Algoritmos em Java para gestão de stock FEFO/FIFO e otimização de rotas de picking, índices espaciais (árvores 2D e grafos) para a rede ferroviária, e C++/Assembly num Arduino para ler sensores de temperatura e humidade e controlar sinalização luminosa.',
      },
      'campus-network': {
        meta: 'Projeto em equipa · ISEP',
        summary: 'Desenho e configuração da infraestrutura de rede de um campus aeroportuário.',
      },
      aisafe: {
        meta: 'Projeto em equipa · ISEP',
        summary:
          'Sistema de gestão de companhia aérea desenvolvido com Scrum: registo e simulação de planos de voo numa arquitetura em camadas em Java (Maven, DDD, Oracle SQL, CI com GitHub Actions) e um simulador de voo POSIX em C que evoluiu de processos, pipes e sinais para threads, memória partilhada e semáforos nomeados.',
      },
      laprizza: {
        meta: 'Projeto em equipa · 2026/27',
        summary:
          'Sistema web modular para um restaurante de pizzas, desenvolvido este semestre em várias unidades curriculares: back-end em Node.js com API REST, uma componente de IA em Prolog e administração de sistemas em máquinas virtuais.',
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
