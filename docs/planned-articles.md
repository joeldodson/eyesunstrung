# Planned articles

Three new articles came out of the outside review in `docs/astra-eyesunstrung-article-review.md`, its "Topics for future articles".
Joel settled their place and scope on 2026-12-16, going through the review one item at a time.
Each is written in its own session, following `docs/article-instructions.md`.
When one is published, do the follow-up edits listed under it, and remove its section from this file.

Hold the push until all three are written.
Joel decided on 2026-12-16 that the review corrections, already committed locally, and the three new articles go to the live site together.
Commit each article locally when Joel says it's finished, and push only when Joel says to.
Write them in the reading order: tuning, then beat and rhythm, then the first chord progression.

## Reading order

The articles page, `content/articles/index.md`, will then run:

1. Introduction to eyesunstrung
2. Physics, Math, and Music
3. Meet the Acoustic Guitar
4. Posture and Technique
5. Tuning the guitar, new
6. Notes and Scales on the Guitar
7. Beat and rhythm, new
8. Introducing Chords
9. First chord progression, new
10. Introducing Keys
11. Practicing Scales, Including Pentatonics

Joel writes each Prompter's Note.

## Tuning the guitar

Place: after Posture and Technique, before Notes and Scales on the Guitar.
Joel's reasoning: you want a tuned guitar before trying notes and scales, but tuning leans on note names, including scientific pitch notation such as E2.
So the article gives the open-string notes it needs, points to Notes and Scales on the Guitar, and says the open-string notes are explained more fully there.

Scope, from the review's outline:

- Finding each tuning machine by following its string, carefully, because cut string ends are sharp.
- Sharp, flat, and in tune, and the octave of each open string.
- Why the right letter alone doesn't mean the right pitch, an octave off for example.
- The unstrung tuner: the microphone permission, recognizing when there's no reading, chromatic and string modes, what happens when a string is far off, the feedback sound and the spoken readings. Check control names against `../unstrungApp/user-docs/features.md`, Tuner.
- Knowing which string is changing, and when to stop turning.
- Rechecking all six strings at the end, and why a fretted note can still be slightly off.
- Tuning by ear, both methods, as practical methods: matching fret 5 to the next open string, fret 4 on the third string; and harmonics at frets 5 and 7, not for the third and second strings.
- Claims about which way a tuning knob turns only for an instrument Joel has confirmed.

Follow-up edits when it's published:

- Physics, Math, and Music, Tuning by Beats: cut back to the explanation of why harmonic tuning drifts flat, and link to the new article for the method.
- Meet the Acoustic Guitar, The Headstock: "Tuning deserves its own explanation" links to the new article.
- Notes and Scales on the Guitar, Precise Note Names: the tuner exercise there can link to the new article.

## Beat and rhythm

Place: after Notes and Scales on the Guitar, before Introducing Chords, so counting and strumming in time come before the first chords.

Scope, from the review:

- Tapping a foot and counting a steady pulse.
- Beats per minute, then four beats to a measure.
- Counting "one and two and three and four and", foot on the numbers, down strums on the numbers and up strums on each "and".
- Keeping the arm moving through a silent beat.
- Then note lengths, rests, time signatures, and common strumming patterns.
- Each idea tied to something the reader can hear in unstrung: the metronome, strumming patterns, feel.

Follow-up edits when it's published:

- Posture and Technique, The Forearm Keeps Time: link to the new article for counting. It now says only that a common pattern puts a down strum on each beat and an up strum halfway between.
- Practicing Scales, Slow and Even: two notes to each click is subdivision, so it can link to the new article.

## First chord progression

Place: a short article after Introducing Chords.

Scope:

- A minor to C major first, the change Introducing Chords now practices under Anchor Fingers, with one strum on the first beat of each four-beat measure, then a down strum on every beat, then up strums once the change is reliable.
- How to tell it's working: even timing, and the right lowest note, A then C.
- Building and looping the progression in unstrung.
- Joel asked that it mention unstrung's Built-in Practice Progressions, and that the article and the BiPPs be consistent.

What the BiPPs are, checked 2026-12-16 against `../unstrungApp/user-docs/features.md` and `../unstrungApp/src/shared/practiceProgressions.mjs`:

- They're in the Chord Progressions submenu of the unstrung menu, as Built-in Practice Progressions. Joel remembered it as the chords submenu.
- Level 1 uses G, C, D, A, E, Am, Em and Dm, grouped by key: G, C, D, E minor and A minor.
- Each section has three or four chords, changes chord every measure, and plays every change between its chords in both directions.
- They play at 50 beats a minute with a down strum on each beat, so they match the article's second stage, a down strum on every beat.
- None has a two-chord section. A minor and C major are together in Level 1, key of C, sections C Am G and C Am Dm, and key of A minor, sections Am C G and Am Em C. The article's natural next step is one of those.
- Level 3 adds F and Bm, with F as the small four-string F, the same as Introducing Chords.

Recheck these against the unstrung release current when the article is written.
