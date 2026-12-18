export type ProjectId = "decasa" | "finhab" | "traddy" | "eyesearch" | "moody" | "selfmaxxing" | "taskflow";

export type LinkKind = "appStore" | "macAppStore" | "github" | "article";

/** O que não muda com o idioma. Os textos de cada projeto ficam em `src/i18n`. */
export interface Project {
  title: string;
  stack: string[];
  links: { kind: LinkKind; url: string }[];
}

export const PROJECTS: Record<ProjectId, Project> = {
  decasa: {
    title: "De Casa!",
    stack: ["Swift", "SwiftUI", "iOS"],
    links: [
      {
        kind: "appStore",
        url: "https://apps.apple.com/br/app/de-casa-receitas-da-fam%C3%ADlia/id6841266268",
      },
    ],
  },
  finhab: {
    title: "FinHab",
    stack: ["Swift", "SwiftUI", "WidgetKit", "Clean Architecture", "MVVM"],
    links: [
      { kind: "appStore", url: "https://apps.apple.com/br/app/finhab-finances-and-habits/id6746781366" },
      {
        kind: "article",
        url: "https://medium.com/@ph.costaalves/como-utilizar-a-arquitetura-mv-no-swiftui-bbf34ef5a9c1",
      },
    ],
  },
  traddy: {
    title: "Traddy",
    stack: ["Swift", "SwiftUI", "macOS", "StoreKit"],
    links: [
      {
        kind: "macAppStore",
        url: "https://apps.apple.com/br/app/traddy-tradutor-de-texto/id6799440237?mt=12",
      },
    ],
  },
  eyesearch: {
    title: "EyeSearch",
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
    links: [{ kind: "appStore", url: "https://apps.apple.com/br/app/eyesearch/id6763368382" }],
  },
  moody: {
    title: "Moody",
    stack: ["Swift", "SwiftUI", "macOS"],
    links: [
      {
        kind: "macAppStore",
        url: "https://apps.apple.com/br/app/moody-foco-e-produtividade/id6786425422?mt=12",
      },
    ],
  },
  selfmaxxing: {
    title: "Selfmaxxing",
    stack: ["SwiftUI", "SwiftData", "Foundation Models", "watchOS", "Core Motion", "VIP"],
    links: [
      { kind: "appStore", url: "https://apps.apple.com/br/app/selfmaxxing-daily-challenges/id6827387513" },
    ],
  },
  taskflow: {
    title: "TaskFlow",
    stack: ["React Native", "Expo", "TypeScript", "Spring Boot", "Java", "PostgreSQL", "Docker"],
    links: [{ kind: "github", url: "https://github.com/MuriloRibeiro01/TaskFlow" }],
  },
};

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}

/** As telas ficam em `public/img/<id>-<n>.webp`, numeradas a partir de 1. */
export function shotUrl(id: ProjectId, index: number): string {
  return assetUrl(`img/${id}-${index + 1}.webp`);
}
