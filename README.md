# Signal Atlas

Signal Atlas is an editorial stock-research dashboard for comparing model portfolios, reviewing historical strategy results, and examining the risks and catalysts behind individual companies. The current research set covers RTX, ACN, T, TMO, JNJ, and INO.

The project is educational and uses paper portfolios. It does not execute trades or promise investment returns.

## Local development

Requirements: Node.js 22.13 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Run the production checks with:

```bash
pnpm test
```

## Hosting

The normal build targets OpenAI Sites. Setting `GITHUB_PAGES=true` switches vinext to a static export and applies the repository asset prefix automatically.

The generated site in `docs/` is published from the `main` branch through GitHub Pages.
