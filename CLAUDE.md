# Writing articles

Sessions in this repository are usually for writing one article for eyesunstrung.vip.

At the start of any session about an article, before reading or writing a draft, read
`docs/article-instructions.md` in full and follow it. It covers the workflow, the format, the voice,
how to describe things to blind readers, and how to work with Joel on a draft.
`docs/article-format.md` has the reasoning behind the format rules and what the build checks.

Articles already planned, with their place in the reading order, scope, and the edits to other
articles that follow when each is published, are in `docs/planned-articles.md`. If the session is
for one of them, read its section there before drafting.

- Articles are written directly in `content/articles/`, drafts included. Since 2026-12-23 there
  is no separate drafts folder; Joel dropped `articlesWorkspace/` as more trouble than it was worth.
- A new draft needs its section in `content/articles/index.md` from the start, or the build stops.
- The articles in `content/articles/` show Joel's style. Read `meet-the-acoustic-guitar.md` there
  before drafting; it is the model for the voice.
- Commit and push only when Joel says to. Pushing `main` publishes the site.

# Working in this repository

These were kept in Claude Code's memory for unstrungApp, where eyesunstrung sessions do not see
them. Moved here 2026-11-19.

- **Push only when Joel says to push, in the current message.** "After this we will push" means
  after he has reviewed what comes back. Pushing `main` publishes eyesunstrung.vip, so it is a
  publication, not a backup. Committing locally is fine; say the commit is local.
- **Work on `main` in this folder.** No git worktrees and no branches unless Joel asks for one.
  If `main` has uncommitted changes, say what they are before working around them.
- **The dev server stays running.** Test the site on the Eleventy dev server at
  http://localhost:8080/ (`npm start`), and leave it running afterwards: Joel uses it to check
  pages with NVDA. Before testing, check whether 8080 is listening and start it in the background
  if not. Do not start a second server on another port. Restart it on 8080 if its watcher misses a
  change, as it once did with a new file.
- **Safari and iOS checks use real WebKit.** Playwright's WebKit is installed through
  unstrungApp's `node_modules/playwright-core`; launch it with `webkit.launch()` from that
  package, against the dev server or the live site. Do not imitate Safari in Edge: a dropdown fix
  once tested that way still failed on iOS. WebKit on Windows has no lock screen, AirPods or Now
  Playing, so those need Joel's phone.
- **unstrung releases reach the site through the workflow.** After an unstrung release, unless
  Joel says not to, run `gh workflow run site.yml --ref main -R joeldodson/eyesunstrung`, wait for
  it with `gh run watch <id> -R joeldodson/eyesunstrung --exit-status`, and check that
  https://eyesunstrung.vip/unstrung/app/ serves the new version. Browsers may keep a page for 10
  minutes, so tell Joel to reload on his phone. This is the one standing exception to the push
  rule, and it covers the workflow run only.

# Design notes

`docs/` records how the site is built and why. `docs/site-structure.md` covers the layout,
sections and build checks. Read the relevant file before changing what it covers, and add to it
when a discussion settles something. Joel uses the repository as a backup.
