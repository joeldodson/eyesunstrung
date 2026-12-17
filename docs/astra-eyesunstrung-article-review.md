# eyesunstrung article review and editing checklist

The practical exercises are largely sound.
The highest priority is to correct the harmonic tuning instructions in Physics, Math, and Music and the four-finger exercise in Posture and Technique.
Both can lead a beginner to follow the directions correctly and hear the wrong result.

All nine chord shapes produce the stated notes.
All 53 note placements in the four main cross-string scale exercises check out.
Keep those fingerings.

## Using this review

In a rendered Markdown document, level 2 headings identify files and level 3 headings identify individual findings.
In a text editor, search for a filename, a heading, or the quoted words from the original.
The links to source lines use permanent GitHub revisions, so they'll still show the passages reviewed after you edit your copy.
Line numbers include the front matter.
As you edit, work from the end of a file toward the beginning if you want the remaining line numbers to stay put.

Change an empty checkbox to [x] when you've dealt with a point.
In a text editor, search for the three characters “[ ]” to find the next open item.
A check can mean you've considered a suggestion and decided to keep your wording.
Each task says whether it's a correction, a qualification, or an optional improvement.
The excerpts labeled “Find” use the original words with Markdown formatting removed.
For a long excerpt, search for the first few words and leave off the trailing dots.
Suggested passages are alternatives for you to adapt.
Keep your personal observations and humor in your own voice.

### Recommended editing order

