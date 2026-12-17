import { CAREER, HIGHLIGHTS, POSTS, SHEET, SKILLS, STUDIES } from "../data/content";
import type { Destination } from "../data/locations";
import { GITHUB, LINKEDIN, MAIL, MEDIUM } from "../data/profile";
import { PROJECTS } from "../data/projects";
import { THEMES } from "../data/themes";
import { SPRING, animate } from "../lib/dom";
import { currentSkin } from "../theme/theme";
import { openDetail } from "./detail";

function openProject(id: string): void {
  const project = PROJECTS[id];
  openDetail({
    status: project.status,
    title: project.title,
    sub: project.sub,
    about: project.about,
    highlights: project.high,
    role: project.role,
    stack: project.stack,
    shots: project.shots,
    links: project.links?.map(([label, target]) => ({ label, target })),
  });
}

function openPosts(): void {
  openDetail({
    status: "Escritos",
    title: "Artigos no Medium",
    sub: "Textos técnicos e sobre carreira, em português.",
    groups: [{ items: POSTS.map(([title, text, slug]) => ({ title, text, target: `${MEDIUM}/${slug}` })) }],
    links: [{ label: "Ver perfil no Medium", target: MEDIUM }],
  });
}

function openStudies(): void {
  openDetail({
    status: "Estudos",
    title: "Repos de aprendizado",
    sub: "Onde eu testo frameworks, arquitetura e outras linguagens antes de levar pros apps.",
    groups: STUDIES.map(([title, repos]) => ({
      title,
      items: repos.map(([name, text]) => ({ title: name, text, target: `${GITHUB}/${name}` })),
    })),
  });
}

function openSheet(): void {
  openDetail({
    status: THEMES[currentSkin()].words.sheet,
    title: "Paulo Henrique",
    sub: "Ph, iOS Engineer em Brasília",
    about:
      "iOS Engineer com seis apps publicados na App Store, de apps pessoais feitos sozinho a projetos em equipe de cinco pessoas. Gosto de apps nativos bem acabados, com arquitetura limpa, testes e acessibilidade desde o começo. Estudei Engenharia de Software na UCB e passei pelo Apple Developer Academy.",
    highlights: HIGHLIGHTS,
    stack: SKILLS,
    sheets: [
      { title: "Trajetória", rows: CAREER },
      { title: "Ficha", rows: SHEET },
    ],
  });
}

async function copyMail(button: HTMLButtonElement): Promise<void> {
  try {
    await navigator.clipboard.writeText(MAIL);
    button.textContent = "Copiado ✓";
    animate(button, [{ transform: "scale(1.1)" }, { transform: "scale(1)" }], {
      duration: 300,
      easing: SPRING,
    });
  } catch {
    // Sem permissão para copiar: mostra o endereço para a pessoa copiar à mão.
    button.textContent = MAIL;
  }
}

function openContact(): void {
  openDetail({
    status: "Contato",
    title: "Meus contatos",
    about: MAIL,
    links: [
      { label: "E-mail", target: `mailto:${MAIL}` },
      { label: "Copiar e-mail", target: (button) => void copyMail(button) },
      { label: "LinkedIn", target: LINKEDIN },
      { label: "GitHub", target: GITHUB },
      { label: "Medium", target: MEDIUM },
    ],
  });
}

const PAGES = {
  sheet: openSheet,
  posts: openPosts,
  studies: openStudies,
  contact: openContact,
};

export function openDestination(destination: Destination): void {
  if (destination.startsWith("item:")) openProject(destination.slice("item:".length));
  else PAGES[destination as keyof typeof PAGES]();
}
