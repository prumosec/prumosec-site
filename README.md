# prumosec.com.br

Site institucional da PrumoSec. HTML/CSS/JS estático servido por Cloudflare Workers (Static Assets), com deploy automático a partir deste repositório (Workers Builds).

## Estrutura

```
public/                  conteúdo publicado
  index.html             página
  styles.css, app.js     estilo e script (sem inline, por causa da CSP)
  fonts/                 Literata hospedada localmente (OFL), sem Google Fonts
  _headers               cabeçalhos de segurança e cache
  404.html               página de erro
  .well-known/security.txt
wrangler.jsonc           configuração do Worker
.github/                 CI, Dependabot e CODEOWNERS
```

## Fluxo de trabalho

1. Crie um branch (`git switch -c ajuste-texto`), altere e faça push.
2. Abra um pull request. O CI roda as verificações e a Cloudflare gera uma URL de preview.
3. Revise o preview e faça o merge em `main`. O deploy em produção é automático.

`main` é protegida: nada entra sem PR e CI verde.

## Testar localmente

```
npx wrangler@latest dev
```

## Manutenção periódica

- Renovar `Expires` do `security.txt` antes de vencer (o CI avisa com 30 dias).
- Aceitar os PRs do Dependabot depois do CI verde.
- Depois de alterar a CSP, testar em https://securityheaders.com e https://observatory.mozilla.org.

## Deploy

Cada merge na `main` publica o site automaticamente via Cloudflare Workers Builds. Pull requests geram uma URL de preview.
