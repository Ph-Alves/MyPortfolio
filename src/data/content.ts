export type Row = [label: string, value: string];

export const POSTS: [title: string, topic: string, slug: string][] = [
  [
    "Como funciona o Server-Driven UI em Swift?",
    "Swift · dez 2026",
    "como-funciona-o-server-driven-ui-em-swift-89525304e58e",
  ],
  [
    "Qual a diferença entre MVVM e MVC?",
    "Arquitetura",
    "qual-a-diferen%C3%A7a-entre-mvvm-e-mvc-3b9e11db2c33",
  ],
  [
    "Como eu utilizei a arquitetura MV no SwiftUI",
    "Arquitetura · FinHab",
    "como-utilizar-a-arquitetura-mv-no-swiftui-bbf34ef5a9c1",
  ],
  [
    "Os três momentos canônicos ao utilizar IA generativa",
    "IA",
    "os-tr%C3%AAs-momentos-can%C3%B4nicos-ao-utilizar-ia-generativa-6529a11a8a24",
  ],
  [
    "Cuidado com tentar abraçar o mundo",
    "Carreira",
    "como-voc%C3%AA-deve-ter-cuidado-com-tentar-abra%C3%A7ar-o-mundo-c7caf7893ac0",
  ],
  [
    "Como o ato de questionar pode te tirar do zero",
    "Carreira",
    "como-o-ato-de-questionar-pode-te-tirar-do-zero-9fbefcae2519",
  ],
];
export const STUDIES: [group: string, repos: [name: string, summary: string][]][] = [
  [
    "Frameworks da Apple",
    [
      ["LearningAIFrameworks", "Create ML, Core ML e Foundation Models"],
      ["LearningFoundationsModels", "Foundation Models a fundo"],
      ["LearningCamera", "Câmera em SwiftUI com AVFoundation"],
      ["LearningPDFKit", "Básico de PDFKit"],
      ["LeaningAppKit", "Conceitos de AppKit e arquitetura de app"],
      ["LearningUIKit", "UIKit com testes de casos de uso"],
      ["learningPersonalization", "Temas, ícones e animações num app iOS"],
      ["TestingWatchOS", "Frameworks do Apple Watch"],
      ["CoreDataCharacter", "Persistência com Core Data"],
      ["pocLearning8BallMechanic", "Prova de conceito da mecânica de bola 8 do Selfmaxxing"],
    ],
  ],
  [
    "Arquitetura e infraestrutura",
    [
      ["LearningArch_DesignPatt_Protocols", "Arquitetura, design patterns e protocolos"],
      ["XCodeCloudLearning", "Pipeline do Xcode Cloud montada na mão"],
      ["PokeBuilder", "Consumo de API REST e seus métodos"],
    ],
  ],
  [
    "Outras linguagens",
    [
      ["Exercises-Java", "Java: JDBC e DAO, Spring Boot 3 com JPA e um sistema de xadrez"],
      ["JavaTesting", "Exercícios de teste de software"],
      ["LearningReactNative", "Primeiros passos em React Native"],
      ["Pawn_Print", "MVP que recebe dados de uma coleira de cachorro e mostra no app"],
      ["Exercises-C", "Exercícios em C"],
      ["Exercises-FrontEnd", "HTML, CSS e JavaScript"],
      ["Busfeed", "Projeto em Python"],
    ],
  ],
];
/** Ficha pessoal: destaques, stack, trajetória e tabela completa. */
export const HIGHLIGHTS: string[] = [
  "6 apps publicados na App Store, de projetos solo a times de 5 pessoas",
  "Product Owner no Moody e Scrum Master no EyeSearch",
  "FinHab: o tempo de resposta dos dados caiu 80% depois de evoluir a arquitetura",
  "CI/CD no GitHub Actions: pipeline do EyeSearch de 15 para 5 minutos e validação de PR do Moody 75% mais rápida",
  "Traddy com página da App Store em 12 idiomas, e artigos no Medium sobre arquitetura",
];
export const SKILLS: string[] = [
  "Swift",
  "SwiftUI",
  "UIKit",
  "SwiftData",
  "Core ML",
  "Foundation Models",
  "StoreKit",
  "WidgetKit",
  "XCTest",
  "GitHub Actions",
  "Spring Boot",
  "React Native",
];
export const CAREER: Row[] = [
  [
    "2025 a 2026",
    "iOS Engineer no Apple Developer Academy (UCB). Seis apps nativos publicados em ciclos de Challenge Based Learning, como desenvolvedor, Product Owner e Scrum Master. Cuidei de CI/CD, testes, code review e da publicação na App Store.",
  ],
  [
    "09/2023 a 02/2025",
    "Estagiário no INSS, em Brasília. Governança de dados com georreferenciamento e dashboards em Power BI, mais um dashboard interno em Ruby on Rails feito em dupla e um formulário com o design system Gov.br e acessibilidade (WCAG).",
  ],
];
export const SHEET: Row[] = [
  ["Classe", "iOS Engineer"],
  ["Origem", "Brasília, DF"],
  ["Formação", "Engenharia de Software (UCB, média 9,18) e Apple Developer Academy, 2026"],
  ["Linguagens", "Swift, Objective-C (no Academy), Java, TypeScript, Dart, Python, JavaScript, C e SQL"],
  [
    "Arquitetura",
    "MVVM, Clean Architecture, VIP (Clean Swift), MV, MVC, MVP, VIPER, Repository e Protocol-Oriented Programming",
  ],
  [
    "Interface",
    "SwiftUI, UIKit, AppKit, SpriteKit, WidgetKit, TipKit, watchOS e macOS (barra de menus, Carbon HIToolbox)",
  ],
  ["Dados", "SwiftData, Core Data, CloudKit, UserDefaults e MySQL"],
  [
    "Frameworks Apple",
    "StoreKit, Core ML, Create ML, Foundation Models, Vision, Translate, App Intents, AVFoundation, PDFKit, MapKit, CoreLocation, EventKit, Core Haptics, Core Motion, CoreBluetooth e Core NFC",
  ],
  ["Concorrência", "Swift Concurrency (async/await e task groups), Combine e @Observable"],
  ["Testes", "XCTest, XCUITest e Swift Testing, mais testes unitários em React Native e em API"],
  [
    "CI/CD",
    "GitHub Actions (runners macOS), Xcode Cloud, TestFlight, code signing, GitFlow, Git LFS e Docker",
  ],
  ["APIs e backend", "REST com URLSession, Spring Boot, Node.js, Ruby on Rails, Firebase e Swagger"],
  ["Multiplataforma", "React Native e Flutter (BLoC)"],
  [
    "Design e acessibilidade",
    "Figma, Human Interface Guidelines, WCAG, design system em código, entrevistas com usuários e Lean Canvas",
  ],
  [
    "Processo",
    "Scrum (Product Owner e Scrum Master), Kanban, XP, Pair Programming, Challenge Based Learning, Jira, Trello e Miro",
  ],
  ["Documentação", "DocC, requisitos (SRS), matriz de rastreabilidade e diagramas UML"],
  ["IA no dia a dia", "Claude Code, CLAUDE.md e workflows com múltiplos agentes"],
  ["Conquista", "1º lugar na Hackacriativa"],
  ["Certificações", "Scrum, Git, Java Completo e Lean Canvas"],
  ["Idiomas", "Português (nativo), inglês (intermediário) e espanhol (básico)"],
  [
    "Fora do código",
    "Escrevo artigos no Medium e posts no LinkedIn, e gosto bastante de videogames, sendo meus favoritos The Division, Pokémon, Ghost of Tsushima e God of War Ragnarök.",
  ],
];
