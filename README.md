# Lore

A roleplay app for LLMs that runs in your browser on your own API keys: your characters, your bill, your problem.

Write a scenario, describe a character, and play the story out with the model of your choice. Lore is free and has no server: your browser talks straight to your provider with your key, and your stories stay in your browser. Lore never sees either, which is the privacy policy and the business model at once.

It is not built yet. The [roadmap](docs/roadmap.md) says what comes first, and the holding page in the app says it with less patience.

## How it works

- **Bring your own key.** OpenRouter first, then OpenAI, Anthropic, and Google directly. The provider bills you; Lore never touches the money.
- **Everything stays local.** Chats and keys live in your browser's storage. Clear your site data and they go with it. Export is on the roadmap; until it lands, a story lives exactly as long as your browser lets it.
- **Your provider, your rules.** Lore adds no filter of its own. Whatever your provider allows is what you get, and what you generate is your responsibility. Adults only.

## Repository

- `packages/app` (`@lore/app`): the app itself. Interface, domain types, and the provider and storage contracts.
- `apps/web` (`@lore/web`): the browser host, built with Vite and served from a Cloudflare Worker.
- `docs/`: the guidelines, specifications, and references the code follows. [Architecture](docs/architecture.md) describes how they fit together.

## Development

```sh
nvm install
pnpm install
pnpm verify
```

`pnpm verify` runs every check CI runs. `pnpm --filter @lore/web dev` starts the app locally. [Tooling](docs/tooling.md) describes each command.

## Documentation

- [Contributing](CONTRIBUTING.md): setup, branches, commits, validation, pull requests, and releases.
- [Agent instructions](AGENTS.md): how AI agents work in this repository.
- [Documentation](docs/README.md): the guidelines, specifications, and references.
- [Security](SECURITY.md): how to report a vulnerability.

## License

[MIT](LICENSE).
