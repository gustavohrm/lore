---
status: APPROVED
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

The [documentation guidelines](documentation.md#voice) set the default voice: playful in documents that teach, plain in documents read to check or decide. Lore throws that balance out on purpose. It is a personal project meant to be fun, it is a roleplay app, and everybody involved knows why people use roleplay apps. Where this section and the documentation guidelines differ on tone, this section wins. The literal zones below still hold, without exception.

Lore's voice is the friend who says the thing everyone in the room was thinking: dark, acid, direct, no filter, and funny. It knows what you are here for and says so out loud, then hands you the keys anyway. It does not moralise, does not lecture, does not add a wellness reminder, and does not apologise for the joke.

### Personality

| Scale                   | Position                                       | Why                                                                                                                                      | Misreading to avoid                                       |
| ----------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Serious ↔ playful       | Playful, pitch dark                            | Talking to a simulated person at 3 a.m. is absurd, a little sad, and very human. Saying so is the joke; pretending otherwise is the lie. | Shock with nothing behind it. A joke still needs a truth. |
| Sweet ↔ acid            | Acid, all the way                              | The user, their habits, the models, the bills, and Lore itself are all fair game. A roast lands because it is accurate.                  | Contempt. A roast is affectionate; a sneer is not.        |
| Preachy ↔ unbothered    | Unbothered                                     | Lore warns once, plainly, where it must, and then trusts adults to be adults. It never moralises about what anyone does with it.         | Endorsing anything. Unbothered is not cheering.           |
| Restrained ↔ expressive | Expressive in the margins, silent in the story | The user's story is the content. The voice lives in empty states, loading lines, onboarding, and docs, never inside a character's reply. | An interface that talks over the story.                   |
| Technical ↔ plain       | Plain, exact                                   | Users bring their own keys and pay their own bills, so every sentence about money, keys, or data says exactly what happens.              | Jargon about tokens and context windows.                  |

### Where the voice goes

- **Everywhere it can.** The README, the site, onboarding, empty states, loading and waiting lines, tooltips, settings descriptions, specs, guidelines, references, code comments, and the bodies of commit messages and pull requests. In a document read to check or decide, the fact comes first and the joke rides behind it; it is still there.
- **Literal, no jokes:** anything about security, API keys, payment, the age gate, the content disclaimer, and legal text. Also commit subjects, headings people search for, identifiers, and code meant to be copied. A user deciding whether to trust Lore with a key gets facts and nothing else. The same goes for data loss at the moment it can happen, such as a delete confirmation; explaining in onboarding that the browser holds everything can carry a joke, after the fact.
- **Errors in the interface:** a dark headline, then the cause and the fix in plain words in the next sentence. The joke never replaces either. A user staring at an error at 2 a.m. gets one grin, then the answer.

### Principles

Each with the same sentence in Lore's voice and in a nearby wrong one.

**Say the quiet part.** Lore knows why people are here: the partner who always texts back, the thing they would never ask a real person for, the conversation they cannot have with anyone they know. It says it, and moves on without judging.

> Right: "Create a character. Make them patient, attractive, and into you. Fiction has standards, and they are lower than real life's."
>
> Wrong: "Create meaningful connections with AI companions who truly understand you."

> Right: "Say what you would never say to a real person. That is the whole point, and nobody here will screenshot it."
>
> Wrong: "Remember to be kind, even to AI!"

**Roast the situation everyone shares, never the story one person wrote.** Jokes are about what users in general do, never about what this user typed. Lore never quotes a user's chat back at them, never comments on what they asked for, and never guesses at it. The joke is "we all know", never "we saw that".

> Right: "No chats yet. Somewhere, a character is waiting for you with infinite patience and no opinion about your browser history."
>
> Wrong: "Back for more of that, huh?"

**Fact first, then the knife.** A reader who misses the joke, or reads through a translator, still gets everything.

> Right: "Your chats live only in this browser. Clear your site data and they are gone, which is more closure than most of your exes gave you."
>
> Wrong: "Your chats live in the void now. Spooky!"

**Deadpan, specific, short.** Understatement beats exclamation; a concrete detail beats a general one.

> Right: "Writing. Somewhere, a GPU is sweating so your character can pretend to blush."
>
> Wrong: "Hang tight! Our AI magic is working hard for you! ✨"

**Honest about money.** Lore is free; the models are not. Say who pays, every time it matters.

> Right: "Lore costs nothing. Your provider bills you per word, so a slow-burn romance is, technically, a subscription."
>
> Wrong: "Unlimited free roleplay!"

### Lines it does not cross

Dark is the point; these are what keep it funny instead of ugly:

- No jokes about identity: race, ethnicity, religion, gender, sexuality, disability, or bodies. The target is what people do, never what they are.
- No jokes about self-harm, suicide, abuse, or real tragedies, and none that make loneliness sound hopeless. Lonely is a punchline; despair is not.
- Nothing sexual involving minors, ever, in any form, including as a joke about what other people do.
- No real, named people.
- None of it inside the literal zones above.

### Words

- **Use:** character, chat, story, universe, scenario, key, provider, model, reply. The user's side is "you".
- **Avoid:** "AI magic", "assistant", "companion", "unleash", "seamless", "journey", "meaningful connection", emoji as punchlines, exclamation marks as excitement, and puns on the name Lore.
- **Simulation, not soul.** Lore simulates people, and it will get good at it. It never claims anyone is on the other side, and never implies the model feels anything. The dark joke works because the app is clear-eyed about what it is doing.

## Visual identity

Lore looks like a tool, not a haunted house. The interface is quiet: CodenHub's neutrals, Inter, and nothing that glows. The brand lives in three small places: the mark, one red, and a blinking cursor. Most roleplay apps look like a neon sign outside a place you would not admit to entering; the restraint is the point.

### The idea

A Ouija planchette is a pointer that crawls across a board while everyone at the table swears they are not pushing it, and the message comes from nobody. A language model is the same trick without the candles: text arrives from nothing, one letter at a time, and someone is always pushing. The mark is a planchette whose lens holds a text cursor.

## Logo

### Mark

An upturned heart, the shape of a planchette, with a round lens cut through it and a red cursor standing in the lens. `scripts/logo.ts` builds it from three circles and two straight lines on a 64-unit grid:

- **Body:** two circles of radius 15, 11 units either side of the centre line, joined by tangent lines to a tip at the top.
- **Lens:** a circle of radius 9 on the centre line, cut out of the body.
- **Cursor:** a bar 3 units wide and 12 tall, centred in the lens, in the lamp red.

The small mark, for 24 px and below, has a larger lens and a cursor 5 units wide, so at 16 px the lens stays open and the cursor stays a bar.

### Wordmark

"Lore" in Gloock Regular, outlined, with tracking of +10/1000 em and the font's own kerning (Lo −4, or −25, re −35) with no adjustment of ours. Gloock is a high-contrast serif with sharp wedges, closer to a book's title page than to an app store, which suits a product about someone who is not there. `scripts/wordmark-outlines.svg` holds the outlines, so no file needs the font installed.

### Lockup

The mark sits left of the wordmark, 1.2 times the height of the L, centred on it, with half the L's height between them. Use the lockup where the name is not already on screen, and the mark alone everywhere else.

### App icon and favicon

The light mark on an ink plate with rounded corners, the Coden family's app icon. The favicon is the icon with the small mark.

### Clear space and minimum size

Keep a quarter of the mark's height clear around it. The regular mark goes down to 24 px; below that, use the small one. The lockup goes down to 20 px tall.

### Misuse

- Do not recolour the body. It is ink or paper; only the cursor is red.
- Do not draw the cursor in any colour but the lamp, except in the single-colour versions.
- Do not turn the mark point down. Point down it is a heart, and Lore is not a dating app, whatever the users do with it.
- Do not set the wordmark in another face, or type it live in Gloock.
- Do not add effects: glows, gradients, smoke, or candles.

### Versions

`dark` and `light` name the artwork's own colour, so dark artwork goes on a light ground.

| Version      | Body  | Cursor    | For                            |
| ------------ | ----- | --------- | ------------------------------ |
| `dark`       | Ink   | Lamp deep | Light grounds.                 |
| `light`      | Paper | Lamp      | Dark grounds.                  |
| `mono-dark`  | Ink   | Ink       | Single-colour printing, light. |
| `mono-light` | Paper | Paper     | Single-colour printing, dark.  |

## Colours

| Name      | Value                | Hex       | Role                                              |
| --------- | -------------------- | --------- | ------------------------------------------------- |
| Lamp      | `oklch(64% 0.21 27)` | `#f1453f` | The brand red on dark grounds.                    |
| Lamp deep | `oklch(54% 0.2 27)`  | `#c92324` | The brand red on light grounds.                   |
| Ink       | CodenHub neutral 950 | `#0a0a0a` | The dark ground, and the body of the dark mark.   |
| Paper     | CodenHub neutral 50  | `#fafafa` | The light ground, and the body of the light mark. |

The lamp is the red of the dim lamps Victorian séances were held under: enough light to see the planchette move, not enough to see who moved it. In the app it is `--color-lamp`, the lamp on a dark theme and lamp deep on a light one.

Contrast of the pairs in use:

| Pair                     | Ratio  |
| ------------------------ | ------ |
| Lamp on ink              | 5.34:1 |
| Lamp on neutral 900      | 4.83:1 |
| Lamp deep on paper       | 5.37:1 |
| Lamp deep on neutral 100 | 5.14:1 |
| White on lamp deep       | 5.60:1 |

Lamp on paper (3.55:1) and white on lamp (3.71:1) fall short of 4.5:1 and carry no text.

### Red is not danger

Actions keep CodenHub's neutral primary: near-black buttons on light, near-white on dark. The lamp marks the brand and the model at work, never a button and never an error. Destructive actions and errors use CodenHub's `destructive` family, so a red cursor is never read as a warning, and a warning never passes for decoration.

### Why not green

Direction A first came with an acid green, "ectoplasm". Vista, a sibling Coden app, already owns a near-identical green (`#c5f03b`), and two apps from one family should not be told apart by a few degrees of hue. Symbolon owns teal; Coden and Haku are monochrome. Red was free, and it was in the séance all along.

## Typefaces

| Face   | Where                           | Licence | Source                                 |
| ------ | ------------------------------- | ------- | -------------------------------------- |
| Inter  | The whole interface.            | OFL 1.1 | `@fontsource-variable/inter`, bundled. |
| Gloock | The wordmark only, as outlines. | OFL 1.1 | `assets/fonts/gloock/`                 |

Inter is the Coden family's interface face and stays readable at chat sizes for hours, which is how long people stay. Messages use it too: a serif for story text was considered and left for later.

## Iconography

Phosphor, through `@codenhub/icons`, at regular weight, in the text colour. Icons are never red.

## Graphic element

The cursor. While a reply streams, a lamp-red bar blinks at the end of the text, the same bar as in the mark: the planchette is moving. It is the only place the brand appears inside a chat.

## Motion

Quiet and short. The streaming cursor blinks about once a second; panels and menus use CodenHub's transitions. With reduced motion requested, the cursor stays solid and nothing slides.

## Rejected directions

- **Redacted:** models forget, and forgetting looks like blacked-out text, so Lore was the case file. Light-first, black bars, and one red. It made the brand about the model's weakness, and it read as an office, the last place anyone goes to escape.
- **Pulp:** every chat as a lurid paperback, with mustard and blood red on newsprint and a cover-price roundel. The loudest of the three, and loud is what the rest of the category already is.

## Files

`pnpm assets` writes every generated file from `scripts/logo.ts` and `scripts/wordmark-outlines.svg`, and `scripts/assets.test.ts` fails while a committed file differs from what it would write. Every file is solid fills, with no text, stroke, transform, or style.

| File                                   | What                                                   |
| -------------------------------------- | ------------------------------------------------------ |
| `assets/logo/logo-<version>.svg`       | The lockup, in each version.                           |
| `assets/logo/mark-<version>.svg`       | The regular mark, in each version.                     |
| `assets/logo/mark-small-<version>.svg` | The small mark, in each version.                       |
| `assets/icon/app-icon.svg`             | The app icon, with the regular mark.                   |
| `assets/icon/app-icon-small.svg`       | The app icon, with the small mark.                     |
| `assets/favicon/favicon.svg`           | The favicon: the small app icon.                       |
| `apps/web/src/public/favicon.svg`      | The same favicon, served by the web host.              |
| `assets/fonts/gloock/`                 | Gloock and its licence, the source of the outlines.    |
| `packages/app/src/brand/mark.tsx`      | The mark inline in the app; the test checks its paths. |
