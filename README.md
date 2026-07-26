# dad-deck-packs

Question content for [The Dad Deck](https://github.com/JD-OD/dad-deck) app
family, published as versioned JSON "packs" and served free via CDN:

- Primary: `https://cdn.jsdelivr.net/gh/JD-OD/dad-deck-packs@main/manifest.json`
- Fallback: `https://raw.githubusercontent.com/JD-OD/dad-deck-packs/main/manifest.json`

The app fetches `manifest.json`, compares it against packs already on the
device, and silently downloads what's new — so the question supply feels
endless without any backend.

## Content principles (Appreciative Inquiry)

Questions exist to create **connection, not correction**. They should:

- Engage the kid (or partner) in topics **they** care about
- Ask about what's alive, good, interesting, or hoped-for — the positive core
- Invite stories, not yes/no answers
- Never teach, fix, judge, quiz, or steer toward a lesson
- Be askable in a car, at a table, in line — light settings, low stakes

### Hard exclusions (never qualified for any pack)

Questions that interrogate a teen about romance/dating, substances (smoking,
vaping, alcohol, drugs), sex, or anything that reads as surveillance or an
agenda. One question like that can burn the kid's trust in the whole deck.
If a topic matters that much, it deserves a real conversation the parent
initiates — not a card.

### Depth

Each question may carry `"depth": 1 | 2 | 3` — how much relational warmth it
needs before surfacing (1 light, 2 deeper, 3 heavy). Defaults when omitted:
`conversation` = 1, `realtalk` = 2. The app holds depth-3 questions back until
several questions have actually been asked in that tab, then blends them in.
Tag sparingly; most questions should stay at their default.

### Pronoun tokens

Question text may carry pronoun tokens — `{kid} {he} {He} {him} {his} {man}` —
which the app resolves to son/daughter wording chosen by the parent. Use them
wherever a question would otherwise assume a boy or a girl.

## Rules

- **Packs are append-only.** Never edit or remove a shipped question — devices
  key their state off question ids. Corrections ship in a new pack version.
- Question `id`s are globally unique and stable (`<pack-prefix>-<c|r>-<nnn>`).
- `cat` is `conversation` (light) or `realtalk` (deeper).
- After adding a pack: update `manifest.json` (id, url, count) and commit.
  jsDelivr picks up `@main` within ~12h; `raw.githubusercontent.com` is
  immediate.

## Adding a whole new deck (white-label)

Add a deck key to `manifest.json` with its own packs. The app variant selects
its deck via `app/src/brand/` in the app repo. See `docs/WHITE_LABEL.md` there.