1. [Physics, Math, and Music](#physics-math-and-music)
2. [Posture and Technique](#posture-and-technique)
3. [Introducing Keys](#introducing-keys)
4. [Practicing Scales, Including Pentatonics](#practicing-scales-including-pentatonics)
5. [Notes and Scales on the Guitar](#notes-and-scales-on-the-guitar)
6. [Introducing Chords](#introducing-chords)
7. [Meet the Acoustic Guitar](#meet-the-acoustic-guitar)
8. [Introduction to eyesunstrung](#introduction-to-eyesunstrung)

[Articles index and accessibility](#articles-index-and-accessibility), [topics for future articles](#topics-for-future-articles), [independent review checklist](#suggested-independent-review-before-publication), and [references](#references-and-reproducibility).

The detailed notes follow the reading order on the site.
For the small number of changes that affect more than one article, search for the same term in the glossary and the other articles.

### Review scope and limits

The eight articles contain about 33,400 words, excluding the index.
I checked the article source, the published HTML, both writing samples, the relevant repository guidance and design notes, the app's documentation, and selected implementation and data files.
The references at the end identify the revisions and supporting sources.
Live links can change.

The pitch calculations assume standard six-string tuning, an equal-tempered fretboard, and no capo unless explicitly mentioned.
They verify the notes on paper.
They can't establish which fingering will feel most comfortable on a particular instrument.
I didn't test the passages on a physical guitar or listen to them with NVDA.
I haven't changed the articles, the Prompter's Notes, or the app.

## Voice and editorial approach

### Keep the practical reason for each explanation

Your two unstrung documents establish a recognizable pattern.
You describe something you wanted to do, explain what got in the way, and give the reader a way to try the solution.
In What Is unstrung?, the passage about following the tabs at the bottom of a YouTube video ends with “Well, no, I cannot.”
That short response explains the need for the chord library more efficiently than a list of features.

In the articles, the same approach works without adding first-person material.
Start with a real question, such as why a fretted string sounds dull.
Give the reader something to try, then say what a clearer note tells them.

### Keep authorship clear

Your own prose includes dry humor, uncertainty, and candid admissions about experience.
Preserve the asides about compiler people, the country key, the bump dots, and your preferred hand positions.
The generated passages should stay direct and conversational.
Avoid adding first-person stories or trying to imitate your jokes.
Your Prompter's Notes belong on the index.

### Watch for certainty that outruns the evidence

The most frequent weakness in the generated material is turning a common technique, a listener's impression, or a useful mathematical model into a universal claim.
Search for “always,” “never,” “every,” “exactly,” “most guitarists,” and “the most important.”
Keep the ones you can justify.
For the others, give the condition under which the statement holds, or invite the reader to listen for the effect.

## Introduction to eyesunstrung

Edit content/articles/introduction.md in eyesunstrung.

[Read Introduction to eyesunstrung on eyesunstrung](https://eyesunstrung.vip/articles/introduction/) or [open the reviewed introduction.md on GitHub](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introduction.md).

The history of the project agrees with the architecture described in the two repositories.
No substantial factual correction is needed.
Keep the account of the starts and fade-aways and the explanation of why visual instruction has been frustrating.

### Clarify what makes tab difficult to use

[introduction.md, lines 15 to 20](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introduction.md#L15-L20)

[Published section - What Is eyesunstrung?](https://eyesunstrung.vip/articles/introduction/#what-is-eyesunstrung)

Find “So much material for learning guitar, probably most musical instruments, is visual.”

- [ ] Optional improvement. Distinguish the usual printed layout from the musical information it conveys.

Your experience is clear as written.
The distinction provides a natural transition to unstrung, which presents the same string, fret, and timing information in another form.

Suggested wording for the factual point:

> Printed guitar tabs usually show which strings to play and where to fret them.
> A screen reader can convey that information if the software presents it in a usable order.

### Bring the documentation references up to date

[introduction.md, lines 33 to 47](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introduction.md#L33-L47)

[Published section - unstrung Comes to Life](https://eyesunstrung.vip/articles/introduction/#unstrung-comes-to-life)

Find “Documentation for the unstrung application will be in the unstrung documentation.”

- [ ] Optional improvement. Replace the future tense in the description of documentation that's now available.

> The unstrung documentation describes how to use the application.
> What Is unstrung? explains why it was built and what you can do with it.

Link the first phrase to [the unstrung documentation](https://eyesunstrung.vip/unstrung/docs/) and the title to [What Is unstrung?](https://eyesunstrung.vip/unstrung/docs/what-is-unstrung/).
Keep the observations about practical accessibility tradeoffs.
If you want the whole piece to read as a record of the site's launch, preserve the original tense and add a current link instead.

## Physics, Math, and Music

Edit content/articles/physics-math-and-music.md in eyesunstrung.

[Read Physics, Math, and Music on eyesunstrung](https://eyesunstrung.vip/articles/physics-math-and-music/) or [open the reviewed physics-math-and-music.md on GitHub](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md).

This article deserves the longest technical pass.
Start with Tuning by Beats, the number of gaps between strings, the rule of 18, and the explanation of how the major scale relates to the harmonic series.
Then work through the smaller corrections in source order.

Keep the frequency and period examples, the distinction between greatest common divisor and least common multiple, the explanation of cents, the step-by-step fret formula, and the missing fundamental example.
The calculation of the Pythagorean comma itself is sound.
The difficulty is how it's applied later.

### Set expectations for a long optional article

[physics-math-and-music.md, lines 6 to 14](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L6-L14)

Find “This article assumes you know a little basic physics and a little algebra. It assumes no musical background at all. Every...”

- [ ] Optional improvement. Tell a beginner how to skip the theory without losing the practical sequence.

At about 11,000 words this is roughly a third of the collection.
Keep it together if you prefer the continuous explanation.
The Page Contents navigation already supports section-by-section reading.
Qualify the promise to define every technical term, especially if leaving terms such as “luthier” and “Fourier analysis” for later exploration.

> You can go straight to Meet the Acoustic Guitar if you'd like to start playing.
> Come back to this article when you want to know why a string sounds the way it does or how the frets are spaced.

Add a link to [Meet the Acoustic Guitar](https://eyesunstrung.vip/articles/meet-the-acoustic-guitar/).
Keep the existing Part headings as the intentional exception in your format instructions.

### Specify the direction of a fret change

[physics-math-and-music.md, line 49](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L49)

[Published section - Semitones: The Smallest Step](https://eyesunstrung.vip/articles/physics-math-and-music/#semitones-the-smallest-step)

Find “On a guitar, moving one fret along a string raises the pitch by exactly one semitone. Twelve semitones make one octave, so fret...”

- [ ] Qualification. Say which way the player moves and distinguish the intended interval from real intonation.

> On a standard guitar, moving one fret toward the body raises the pitch by about one half step.
> Moving one fret toward the headstock lowers it by the same amount.

### Limit the hearing example to airborne sound

[physics-math-and-music.md, lines 70 to 77](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L70-L77)

[Published section - What Sound Actually Is](https://eyesunstrung.vip/articles/physics-math-and-music/#what-sound-actually-is)

Find “The result is a traveling pattern of slightly-higher-than-normal pressure followed by slightly-lower-than-normal pressure,...”

- [ ] Correction. Remove “Everything you have ever heard.”

Bone conduction can stimulate the inner ear without the usual route through the eardrum.
The guitar example only needs the airborne route.

> When you listen to a guitar through the air, those pressure changes move your eardrum back and forth.

### Define mechanical waves and choose unambiguous examples

[physics-math-and-music.md, lines 79 to 86](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L79-L86)

[Published section - What a Wave Is](https://eyesunstrung.vip/articles/physics-math-and-music/#what-a-wave-is)

Find “A wave is a disturbance that travels through a medium, carrying energy without permanently carrying material along with it....”

- [ ] Correction. Restrict the medium requirement to mechanical waves.
- [ ] Correction. Remove the water ripple example or explain that the motion has both horizontal and vertical components.

Light is transverse but can travel through a vacuum.
Water surface waves are more complicated than a string moving from side to side.
The plucked string and the compressed spring are sufficient and can both be explored by touch.

> A mechanical wave is a disturbance that travels through a material.
> On a guitar string, the disturbance can travel along the string while the string moves across that direction.
> In air, the molecules move back and forth in the direction the sound travels.

### Reserve cycles and periods for repeating waves

[physics-math-and-music.md, lines 90 to 99](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L90-L99)

[Published section - The Properties of a Wave, and Which Ones You Hear](https://eyesunstrung.vip/articles/physics-math-and-music/#the-properties-of-a-wave-and-which-ones-you-hear)

Find “A wave is a repeating pattern. One complete repetition - out to one side, back through the middle, out to the other side, and...”

- [ ] Correction. Change the general statement about waves to one about periodic waves.

> A wave that repeats the same pattern at regular intervals is called a periodic wave.
> One repetition is a cycle.

A single pulse traveling along a spring is a wave too.
Keep the 200 Hz example.
Dividing 1,000 milliseconds by 200 gives 5 milliseconds per cycle.

### Distinguish physical amplitude from perceived loudness

[physics-math-and-music.md, lines 118 to 122](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L118-L122)

[Published section - Amplitude, and What You Hear as Loudness](https://eyesunstrung.vip/articles/physics-math-and-music/#amplitude-and-what-you-hear-as-loudness)

Find “Amplitude is the size of the disturbance - how far the string swings from its rest position, or how much the air pressure...”

- [ ] Qualification. Revise the definition here and at line 603.

> Amplitude measures the size of a vibration or pressure change.
> If you make the same sound with greater amplitude, it usually sounds louder.
> How loud it seems also depends on its frequency and how long it lasts.

Keep the approximate 10 decibel rule as a rule of thumb.
The factor of ten in power is exact for a 10 decibel change in power level.
The perceived doubling is approximate.

### Compare timbre at the same perceived loudness

[physics-math-and-music.md, lines 158 to 164](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L158-L164)

[Published section - Waveform and Timbre](https://eyesunstrung.vip/articles/physics-math-and-music/#waveform-and-timbre)

Find “Play the same note, at the same loudness, on a guitar and on a flute, and you can tell them apart instantly. Frequency is the...”

- [ ] Correction. Drop the assertion that the flute and guitar have the same amplitude.

> Play the same note on a flute and a guitar, and adjust them until they sound equally loud.
> You can still tell which instrument is playing.
> That difference in sound is called timbre.

### Separate possible modes from the modes a pluck excites

[physics-math-and-music.md, lines 166 to 184](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L166-L184)

[Published section - Standing Waves: Why a String Has a Pitch at All](https://eyesunstrung.vip/articles/physics-math-and-music/#standing-waves-why-a-string-has-a-pitch-at-all)

Find “This is the single most consequential fact in this entire article, so it is worth stating plainly. A string does not vibrate at...”

- [ ] Correction. Revise this sentence and the repeated claim at line 356.

On an ideal string, whole-number multiples of the fundamental are allowed frequencies.
The way the string is set in motion determines how much energy each mode receives.
In the ideal model, a perfectly symmetric pluck at the midpoint leaves the even-numbered modes unexcited.
This agrees with the discussion of plucking position at line 381.

> An ideal string can vibrate at its fundamental frequency and at whole-number multiples of that frequency.
> When you pluck a string, you usually excite several of those vibrations at once.
> Which ones you hear, and how strongly you hear them, depends partly on where and how you pluck the string.

For the numerical list at lines 358 through 365, say that these are the first eight possible harmonics of an ideal string with a fundamental rounded to 82 Hz.
See [UNSW on strings, standing waves and harmonics](https://www.phys.unsw.edu.au/jw/strings.html).

### State the assumptions behind halving the vibrating length

[physics-math-and-music.md, lines 188 to 201](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L188-L201)

[Published section - What Sets the Fundamental Frequency](https://eyesunstrung.vip/articles/physics-math-and-music/#what-sets-the-fundamental-frequency)

Find “- Length - shorter string, higher pitch. Halve the length and you exactly double the frequency. This is what a fret does.”

- [ ] Qualification. Carry the same assumptions through line 215 and the explanation of fret placement.

For an ideal string, frequency varies inversely with vibrating length when tension and mass per unit length stay fixed.
Different strings on the same guitar can have nearly the same length but very different frequencies.

> If you keep the tension and the mass per unit length the same, halving the vibrating length doubles the frequency.
> That's approximately what happens at fret 12.

An ordinary one-fret move shortens the vibrating length by a much smaller amount.
The discussion of real strings at the end is a good place to return to this assumption.

### Identify the geometric sequence correctly

[physics-math-and-music.md, lines 234 to 245](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L234-L245)

[Published section - Adding versus Multiplying: Why Pitch Is Different from Temperature](https://eyesunstrung.vip/articles/physics-math-and-music/#adding-versus-multiplying-why-pitch-is-different-from-temperature)

Find “Musical scales are geometric sequences of frequency, which is why they feel like arithmetic sequences to the listener. Our...”

- [ ] Correction. Change both the paragraph and the glossary entry at line 636.

> In the equal-tempered chromatic scale, each step multiplies the frequency by the same number.
> That makes the frequencies a geometric sequence.
> A major scale uses two different sizes of step, so the multiplier changes.

A half step multiplies frequency by approximately 1.059463.
A whole step multiplies it by approximately 1.122462.
A major scale uses both.

### Keep the common divisor example within its scope

[physics-math-and-music.md, lines 265 to 278](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L265-L278)

[Published section - Periodicity and Common Multiples](https://eyesunstrung.vip/articles/physics-math-and-music/#periodicity-and-common-multiples)

Find “There is a shortcut. The combined wave repeats at a rate equal to the greatest common divisor of the two frequencies: the...”

- [ ] Qualification. Explain when the shortcut applies.

The 200 and 300 Hz example is correct.
Their combined waveform repeats 100 times per second, once every 10 milliseconds.
The first common frequency in their harmonic series is 600 Hz.
If the two sounds are pure sine waves, that shared upper harmonic needn't be physically present.
For an irrational frequency ratio there is no exact common period.
A short sentence limiting the calculation to the whole-number frequencies used in the examples is enough.

### Distinguish overtones from harmonics

[physics-math-and-music.md, lines 354 to 367](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L354-L367)

[Published section - The Harmonic Series](https://eyesunstrung.vip/articles/physics-math-and-music/#the-harmonic-series)

Find “The components above the fundamental are called overtones or upper harmonics. Be careful with the counting: the second harmonic...”

- [ ] Correction. Update line 367 and glossary line 621 together.

> An overtone is a component of the sound above its fundamental frequency.
> If its frequency is a whole-number multiple of the fundamental, it's also a harmonic.
> In an ideal harmonic series, the second harmonic is the first overtone.

This makes room for the later explanation of inharmonicity.
A real string can have overtones slightly higher than the exact harmonic frequencies.

### Include phase in the description of waveform

[physics-math-and-music.md, lines 375 to 381](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L375-L381)

[Published section - They Create Timbre](https://eyesunstrung.vip/articles/physics-math-and-music/#they-create-timbre)

Find “The Fourier theorem states that any repeating waveform, however complicated, can be built by adding sine waves whose...”

- [ ] Correction. Include relative phase when reconstructing a waveform.

> To reconstruct a repeating waveform, you need to know how strong each harmonic is and where each one is in its cycle relative to the others.

Two waveforms with the same harmonic amplitudes can have different shapes if the phases differ.
That doesn't imply every change of phase is easy to hear.
The plucking-position example makes a good transition back to the instrument.

### Separate roughness, blending, and musical resolution

[physics-math-and-music.md, lines 391 to 434](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L391-L434)

[Published section - Consonance and Dissonance](https://eyesunstrung.vip/articles/physics-math-and-music/#consonance-and-dissonance)

Find “There are three explanations for consonance. They are not rivals so much as three views of the same thing, and each captures...”

- [ ] Qualification. Present the explanations as contributing factors and revise the absolute claims at lines 418, 428, 430 and 434.

Three questions organize this section more clearly.

1. Do the sounds produce audible beating or roughness?
2. Do you hear them as one blended sound or as distinct notes?
3. Do you expect the music to move somewhere else?

Two sine waves close enough in frequency can sound rough without any upper harmonics.
Two harmonic series may allow shared frequencies even when the instrument produces very little energy at those frequencies.
An interval's effect also depends on the surrounding music, register, timbre, and the listener's experience.
Avoid extrapolating a universal preference or universal octave perception from one acoustic relationship.

> Some combinations of notes produce a rough or pulsing sound.
> Some blend so well that it's hard to pick out the individual notes.
> Whether you expect the music to move on also depends on what you've heard leading up to that point.

The [McDermott and colleagues study on cultural variation in consonance preferences](https://www.nature.com/articles/nature18635) supports caution about universal judgments of pleasantness.
It does not establish that beating or frequency ratios depend on culture.

### Resolve the contradiction about the wolf fifth

[physics-math-and-music.md, lines 456 to 458](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L456-L458)

[Published section - Pythagorean Tuning](https://eyesunstrung.vip/articles/physics-math-and-music/#pythagorean-tuning)

Find “Build everything from pure 3-to-2 fifths, and dump the entire comma into one interval. The result: eleven beautiful fifths and...”

- [ ] Correction. Qualify the claim that Pythagorean fourths and fifths are flawless.

> In this twelve-note arrangement, eleven fifths are pure.
> The remaining fifth takes the accumulated tuning error.
> The fourth you get by turning that fifth around is out of tune too.

Keep the 81 to 64 example.
It differs from 5 to 4 by a factor of 81 to 80, about 21.51 cents.

### Explain the practical limitation of just intonation

[physics-math-and-music.md, lines 460 to 464](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L460-L464)

[Published section - Just Intonation](https://eyesunstrung.vip/articles/physics-math-and-music/#just-intonation)

Find “The catch is that the tuning is only correct for one key. The whole steps are not all the same size: 9/8 and 10/9 both appear,...”

- [ ] Correction. Remove the absolute claim that just intonation cannot be built into frets.

A builder can choose fret positions for particular ratios.
The difficulty is getting all the desired pure intervals in every key on a fixed conventional fretboard.
Even within the particular scale listed here, the fifth from the second to the sixth degree is 40 to 27, a little narrower than 3 to 2.

> You can place frets to give particular intervals their pure ratios.
> The difficulty is keeping those intervals pure when you change keys or build chords on different notes of the scale.

### Correct the five-division approximation

[physics-math-and-music.md, lines 490 to 498](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L490-L498)

[Published section - Why Twelve Notes?](https://eyesunstrung.vip/articles/physics-math-and-music/#why-twelve-notes)

Find “- 3/5 is 0.6 - five-note equal division, off by about 17 cents. Crude but recognizable.”

- [ ] Correction. Change “about 17 cents” to “about 18 cents sharp.”

Three fifths of an octave is 720 cents.
A pure fifth is approximately 701.955 cents.
The difference is about 18.045 cents.

The other checked differences from the pure fifth are as follows.

- Four steps out of seven are about 16.24 cents flat.
- Seven steps out of twelve are about 1.955 cents flat.
- Twenty-four steps out of forty-one are about 0.48 cents sharp.
- Thirty-one steps out of fifty-three are about 0.07 cents flat.

These compare approximations to a fifth.
“Mathematically superior” needs a criterion, since improving fifths doesn't settle every question about a tuning system.

### Replace the proposed derivation of the major scale

[physics-math-and-music.md, lines 502 to 510](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L502-L510)

[Published section - Why Major and Minor Sound the Way They Do](https://eyesunstrung.vip/articles/physics-math-and-music/#why-major-and-minor-sound-the-way-they-do)

Find “Why the major scale's pattern? Look at what it contains. Relative to doh, it includes the perfect fifth at 7 semitones, the...”

- [ ] Correction. Separate the acoustics of a major triad from the construction of a major scale.

Take the first nine harmonics of C and move each into the same octave.
To the nearest equal-tempered pitch the order is C, C, G, C, E, G, B flat, C, D.
The seventh harmonic is about 31 cents below an equal-tempered B flat.
B flat isn't in C major, and F, A, and B natural haven't appeared.
Rounding the early harmonics doesn't directly give the major scale.

A useful alternative connects this article to Introducing Keys.

> One way to build the notes of C major is to start with three major chords.
>
> - F major contains F, A, and C.
> - C major contains C, E, and G.
> - G major contains G, B, and D.
>
> Take each note once and put the notes in order starting with C.
> You get C, D, E, F, G, A, and B.
> Those are the notes of C major.

Call this a construction, without claiming it establishes the historical origin of the scale.
Keep the separate observation that harmonics 4, 5, and 6 give the proportions of a pure major triad.

### Let the listener hear a settled minor chord

[physics-math-and-music.md, lines 508 to 510](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L508-L510)

[Published section - Why Major and Minor Sound the Way They Do](https://eyesunstrung.vip/articles/physics-math-and-music/#why-major-and-minor-sound-the-way-they-do)

Find “The minor scale keeps the fifth and the fourth but swaps the major third for a minor third. Play a major triad and it sits...”

- [ ] Qualification. Remove the implication that a minor triad inherently needs to resolve or that only major chords occur in harmonic relationships.

A minor can be completely settled in the key of A minor.
A pure minor triad also has a whole-number representation, 10 to 12 to 15.
That alone cannot tell us which chord someone will hear as sad.

> Play E major followed by A minor.
> Listen for the sense of arriving home on A minor.
> Major and minor have different sounds, but either can sound settled in the right setting.

Refer readers to the raised seventh in [Introducing Keys](https://eyesunstrung.vip/articles/introducing-keys/#the-raised-seventh).

### Avoid promising that pentatonic notes can never clash

[physics-math-and-music.md, lines 514 to 524](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L514-L524)

[Published section - Other Scales](https://eyesunstrung.vip/articles/physics-math-and-music/#other-scales)

Find “- Major pentatonic - five notes, with step pattern 2, 2, 3, 2, 3. It is the major scale with the two half-step-forming notes...”

- [ ] Correction. Limit the no-half-step description to the common major and minor pentatonic scales discussed here.

> The major pentatonic scale leaves out the fourth and seventh degrees of the major scale.
> None of the remaining notes are a half step apart.
> Which notes sound settled still depends on the chord you're playing over.

Use the same qualification in Practicing Scales, Including Pentatonics.
The example there uses D major and E major to show why an omitted note can be useful.

### Distinguish fixed frets from playable pitches

[physics-math-and-music.md, lines 526 to 532](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L526-L532)

[Published section - Other Scales](https://eyesunstrung.vip/articles/physics-math-and-music/#other-scales)

Find “- Arabic and Turkish maqam systems use intervals of roughly three quarters of a tone, which simply do not exist on a standard...”

- [ ] Qualification. Explain what ordinary fret placement leaves out.

> A standard guitar doesn't have a separate fret for every pitch used in these traditions.
> A player can reach pitches between frets by bending a string or using a slide.

Avoid implying that every maqam uses the same fixed subdivision.
If retaining the wider cultural survey, link to a specialist introduction such as [MaqamWorld's guide to Arabic maqam](https://www.maqamworld.com/en/maqam.php).

### Reverse the direction of the rule of 18 error

[physics-math-and-music.md, lines 538 to 556](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L538-L556)

[Published section - Where the Frets Are](https://eyesunstrung.vip/articles/physics-math-and-music/#where-the-frets-are)

Find “- Old luthiers used the "rule of 18", placing each fret one eighteenth of the remaining length along. The exact figure is...”

- [ ] Correction. Change “slightly sharp” to “slightly flat” in the idealized calculation.
- [ ] Correction. Describe 17.817 as an approximation and round only at the end.

The historical procedure shortens the remaining length by one eighteenth at each step.
That leaves seventeen eighteenths vibrating, so the frequency rises by a factor of 18 divided by 17, about 1.058824.
The equal-tempered factor is about 1.059463.
The historical multiplier is smaller, so the note is flat.

To check the accumulated error:

1. Divide 18 by 17.
2. Take the base-2 logarithm of the result.
3. Multiply by 1,200 to get about 98.955 cents per fret.
4. Multiply by 12 to get about 1,187.455 cents.
5. Subtract 1,200 to get about 12.545 cents flat.

> The rule of 18 is a close approximation.
> On an ideal string it leaves the note at fret 12 about twelve and a half cents flat.

Keep the earlier five steps for placing a modern fret.
See [R.M. Mottola on calculating fret positions](https://www.liutaiomottola.com/formulae/fret.htm).

### Explain what survives a light touch

[physics-math-and-music.md, lines 558 to 567](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L558-L567)

[Published section - Touching the String: Natural Harmonics](https://eyesunstrung.vip/articles/physics-math-and-music/#touching-the-string-natural-harmonics)

Find “- Twelfth fret, the halfway point - leaves the second harmonic, one octave above the open string.”

- [ ] Correction. Identify the lowest surviving harmonic and allow for its multiples.
- [ ] Qualification. Use “near” for the fret landmarks and explain where to touch.

> Touch the string lightly over the metal bar at fret 12.
> Pluck the string and lift your finger away.
> At the midpoint, the second, fourth, sixth, and other even-numbered harmonics can still sound.
> The lowest of these usually gives you the pitch you hear, an octave above the open string.

At a third of the length from the nut, near fret 7, the third, sixth, ninth, and higher multiples of three can sound.
At a quarter of the length, near fret 5, the lowest surviving harmonic is the fourth.
At a fifth of the length, near fret 4, it's the fifth.
Those last three fret wires don't fall exactly on the mathematical nodes.
On a real guitar, let the reader move a fingertip slightly along the string to find the clearest sound.

Ordinary fretting calls for pressing on the headstock side of a fret.
Sounding a harmonic calls for a light touch at the node.
Make that difference explicit for anyone jumping directly to this heading.

### Correct the string pairs and direction of harmonic tuning error

[physics-math-and-music.md, lines 569 to 573](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L569-L573)

[Published section - Tuning by Beats](https://eyesunstrung.vip/articles/physics-math-and-music/#tuning-by-beats)

Find “The classic harmonic-tuning method: play the fifth-fret harmonic on one string and the seventh-fret harmonic on the next string...”

- [ ] Correction. Exclude the G and B pair from the fifth-fret and seventh-fret comparison.
- [ ] Correction. Change the direction of the theoretical drift to flat when tuning from thicker to thinner.
- [ ] Correction. Remove the ten-cent estimate across five successive intervals and the identification of that total with the Pythagorean comma.

The harmonic near fret 5 has four times the thicker string's fundamental frequency.
The harmonic near fret 7 has three times the thinner string's fundamental.
For them to match, the thinner string must vibrate four thirds as fast as the thicker one.
That's a pure fourth.

A pure fourth is about 498.045 cents.
An equal-tempered fourth is 500 cents.
Starting with a fixed low E, each ideal pure fourth puts the next thinner string about 1.955 cents flat relative to the equal-tempered target.
Three such comparisons from E to A to D to G accumulate about 5.865 cents flat.
Stop the chain there.
The next interval to B is a major third, four semitones.

The Pythagorean comma is the difference between twelve pure fifths and seven octaves, about 23.46 cents.
Keep that explanation in Part 3.
Real strings introduce stiffness, compensation, and other effects, so the ideal calculation is not a prediction of every guitar's measured error.

Suggested replacement for the section:

> On two neighboring strings tuned a fourth apart, the fifth-fret harmonic of the thicker string and the seventh-fret harmonic of the thinner string are nearly the same pitch.
>
> This works for E and A, A and D, D and G, and B and E.
> It doesn't work for G and B, because those strings are tuned a major third apart.
> To compare G and B, press the third string at fret 4 in the usual way and compare that note with the open second string.
>
> Matching the two harmonics exactly gives a pure fourth on ideal strings.
> That's about two cents narrower than the fourth used in equal temperament.
> If you tune from the thick strings toward the thin ones this way, the notes tend to go slightly flat.
>
> Real strings introduce small differences of their own.
> Check the open strings with a tuner when you're finished.

See [UNSW on complications with harmonic tuning](https://www.phys.unsw.edu.au/jw/strings.html#complications) and [the open-string comparisons in Notes and Scales on the Guitar](https://eyesunstrung.vip/articles/notes-and-scales-on-the-guitar/#from-one-string-to-the-next).

### Count the spaces between six strings

[physics-math-and-music.md, lines 581 to 585](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L581-L585)

[Published section - Why Standard Tuning Has That One Odd Gap](https://eyesunstrung.vip/articles/physics-math-and-music/#why-standard-tuning-has-that-one-odd-gap)

Find “Standard tuning is E, A, D, G, B, E from lowest to highest. The gaps are five semitones, five, five, four, five. Five of the...”

- [ ] Correction. Replace “Five of the six intervals” with “Four of the five intervals.”

> Six strings have five gaps between neighboring strings.
> From the sixth string to the first, the gaps are five, five, five, four, and five half steps.
> Four are perfect fourths.
> The gap between G and B is a major third.

Keep the ergonomic benefit as an explanation of what the tuning allows.
Avoid claiming certainty about a single historical decision behind standard tuning.

### Finish the physics glossary pass

[physics-math-and-music.md, lines 599 to 677](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/physics-math-and-music.md#L599-L677)

[Published section - Glossary of Terms](https://eyesunstrung.vip/articles/physics-math-and-music/#glossary-of-terms)

Find “- Sine wave - the simplest oscillation, containing a single frequency and no harmonics.”

- [ ] Correction. Define a sine wave as having a single frequency and no higher harmonics.
- [ ] Correction. Update the entries for amplitude, overtone, and geometric sequence at lines 603, 621, and 636.
- [ ] Qualification. Limit the common divisor and multiple entries at lines 637 and 639 to the examples with exact whole-number frequencies.
- [ ] Qualification. Match the key and semitone entries at lines 655 and 669 to the explanations in the later articles.

A sine wave's only frequency is its fundamental, also called its first harmonic.
The word “higher” avoids contradicting that terminology.
Search the article for “no harmonics” to catch the same issue at line 430.

### Physics prose to shorten

- [ ] Optional improvement. Cut claims about how exciting or important a result is when the example makes the point.

Candidates include “the single most consequential fact” at line 184 and “something almost magical happens” at line 442.
The first example could lead directly into the definition of the harmonic series.
The second could start with the calculation comparing twelve fifths with seven octaves.
Keep your decision on the legacy Part headings separate from this prose edit.

## Meet the Acoustic Guitar

Edit content/articles/meet-the-acoustic-guitar.md in eyesunstrung.

[Read Meet the Acoustic Guitar on eyesunstrung](https://eyesunstrung.vip/articles/meet-the-acoustic-guitar/) or [open the reviewed meet-the-acoustic-guitar.md on GitHub](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/meet-the-acoustic-guitar.md).

This is the strongest model for the tactile descriptions.
Keep the hanging orientation, the definition of the front, the stable thin-string and thick-string directions, and the distinction between rising pitch and physical height.

### Explain the job of bridge pins

[meet-the-acoustic-guitar.md, lines 52 to 64](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/meet-the-acoustic-guitar.md#L52-L64)

[Published section - The Body](https://eyesunstrung.vip/articles/meet-the-acoustic-guitar/#the-body)

Find “Leave the bridge pins where they are, since pulling one releases its string.”

- [ ] Qualification. Revise the claim that removing a pin necessarily releases a string.
- [ ] Qualification. Update the bridge pins entry at line 194 and allow for guitars without pins.

In a conventional pin bridge, a properly seated ball end bears against the bridge plate inside the guitar.
The pin helps locate and retain it.
The useful instruction is to leave the pins alone while the strings are under tension.

> On many steel-string guitars you'll feel six small pegs just beyond the saddle, on the side away from the soundhole.
> These are the bridge pins.
> They help hold the ends of the strings in place inside the guitar.
> Leave them where they are while the strings are under tension.

### Allow for differences in construction

[meet-the-acoustic-guitar.md, lines 62 to 75](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/meet-the-acoustic-guitar.md#L62-L75)

[Published section - The Body](https://eyesunstrung.vip/articles/meet-the-acoustic-guitar/#the-body)

Find “Strings 3, 4, 5, and 6 are wound with fine wire to increase their mass.”

- [ ] Qualification. Add “usually” to the claims about the strap button, its material, and the wound third string.

Most steel-string acoustic sets have a wound third string, but plain thirds exist.
Endpins can be made of other materials or combined with an output jack.
A missing landmark shouldn't make a reader think they've lost their place.
Update the strap button definition at line 205 too.

### Expand the bump dot example in your own voice

[meet-the-acoustic-guitar.md, lines 113 to 116](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/meet-the-acoustic-guitar.md#L113-L116)

[Published section - The Neck](https://eyesunstrung.vip/articles/meet-the-acoustic-guitar/#the-neck)

Find “I have silicone bump dots on my guitar at the same places as those visual dots.”

- [ ] Optional improvement. Add details from the instrument you actually use.

Which frets did you mark?
Are the dots on the neck edge, back, or fretboard?
How do you distinguish fret 12 from other marked frets?
Can you slide past a marker comfortably?
Do you use the dot while moving or only to confirm where you've landed?
A short account based on experience would be more useful than a generic recommendation about where everyone should put markers.

### Keep the touch tour moving in one direction

[meet-the-acoustic-guitar.md, lines 158 to 173](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/meet-the-acoustic-guitar.md#L158-L173)

[Published section - Exploring a Guitar by Touch](https://eyesunstrung.vip/articles/meet-the-acoustic-guitar/#exploring-a-guitar-by-touch)

Find “4. Follow one string from the bridge, across the soundhole, and along the neck to the headstock.”

- [ ] Optional improvement. Replace steps 4 through 6 so the reader doesn't travel past the neck joint and have to come back.
- [ ] Safety. Repeat the sharp-wire warning within the tour, before the reader reaches the tuning posts.

A reader may jump here without reading The Headstock.
Keep the existing opening orientation, body exploration, and final vibration check.
Use these steps for the middle of the tour.

> 1. Follow a string from the bridge across the soundhole until you reach the neck.
> 2. Find where the neck joins the body.
> 3. Count several frets toward the headstock and notice how the spaces get wider.
> 4. Continue until you find the nut, the hard strip with a groove for each string.
> 5. Take care near the tuning posts because the cut string ends can be sharp.
> 6. Find the tuning machines without turning the knobs.

### Limit the generalization about nylon-string guitars

[meet-the-acoustic-guitar.md, lines 175 to 187](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/meet-the-acoustic-guitar.md#L175-L187)

[Published section - Other Kinds of Acoustic Guitar](https://eyesunstrung.vip/articles/meet-the-acoustic-guitar/#other-kinds-of-acoustic-guitar)

Find “Both types are held and played the same way, so everything about playing applies to either, though a pick is not generally used...”

- [ ] Qualification. Describe a typical classical guitar and allow for other nylon-string designs.

A wider neck, slotted headstock, and tie bridge are common features of a traditional classical guitar.
The basic fret and string directions carry over, while posture and right-hand technique can differ.
Avoid promising that every playing instruction applies unchanged.
If describing exactly which way the knobs project, check an actual example first.

## Posture and Technique

Edit content/articles/posture-and-technique.md in eyesunstrung.

[Read Posture and Technique on eyesunstrung](https://eyesunstrung.vip/articles/posture-and-technique/) or [open the reviewed posture-and-technique.md on GitHub](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/posture-and-technique.md).

Keep the hand-shaping exercise away from the instrument, the comparison of sitting positions, the pressure experiment, and the emphasis on relaxation.
The most important edit is to make the first four-finger exercise playable exactly as written.

### Make the first four notes audible

[posture-and-technique.md, lines 103 to 124](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/posture-and-technique.md#L103-L124)

[Published section - Placing the Hand on the Neck](https://eyesunstrung.vip/articles/posture-and-technique/#placing-the-hand-on-the-neck)

Find “Now play each note in turn, index, middle, ring, then pinky, and listen.”

- [ ] Correction. Specify when to release or add each finger on the third string.

With all four fingers pressing at frets 5, 6, 7, and 8, fret 8 determines the sounding length.
Repeatedly plucking without changing contact produces the same pitch.
Use the existing hand placement to demonstrate why.

> With all four fingers pressing the string, the note at fret 8 is the one you'll hear.
> The fret nearest the body determines the vibrating length of the string.
>
> 1. Pluck the third string with all four fingers in place.
> 2. Lift your pinky and pluck again.
> 3. Lift your ring finger and pluck again.
> 4. Lift your middle finger and pluck again.
>
> Each note is a little lower than the one before it.
> Now add your middle finger, ring finger, and pinky one at a time, plucking after each finger lands.

In standard tuning, the descending notes are E flat, D, D flat, and C.
The student doesn't need those names yet.
If you'd prefer an ascending exercise, begin with just the index finger pressing and keep the other three poised over their frets.

### Give pressure and thumb position a listening check

[posture-and-technique.md, lines 146 to 175](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/posture-and-technique.md#L146-L175)

[Published section - How Hard to Press](https://eyesunstrung.vip/articles/posture-and-technique/#how-hard-to-press)

Find “Press only as hard as you need to for a clear note.”

- [ ] Optional improvement. Keep the minimum-pressure experiment and add what squeezing can do to pitch.
- [ ] Qualification. Allow the thumb, elbow, and wrist to adjust as the player changes strings and chords.

> Once the note is clear, press a little harder and listen.
> On some guitars the pitch rises slightly.
> Ease off again until you're using only enough pressure to keep the note clear.

A comfortable thumb position is a starting point.
Maintaining a note while lifting the thumb isn't proof that the whole arm is relaxed.
Don't ask the reader to force a particular angle or stretch.

### Correct the Spanish finger name

[posture-and-technique.md, lines 204 to 216](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/posture-and-technique.md#L204-L216)

[Published section - Which Finger Plays Which String](https://eyesunstrung.vip/articles/posture-and-technique/#which-finger-plays-which-string)

Find “Fingerpicking music often labels these fingers p, i, m, and a, from their Spanish names: pulgar for the thumb, then indice,...”

- [ ] Correction. Change “indice” to “índice.”

Keep the letters p, i, m, and a paired with pulgar, índice, medio, and anular.
They give the reader useful vocabulary for other fingerstyle materials.

### Describe one relaxed free stroke

[posture-and-technique.md, lines 218 to 233](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/posture-and-technique.md#L218-L233)

[Published section - The Plucking Motion](https://eyesunstrung.vip/articles/posture-and-technique/#the-plucking-motion)

Find “The fingertip catches the string, pulls it slightly up and away from the front of the guitar, and lets it go.”

- [ ] Qualification. Avoid teaching an exaggerated outward pull that can snap the string against the frets.

> Rest the tip of your index finger against the third string.
> Curl the finger gently toward your palm until the string slips past your fingertip.
> Let your finger clear the next string and relax.
> This is one way to play a free stroke.

If you introduce the name, add a glossary entry.
A rest stroke can intentionally finish against an adjacent string.
The free stroke is one useful starting technique.

### Define strumming directions before the first example

[posture-and-technique.md, lines 235 to 244](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/posture-and-technique.md#L235-L244)

[Published section - Strumming With Your Hand](https://eyesunstrung.vip/articles/posture-and-technique/#strumming-with-your-hand)

Find “I strum down with the backs of the fingernails of my index, middle, and ring fingers, and up with my thumb.”

- [ ] Optional improvement. Move the definition from lines 284 through 288 to the first mention of a down strum.

> For strumming, down means toward the floor, from thicker strings toward thinner strings.
> Up means toward the ceiling, from thinner strings toward thicker strings.

This temporary frame differs from the hanging orientation used to describe the body.
Leave your own description of how you strum intact.

### Give the beat and the offbeat separate names

[posture-and-technique.md, lines 290 to 297](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/posture-and-technique.md#L290-L297)

[Published section - The Forearm Keeps Time](https://eyesunstrung.vip/articles/posture-and-technique/#the-forearm-keeps-time)

Find “Each down and up usually matches the beat of the song.”

- [ ] Clarification. Say exactly which stroke goes on each count.

> Count one and two and three and four and.
> Strum down on each number and up on each “and.”
> Each number is a beat.
> The up strum falls halfway between beats.

For a second pass, keep the same hand motion and miss the strings on each “and.”
The reader can hear that the timing stays steady.
This example uses two even strokes per beat.
Other subdivisions are possible.

### Keep the broom analogy and drop the fixed angle

[posture-and-technique.md, lines 299 to 319](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/posture-and-technique.md#L299-L319)

[Published section - The Wrist Sweeps the Pick](https://eyesunstrung.vip/articles/posture-and-technique/#the-wrist-sweeps-the-pick)

Find “The part you hold leads, and the tip trails slightly behind it, so the pick meets the strings at an angle, around 45 degrees,...”

- [ ] Optional improvement. Replace the 45-degree target with a tactile check.

> Let the part of the pick you're holding lead the stroke.
> The tip trails a little behind.
> If it catches, try letting less of the tip reach between the strings and loosen your grip slightly.

The original angle doesn't identify the plane of rotation.
The important feedback is whether the pick moves freely across the strings in both directions.

### Clarify when to stop

[posture-and-technique.md, lines 340 to 351](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/posture-and-technique.md#L340-L351)

[Published section - Avoiding Strain](https://eyesunstrung.vip/articles/posture-and-technique/#avoiding-strain)

Find “Sore fingertips are normal for the first week or two of regular playing.”

- [ ] Qualification. Distinguish mild fingertip tenderness from pain and avoid promising a recovery schedule.

> Your fingertips may be tender when you start playing steel strings.
> Stop if you feel pain, tingling, or numbness, or if you find yourself forcing a stretch.
> Take a break and check your position before trying again.

Avoid implying that continuing through pain is necessary to toughen the skin.
Keep the short-session and rest advice.

## Notes and Scales on the Guitar

Edit content/articles/notes-and-scales-on-the-guitar.md in eyesunstrung.

[Read Notes and Scales on the Guitar on eyesunstrung](https://eyesunstrung.vip/articles/notes-and-scales-on-the-guitar/) or [open the reviewed notes-and-scales-on-the-guitar.md on GitHub](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/notes-and-scales-on-the-guitar.md).

The open-string pitches, low E and A fret lists, octave numbering, one-string scales, and matching pitches between strings check out.
Keep the B to C and E to F shortcut and the explanation of why each letter appears once in a major scale.

### Define the smallest step within the system being taught

[notes-and-scales-on-the-guitar.md, lines 36 to 44](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/notes-and-scales-on-the-guitar.md#L36-L44)

[Published section - Half Steps and Whole Steps](https://eyesunstrung.vip/articles/notes-and-scales-on-the-guitar/#half-steps-and-whole-steps)

Find “The smallest step in Western music is the half step, also called a semitone.”

- [ ] Qualification. Update line 39 and the half step entry at line 336.

> In the twelve-note system used here, the smallest step is a half step, also called a semitone.
> On a standard guitar, that's the distance in pitch from one fret to the next on the same string.

Bends, slides, and other musical practices can produce pitches between those fret positions.
You don't need a discussion of microtonality here.

### Distinguish accidentals from note names

[notes-and-scales-on-the-guitar.md, lines 55 to 74](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/notes-and-scales-on-the-guitar.md#L55-L74)

[Published section - Sharps and Flats](https://eyesunstrung.vip/articles/notes-and-scales-on-the-guitar/#sharps-and-flats)

Find “Sharps and flats are called accidentals.”

- [ ] Correction. Include the natural sign and update the glossary at line 333.

> Accidentals are signs that change the pitch a written note would otherwise have.
> The most common are the sharp, flat, and natural.
> A natural sign cancels a sharp or flat that would otherwise apply.

Double sharps and double flats exist.
They can wait until the reader needs them.
The distinction between a key signature and an accidental will help in Introducing Keys.

### Distinguish musical symbols from keyboard substitutes

[notes-and-scales-on-the-guitar.md, lines 76 to 78](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/notes-and-scales-on-the-guitar.md#L76-L78)

[Published section - Sharps and Flats](https://eyesunstrung.vip/articles/notes-and-scales-on-the-guitar/#sharps-and-flats)

Find “In print, the sharp sign is the same character as the hash or number sign, and the flat sign is a lowercase b.”

- [ ] Correction. Replace the claim that sharp and hash are the same character and flat is the letter b.

The four characters have distinct Unicode values.
Each item names the character in words so the symbol doesn't have to be spoken correctly.

- Musical sharp sign, ♯, Unicode U+266F.
- Number sign or hash, #, Unicode U+0023.
- Musical flat sign, ♭, Unicode U+266D.
- Lowercase letter b, Unicode U+0062.

> Music has its own signs for sharp and flat.
> In plain text, people often substitute the number sign for a sharp and a lowercase b for a flat.
> Depending on the characters and your screen reader settings, you might hear “C sharp,” “C number,” “C hash,” or just “C.”

“B flat” could also be announced as two letters when written Bb.
Keep spelling the note names out in running text.
Test the four cases with your usual synthesizer if you want to describe a specific NVDA result.
See the Unicode charts for [musical symbols in Miscellaneous Symbols](https://www.unicode.org/charts/PDF/U2600.pdf) and [Basic Latin](https://www.unicode.org/charts/PDF/U0000.pdf).

### Keep the open-string tuning comparison

[notes-and-scales-on-the-guitar.md, lines 178 to 196](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/notes-and-scales-on-the-guitar.md#L178-L196)

[Published section - From One String to the Next](https://eyesunstrung.vip/articles/notes-and-scales-on-the-guitar/#from-one-string-to-the-next)

Find “- Third string, fret 4 - B, the same as the open second string.”

- [ ] Cross-check. Retain fret 4 on the third string and point back here from the corrected physics article.

The ordinary fretted comparisons, from string 6 to string 2, use frets 5, 5, 5, 4, and 5.
Each should match the next thinner string played open.
These instructions correctly handle the G to B gap.
The three D examples at line 195 are all D3.

### Let the reader hear the octave number in unstrung

[notes-and-scales-on-the-guitar.md, lines 198 to 227](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/notes-and-scales-on-the-guitar.md#L198-L227)

[Published section - Precise Note Names](https://eyesunstrung.vip/articles/notes-and-scales-on-the-guitar/#precise-note-names)

Find “For example, open string 6 is tuned to E2.”

- [ ] Optional improvement. Add a short tuner exercise after the list of open-string pitches.

> If you have unstrung open, choose Tuner from the menu and start it.
> Pluck the open sixth string and let it ring.
> On a guitar in standard tuning, you're listening for E2.
> Now try the open first string.
> Its note is E4, two octaves higher.

Link to [the tuner in unstrung](https://eyesunstrung.vip/unstrung/docs/features/#tuner).
Mention that the browser may request microphone permission.
This is a listening exercise.
A beginner doesn't need to turn a tuning knob to try it.
The six expected notes are E2, A2, D3, G3, B3, and E4.

### Bridge the terms root and tonic

[notes-and-scales-on-the-guitar.md, lines 229 to 239](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/notes-and-scales-on-the-guitar.md#L229-L239)

[Published section - Musical Scales](https://eyesunstrung.vip/articles/notes-and-scales-on-the-guitar/#musical-scales)

Find “The starting note is called the root, and it gives the scale its name, so a major scale starting on G is the G major scale.”

- [ ] Clarification. Introduce both words and align glossary lines 345 and 346 with Introducing Keys.

> Guitarists often call the first note of a scale its root.
> You'll also hear it called the tonic.
> The tonic is the note that sounds like home in the key.
> A chord has its own root, which can be a different note.

The D minor chord in C major has D as its root while C remains the tonic of the key.
A scale can be played descending or over several octaves.
Describe the one-octave ascending form as the exercise used here.

### One-string answers for checking edits

Each list starts on the indicated string and includes the last note an octave higher.

- A major on string 5 uses the open string, then frets 2, 4, 5, 7, 9, 11, and 12.
- A natural minor on string 5 uses the open string, then frets 2, 3, 5, 7, 8, 10, and 12.
- C major on string 2 uses frets 1, 3, 5, 6, 8, 10, 12, and 13.
- G major on string 6 uses frets 3, 5, 7, 8, 10, 12, 14, and 15.
- B natural minor on string 5 uses frets 2, 4, 5, 7, 9, 10, 12, and 14.

## Introducing Chords

Edit content/articles/introducing-chords.md in eyesunstrung.

[Read Introducing Chords on eyesunstrung](https://eyesunstrung.vip/articles/introducing-chords/) or [open the reviewed introducing-chords.md on GitHub](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-chords.md).

The braille analogy, one-string comparison of major and minor, and practical analysis of anchor and guide fingers are worth keeping.
All nine chord shapes produce the intended notes.
The alternative fingerings, anchors, and guide movements agree with the string and fret descriptions.

### Set the scope of the chord definition

[introducing-chords.md, lines 16 to 36](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-chords.md#L16-L36)

[Published section - What a Chord Is](https://eyesunstrung.vip/articles/introducing-chords/#what-a-chord-is)

Find “A chord is three or more different notes played at the same time.”

- [ ] Qualification. Limit the three-note definition to the triads being taught and revise glossary line 520.
- [ ] Correction. Restrict the statement about six strings at line 34 to the examples in this article.

> The chords in this article use three different note names.
> When you strum six strings, some of those notes occur in more than one octave.

A six-string extended chord can have six distinct note names.
A two-note power chord usually has a root and a fifth, sometimes with an octave doubling, and leaves out the third.
A brief mention is enough if you want to account for the word “chord” in that familiar name.
Keep the later explanation that you can sound chord tones successively as an arpeggio.

### Link to the chord library instructions

[introducing-chords.md, line 153](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-chords.md#L153)

[Published section - Eight Open Chords](https://eyesunstrung.vip/articles/introducing-chords/#eight-open-chords)

Find “You can hear each of them, and read their fingerings, in the chord library in unstrung.”

- [ ] Optional improvement. Distinguish the explanation of why the library exists from the instructions for finding a fingering.

The current link leads to the high-level account in What Is unstrung?.
That page provides useful motivation.
For the actual controls, add a link to [how to use the chord library](https://eyesunstrung.vip/unstrung/docs/features/#chord-library).
The four-string F shape is in the library under common alternatives.

### Check only the strings intended to sound

[introducing-chords.md, lines 173 to 182](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-chords.md#L173-L182)

[Published section - Checking a Chord String by String](https://eyesunstrung.vip/articles/introducing-chords/#checking-a-chord-string-by-string)

Find “Once your fingers are in place, pluck each string on its own, from the sixth to the first.”

- [ ] Correction. Replace the instruction to start every chord check on the sixth string.

> Start with the thickest string you're supposed to play for that chord.
> Pluck each string in turn through the first string.
> If a note buzzes, check how close your fingertip is to the fret before pressing harder.

For D major, start with string 4.
For C major, start with string 5.
An open string omitted from a strum can still ring when deliberately plucked.
Teaching someone to mute an unwanted string is a separate exercise.

### Make A minor to C major the first complete change

[introducing-chords.md, lines 379 to 389](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-chords.md#L379-L389)

[Published section - Anchor Fingers](https://eyesunstrung.vip/articles/introducing-chords/#anchor-fingers)

Find “A minor to C major has two anchors.”

- [ ] Optional improvement. Turn the two-anchor example into a short guided practice sequence.

> 1. Make the A minor chord and pluck strings 5 through 1 one at a time.
> 2. Leave your index finger on string 2 at fret 1 and your middle finger on string 4 at fret 2.
> 3. Move your ring finger from string 3 at fret 2 to string 5 at fret 3.
> 4. Pluck strings 5 through 1 again and check that the open third string rings.
> 5. Strum C major starting on string 5.
> 6. Move your ring finger back to string 3 at fret 2 and strum A minor.

The two anchored notes are C and E.
The bass note changes from A to C and the newly open third string sounds G.
That gives the reader something specific to listen for.

### Identify both G major fingerings in the library

[introducing-chords.md, lines 412 to 449](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-chords.md#L412-L449)

[Published section - Two Ways to Play G](https://eyesunstrung.vip/articles/introducing-chords/#two-ways-to-play-g)

Find “It's the one unstrung's chord library lists, and it's often the first one people are shown.”

- [ ] Clarification. Say that unstrung includes both ways of fingering the same G major voicing.

In the reviewed library, the first entry uses middle, index, and ring on strings 6, 5, and 1.
The second uses ring, middle, and pinky, your preferred choice.
The frets and sounding notes are identical.
Avoid depending on entry order in the article, since a library update could change it.

### Identify both A major fingerings in the library

[introducing-chords.md, lines 451 to 474](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-chords.md#L451-L474)

[Published section - Two Ways to Play A](https://eyesunstrung.vip/articles/introducing-chords/#two-ways-to-play-a)

Find “The other fingering is the natural order of the fingers, and it's the one unstrung's chord library lists.”

- [ ] Clarification. Say that both A fingerings are available too.

On strings 4, 3, and 2 at fret 2, the first entry uses index, middle, and ring.
The second uses middle, index, and ring.
Your choice keeps the index finger on string 3 through the D, A, and E changes.
Keep that explanation of why a player might choose it.

> unstrung's chord library includes both fingerings.
> They'll sound the same.
> Compare where your fingers have to go when you change to the next chord.

The app groups choices under Voicing Options.
The article's distinction between a fingering and a voicing is useful even when two options in the app sound the same.
See [the reviewed chord data](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/src/assets/chords/chord-library.json) and [the live chord library data](https://eyesunstrung.vip/unstrung/app/chord-library.json).

### Connect the promised lesson on keys

[introducing-chords.md, lines 485 to 495](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-chords.md#L485-L495)

[Published section - Chords That Often Go Together](https://eyesunstrung.vip/articles/introducing-chords/#chords-that-often-go-together)

Find “Keys are a subject for another article.”

- [ ] Optional improvement. Replace the placeholder about a future article with a direct link to [Introducing Keys](https://eyesunstrung.vip/articles/introducing-keys/).

All four chord groups fit the keys given in the later article.
A direct link helps readers who arrive through a search or jump straight to this heading.

### Chord notes for checking edits

The following pitches run from the thickest string played to the first string.
Octave numbers identify every repeated note precisely.
The first note in each shape is the root.

- G major starts on string 6 and sounds G2, B2, D3, G3, B3, G4.
- C major starts on string 5 and sounds C3, E3, G3, C4, E4.
- D major starts on string 4 and sounds D3, A3, D4, F sharp 4.
- A major starts on string 5 and sounds A2, E3, A3, C sharp 4, E4.
- E major starts on string 6 and sounds E2, B2, E3, G sharp 3, B3, E4.
- E minor starts on string 6 and sounds E2, B2, E3, G3, B3, E4.
- A minor starts on string 5 and sounds A2, E3, A3, C4, E4.
- D minor starts on string 4 and sounds D3, A3, D4, F4.
- Four-string F major starts on string 4 and sounds F3, A3, C4, F4.

## Introducing Keys

Edit content/articles/introducing-keys.md in eyesunstrung.

[Read Introducing Keys on eyesunstrung](https://eyesunstrung.vip/articles/introducing-keys/) or [open the reviewed introducing-keys.md on GitHub](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md).

The worked C, A, and F major examples, E and D minor examples, and the actual sharp and flat key lists are correct.
Keep the derivations, the clock-face description, and your dry aside about A minor.
The main revision is to distinguish a key from the seven notes used to introduce it.

### Introduce the tonic without restricting the whole song

[introducing-keys.md, lines 22 to 50](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L22-L50)

[Published section - What a Key Is](https://eyesunstrung.vip/articles/introducing-keys/#what-a-key-is)

Find “A key is a home note and the set of notes that go with it.”

- [ ] Qualification. Revise the first definition, Key and Scale, and glossary line 403 together.

> A key tells you which note feels like home and whether the music is organized around a major or minor scale.
> That scale gives you the notes you're most likely to encounter.
> A song can use other notes and still be in the same key.

The Twinkle, Twinkle example demonstrates the pull toward the tonic well.
Use “often” or “can” for descriptions of endings.
A melody can sound complete on another note of the tonic chord, and a song can deliberately leave a listener waiting.

### Allow for a key signature with no sharps or flats

[introducing-keys.md, lines 106 to 111](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L106-L111)

[Published section - Sharps or Flats](https://eyesunstrung.vip/articles/introducing-keys/#sharps-or-flats)

Find “Each major key uses sharps or flats, never both.”

- [ ] Correction. Include C major as a case with neither.
- [ ] Clarification. Distinguish the default notes in a key signature from extra accidentals in a piece.

> C major has no sharps or flats in its key signature.
> The other major key signatures used here have sharps or flats.
> You can still encounter individual notes outside the key signature.

Update glossary line 404.
The parallel point for A minor prepares the reader for relative keys.

### State exactly what relative keys share

[introducing-keys.md, lines 119 to 168](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L119-L168)

[Published section - Working Out a Minor Key](https://eyesunstrung.vip/articles/introducing-keys/#working-out-a-minor-key)

Find “Relative keys share their notes, and so they share their chords.”

- [ ] Qualification. Revise lines 121, 157, 167, 262 and 263 and glossary line 407.

> A major key and its relative minor share a key signature.
> If you build triads using just the major scale and its relative natural minor scale, you get the same seven chords.
> What changes is which chord feels like home.

In minor-key music, the sixth and seventh can vary.
The natural minor scale is a starting point.
The raised seventh example already supplies the most useful exception.
See [Open Music Theory on relative keys, natural minor and harmonic minor](https://viva.pressbooks.pub/openmusictheory/chapter/minor-scales/).

### Allow for the diminished triad

[introducing-keys.md, lines 179 to 206](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L179-L206)

[Published section - The Chords in a Key](https://eyesunstrung.vip/articles/introducing-keys/#the-chords-in-a-key)

Find “Each one is major or minor depending on its third, which you can work out by counting half steps from the root.”

- [ ] Correction. Replace the claim that every triad in the list is either major or minor.

> Six of these chords are major or minor.
> The chord built on the seventh note of the major scale has a different kind of fifth.

B to D is three half steps, a minor third.
B to F is six half steps, a diminished fifth.
B, D, F is therefore B diminished.
The subsequent explanation gets this right.
“Triad built on the seventh note” avoids confusing it with a four-note seventh chord.
See [Open Music Theory on triads](https://viva.pressbooks.pub/openmusictheory/chapter/triads/).

### Distinguish Nashville notation from ordinary digits

[introducing-keys.md, lines 224 to 237](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L224-L237)

[Published section - Numbering the Chords](https://eyesunstrung.vip/articles/introducing-keys/#numbering-the-chords)

Find “Some musicians write the numbers as ordinary digits instead, a practice called the Nashville number system.”

- [ ] Qualification. Revise the definition here and in glossary line 405.

> The Nashville number system uses numbers for chord roots relative to the key.
> It also has ways to show chord quality and timing.

Writing a progression as digits alone doesn't identify every convention a player is using.
Keep the spoken one-four-five example before the printed symbols.
For the app example, the empty chord field is important.
With the field empty, downArrow lists the chords and their degrees.
Typing searches the whole library instead.
See [creating and editing a progression](https://eyesunstrung.vip/unstrung/docs/features/#creating-and-editing-a-progression).

### Limit claims about cadences to the musical setting

[introducing-keys.md, lines 239 to 258](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L239-L258)

[Published section - Home and Away](https://eyesunstrung.vip/articles/introducing-keys/#home-and-away)

Find “A change from the five chord to the one chord is the most common way to end a song, or a section of one.”

- [ ] Qualification. Replace “the most common way” with “a common way” and include phrase endings.

> A cadence is a place where a musical phrase comes to a close or a pause.
> One common ending moves from the dominant chord to the tonic chord.
> That's called an authentic cadence.

A five-to-one change in the middle of a phrase needn't be a cadence.
The familiar G, C, D, G exercise is a good way to illustrate a closing gesture.
Keep the distinction between a general musical definition and the app's name for the last change in a progression.

### Let the reader compare two five chords in A minor

[introducing-keys.md, lines 260 to 279](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L260-L279)

[Published section - Chords in a Minor Key](https://eyesunstrung.vip/articles/introducing-keys/#chords-in-a-minor-key)

Find “E minor, which is E, G, and B, becomes E major, which is E, G sharp, and B.”

- [ ] Optional improvement. Use the one-finger change from Introducing Chords to demonstrate the raised seventh.

> 1. Strum A minor.
> 2. Strum E minor.
> 3. Return to A minor and listen to the change.
> 4. Strum E major.
> 5. Return to A minor again.
> 6. Listen for the difference between the two returns to A minor.

The open third string in E minor sounds G.
At fret 1 it sounds G sharp, only a half step below A.
The higher note can strengthen the pull toward A.
The app's minor model includes both the minor and major five chords, so the reader can also build this example in unstrung.
See [the minor mode in the progression model](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/src/assets/progressions/progression-model.json) and [how the app determines membership in a key](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/src/shared/keyChords.mjs#L20-L38).

### Explain what the song summary can establish

[introducing-keys.md, lines 281 to 296](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L281-L296)

[Published section - Finding the Key of a Song](https://eyesunstrung.vip/articles/introducing-keys/#finding-the-key-of-a-song)

Find “unstrung's song summary gives the key signature of a song file, which usually points to the key.”

- [ ] Clarification. Bring the warning from the unstrung documentation into this article.
- [ ] Qualification. Present the first chord, last chord, and chord inventory as clues about the tonic.

> If unstrung reports C, the file may simply be telling you that the key signature has no sharps or flats.
> The song might be in A minor.
> Listen for which note and which chord feel like home.

The [Song Summary documentation](https://eyesunstrung.vip/unstrung/docs/features/#song-summary) explains that files often indicate major even when the music is minor.
The app reports what's in the file.
A minor, D minor, and E major strongly suggest A minor, especially if the music settles there.
Those chords alone don't prove the key of an entire song.

### Explain where to count from with a capo

[introducing-keys.md, lines 310 to 318](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L310-L318)

[Published section - The Capo](https://eyesunstrung.vip/articles/introducing-keys/#the-capo)

Find “So the shapes of G, C, and D, played with a capo at fret 2, sound as A, D, and E.”

- [ ] Optional improvement. Distinguish physical fret numbers from the numbers in a chord shape.

> With a capo at fret 2, treat the capo as the nut when following a chord shape.
> Fret 1 in the shape is fret 3 on the guitar.
> The sixth-string note at fret 3 in a G shape is now at the guitar's fret 5.
> It sounds A.

The existing G, C, and D shapes sounding as A, D, and E are correct.
Specify whether a diagram counts from the capo or from the nut because conventions can differ.

### Find the fifth from the current scale

[introducing-keys.md, lines 325 to 344](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/introducing-keys.md#L325-L344)

[Published section - Adding Sharps](https://eyesunstrung.vip/articles/introducing-keys/#adding-sharps)

Find “G is also the fifth note of the C major scale, so you can find the next key by counting five letters from the tonic, C, D, E,...”

- [ ] Correction. Say what counting five letters actually determines.

Counting five letters from B gives B, C, D, E, F.
The target letter is F, but B to F natural spans only six half steps.
The fifth note of B major is F sharp, seven half steps above B.

> To find the next key, use the fifth note of the major scale you're in, keeping its sharps or flats.
> Counting five letters gives you the letter.
> The scale tells you whether that letter needs a sharp or a flat.

Your lists already go correctly from B major to F sharp major.
Keep the order of additions and the examples of equivalent names.
See [Open Music Theory on major scales, signatures, and the circle of fifths](https://viva.pressbooks.pub/openmusictheory/chapter/major-scales/).

## Practicing Scales, Including Pentatonics

Edit content/articles/practicing-scales-including-pentatonics.md in eyesunstrung.

[Read Practicing Scales, Including Pentatonics on eyesunstrung](https://eyesunstrung.vip/articles/practicing-scales-including-pentatonics/) or [open the reviewed practicing-scales-including-pentatonics.md on GitHub](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/practicing-scales-including-pentatonics.md).

All 53 note placements in the four main cross-string exercises match the intended scale pitches.
The one-string pentatonic examples and the root, third, and fifth locations also check out for the fingerings shown.
The main opportunity is to reduce how much readers must remember while their hands are busy.

### Describe the actual starting notes

[practicing-scales-including-pentatonics.md, lines 6 to 12](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/practicing-scales-including-pentatonics.md#L6-L12)

Find “Every example is in the key of A, and every scale starts on the sixth string at fret 5.”

- [ ] Correction. Distinguish A major from A minor and account for the one-string and transposed examples.

> The main exercises use A major and A minor.
> When you play across the strings, you'll start on A at fret 5 of the sixth string.
> You'll also learn how to move those patterns to other keys.

The one-string examples start on the open fifth string.
The later examples include G, C, F, and E.
In the first sentence and description, say “mostly in one place” to allow for the natural minor shift.

### Allow for the temporary shift

[practicing-scales-including-pentatonics.md, lines 30 to 47](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/practicing-scales-including-pentatonics.md#L30-L47)

[Published section - Positions and Boxes](https://eyesunstrung.vip/articles/practicing-scales-including-pentatonics/#positions-and-boxes)

Find “A scale played in one position is often called a box, because the hand stays inside a block of four frets.”

- [ ] Clarification. Tell readers early that one of the patterns goes outside its usual four frets.

> Most of the time, each finger looks after one fret.
> In the natural minor exercise you'll move your hand one fret toward the headstock for the third string, then move it back.

Keep the distinction between fifth position, named after the index finger's fret, and box 1, a name for a particular shape that can move to other frets.

### Explain the reference for flat degrees

[practicing-scales-including-pentatonics.md, lines 53 to 65](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/practicing-scales-including-pentatonics.md#L53-L65)

[Published section - Numbering the Notes of a Scale](https://eyesunstrung.vip/articles/practicing-scales-including-pentatonics/#numbering-the-notes-of-a-scale)

Find “The degrees are measured against the major scale.”

- [ ] Clarification. Say which convention you're using before naming the flat third, sixth, and seventh.

> In this article, the major scale is the reference when comparing degrees.
> The third note of A minor is C.
> It's called the flat third here because it's a half step lower than C sharp, the third note of A major.

The third degree of A minor can simply be called its third degree in other contexts.
The word “flat” describes the comparison.
It doesn't mean that the note is C flat.
Carry that idea into Saying the Degrees at lines 360 through 365 and the glossary.

### Spell out the return trip through the third string

[practicing-scales-including-pentatonics.md, lines 169 to 195](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/practicing-scales-including-pentatonics.md#L169-L195)

[Published section - Playing the Minor Position in A](https://eyesunstrung.vip/articles/practicing-scales-including-pentatonics/#playing-the-minor-position-in-a)

Find “Then play it back down.”

- [ ] Clarification. Add descending instructions for the only hand shift in the main exercises.

> 1. On the second string, play frets 8, 6, and 5 with your pinky, middle finger, and index finger.
> 2. Move your hand one fret toward the headstock so your index finger is at fret 4.
> 3. On the third string, play frets 7, 5, and 4 with your pinky, middle finger, and index finger.
> 4. Move your hand one fret toward the body so your index finger is back at fret 5.
> 5. On the fourth string, play frets 7 and 5 with your ring finger and index finger.

The notes through this passage descend G, F, E, D, C, B, A, G.
If someone chooses the alternative index extension, the assignment of fingers can change.
The description of C under the middle finger on the third string assumes the whole hand shifts.
In the minor pentatonic exercise, the B disappears and the index finger plays that C instead.
Point this out to explain the change.

### Explain why a pentatonic scale can still produce tension

[practicing-scales-including-pentatonics.md, lines 220 to 233](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/practicing-scales-including-pentatonics.md#L220-L233)

[Published section - The Pentatonic Scales](https://eyesunstrung.vip/articles/practicing-scales-including-pentatonics/#the-pentatonic-scales)

Find “The notes left out are the ones most likely to clash with the chords underneath.”

- [ ] Qualification. Restrict the no-half-step claim to these two common pentatonic patterns.
- [ ] Correction. Avoid identifying the omitted notes as the ones most likely to clash with every chord underneath.

A major pentatonic leaves out D and G sharp.
D is the root of D major, the four chord in A major.
G sharp is the major third of E major, the five chord.
Both can be especially useful when those chords sound.

> The major and minor pentatonic scales described here have no half steps between neighboring notes.
> That makes it easier to put together simple phrases without some of the stronger tensions in the seven-note scales.
> Which notes sound most settled still depends on the chord being played.

Mirror this change in Physics, Math, and Music.
The notes omitted from A natural minor to give A minor pentatonic are B and F, as the article correctly states.

### Separate speed from subdivision

[practicing-scales-including-pentatonics.md, lines 341 to 352](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/practicing-scales-including-pentatonics.md#L341-L352)

[Published section - Slow and Even](https://eyesunstrung.vip/articles/practicing-scales-including-pentatonics/#slow-and-even)

Find “When that's easy, raise the tempo a little, or play two notes to each click.”

- [ ] Clarification. Explain that playing two notes per click at the same tempo doubles the rate of notes.

> If you're comfortable playing one note per click at 60 beats per minute, set the metronome to 30 and play two evenly spaced notes per click.
> You're playing at the same speed.
> Now you're responsible for placing the second note halfway between clicks.

The rate stays at 60 notes per minute.
For a small speed increase, try one note per click at 63 instead.
Specify a regular pattern with one click per beat, since unstrung can also click a strumming pattern.
The stated minimum of 15 beats per minute agrees with [the unstrung metronome documentation](https://eyesunstrung.vip/unstrung/docs/features/#metronome).

### Compact practice summaries for all four shapes

- [ ] Optional improvement. Give a fret-only and a finger-only version of each main exercise, with a heading that lets readers jump straight to the version they need.

Each list runs from string 6 to string 1.
These are compact references for the main ascending exercises.
They exclude optional extensions, except for the final C explicitly included in the minor pentatonic box.
The fact that the reader can find the answer without holding three note names, three fret numbers, and three finger names in memory is the point of providing these versions.

#### A major by fret

- Sixth string - 5, 7.
- Fifth string - 4, 5, 7.
- Fourth string - 4, 6, 7.
- Third string - 4, 6, 7.
- Second string - 5, 7.
- First string - 4, 5.

#### A major by finger

- Sixth string - middle, pinky.
- Fifth string - index, middle, pinky.
- Fourth string - index, ring, pinky.
- Third string - index, ring, pinky.
- Second string - middle, pinky.
- First string - index, middle.

There are 15 notes from A2 to A4.
The first octave ends on string 4 at fret 7.

#### A natural minor by fret

- Sixth string - 5, 7, 8.
- Fifth string - 5, 7, 8.
- Fourth string - 5, 7.
- Third string - 4, 5, 7.
- Second string - 5, 6, 8.
- First string - 5.

#### A natural minor by finger

- Sixth string - index, ring, pinky.
- Fifth string - index, ring, pinky.
- Fourth string - index, ring.
- Third string - shift toward the headstock, then index, middle, pinky.
- Second string - shift toward the body, then index, middle, pinky.
- First string - index.

There are 15 notes from A2 to A4.
The first octave ends on string 4 at fret 7.

#### A major pentatonic by fret

- Sixth string - 5, 7.
- Fifth string - 4, 7.
- Fourth string - 4, 7.
- Third string - 4, 6.
- Second string - 5, 7.
- First string - 5.

#### A major pentatonic by finger

- Sixth string - middle, pinky.
- Fifth string - index, pinky.
- Fourth string - index, pinky.
- Third string - index, ring.
- Second string - middle, pinky.
- First string - middle.

There are 11 notes from A2 to A4.
The optional higher B is at fret 7 on the first string.
On the fifth string alone, play the open string and frets 2, 4, 7, 9, and 12.

#### A minor pentatonic by fret

- Sixth string - 5, 8.
- Fifth string - 5, 7.
- Fourth string - 5, 7.
- Third string - 5, 7.
- Second string - 5, 8.
- First string - 5, 8.

#### A minor pentatonic by finger

- Sixth string - index, pinky.
- Fifth string - index, ring.
- Fourth string - index, ring.
- Third string - index, ring.
- Second string - index, pinky.
- First string - index, pinky.

There are 12 notes from A2 through C5.
Stop at fret 5 on the first string for A4 if you want exactly two octaves.
On the fifth string alone, play the open string and frets 3, 5, 7, 10, and 12.

## Articles index and accessibility

[Published articles and Prompter's Notes](https://eyesunstrung.vip/articles/) and [reviewed index.md](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/index.md)

### Reading order and prerequisites

- [ ] Optional improvement. Reconcile the index advice to work through each article before moving on with the optional nature of the physics article.

A reader who follows the [opening paragraphs of the index](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles/index.md#L8-L19) literally might think logarithms and temperament are prerequisites for holding a guitar.
Your existing Prompter's Note on Physics already hints otherwise.
Consider adding one sentence to the opening guidance directing beginners to Meet the Acoustic Guitar if they want to start with the instrument.
Preserve the YACC comments and personal context.

### What the published HTML checks showed

I checked the eight article pages and the index.
Each main content area contained one level 1 heading.
The heading levels progressed without skipped levels, and the individual articles had no duplicated heading text.
The internal links in the Markdown resolved to the intended pages, and the cited section identifiers existed in the returned HTML.
The unordered lists retained explicit list roles.

Keep the descriptive link text, headings that identify the task, and stable tactile directions.
Keep the site-generated section numbers inside the Page Contents links.
Your notes explain why putting them directly in the headings interfered with navigation.
Keep the intentional old Part headings in Physics separate from the rule for new articles.

### Tasks to try with NVDA when reviewing the revised pages

- [ ] Jump directly to the touch tour and confirm that the sharp-wire warning comes before contact with the tuning posts.
- [ ] Jump directly to the four-finger exercise and follow the changes in finger contact without referring to a picture.
- [ ] Read the accidental examples at your usual punctuation level and confirm that the explanatory text still identifies the note when a symbol is silent.
- [ ] Navigate by heading directly to D major and establish which string starts the strum.
- [ ] Try the descending natural minor exercise one string at a time without rereading the ascending instructions.
- [ ] Use the links list to check whether each destination makes sense without its paragraph.
- [ ] Check whether moving by list item reaches useful content without extra marker speech.
- [ ] Test any new links to unstrung Help, including whether a link labeled as opening in a new tab actually does so.
- [ ] Try the compact pattern summaries with both hands occupied and decide whether the gain justifies the extra length.

These are listening and interaction checks for the revised material.
The earlier structural review can't establish what a particular NVDA, synthesizer, and browser combination will announce.

### A possible use for unstrung

- [ ] Optional future feature. Consider short, repeatable audio demonstrations of the scale and chord exercises.

The measure practice workflow already suggests a useful sequence.
Read one short passage, hear it, try it, repeat it at a comfortable speed, then join it to the next passage.
Start with one octave or a two-chord change.
This is an idea for a future feature, without any assumption that a dedicated exercise player exists today.

## Topics for future articles

### Tuning the guitar

- [ ] Consider placing a practical tuning lesson immediately after Meet the Acoustic Guitar.

This is the largest gap between knowing the instrument's parts and using it to practice.
A reader can learn the physics of tuning without yet knowing how to get a usable result independently.

1. Identify each tuning machine by following the string cautiously and avoiding cut wire ends.
2. Introduce sharp, flat, in tune, and the expected octave of each open string.
3. Explain why a correct letter alone doesn't ensure the right pitch.
4. Describe the microphone permission request and how to recognize a missing reading.
5. Compare chromatic and string modes, including what happens when a string is far from its target.
6. Demonstrate the audible feedback and spoken readings.
7. Explain how to confirm which string is changing and when to stop adjusting.
8. Recheck all six strings and explain why a fretted note can still be slightly off.

Keep any claims about knob direction specific to an instrument you have confirmed.
Use [the tuner instructions](https://eyesunstrung.vip/unstrung/docs/features/#tuner) to check current control names.

### Rhythm, timing, and counting

- [ ] Consider introducing this before the first sustained strumming or metronome exercise.

Start with tapping a foot and counting a steady pulse.
Introduce beats per minute, then four beats to a measure.
Count “one and two and three and four and” and keep the foot on the numbers.
Add a silent beat without stopping the motion.
Then introduce note durations, rests, time signatures, and common strumming patterns.
Connect each concept to a setting or a sound the reader can hear in unstrung.

### Playing a first chord progression

- [ ] Consider a complete two-chord exercise after Introducing Chords.

A minor and C major need only one finger to change positions with the fingerings in the article.
Start with one strum on beat one of each four-beat measure.
Let the chord ring, then prepare for the next change.
Progress to a down strum on every beat.
Add up strums only after the change is reliable.
Show how to build and repeat the same progression in unstrung.
Include a way to judge success by listening for even timing and the intended bass note.

## Suggested independent review before publication

Consider adding this checklist to [the article instructions](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/docs/article-instructions.md).
It's proposed guidance for future drafts.
The existing documents remain unchanged.

### Technical review

- [ ] Recalculate each numerical example from its starting values and round at the end.
- [ ] Derive every note from the open string and fret, including the octave.
- [ ] Check chord membership, bass note, excluded strings, and duplicated notes.
- [ ] Compare every anchor, guide, and finger assignment with the chord descriptions being used.
- [ ] Follow each physical instruction in sequence, tracking which fingers are still down and what must move next.
- [ ] Test the reverse direction wherever an exercise says to play it back down.
- [ ] Compare feature claims and control names with the published app and the matching release documentation.
- [ ] Distinguish mathematical identities, idealized models, teaching conventions, historical explanations, and subjective impressions.
- [ ] Flag details that require a real instrument, especially orientation, clearance, and tuning-machine behavior.
- [ ] Recheck glossary entries independently against the revised body text.

### Editorial and accessibility review

- [ ] Preserve Joel's first-person writing and keep the Prompter's Note on the index.
- [ ] Define terms at first use and give readers an audible or tactile way to confirm each important action.
- [ ] Use one sentence per source line and one sentence per numbered step where the current style calls for it.
- [ ] Keep headings descriptive, unique, and properly nested, letting the site supply the article title and contents.
- [ ] Keep the hanging orientation distinct from the player's directions for strumming.
- [ ] Spell out accidentals, chord names, and any notation a synthesizer might omit or merge.
- [ ] Check standalone link text, first mentions, section links, and new-tab labels.
- [ ] Check US spelling, ordinary hyphens, inch and metric equivalents, and the documented keyboard naming conventions.
- [ ] Check for forbidden template delimiters before building.
- [ ] After copying a finished article into content/articles, run npm run build from the site repository and investigate any failure.
- [ ] For a new article, add Joel's index section and verify the article order.
- [ ] Review the generated page by heading and list item with the intended screen reader.

## References and reproducibility

### Reviewed repositories and writing directives

- [eyesunstrung at commit 546ff3f](https://github.com/joeldodson/eyesunstrung/tree/546ff3fe374626fc515989a85caf358b2c04c7b0) contains the exact site revision reviewed.
- [The eight article source files and index](https://github.com/joeldodson/eyesunstrung/tree/546ff3fe374626fc515989a85caf358b2c04c7b0/content/articles) provide the line numbering used throughout.
- [Site repository instructions](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/CLAUDE.md) describe the workflow and publication boundary.
- [Article instructions](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/docs/article-instructions.md) cover voice, tactile description, accessibility, formatting, and authorship.
- [Article format](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/docs/article-format.md) explains the reasons behind the build checks.
- [Site structure](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/docs/site-structure.md) records heading navigation, panel behavior, and template decisions.
- [Site review and subsequent decisions](https://github.com/joeldodson/eyesunstrung/blob/546ff3fe374626fc515989a85caf358b2c04c7b0/docs/site-review-2026-11.md) document the legacy heading exception and other accessibility decisions.
- [unstrungApp at commit 3dfd9cb](https://github.com/joeldodson/unstrungApp/tree/3dfd9cb34ea765b77d7021186214eb47b82acd31) is the app revision reviewed, release 0.12.3.
- [unstrung repository instructions](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/CLAUDE.md) describe the documentation conventions and accessibility verification limits.
- [Design notes index](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/docs/README.md) distinguishes investigations and proposals from shipped features.
- [Screen reader findings](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/docs/screen-reader-findings.md) record Joel's experiences with navigation, announcements, and list markers.
- [Site and web app design](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/docs/eyesunstrung-site-and-web-app.md) explains the relationship between the two repositories.

### Joel's voice references and unstrung documentation

- [Welcome to unstrung, published](https://eyesunstrung.vip/unstrung/) and [introduction.md at the reviewed revision](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/user-docs/introduction.md).
- [What Is unstrung?, published](https://eyesunstrung.vip/unstrung/docs/what-is-unstrung/) and [what-is-unstrung.md at the reviewed revision](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/user-docs/what-is-unstrung.md).
- [Features documentation at the reviewed revision](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/user-docs/features.md) and [current published features](https://eyesunstrung.vip/unstrung/docs/features/).
- [Song summary](https://eyesunstrung.vip/unstrung/docs/features/#song-summary) explains what a file's key signature tells the reader.
- [Chord library overview](https://eyesunstrung.vip/unstrung/docs/what-is-unstrung/#the-chord-library) and [chord library controls](https://eyesunstrung.vip/unstrung/docs/features/#chord-library).
- [Chord progression overview](https://eyesunstrung.vip/unstrung/docs/what-is-unstrung/#chord-progressions), [progression metadata and cadence](https://eyesunstrung.vip/unstrung/docs/features/#the-progression), and [progression editor](https://eyesunstrung.vip/unstrung/docs/features/#creating-and-editing-a-progression).
- [Metronome](https://eyesunstrung.vip/unstrung/docs/features/#metronome) and [tuner](https://eyesunstrung.vip/unstrung/docs/features/#tuner).

### App implementation and data

- [Chord library maintenance notes](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/docs/chord-library-maintenance.md) give the library's history and checking procedure.
- [Reviewed chord library JSON](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/src/assets/chords/chord-library.json) and [deployed chord library JSON](https://eyesunstrung.vip/unstrung/app/chord-library.json) matched byte for byte at review time.
- [Key and chord membership calculations](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/src/shared/keyChords.mjs) and [progression model](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/src/assets/progressions/progression-model.json) establish the two versions of the five chord in minor.
- [Guitar tuner design](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/docs/guitar-tuner.md), [strumming patterns and metronome design](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/docs/strumming-patterns-and-metronome.md), and [measure practice design](https://github.com/joeldodson/unstrungApp/blob/3dfd9cb34ea765b77d7021186214eb47b82acd31/docs/measure-practice.md) provide implementation background.

### Acoustics, mathematics, music theory, and notation

- University of New South Wales, Music Acoustics, [Strings, standing waves and harmonics](https://www.phys.unsw.edu.au/jw/strings.html), especially [Harmonic tuning on guitars](https://www.phys.unsw.edu.au/jw/strings.html#tuning) and [Complications with harmonic tuning](https://www.phys.unsw.edu.au/jw/strings.html#complications).
- University of New South Wales, Music Acoustics, [Note names, MIDI numbers and frequencies](https://www.phys.unsw.edu.au/jw/notes.html).
- R.M. Mottola, [Calculating Fret Positions](https://www.liutaiomottola.com/formulae/fret.htm), including the historical rule of 18.
- McDermott, Schultz, Undurraga, and Godoy, [Indifference to dissonance in native Amazonians reveals cultural variation in music perception](https://www.nature.com/articles/nature18635), Nature 535, 547-550, 2016. DOI 10.1038/nature18635. The publisher may restrict full-text access.
- Open Music Theory, [Major Scales, Scale Degrees, and Key Signatures](https://viva.pressbooks.pub/openmusictheory/chapter/major-scales/).
- Open Music Theory, [Minor Scales, Scale Degrees, and Key Signatures](https://viva.pressbooks.pub/openmusictheory/chapter/minor-scales/).
- Open Music Theory, [Triads](https://viva.pressbooks.pub/openmusictheory/chapter/triads/).
- MaqamWorld, [Arabic Maqam](https://www.maqamworld.com/en/maqam.php), for further reading on melodic practice beyond the twelve equally spaced frets.
- Unicode Consortium, [Miscellaneous Symbols, PDF](https://www.unicode.org/charts/PDF/U2600.pdf) and [Basic Latin, PDF](https://www.unicode.org/charts/PDF/U0000.pdf). The four character names and code points are spelled out in the review so there's no need to navigate a chart.

### How the calculations were checked

For standard tuning, the open strings from 6 through 1 have MIDI note numbers 40, 45, 50, 55, 59, and 64.
Add the fret number to the MIDI number of the open string to get the sounding MIDI pitch.
For example, string 6 at fret 5 gives 40 plus 5, or 45, identical to open string 5.
Notes an octave apart differ by 12.
Compare the pitch classes of each shape with the expected root, third, and fifth, then check the bass note separately.

For a major triad the offsets in half steps from the root are 0, 4, and 7.
For a minor triad they are 0, 3, and 7.
For a diminished triad they are 0, 3, and 6.
The cross-string checks followed each written note and fret in sequence from A2.
The totals were 15, 15, 11, and 12 placements, including repeated roots and the additional C at the top of the minor pentatonic box.

To convert a frequency ratio to cents, take its base-2 logarithm and multiply by 1,200.
To check a reported tuning error, subtract the target interval in cents from the calculated interval.
A negative result means flat and a positive result means sharp.
The numerical comparisons, guitar examples, and suggested rewrites are part of this review.
The references provide background and independent ways to check the principles.
