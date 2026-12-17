# Portfólio Ph

Portfólio de Paulo Henrique, iOS Engineer em Brasília. Em vez de uma lista de projetos, o site é um mapa interativo: cada lugar abre um app, os artigos, os estudos ou o contato.

## O que tem no site

- **Apresentação** com palavras destacadas que mostram prévias dos apps e dos temas ao passar o mouse.
- **Mapa** com 11 lugares, navegável por clique, toque ou teclado.
- **Detalhes** de cada projeto: telas, destaques, papel no time, stack e links.
- **Português e inglês**, com troca na hora e o idioma do navegador como padrão na primeira visita.
- **Quatro temas**, cada um com cores, fontes, cursor e cenário próprios:

| Tema | Inspiração | Mapa |
|------|------------|------|
| Tático | The Division | HUD com grade e alvos |
| Pixel | Pokémon | Vila em que você anda e entra nas casas |
| Tinta | Ghost of Tsushima | Paisagem em tinta, com o vento apontando o caminho |
| Runas | God of War Ragnarök | Árvore nórdica com anel de runas |

O tema escolhido fica salvo no navegador. O site respeita a preferência do sistema por menos movimento.

## Tecnologias

[Vite](https://vite.dev) e TypeScript, sem framework e sem dependências em produção. Os cenários são desenhados em Canvas 2D, e as trocas de tela usam a View Transitions API quando o navegador oferece suporte. As fontes vêm do Google Fonts.

## Como rodar

Precisa do Node.js 22.12 ou mais novo.

```bash
npm install
npm run dev
```

O site abre em <http://localhost:5173>.

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Confere os tipos e gera a versão final em `dist/` |
| `npm run preview` | Serve o conteúdo de `dist/` para conferência |

## Estrutura

```
index.html          marcação da página
public/img/         telas dos apps, como <projeto>-<n>.webp
src/
  main.ts           ponto de entrada
  data/             o que não muda com o idioma: links, stack, posições no mapa, cores e contatos
  i18n/             todos os textos, em pt.ts e en.ts
  ui/               ilha de navegação, janela de detalhes e prévias
  map/              navegação do mapa, posição dos rótulos e vila pixel
  scenes/           desenhos em canvas (map/ no mapa, mini/ nas prévias)
  theme/            troca de tema e cursores
  styles/           CSS por parte da página; as cores ficam em tokens.css
  lib/              funções de apoio
```

## Como editar o conteúdo

- **Textos:** `src/i18n/pt.ts` e `src/i18n/en.ts`. Os dois seguem o tipo de `src/i18n/dictionary.ts`, então o build falha se faltar uma tradução.
- **Novo projeto:** adicione em `src/data/projects.ts` e `src/data/locations.ts`, ponha as telas em `public/img/` e escreva os textos nos dois dicionários.
- **Artigos:** título e link em `src/data/content.ts`; o assunto de cada um fica nos dicionários.
- **E-mail e redes:** `src/data/profile.ts`. Os links de GitHub e LinkedIn da apresentação ficam no `index.html`.

## Créditos

Temas inspirados nos jogos citados acima, com arte original feita em código. Este projeto não tem vínculo com os estúdios nem com as marcas.

## Licença

[MIT](LICENSE)
