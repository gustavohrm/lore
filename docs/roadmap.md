---
status: APPROVED
last_updated: 2026-12-03
scope: Where Lore is going: the current focus, what lands before the first stable release, what may come after, and what was ruled out.
---

# Roadmap

No dates. A deadline on a hobby project turns it into a job that pays nothing.

## Now: the MVP

A text-only roleplay app that someone can open at `lore.coden.dev`, give a key, and play a story in. Done when all of this works:

- **Chats:** create, play, list, resume, and delete, as [Chats](specs/chats.md) describes.
- **OpenRouter:** keys, the model list, and streamed replies, as [Providers](specs/providers.md) describes. First, because one OpenRouter key reaches most models.
- **Direct providers:** OpenAI, Anthropic, and Google, behind the same contract, right after OpenRouter.
- **The age gate and the disclaimer**, as [Content](specs/content.md) describes, before any of the rest is reachable.
- **A visual identity**, chosen from the directions in the [brand guidelines](guidelines/brand.md), with its logo, icons, and theme in the app.

English only. Every interface string still goes through `@codenhub/i18n`, as [Architecture](architecture.md#interface-languages) records, so translating later is filling in dictionaries.

## Next: before the first stable release

The MVP is a preview. These land before anything is called stable:

- **Remembering the story:** summary, events, and memory retrieval, as the [Context](specs/context.md) draft describes.
- **Emotions:** the character's tracked emotional state, in the same draft.
- **Images:** generating a picture of a scene or a character, inline in the chat, with the user's image provider and key.
- **Voice:** reading a character's message aloud on request, with the user's speech provider and key, and voice settings that stick.
- **Translations:** the interface in more languages than English. Which ones is decided then.
- **Desktop app:** a desktop host for the same app, which can also sign in with a subscription (a ChatGPT or Claude plan) instead of an API key. Web pages cannot use those sign-in flows, which is why it waits for a desktop host.

## Later: maybe

Ideas worth keeping, with no promise attached:

- **Export and import:** chats as a file, for backups and for moving between browsers. High on this list, since a cleared browser currently takes every story with it.
- **Character library:** ready-made characters and scenarios, and sharing them as files.
- **More than one character** in a chat, and branching a story from any message.
- **A site** for Lore, separate from the app.
- **Offline use** through a service worker, for the parts that do not need a model, which is most of reading.

## Ruled out

- **A paid service, or Lore holding keys for users.** Lore is free because it costs nothing to run: no server, no keys to guard, no bills to pay. Charging would mean all three, plus accounts and payments, and the old plan's "monetization preparation" phase goes with it.
- **A server that proxies provider requests.** It would see every key and every story, and [Architecture](architecture.md#hosting) records why the browser talks to providers directly instead.
- **Local models, for now.** Ollama, LM Studio, and the like need the user to run a model server and open it to requests from a web page, on hardware that runs a decent model. Reconsidered with the desktop app, which can reach a local server without the browser in the way.
- **Content filtering by Lore.** The user's provider sets the rules, as [Content](specs/content.md#your-provider-your-rules) records.
- **Accounts and sync.** Both need a server. Export and import cover moving chats.
