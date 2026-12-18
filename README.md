# Portfolio — Lucas Guimarães

Portfólio pessoal desenvolvido com Next.js, React e GitHub Primer.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Comandos

```bash
npm run build
npm start
npm run lint
npm run format:check
npm run format
npm run test:e2e
```

Para executar um arquivo de teste: `npx playwright test tests/hydration.spec.js`.
Os hooks Git verificam os arquivos preparados e exigem mensagens no formato
Conventional Commits em inglês.

## GitHub Pages

O workflow de GitHub Pages gera e publica uma exportação estática em `out/`.
Para gerá-la localmente, execute `GITHUB_PAGES=true npm run build`. A Vercel
continua usando o build padrão do Next.js.
