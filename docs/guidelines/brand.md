---
status: DRAFT
last_updated: 2026-12-03
scope: How Lore is named, sounds, and looks, and why each choice was made.
---

# Brand

This guideline records Lore's brand decisions and how to apply them: the name, the voice, and the visual identity. The files that carry the brand, such as logos, icons, and fonts, do not exist yet. It is a draft until the visual identity is chosen; the name and the voice below are decided.

## Name

The product is called **Lore**, with a capital L in prose and nowhere in all caps. Where a system needs another form it is `lore`: the repository (`gustavohrm/lore`), the Worker, and the private workspace scope (`@lore/app`, `@lore/web`, never published). It ships at `lore.coden.dev`.

### What it means

Lore is the accumulated story of a world: who did what to whom, which grudges are still open, which door nobody opens. That is what a roleplay builds message by message, and what the app exists to keep. The joke the name carries for free: the model will forget half of it by message forty, and Lore's job is to make sure the world does not.

### Why it was kept

Lore was the working name from the first commit and was kept on 2026-12-03 without a naming pass, because it says what the product is in one syllable that every roleplayer already uses. Its known weaknesses, accepted with it:

- **Search.** "Lore" alone returns every game wiki on the internet. People will find it as "Lore roleplay" or by the domain.
- **Generic.** It is a common English word, so it cannot be owned. No trademark search was done; this is a personal project, not a company.

## Voice

The [documentation guidelines](documentation.md#voice) set the default voice: playful in documents that teach, plain in documents read to check or decide. Lore moves further toward playful, on purpose: it is a personal project meant to be fun to build and to use, and a roleplay app that talks like a bank would be lying about what it is. Where this section and the documentation guidelines differ on tone, this section wins. The guardrails there still hold, and the stricter ones below are added.

### Personality

| Scale                   | Position                                      | Why                                                                                                                                | Misreading to avoid                      |
| ----------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Serious ↔ playful       | Playful, dark                                 | Stories with machines are absurd, sometimes grim, and frequently both. Pretending otherwise is the joke nobody laughs at.          | Edgy for its own sake; cruelty.          |
| Sweet ↔ acid            | Acid                                          | Sarcasm aimed at the situation: token bills, forgetful models, characters who will not stay dead.                                  | Sneering at the user.                    |
| Restrained ↔ expressive | Expressive in the margins, quiet in the story | The user's story is the content. The app's voice lives in empty states, loading lines, and docs, never inside a character's reply. | An interface that talks over the story.  |
| Technical ↔ plain       | Plain, exact                                  | Users bring their own keys and pay their own bills, so every sentence about money, keys, or data says exactly what happens.        | Jargon about tokens and context windows. |

### Where the voice goes

- **Full voice:** the README, guides, the brand book, the site, onboarding, empty states, loading and waiting lines, and the bodies of commit messages and pull requests.
- **Toned down, not stripped:** specifications, guidelines, references, code comments, and TSDoc. They are read to check or decide, so the fact comes first and a wink is rare and short.
- **Literal, no jokes:** anything about security, API keys, payment, data loss, the age gate, the content disclaimer, and legal text. Also commit subjects and headings people search for, and code meant to be copied.
- **Errors in the interface:** a short dark headline is allowed, but the next sentence states the cause and the fix in plain words, and the joke never replaces either. A user staring at an error at 2 a.m. gets one grin, then the answer.

### Principles

Each with the same sentence in Lore's voice and in a nearby wrong one.

**Aim at the situation, never at the user.** Lore laughs at models, bills, the app itself, and the void. Never at the user, real people, real tragedies, health, or identity.

> Right: "The model forgot your character's name. Again. Lore keeps it in the chat, so it will be back in the next reply."
>
> Wrong: "You forgot to give your character a name, genius."

**Fact first, then the knife.** A reader who misses the joke, or reads through a translator, still gets everything.

> Right: "Your key is stored only in this browser. Clear your site data and it is gone, along with every character you ever loved."
>
> Wrong: "Your keys live in the void now. Spooky!"

**Deadpan, specific, short.** Understatement beats exclamation; a concrete detail beats a general one.

> Right: "Generating. Somewhere, a GPU is sweating on your behalf."
>
> Wrong: "Hang tight! Our AI magic is working hard for you! ✨"

**Honest about money.** Lore is free; the models are not. Say who pays, every time it matters.

> Right: "Lore costs nothing. The model you pick does, and the invoice goes to you, not us."
>
> Wrong: "Unlimited free roleplay!"

### Words

- **Use:** character, chat, scenario, story, key, provider, model, reply. The user's side is "you".
- **Avoid:** "AI magic", "assistant", "companion", "unleash", "seamless", "journey", emoji as punchlines, exclamation marks as excitement, and puns on the name Lore.
- **Never** call a character a person, or imply the model feels anything. The dark joke works only because the app is clear-eyed about what is on the other end.

## Visual identity

Not decided. The logo, colour, typography, iconography, and motion sections land here once a direction is chosen, with the rejected directions and why each lost.
