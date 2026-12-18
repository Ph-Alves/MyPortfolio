import { POSTS, SKILLS } from "../data/content";
import type { Destination } from "../data/locations";
import { GITHUB, LINKEDIN, MAIL, MEDIUM } from "../data/profile";
import { PROJECTS, assetUrl, shotUrl, type ProjectId } from "../data/projects";
import { t } from "../i18n/i18n";
import { SPRING, animate } from "../lib/dom";
import { currentSkin } from "../theme/theme";
import { openDetail } from "./detail";

function openProject(id: ProjectId): void {
  const { title, stack, links } = PROJECTS[id];
  const { shots, ...text } = t().projects[id];
  openDetail({
    ...text,
    title,
    stack,
    shots: shots.length ? shots.map((alt, i) => ({ src: shotUrl(id, i), alt })) : undefined,
    links: links.map(({ kind, url }) => ({ label: t().links[kind], target: url })),
  });
}

function openPosts(): void {
  const { headings, postTopics, ui } = t();
  const [status, title, sub] = headings.posts;
  openDetail({
    status,
    title,
    sub,
    groups: [
      {
        items: POSTS.map((post, i) => ({
          title: post.title,
          text: postTopics[i],
          target: `${MEDIUM}/${post.slug}`,
        })),
      },
    ],
    links: [{ label: ui.viewMedium, target: MEDIUM }],
  });
}

function openStudies(): void {
  const { headings, studies } = t();
  const [status, title, sub] = headings.studies;
  openDetail({
    status,
    title,
    sub,
    groups: studies.map(([group, repos]) => ({
      title: group,
      items: repos.map(([name, text]) => ({ title: name, text, target: `${GITHUB}/${name}` })),
    })),
  });
}

function openSheet(): void {
  const { ui, themes, highlights, soft, product, career, sheet } = t();
  openDetail({
    status: themes[currentSkin()].sheet,
    title: "Paulo Henrique",
    sub: ui.sheetSub,
    about: ui.sheetAbout,
    photo: { src: assetUrl("img/ph.webp"), alt: ui.photoAlt },
    highlightsTitle: ui.valueTitle,
    highlights,
    soft: { title: ui.softTitle, items: soft },
    product: { title: ui.productTitle, items: product },
    stack: SKILLS,
    sheets: [
      { title: ui.career, rows: career },
      { title: ui.profile, rows: sheet },
    ],
  });
}

async function copyMail(button: HTMLButtonElement): Promise<void> {
  try {
    await navigator.clipboard.writeText(MAIL);
    button.textContent = t().ui.copied;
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
  const { headings, ui } = t();
  const [status, title] = headings.contact;
  openDetail({
    status,
    title,
    about: MAIL,
    links: [
      { label: ui.mail, target: `mailto:${MAIL}` },
      { label: ui.copyMail, target: (button) => void copyMail(button) },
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
  if (destination.startsWith("item:")) openProject(destination.slice("item:".length) as ProjectId);
  else PAGES[destination as keyof typeof PAGES]();
}
