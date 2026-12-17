export interface Screenshot {
  src: string;
  alt: string;
}

export interface Project {
  title: string;
  sub: string;
  status: string;
  about: string;
  high: string[];
  role: string;
  stack: string[];
  links?: [label: string, url: string][];
  shots?: Screenshot[];
}

/** As imagens ficam em `public/img/<id>-<n>.webp`, na ordem dos textos alternativos. */
function shots(id: string, alts: string[]): Screenshot[] {
  return alts.map((alt, i) => ({ src: `${import.meta.env.BASE_URL}img/${id}-${i + 1}.webp`, alt }));
}

export const PROJECTS: Record<string, Project> = {
  decasa: {
    title: "De Casa!",
    sub: "Receitas da Família",
    status: "Publicado na App Store",
    about:
      "Receita de família quase sempre mora na cabeça de quem cozinha, num caderno manchado ou num áudio perdido no WhatsApp. O De Casa guarda tudo num lugar só, do jeito que a receita é contada.",
    high: [
      "Guarda a receita pela voz, pela foto do caderno ou pelo texto, e o áudio fica junto, na voz de quem ensinou",
      "A foto do caderno vira texto no próprio aparelho, e você revisa antes de salvar",
      "Modo cozinha com um passo por vez, letra grande e tela sempre acesa",
      "Exporta o livro da família em PDF e importa de volta com tudo no lugar",
      "Funciona sem internet: as receitas ficam no aparelho",
    ],
    role: "Projeto solo. Comecei em React Native na faculdade e reescrevi em SwiftUI pra publicar.",
    stack: ["Swift", "SwiftUI", "iOS"],
    links: [["App Store", "https://apps.apple.com/br/app/de-casa-receitas-da-fam%C3%ADlia/id6841266268"]],
    shots: shots("decasa", [
      "Livro da Família com as receitas guardadas",
      "Nova receita gravada por voz",
      "Revisão de uma receita lida da foto do caderno",
    ]),
  },
  finhab: {
    title: "FinHab",
    sub: "Finanças e hábitos",
    status: "Publicado na App Store",
    about:
      "Um app de finanças pra mudar a relação com o dinheiro, sem a poluição dos apps complexos. Registra, planeja e acompanha hábitos financeiros.",
    high: [
      "Ganhos, despesas, extrato e gráficos de progresso",
      "Planos com divisão entre necessidades, lazer e investimentos",
      "Listas fixas de gastos, hábitos financeiros e widgets pra lançar transações e ver o saldo",
      "Arquitetura evoluiu de MVVM pra MV com Clean Architecture e depois MVVM com Clean Architecture",
    ],
    role: "Projeto solo no Apple Developer Academy, com orientação de Julio Cezar Alves dos Santos.",
    stack: ["Swift", "SwiftUI", "WidgetKit", "Clean Architecture", "MVVM"],
    links: [
      ["App Store", "https://apps.apple.com/br/app/finhab-finances-and-habits/id6746781366"],
      [
        "Artigo sobre a arquitetura",
        "https://medium.com/@ph.costaalves/como-utilizar-a-arquitetura-mv-no-swiftui-bbf34ef5a9c1",
      ],
    ],
    shots: shots("finhab", [
      "Resumo com saldo, entradas e despesas",
      "Acompanhamento de renda, despesas e hábitos",
      "Plano dividido em necessidades, lazer e investimentos",
    ]),
  },
  traddy: {
    title: "Traddy",
    sub: "Tradutor na barra de menus do Mac",
    status: "Publicado na Mac App Store",
    about:
      "Vive na barra de menus do Mac e traduz qualquer texto em segundos, sem trocar de janela nem abrir o navegador.",
    high: [
      "Copie em qualquer app e cole já traduzido, com um atalho",
      "Idiomas baixados pra traduzir sem internet",
      "No Traddy Pro: tradução de capturas de tela com OCR, histórico das últimas 10 traduções, pares de idiomas favoritos e atalhos personalizáveis",
      "Feito sozinho em quatro semanas",
    ],
    role: "Projeto solo: ideia, design, código e publicação.",
    stack: ["Swift", "SwiftUI", "macOS", "StoreKit"],
    links: [["Mac App Store", "https://apps.apple.com/br/app/traddy-tradutor-de-texto/id6799440237?mt=12"]],
    shots: shots("traddy", [
      "Tradução na barra de menus",
      "Copiar e colar já traduzido, com idiomas offline",
      "Tradução de uma captura de tela",
      "Pares de idiomas favoritos",
    ]),
  },
  eyesearch: {
    title: "EyeSearch",
    sub: "Encontre objetos com a câmera",
    status: "Publicado na App Store · Apple Developer Academy",
    about:
      "Aponte a câmera e encontre itens com adesivo na hora. Feito pra pessoas com baixa visão, sem depender de texto pequeno ou de detalhes difíceis de enxergar.",
    high: [
      "Detecção de adesivos em tempo real com a câmera",
      "Funciona offline e a imagem da câmera nunca é armazenada nem compartilhada",
      "Respeita as configurações de acessibilidade do aparelho",
      "Widgets e integração com a Siri pra abrir a câmera rápido",
    ],
    role: "Scrum Master e desenvolvedor, com Victória Martins, Raquel Souza, Daniela Carvalho e Manoel Pedro.",
    stack: [
      "SwiftUI",
      "Core ML",
      "Create ML",
      "Foundation Models",
      "AVFoundation",
      "WidgetKit",
      "App Intents",
      "MVVM",
    ],
    links: [["App Store", "https://apps.apple.com/br/app/eyesearch/id6763368382"]],
    shots: shots("eyesearch", [
      "Câmera procurando o adesivo numa garrafa",
      "Tela inicial com Procurar, Adesivos, Dicas e Ajustes",
      "Atalho do EyeSearch na tela bloqueada",
    ]),
  },
  moody: {
    title: "Moody",
    sub: "Foco e produtividade no Mac",
    status: "Publicado na Mac App Store · Apple Developer Academy",
    about:
      "Pra quem alterna entre fluxos de trabalho no Mac. Você cria modos de uso, escolhe os apps de cada um e troca com um atalho: o Moody abre o que precisa e fecha o resto.",
    high: [
      "Modos de uso personalizados com os apps de cada momento",
      "Troca de modo com um único atalho de teclado",
      "Tempo gasto em cada modo, por dia e por semana",
    ],
    role: "Product Owner e desenvolvedor, com Débora Cristina, Júlia Clovandi, Micael Martins e Paulo Marinho.",
    stack: ["Swift", "SwiftUI", "macOS"],
    links: [["Mac App Store", "https://apps.apple.com/br/app/moody-foco-e-produtividade/id6786425422?mt=12"]],
    shots: shots("moody", [
      "Modos pré-definidos e modos do usuário",
      "Escolha dos apps de um modo",
      "Tempo de uso por modo na semana e no dia",
      "Atalhos de teclado para cada modo",
    ]),
  },
  selfmaxxing: {
    title: "Selfmaxxing",
    sub: "Saia do piloto automático",
    status: "Publicado na App Store · challenge final",
    about:
      "Vivemos na era da conveniência, e quase tudo está a um toque. O Selfmaxxing traz o friction maxxing pra rotina: escolher de propósito pequenos desafios em vez do caminho fácil, sem complicar e sem depender só de força de vontade.",
    high: [
      "Desafios em quatro dimensões: movimento, mente, conexões e sentidos",
      "Chacoalhe o iPhone e a bola 8 sorteia o seu próximo desafio",
      "Semana de desafios com registro de como você se sentiu",
      "Funciona no iPhone e no Apple Watch",
      "50 usuários na primeira semana, depois de testes com 10 testers",
    ],
    role: "Desenvolvedor, com Paulo Marinho, Débora Ferreira, Raquel Souza e Rebeca Maria, com mentoria de Filipe Lopes e Nadja Caldeira.",
    stack: ["SwiftUI", "SwiftData", "Foundation Models", "watchOS", "Core Motion", "VIP"],
    links: [["App Store", "https://apps.apple.com/br/app/selfmaxxing-daily-challenges/id6827387513"]],
    shots: shots("selfmaxxing", [
      "Bola 8 perguntando: bored?",
      "Chacoalhe o iPhone pra sortear um desafio",
      "As quatro dimensões: movimento, mente, conexões e sentidos",
    ]),
  },
  taskflow: {
    title: "TaskFlow",
    sub: "Foco com propósito",
    status: "Projeto final da faculdade",
    about: "App de produtividade que junta tarefas, Pomodoro e matriz de Eisenhower.",
    high: [
      "Offline-first: salva em SQLite e sincroniza com a API quando tem conexão",
      "Login com JWT",
      "Priorização pela API da Anthropic quando configurada, senão por um modelo treinado com scikit-learn, senão por regras de prazo",
      "Banco e API sobem com Docker Compose",
    ],
    role: "Desenvolvedor num time de 7, ajudando na parte de Docker e JPA da API.",
    stack: ["React Native", "Expo", "TypeScript", "Spring Boot", "Java", "PostgreSQL", "Docker"],
    links: [["GitHub", "https://github.com/MuriloRibeiro01/TaskFlow"]],
  },
};
