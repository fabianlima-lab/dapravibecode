# dapravibecode.com.br

Ranking brasileiro de SaaS com veredito: **DÁ / QUASE / NÃO DÁ** pra substituir com um prompt.
Fork assumido do [canivibecodeit.com](https://canivibecodeit.com). A entrada #000 é o próprio site.

Fonte da verdade editorial e técnica: `REQUIREMENTS.md`.

## Rodar

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # gera dist/ (páginas + OG images + sitemap)
```

## Deploy (Cloudflare Pages)

1. Conecte o repo no Cloudflare Pages — build command `npm run build`, output `dist`.
2. Crie um KV namespace `VOTES` e vincule ao projeto (Settings → Functions → KV bindings, nome `VOTES`).
   O endpoint `/api/vote` é a Pages Function em `functions/api/vote.js`.
3. Aponte `dapravibecode.com.br` (Registro.br) para o Pages.
4. Ative o Cloudflare Web Analytics no projeto (sem cookie banner).

## Adicionar um app

Crie `src/content/apps/{slug}.json` seguindo o schema (validação automática no build)
e o rubric editorial do `REQUIREMENTS.md` §6. O slug vira a URL — nunca mude depois de publicado.
