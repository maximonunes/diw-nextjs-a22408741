# App em React & Next.js

Labs 9, 10 e 11 de Desenvolvimento e Interfaces Web (DIW) — Universidade Lusófona.

O lab 11 junta os labs anteriores e acrescenta a **DEISI Shop**, uma loja que consome a API `https://deisishop.pw.deisi.ulusofona.pt`.

**Autor:** Máximo Nunes (a22408741)

**Deploy (Vercel):** https://diw-nextjs-a22408741.vercel.app/

## Rotas

| Rota                | Conteúdo                                                  |
| ------------------- | --------------------------------------------------------- |
| `/`                 | Página inicial com o componente `MagiaDoJSX`              |
| `/sobre`            | Desenvolvimento Web Moderno                               |
| `/caracteristicas`  | Lista de características (com evento de click)            |
| `/tecnologias`      | Cards das tecnologias, lidas de um JSON                   |
| `/tecnologias/[id]` | Detalhe de uma tecnologia, com likes                      |
| `/contador`         | Contador 0–10 com cores, histórico e localStorage         |
| `/input`            | Input de texto, seletor e lista de tarefas                |
| `/produtos`         | DEISI Shop: pesquisa, ordenação, modal, carrinho e compra |
| `/produtos/[id]`    | Detalhe de um produto (`useParams` + `useSWR`)            |
| `/categorias`       | Categorias da loja                                        |
| `/categorias/[id]`  | Produtos de uma categoria                                 |

## Estrutura

```
app/
├─ layout.tsx              → moldura (header, nav, main, footer)
├─ page.tsx                → rota "/"
├─ globals.css
├─ sobre/page.tsx          → rota "/sobre"
├─ caracteristicas/page.tsx→ rota "/caracteristicas"
├─ tecnologias/page.tsx    → rota "/tecnologias" (+ [id] para o detalhe)
├─ contador/page.tsx       → rota "/contador"
├─ input/page.tsx          → rota "/input"
├─ produtos/page.tsx       → rota "/produtos" (+ [id] para o detalhe)
├─ categorias/page.tsx     → rota "/categorias" (+ [id] para os produtos)
└─ data/tecnologias.json   → dados das tecnologias
components/
├─ MagiaDoJSX, Contador, ListaTarefas, Relogio, contadorPersonalizado
├─ TecnologiaCard, TecnologiaDetailsCard
├─ ProdutoCard             → card do produto (abre o modal com os detalhes)
├─ ProdutoDetalhe          → detalhe do produto em <article>
└─ ui/dialog.tsx           → Dialog (modal) no estilo shadcn/ui
lib/
├─ api.ts                  → URL da API, fetcher com tratamento de erros
└─ utils.ts                → função cn (shadcn)
models/
└─ interfaces.ts           → Product, Rating, Category, BuyRequest, BuyResponse
public/
└─ tecnologias/            → logotipos SVG
```

## Hooks em funcionamento (lab 11)

**Hooks usados:** `useState`, `useEffect`, `useSWR` e `useParams`.

**Porquê `useState` e não uma variável normal?** O React só volta a renderizar um componente quando o seu estado ou as suas props mudam. Uma variável local (por exemplo `let counter = 0`) fica fora da reatividade do React: se mudar, o ecrã não é atualizado, e em cada nova renderização volta ao valor inicial. Com `useState`, o valor fica guardado entre renderizações e, ao chamar o `set`, o React volta a desenhar o componente.

**O que traz o `useEffect`?** Permite correr código _depois_ da renderização e só quando certas dependências mudam, como ir buscar dados, guardar no localStorage ou criar um `setInterval` (com limpeza no `return`). Na DEISI Shop, o `useEffect` recalcula a lista filtrada sempre que mudam a pesquisa, a ordenação ou os dados.

## Executar localmente

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Scripts

| Comando                | O que faz                       |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento     |
| `npm run build`        | Build de produção               |
| `npm run lint`         | ESLint                          |
| `npm run format`       | Formata o código com o Prettier |
| `npm run format:check` | Verifica a formatação           |

## Tecnologias

Next.js · React · TypeScript · Tailwind CSS · SWR · Radix UI (Dialog, estilo shadcn/ui)

Logotipos: [Devicon](https://devicon.dev) (licença MIT).
