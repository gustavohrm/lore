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

Not decided. The logo, colour, typography, iconography, and motion sections land here once a direction is chosen, with the rejected directions and why each lost.
