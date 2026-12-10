// Estrutura pedagógica com distinção explícita entre:
// tipo: "sequencial" (Passo 1º -> Passo 2º -> Passo 3º...)
// tipo: "flexivel"   (Independe da ordem / Escolha livre conforme objetivo)

const ITINERARIO_TI = [
  {
    id: "aplicativos",
    aba: "Aplicativos",
    trilhaNumero: "Trilha 1",
    titulo: "Office e Relatórios Gerenciais",
    perfil: "Para quem quer dominar as ferramentas de escritório, analisar dados e tomar decisões inteligentes nas empresas.",
    trilhas: [
      {
        nome: "1. Trilha Progressiva: Do Windows ao Excel Avançado & Macros",
        tipo: "sequencial",
        descricao: "Siga esta sequência passo a passo se você está começando ou quer evoluir gradualmente no Excel.",
        regra: "Ordem recomendada: comece pela base de informática e avance nível a nível até automação com Macros.",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Comece aqui",
            subtitulo: "Base digital e pacote Office",
            cursos: [
              { id: "app-1", nome: "Informática Essencial Windows e Office", horas: 80, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Primeiras Planilhas",
            subtitulo: "Fundamentos e fórmulas básicas",
            cursos: [
              { id: "app-2", nome: "Excel para Iniciantes", horas: 24, categoria: "livre" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Funções Lógicas",
            subtitulo: "PROCV, SE, tabelas e análises",
            cursos: [
              { id: "app-3", nome: "Excel Avançado I: Funções", horas: 24, categoria: "livre" }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Base de Dados",
            subtitulo: "Tratamento e cruzamento de dados",
            cursos: [
              { id: "app-4", nome: "Excel Avançado II: Ferramentas e Base de Dados", horas: 24, categoria: "livre" }
            ]
          },
          {
            ordem: 5,
            tituloPasso: "5º Passo • Automação",
            subtitulo: "Gravação e edição de tarefas",
            cursos: [
              {
                id: "app-5",
                nome: "Macros do Excel",
                horas: 28,
                categoria: "livre",
                alternativa: "Ou: Excel Iniciação em Macros (24h)"
              }
            ]
          }
        ]
      },
      {
        nome: "2. Caminho Direto: Formação Excel, Dashboards & VBA",
        tipo: "sequencial",
        descricao: "Alternativa unificada para quem deseja fazer uma formação completa e depois avançar para painéis e programação.",
        regra: "Ordem recomendada: conclua a Formação Integral (72h) antes de avançar para Dashboards e VBA.",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Formação Única",
            subtitulo: "Substitui os módulos básicos e avançados",
            cursos: [
              { id: "app-6", nome: "Formação Excel do Básico ao Avançado", horas: 72, categoria: "formacao" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Visualização Executiva",
            subtitulo: "Indicadores e relatórios visuais",
            cursos: [
              { id: "app-7", nome: "Criando Planilhas Interativas e Dashboards", horas: 28, categoria: "livre" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Programação no Excel",
            subtitulo: "Desenvolvimento de sistemas em VBA",
            cursos: [
              { id: "app-8", nome: "Excel com VBA", horas: 30, categoria: "livre" }
            ]
          }
        ]
      },
      {
        nome: "3. Especializações Complementares: BI, Projetos & IA",
        tipo: "flexivel",
        descricao: "Cursos independentes entre si para ampliar sua atuação em gestão, apresentações e Business Intelligence.",
        regra: "Independe de ordem: você pode cursar em qualquer sequência (para DAX e IA no Power BI, recomenda-se conhecer Power BI).",
        etapas: [
          {
            etiqueta: "Apresentações",
            cursos: [
              {
                id: "app-9",
                nome: "PowerPoint Avançado",
                horas: 24,
                categoria: "livre",
                alternativa: "Ou: PowerPoint: Recursos Profissionais (24h)"
              }
            ]
          },
          {
            etiqueta: "Gestão de Projetos",
            cursos: [
              { id: "app-10", nome: "MS Project 2019 Avançado", horas: 20, categoria: "livre" },
              { id: "app-11", nome: "MS Project - Gestão de Projetos", horas: 32, categoria: "livre" }
            ]
          },
          {
            etiqueta: "IA & BI no Excel",
            cursos: [
              { id: "app-12", nome: "Inteligência Artificial com Excel", horas: 20, categoria: "livre" },
              { id: "app-13", nome: "Business Intelligence com Excel", horas: 40, categoria: "livre" }
            ]
          },
          {
            etiqueta: "Power BI & Big Data",
            cursos: [
              { id: "app-14", nome: "Power BI", horas: 40, categoria: "livre" },
              { id: "app-15", nome: "Funções DAX", horas: 30, categoria: "livre", nota: "Ideal fazer após Power BI" },
              { id: "app-16", nome: "IA Aplicada ao Power BI", horas: 20, categoria: "livre", nota: "Ideal fazer após Power BI" },
              { id: "app-17", nome: "Fundamentos de Big Data", horas: 24, categoria: "livre" }
            ]
          }
        ]
      }
    ],
    migracoes: [
      { destinoAbaId: "infraestrutura", label: "Infraestrutura → Manutenção de Microcomputadores" },
      { destinoAbaId: "desenvolvimento", label: "Desenvolvimento → Lógica de Programação" },
      { destinoAbaId: "ia-cg", label: "IA & Computação Gráfica → Photoshop - Pintura Digital" }
    ]
  },

  {
    id: "infraestrutura",
    aba: "Infraestrutura",
    trilhaNumero: "Trilha 2",
    titulo: "Infraestrutura & Nuvem",
    perfil: "Para quem gosta de resolver problemas, configurar servidores e garantir que a internet e os serviços em nuvem funcionem.",
    trilhas: [
      {
        nome: "1. Trilha Sequencial: Hardware, Redes & Certificação Cisco CCNA",
        tipo: "sequencial",
        descricao: "Formação estruturada do suporte técnico físico até a administração de redes corporativas.",
        regra: "Ordem recomendada: comece pelo hardware, avance para redes locais/servidores e siga a sequência CCNA 1 → 2 → 3.",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Hardware",
            subtitulo: "Montagem e diagnóstico",
            cursos: [
              { id: "inf-1", nome: "Manutenção de Microcomputadores", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Redes Locais",
            subtitulo: "Cabeamento e conectividade",
            cursos: [
              { id: "inf-2", nome: "Manutenção de Microcomputadores – Implantação de Rede Local", horas: 60, categoria: "livre" },
              { id: "inf-3", nome: "Formação em Hardware", horas: 80, categoria: "formacao" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Infraestrutura LAN",
            subtitulo: "Switches, roteadores e topologias",
            cursos: [
              { id: "inf-4", nome: "Instalação e Implementação de Redes LAN", horas: 96, categoria: "livre" }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Servidores",
            subtitulo: "Windows Server e Linux",
            cursos: [
              { id: "inf-5", nome: "Administração de Windows Server", horas: 40, categoria: "livre" },
              { id: "inf-6", nome: "Linux Essentials", horas: 40, categoria: "livre" },
              { id: "inf-7", nome: "Ubuntu Server", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 5,
            tituloPasso: "5º Passo • Cisco CCNA (1 → 2 → 3)",
            subtitulo: "Preparação oficial para certificação",
            cursos: [
              { id: "inf-8", nome: "CCNA 1: Introduction to Networks", horas: 72, categoria: "certificacao" },
              { id: "inf-9", nome: "CCNA 2: Switching, Routing and Wireless", horas: 72, categoria: "certificacao" },
              { id: "inf-10", nome: "CCNA 3: Enterprise Networking & Security", horas: 72, categoria: "certificacao" },
              { id: "inf-11", nome: "Formação Cisco CCNA v7.0 (Completa)", horas: 216, categoria: "formacao" }
            ]
          },
          {
            ordem: 6,
            tituloPasso: "6º Passo • Formação Técnica",
            subtitulo: "Habilitação profissional completa",
            cursos: [
              {
                id: "inf-12",
                nome: "Técnico em Informática (1200h) ou Técnico em Redes de Computadores (1000h)",
                horas: 1000,
                categoria: "tecnico"
              }
            ]
          }
        ]
      },
      {
        nome: "2. Computação em Nuvem (Azure, AWS & Google Cloud)",
        tipo: "flexivel",
        descricao: "Especializações em Cloud Computing que podem ser cursadas de forma independente conforme o provedor desejado.",
        regra: "Independe da ordem de redes: você pode escolher diretamente Azure, AWS ou Google Cloud (inicie pelos fundamentos de cada nuvem).",
        etapas: [
          {
            etiqueta: "Porta de Entrada • Azure",
            cursos: [
              {
                id: "inf-15",
                nome: "Implantação de Serviços em Nuvem - Microsoft AZ-900",
                horas: 24,
                categoria: "certificacao",
                alternativa: "Ou: Fundamentos de Microsoft Azure (32h)"
              }
            ]
          },
          {
            etiqueta: "Porta de Entrada • AWS",
            cursos: [
              { id: "inf-21", nome: "Amazon AWS Cloud Practitioner - Básico para Certificação", horas: 40, categoria: "certificacao" }
            ]
          },
          {
            etiqueta: "Porta de Entrada • Google Cloud",
            cursos: [
              { id: "inf-22", nome: "Associate Cloud Engineer Powered by Google Cloud", horas: 160, categoria: "certificacao" }
            ]
          },
          {
            etiqueta: "Especializações Azure (Após AZ-900)",
            cursos: [
              { id: "inf-16", nome: "Desenvolvimento de Soluções de Inteligência Artificial na Nuvem", horas: 20, categoria: "livre" },
              { id: "inf-17", nome: "Desenvolvimento de Soluções de Dados na Nuvem", horas: 20, categoria: "livre" },
              { id: "inf-18", nome: "Desenvolvimento de Soluções IoT na Nuvem", horas: 40, categoria: "livre" },
              { id: "inf-19", nome: "Desenvolvimento de Soluções para o Microsoft Azure", horas: 40, categoria: "livre" },
              { id: "inf-20", nome: "Cientista de Dados com Azure", horas: 40, categoria: "livre" }
            ]
          },
          {
            etiqueta: "Formação Multi-Cloud",
            cursos: [
              { id: "inf-23", nome: "Analista em Nuvem", horas: 450, categoria: "formacao" }
            ]
          },
          {
            etiqueta: "Tópicos Avançados",
            cursos: [
              { id: "inf-13", nome: "Inteligência Artificial Voltada a Redes de Computadores", horas: 24, categoria: "livre" },
              { id: "inf-14", nome: "Computação Quântica", horas: 32, categoria: "livre" }
            ]
          }
        ]
      }
    ],
    migracoes: [
      { destinoAbaId: "iot", label: "IoT & Automação → Técnico em Internet das Coisas (1000h)" },
      { destinoAbaId: "desenvolvimento", label: "Desenvolvimento → Técnico em Informática para Internet (1000h)" }
    ]
  },

  {
    id: "desenvolvimento",
    aba: "Desenvolvimento",
    trilhaNumero: "Trilha 4",
    titulo: "Desenvolvimento de Software & Web (C#, PHP, Python, Java, JS e SQL)",
    perfil: "Para quem quer criar sites, aplicativos e sistemas. Escolha uma linguagem principal e siga os passos de evolução.",
    trilhas: [
      {
        nome: "1. Trilha C# & Sistemas Desktop / Corporativos",
        tipo: "sequencial",
        descricao: "Ideal para quem busca desenvolvimento de software corporativo com tecnologias Microsoft.",
        regra: "Ordem recomendada: Lógica (1º) → Banco de Dados (2º) → Visual Studio / Programador de Sistemas (3º) → Técnico (4º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Lógica",
            subtitulo: "Fundamentos de algoritmos com C#",
            cursos: [
              { id: "dev-1", nome: "Lógica de Programação (com C#)", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Persistência de Dados",
            subtitulo: "Modelagem e consultas SQL",
            cursos: [
              { id: "dev-2", nome: "Banco de Dados para Web", horas: 84, categoria: "livre" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Construção de Sistemas",
            subtitulo: "Aplicações Desktop e orientadas a objetos",
            cursos: [
              { id: "dev-4", nome: "Desenvolvimento de Sistemas para Desktop com Visual Studio", horas: 96, categoria: "livre" },
              { id: "dev-5", nome: "Programador de Sistemas", horas: 200, categoria: "formacao" }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Habilitação Técnica",
            subtitulo: "Diploma técnico de nível médio",
            cursos: [
              { id: "dev-6", nome: "Técnico em Informática", horas: 1200, categoria: "tecnico" },
              { id: "dev-7", nome: "Técnico em Desenvolvimento de Sistemas", horas: 1200, categoria: "tecnico" }
            ]
          }
        ]
      },
      {
        nome: "2. Trilha Web com PHP & Laravel",
        tipo: "sequencial",
        descricao: "Jornada completa para desenvolvimento de sites dinâmicos, sistemas web e APIs em PHP.",
        regra: "Ordem recomendada: Lógica PHP (1º) → PHP com MySQL e Front-End (2º) → Programador Web / Back-End (3º) → Técnico (4º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Lógica Web",
            subtitulo: "Estruturas básicas com PHP",
            cursos: [
              { id: "dev-8", nome: "Lógica de Programação direcionada a PHP", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Banco & Interface",
            subtitulo: "Integração PHP + MySQL e HTML/CSS",
            cursos: [
              { id: "dev-9", nome: "PHP com MySQL", horas: 40, categoria: "livre" },
              { id: "dev-10", nome: "Formação Front-End", horas: 108, categoria: "formacao" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Qualificação Profissional",
            subtitulo: "Desenvolvimento Web completo",
            cursos: [
              { id: "dev-11", nome: "Programador Web (usando PHP)", horas: 240, categoria: "formacao" },
              { id: "dev-12", nome: "Desenvolvedor Back-End (PHP e Laravel)", horas: 500, categoria: "formacao" }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Habilitação Técnica",
            subtitulo: "Formação técnica em Web",
            cursos: [
              { id: "dev-13", nome: "Técnico em Informática para Internet", horas: 1000, categoria: "tecnico" }
            ]
          }
        ]
      },
      {
        nome: "3. Trilha Python, Django & Inteligência Artificial",
        tipo: "sequencial",
        descricao: "Caminho versátil que conecta desenvolvimento web em Python com automação e Inteligência Artificial.",
        regra: "Ordem recomendada: Python I (1º) → Python II / Bots (2º) → Formação Full Stack ou IA (3º) → Técnico (4º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Sintaxe & Lógica",
            subtitulo: "Primeiros passos em Python",
            cursos: [
              { id: "dev-14", nome: "Introdução à Programação com Python (ou Python I)", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Aplicações Práticas",
            subtitulo: "Web e automação inteligente",
            cursos: [
              { id: "dev-15", nome: "Python II - Desenvolvendo Aplicações Web", horas: 60, categoria: "livre" },
              { id: "dev-16", nome: "Construção de Bots com IA", horas: 60, categoria: "livre" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Qualificação Avançada",
            subtitulo: "Especialização em Django ou IA",
            cursos: [
              { id: "dev-17", nome: "Assistente em Desenvolvimento e Implementação de IA", horas: 260, categoria: "formacao" },
              { id: "dev-19", nome: "Desenvolvedor Full Stack (Python e Django)", horas: 388, categoria: "formacao" },
              { id: "dev-18", nome: "Desenvolvedor Back-End (Python e Django)", horas: 500, categoria: "formacao" }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Habilitação Técnica",
            subtitulo: "Formação técnica especializada",
            cursos: [
              { id: "dev-20", nome: "Técnico em Inteligência Artificial", horas: 1000, categoria: "tecnico" },
              { id: "dev-21", nome: "Técnico em Desenvolvimento de Sistemas", horas: 1200, categoria: "tecnico" }
            ]
          }
        ]
      },
      {
        nome: "4. Trilha Java, Kotlin & Aplicativos Mobile",
        tipo: "sequencial",
        descricao: "Para quem deseja desenvolver aplicativos Android nativos, Flutter e sistemas corporativos.",
        regra: "Ordem recomendada: Introdução a Java (1º) → Apps Android / Flutter (2º) → Qualificação Mobile ou Back-End (3º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Base Orientada a Objetos",
            subtitulo: "Fundamentos da linguagem Java",
            cursos: [
              { id: "dev-22", nome: "Introdução à Linguagem JAVA", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Primeiros Aplicativos",
            subtitulo: "Android Studio, Kotlin ou Flutter",
            cursos: [
              { id: "dev-23", nome: "Desenvolvedor Android (Java/Spring, Kotlin ou Flutter)", horas: 40, categoria: "livre" },
              { id: "dev-24", nome: "Desenvolvedor Front-End Mobile", horas: 60, categoria: "livre" },
              { id: "dev-25", nome: "Desenvolvedor Back-End Mobile", horas: 120, categoria: "livre" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Qualificação Profissional",
            subtitulo: "Formação completa para mercado Mobile",
            cursos: [
              { id: "dev-26", nome: "Desenvolvedor Mobile (Java, Spring ou Kotlin)", horas: 392, categoria: "formacao" },
              { id: "dev-27", nome: "Desenvolvedor Back-End (Java ou Kotlin)", horas: 500, categoria: "formacao" },
              { id: "dev-28", nome: "Assistente de Desenvolvimento de Aplicativos Computacionais", horas: 620, categoria: "formacao" }
            ]
          }
        ]
      },
      {
        nome: "5. Trilha JavaScript Moderno (React, Angular & Node.js)",
        tipo: "sequencial",
        descricao: "Domínio completo do ecossistema JavaScript para Front-End moderno e APIs em Node.js.",
        regra: "Ordem recomendada: Lógica JS (1º) → HTML/CSS e JS (2º) → React ou Angular (3º) → Node.js / Full Stack (4º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Lógica em JS",
            subtitulo: "Fundamentos de programação",
            cursos: [
              { id: "dev-29", nome: "Lógica de Programação (usando JavaScript)", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Base Web Front-End",
            subtitulo: "Estruturação, estilização e DOM",
            cursos: [
              { id: "dev-30", nome: "Desenvolvedor Web Front-End 1: HTML e CSS", horas: 60, categoria: "livre" },
              { id: "dev-31", nome: "Desenvolvedor Web Front-End 2: JavaScript", horas: 48, categoria: "livre" },
              { id: "dev-32", nome: "Desenvolvedor Front-End", horas: 264, categoria: "formacao" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Frameworks SPA",
            subtitulo: "Interfaces reativas modernas",
            cursos: [
              { id: "dev-33", nome: "ReactJS: Interfaces Front-End", horas: 40, categoria: "livre" },
              { id: "dev-34", nome: "Angular: Interfaces Front-End", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Back-End & Full Stack",
            subtitulo: "APIs REST com Node.js",
            cursos: [
              { id: "dev-35", nome: "Desenvolvedor Web Back-End: Node.js", horas: 40, categoria: "livre" },
              { id: "dev-37", nome: "Desenvolvedor Full-Stack", horas: 388, categoria: "formacao" },
              { id: "dev-36", nome: "Desenvolvedor Back-End (Node.js)", horas: 500, categoria: "formacao" }
            ]
          }
        ]
      },
      {
        nome: "6. Banco de Dados, Oracle DBA & Módulos Transversais",
        tipo: "flexivel",
        descricao: "Especializações em dados e certificações em nuvem que complementam qualquer linguagem acima.",
        regra: "Independe da linguagem escolhida: você pode cursar em paralelo com sua trilha de desenvolvimento.",
        etapas: [
          {
            etiqueta: "Bancos Relacionais",
            cursos: [
              { id: "dev-38", nome: "Banco de Dados para Web", horas: 84, categoria: "livre" },
              { id: "dev-39", nome: "Administração do MySQL", horas: 36, categoria: "livre" }
            ]
          },
          {
            etiqueta: "Certificação Oracle",
            cursos: [
              { id: "dev-40", nome: "DBA Oracle 21c - SQL", horas: 36, categoria: "certificacao" },
              { id: "dev-41", nome: "Formação DBA Oracle - Certified Professional", horas: 108, categoria: "certificacao" }
            ]
          },
          {
            etiqueta: "Carreira em Dados & Nuvem",
            cursos: [
              { id: "dev-42", nome: "Administrador de Banco de Dados", horas: 200, categoria: "formacao" },
              { id: "dev-43", nome: "Assistente em Gestão de Dados", horas: 360, categoria: "formacao" },
              { id: "dev-44", nome: "Linguagem de Programação R", horas: 40, categoria: "livre" },
              { id: "dev-3", nome: "Amazon AWS Cloud Practitioner - Básico para Certificação", horas: 40, categoria: "certificacao" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "ia-cg",
    aba: "IA e Computação Gráfica",
    trilhaNumero: "Trilha 3",
    titulo: "Inteligência Artificial & Computação Gráfica",
    perfil: "Para quem deseja unir criatividade visual, design digital, modelagem 3D e ferramentas de Inteligência Artificial.",
    trilhas: [
      {
        nome: "1. Trilha Computação Gráfica, Design & Web",
        tipo: "sequencial",
        descricao: "Evolução do tratamento de imagem e ilustração digital até design de interfaces e projetos 3D.",
        regra: "Ordem recomendada: comece pelo Photoshop (1º), explore projetos 2D/3D ou Web (2º) e avance para formação técnica (3º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Imagem Digital",
            subtitulo: "Fundamentos visuais e edição",
            cursos: [
              {
                id: "iacg-1",
                nome: "Photoshop - Pintura Digital",
                horas: 40,
                categoria: "livre",
                alternativa: "Ou: Photoshop - Tratamento de Imagem (40h)"
              },
              { id: "iacg-2", nome: "Photoshop para Mídias Sociais", horas: 36, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Projetos 2D, 3D ou Web",
            subtitulo: "Escolha sua vertente criativa",
            cursos: [
              { id: "iacg-3", nome: "SketchUp Pro na Prática: Modelagem 3D para Iniciantes", horas: 40, categoria: "livre" },
              { id: "iacg-4", nome: "AutoCAD - Projetos em 2D", horas: 42, categoria: "livre" },
              { id: "iacg-5", nome: "Criação e Gerenciamento de Sites para Iniciantes", horas: 30, categoria: "livre" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Qualificação & Técnico",
            subtitulo: "Formação profissional completa",
            cursos: [
              { id: "iacg-6", nome: "Web Designer", horas: 160, categoria: "formacao" },
              { id: "iacg-7", nome: "Técnico em Computação Gráfica", horas: 1000, categoria: "tecnico" }
            ]
          }
        ]
      },
      {
        nome: "2. Inteligência Artificial Aplicada & Tecnologias Emergentes",
        tipo: "flexivel",
        descricao: "Cursos práticos de IA generativa, produtividade e aprendizado de máquina para qualquer área.",
        regra: "Independe de ordem: comece pelos conceitos básicos de IA se nunca usou, ou vá direto à ferramenta do seu interesse.",
        etapas: [
          {
            etiqueta: "Fundamentos de IA",
            cursos: [
              {
                id: "iacg-8",
                nome: "Inteligência Artificial: Conceitos e Práticas",
                horas: 20,
                categoria: "livre",
                alternativa: "Ou: IA Descomplicada (4h) / IA: Como Fazer a Pergunta Correta (4h)"
              }
            ]
          },
          {
            etiqueta: "IA na Criação & Dados",
            cursos: [
              { id: "iacg-9", nome: "Inteligência Artificial com Adobe Express", horas: 36, categoria: "livre" },
              { id: "iacg-10", nome: "Inteligência Artificial com Excel", horas: 20, categoria: "livre" },
              {
                id: "iacg-11",
                nome: "Inteligência Artificial Aplicada ao Power BI",
                horas: 20,
                categoria: "livre",
                alternativa: "Ou: Power BI (40h)"
              }
            ]
          },
          {
            etiqueta: "Algoritmos & Inovação",
            cursos: [
              { id: "iacg-12", nome: "Técnicas de Machine Learning", horas: 60, categoria: "livre" },
              { id: "iacg-13", nome: "Blockchain e Transformação Digital", horas: 24, categoria: "livre" }
            ]
          }
        ]
      }
    ],
    migracoes: [
      { destinoAbaId: "desenvolvimento", label: "Desenvolvimento → Lógica de Programação (Seguir qualquer trilha)" }
    ]
  },

  {
    id: "jogos",
    aba: "Jogos Digitais",
    trilhaNumero: "Trilha 5",
    titulo: "Jogos Digitais & Gamificação",
    perfil: "Para criativos e gamers que querem entender como seus jogos favoritos são feitos e entrar na indústria do entretenimento.",
    trilhas: [
      {
        nome: "1. Trilha Sequencial: Programação de Jogos, Engines & RA/RV",
        tipo: "sequencial",
        descricao: "Passo a passo para sair do zero e desenvolver jogos completos em 2D, 3D, Web e Realidade Virtual.",
        regra: "Ordem recomendada: Lógica com C# (1º) → Jogos 2D / No-Code (2º) → Level Design & Engines 3D (3º) → RA/RV (4º) → Técnico (5º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Lógica",
            subtitulo: "Fundamentos de programação com C#",
            cursos: [
              { id: "jog-1", nome: "Lógica de Programação (com C#)", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Primeiros Jogos",
            subtitulo: "Mecânicas 2D e publicação",
            cursos: [
              {
                id: "jog-2",
                nome: "No-Code Games",
                horas: 40,
                categoria: "livre",
                alternativa: "Ou: Criação e Publicação de Games (36h)"
              },
              {
                id: "jog-3",
                nome: "Games 2D – Criando seu Primeiro Jogo",
                horas: 40,
                categoria: "livre",
                alternativa: "Ou: Games 2D - Jogos para Dispositivos Móveis (40h)"
              }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Level Design & Engines",
            subtitulo: "Godot, ProBuilder e Unreal Engine",
            cursos: [
              { id: "jog-4", nome: "Level Design - Criando Desafios", horas: 40, categoria: "livre" },
              {
                id: "jog-5",
                nome: "Criação de Games com Godot",
                horas: 48,
                categoria: "livre",
                alternativa: "Ou: Criação de Cenários com ProBuilder (32h)"
              },
              {
                id: "jog-6",
                nome: "Jogos com Unreal Engine",
                horas: 48,
                categoria: "livre",
                alternativa: "Ou: Desenvolvimento de Jogos com Script Visual (48h)"
              }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Imersão & Webgames",
            subtitulo: "Realidade Aumentada, Virtual e Web",
            cursos: [
              { id: "jog-7", nome: "Games com RA e RV: Construindo seu Primeiro Jogo", horas: 72, categoria: "livre" },
              { id: "jog-8", nome: "Produção para Webgame 2D", horas: 96, categoria: "livre" }
            ]
          },
          {
            ordem: 5,
            tituloPasso: "5º Passo • Carreira & Técnico",
            subtitulo: "Formação profissional na área",
            cursos: [
              { id: "jog-9", nome: "Desenvolvedor de Games", horas: 529, categoria: "formacao" },
              { id: "jog-10", nome: "Técnico em Programação de Jogos Digitais", horas: 1000, categoria: "tecnico" }
            ]
          }
        ]
      },
      {
        nome: "2. Arte 3D, Design para Games & Gamificação",
        tipo: "flexivel",
        descricao: "Formações complementares focadas em modelagem 3D, estética visual e educação gamificada.",
        regra: "Independe da ordem de programação: pode ser cursado antes, durante ou depois da trilha de engines.",
        etapas: [
          {
            etiqueta: "Educação & Engajamento",
            cursos: [
              { id: "jog-11", nome: "Gamificação na Educação", horas: 24, categoria: "livre" }
            ]
          },
          {
            etiqueta: "Modelagem & Render 3D",
            cursos: [
              { id: "jog-12", nome: "Blender 3D - Básico: Modelagem, Iluminação e Render", horas: 36, categoria: "livre" }
            ]
          },
          {
            etiqueta: "Qualificação Artística",
            cursos: [
              { id: "jog-13", nome: "Assistente de Design Digital para Games", horas: 260, categoria: "formacao" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "ciberseguranca",
    aba: "Cibersegurança",
    trilhaNumero: "Trilha 6",
    titulo: "Cibersegurança & Defesa Digital",
    perfil: "Para quem deseja proteger sistemas, redes, servidores e dados corporativos contra ameaças cibernéticas.",
    trilhas: [
      {
        nome: "1. Trilha Sequencial: Defesa de Redes, Servidores & Criptografia",
        tipo: "sequencial",
        descricao: "Progressão lógica desde segurança básica até blindagem de servidores, SOC e criptografia.",
        regra: "Ordem recomendada: Conscientização/Wi-Fi (1º) → Servidores (2º) → CyberOps/Redes Físicas (3º) → Criptografia (4º) → Técnico (5º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Fundamentos & Wi-Fi",
            subtitulo: "Boas práticas e segurança sem fio",
            cursos: [
              { id: "cib-1", nome: "Cibersegurança - Mantenha suas Informações Seguras no Mundo Digital", horas: 36, categoria: "livre" },
              { id: "cib-2", nome: "Segurança em Redes sem Fio", horas: 24, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Hardening de Servidores",
            subtitulo: "Proteção de sistemas operacionais",
            cursos: [
              { id: "cib-3", nome: "Cibersegurança em Servidores Windows", horas: 40, categoria: "livre" },
              { id: "cib-4", nome: "Cibersegurança em Servidores Linux", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Operações de Defesa",
            subtitulo: "Monitoramento e proteção física/lógica",
            cursos: [
              { id: "cib-5", nome: "Cisco CyberOps Associate", horas: 70, categoria: "certificacao" },
              { id: "cib-6", nome: "Segurança da Informação com Proteção de Computadores e Redes Físicas", horas: 72, categoria: "livre" }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Criptografia & IoT",
            subtitulo: "Certificados digitais e ambientes conectados",
            cursos: [
              { id: "cib-7", nome: "Segurança da Informação em Casas e Cidades Inteligentes", horas: 36, categoria: "livre" },
              { id: "cib-8", nome: "Segurança da Informação em Criptografia de Dados e Certificados Digitais", horas: 44, categoria: "livre" }
            ]
          },
          {
            ordem: 5,
            tituloPasso: "5º Passo • Habilitação Técnica",
            subtitulo: "Formação técnica completa",
            cursos: [
              { id: "cib-9", nome: "Técnico em Segurança Cibernética", horas: 1000, categoria: "tecnico" }
            ]
          }
        ]
      },
      {
        nome: "2. Formação Acelerada de Analistas & IA na Segurança",
        tipo: "sequencial",
        descricao: "Caminho direcionado para atuação profissional como Analista ou Assistente de Segurança Cibernética.",
        regra: "Ordem recomendada: Fundamentos (1º) → Formação de Analista/Assistente (2º) → Especialização com IA (3º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Base Conceitual",
            subtitulo: "Princípios de segurança da informação",
            cursos: [
              { id: "cib-10", nome: "Fundamentos de Segurança Cibernética", horas: 30, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Formação de Analistas",
            subtitulo: "Qualificação para atuação em defesa digital",
            cursos: [
              { id: "cib-11", nome: "Analista de Segurança da Informação", horas: 96, categoria: "formacao" },
              { id: "cib-12", nome: "Analista de Segurança e Defesa Digital", horas: 96, categoria: "formacao" },
              { id: "cib-13", nome: "Assistente de Segurança Cibernética de Computadores", horas: 368, categoria: "formacao" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Inovação com IA",
            subtitulo: "Defesa cibernética moderna",
            cursos: [
              { id: "cib-14", nome: "Inteligência Artificial: Abordagens Inovadoras em Segurança Cibernética", horas: 24, categoria: "livre" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "iot",
    aba: "IOT e Automação",
    trilhaNumero: "Trilha 7",
    titulo: "IoT, Robótica & Automação Inteligente",
    perfil: "Para quem quer conectar o mundo físico ao digital com sensores, Arduino, Raspberry Pi, automação residencial e cidades inteligentes.",
    trilhas: [
      {
        nome: "1. Trilha Sequencial: Ambientes Conectados & Cidades Inteligentes",
        tipo: "sequencial",
        descricao: "Da programação em Python até a arquitetura de casas, prédios e cidades inteligentes na nuvem.",
        regra: "Ordem recomendada: Lógica com Python (1º) → Automação Residencial (2º) → IoT em Nuvem (3º) → Segurança & Cidades (4º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Base de Programação",
            subtitulo: "Lógica aplicada com Python",
            cursos: [
              { id: "iot-1", nome: "Lógica de Programação (usando Python)", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Automação Residencial",
            subtitulo: "Interiores e assistentes virtuais",
            cursos: [
              { id: "iot-2", nome: "Ambientes Inteligentes: IoT em Interiores", horas: 24, categoria: "livre" },
              { id: "iot-3", nome: "Automação Residencial com Assistente Virtual", horas: 36, categoria: "livre" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Conectividade & Nuvem",
            subtitulo: "Integração de dispositivos em escala",
            cursos: [
              { id: "iot-4", nome: "IoT para Casas, Prédios e Cidades Inteligentes", horas: 40, categoria: "livre" },
              { id: "iot-5", nome: "Desenvolvimento de Soluções IoT na Nuvem", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Segurança & Urbanismo",
            subtitulo: "Proteção e gestão inteligente",
            cursos: [
              { id: "iot-6", nome: "Segurança da Informação em Casas e Cidades Inteligentes", horas: 36, categoria: "livre" },
              { id: "iot-7", nome: "Cidades Inteligentes", horas: 40, categoria: "livre" }
            ]
          }
        ]
      },
      {
        nome: "2. Trilha Maker: Arduino, Raspberry Pi & Robótica",
        tipo: "sequencial",
        descricao: "Evolução prática em eletrônica programável, sistemas embarcados e formação técnica.",
        regra: "Ordem recomendada: Arduino Básico (1º) → Arduino Avançado (2º) → Raspberry Pi (3º) → Robótica / Técnico (4º).",
        etapas: [
          {
            ordem: 1,
            tituloPasso: "1º Passo • Prototipagem Inicial",
            subtitulo: "Sensores, atuadores e microcontroladores",
            cursos: [
              { id: "iot-8", nome: "Programação com Arduino", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 2,
            tituloPasso: "2º Passo • Projetos Avançados",
            subtitulo: "Comunicação e controle complexo",
            cursos: [
              { id: "iot-9", nome: "Arduino Avançado", horas: 40, categoria: "livre" }
            ]
          },
          {
            ordem: 3,
            tituloPasso: "3º Passo • Computação Embarcada",
            subtitulo: "Linux embarcado com Raspberry Pi",
            cursos: [
              { id: "iot-10", nome: "Introdução ao Raspberry Pi", horas: 40, categoria: "livre" },
              { id: "iot-11", nome: "Robótica e Automação com Raspberry Pi", horas: 60, categoria: "livre" }
            ]
          },
          {
            ordem: 4,
            tituloPasso: "4º Passo • Formação Técnica",
            subtitulo: "Habilitação completa em IoT",
            cursos: [
              { id: "iot-13", nome: "Técnico em Internet das Coisas", horas: 1000, categoria: "tecnico" },
              { id: "iot-12", nome: "Computação Quântica (Eletiva)", horas: 32, categoria: "livre" }
            ]
          }
        ]
      }
    ]
  }
];
