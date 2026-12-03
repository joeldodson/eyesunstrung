// Eleventy configuration for eyesunstrung.vip.
//
// Pages are Markdown in content/, rendered through the one layout in
// content/_includes/base.njk. The font comes from its npm package at build
// time, with its licence, so nothing third-party is committed here.

import fs from "node:fs";
import path from "node:path";

const fontPackage = "node_modules/@fontsource-variable/atkinson-hyperlegible-next";

// Markdown output escapes these in heading text; ids are made from the
// characters themselves, so "&amp;" becomes "and", not "amp".
function decodeEntities(text) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" };
  return text.replace(/&(amp|lt|gt|quot|#39);/g, (whole, name) => named[name]);
}

// The section number of a heading, from the count of headings so far at each
// level from h2 down: the second h3 under the first h2 is "1.2". Truncating
// counters drops the deeper counts, so they start again under a new heading.
// A level with no heading yet above this one counts as 0.
function sectionNumber(counters, level) {
  const depth = level - 2;
  counters.length = depth + 1;
  counters[depth] = (counters[depth] ?? 0) + 1;
  return Array.from(counters, (n) => n ?? 0).join(".");
}

// The contents navigation for a page, titled "Page Contents" on screen and,
// like the list panels in the layout, with no aria-label, so the title is what
// NVDA reads after "navigation landmark". Its first link is the page's h1,
// which the layout gives the id page-title, without a number. Then come the
// h2 headings, with their h3 headings in a list inside each and the h4
// headings inside those. Each of these links starts with the heading's section
// number, "1.2: ", so a screen reader user moving through the list hears where
// the entry sits. The headings on the page are not numbered.
// docs/site-structure.md has the reasons. Empty when the page has no h2, h3
// or h4.
function contentsNav(headings, title) {
  const entries = headings.filter((h) => h.level >= 2 && h.level <= 4);
  if (!entries.length) return "";
  const counters = [];

  // title gives mouse users the full heading when the panel truncates it.
  const link = (id, text) => `<a href="#${id}" title="${text.replace(/"/g, "&quot;")}">${text}</a>`;
  let items = `<li>${link("page-title", title)}</li>`;
  // The entries whose <li> is still open, outermost first. A heading closes
  // every open entry at its own level or deeper, then sits inside the one
  // left, or at the top when none is: an h3 before any h2 has nothing to sit
  // under.
  const open = [];
  const close = () => {
    const entry = open.pop();
    items += (entry.hasList ? "</ul>" : "") + "</li>";
  };
  for (const h of entries) {
    while (open.length && open.at(-1).level >= h.level) close();
    const parent = open.at(-1);
    if (parent && !parent.hasList) {
      items += '<ul role="list">';
      parent.hasList = true;
    }
    items += `<li>${link(h.id, `${sectionNumber(counters, h.level)}: ${h.label}`)}`;
    open.push({ level: h.level, hasList: false });
  }
  while (open.length) close();

  return `<nav class="panel contents-panel">
          <p class="panel-title">Page Contents</p>
          <ul role="list">${items}</ul>
        </nav>`;
}

// Structural problems in one built page, as sentences. Written for articles
// and now run on every page of the site; see the check near the end.
function articleProblems(html) {
  const problems = [];
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) {
    problems.push(
      `the page has ${h1Count} level 1 headings; the title is the only one, so start sections at ##`,
    );
  }

  let previous = 1;
  for (const match of html.matchAll(/<h([1-6])[^>]*>(.*?)<\/h\1>/gs)) {
    const level = Number(match[1]);
    if (level > previous + 1) {
      const text = match[2].replace(/<[^>]+>/g, "").trim();
      problems.push(`"${text}" is a level ${level} heading after level ${previous}; levels cannot be skipped`);
    }
    previous = level;
  }

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, target] of html.matchAll(/href="#([^"]*)"/g)) {
    if (!ids.has(target)) problems.push(`the link to #${target} matches no heading`);
  }
  return problems;
}

// Whether a page is one of the site's own HTML pages, which the transforms
// below work on. The unstrung web app's page is not: it is the app's markup,
// with only the menu bar added.
function isSitePage(page) {
  return (page.outputPath || "").endsWith(".html") && page.url !== "/unstrung/app/";
}

export default function (eleventyConfig) {
  // Gives every heading without an id one made from its text, so a page can
  // link to its own sections and other pages can link to them: "## Part 1:
  // Sound and waves" becomes id="part-1-sound-and-waves". Uses Eleventy's
  // slugify filter, the same one its IdAttributePlugin uses. Then, on pages with
  // a side panel, replaces the page-contents comment in the layout with the
  // contents navigation, built from the same headings.
  eleventyConfig.addTransform("headings", function (content) {
    if (!isSitePage(this.page)) return content;
    const slugify = eleventyConfig.getFilter("slugify");
    const used = new Set([...content.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    const headings = [];

    const withIds = content.replace(/<h([1-6])>(.*?)<\/h\1>/gs, (whole, level, inner) => {
      const label = inner.replace(/<[^>]+>/g, "").trim();
      const base = slugify(decodeEntities(label)) || "section";
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      headings.push({ level: Number(level), id, label });
      return `<h${level} id="${id}">${inner}</h${level}>`;
    });

    if (!withIds.includes("<!--page-contents-->")) return withIds;
    const title = (withIds.match(/<h1 id="page-title"[^>]*>(.*?)<\/h1>/s)?.[1] ?? "").replace(/<[^>]+>/g, "").trim();
    return withIds.replace("<!--page-contents-->", contentsNav(headings, title));
  });

  // Bulleted lists are shown without bullets (see style.css). Safari drops list
  // semantics from a list with no bullets unless it has role="list", and
  // Markdown cannot add attributes, so add it to every <ul> here.
  eleventyConfig.addTransform("list-role", function (content) {
    if (!isSitePage(this.page)) return content;
    return content.replaceAll("<ul>", '<ul role="list">');
  });

  // A link whose text says "(opens in new tab)" opens in a new tab. Markdown
  // cannot say so itself, and the words belong in the link anyway: a screen
  // reader user moved to a new tab without warning loses the way back. So the
  // words are the instruction, and nothing else is written. "a new tab" and
  // any capitals match too. A link that already says where it opens is left
  // alone.
  eleventyConfig.addTransform("new-tab-links", function (content) {
    if (!isSitePage(this.page)) return content;
    return content.replace(
      /<a\s((?:(?!\btarget=)[^>])*)>((?:(?!<\/a>)[\s\S])*?\(opens in (?:a )?new tab\)(?:(?!<\/a>)[\s\S])*?)<\/a>/gi,
      '<a $1 target="_blank" rel="noopener">$2</a>',
    );
  });

  eleventyConfig.addPassthroughCopy({ "content/assets": "assets" });

  // The web version of unstrung, unpacked from an unstrungApp release by
  // scripts/fetch-unstrung.mjs (npm run fetch:unstrung). Copied as it is: it is
  // a finished app, not pages for this site to process. Its index.html is not
  // in the folder; content/unstrung/app/index.njk writes it, adding the menu bar.
  if (fs.existsSync("unstrung-release/app")) {
    eleventyConfig.addPassthroughCopy({ "unstrung-release/app": "unstrung/app" });
  }
  // The documentation pages read unstrung-release/user-docs at build time, and
  // content/unstrung/app/index.njk reads the app's page.
  eleventyConfig.addWatchTarget("unstrung-release/user-docs/");
  eleventyConfig.addWatchTarget("unstrung-release/app-page.html");
  eleventyConfig.addPassthroughCopy({
    [`${fontPackage}/files/atkinson-hyperlegible-next-latin-wght-normal.woff2`]:
      "assets/fonts/atkinson-hyperlegible-next-latin.woff2",
    [`${fontPackage}/LICENSE`]: "assets/fonts/OFL.txt",
  });

  // Checks the headings of every built page of the site: one h1, no skipped
  // level, and every link to a section of the page matching a heading. Runs
  // after the build, not as a linter, because heading ids are only added at
  // the very end. docs/article-format.md describes the format checked here.
  //
  // A problem on one of this site's own pages stops the build. A problem on a
  // page built from the unstrung release (the introduction and the
  // documentation) only prints a warning: it cannot be fixed here, only in
  // unstrungApp's user-docs and a new release, and stopping would block every
  // other change to the site until then. The web app's page is not checked;
  // it is the app's own markup.
  eleventyConfig.on("eleventy.after", ({ results }) => {
    const fromRelease = new Set([
      "./content/unstrung/index.njk",
      "./content/unstrung/docs/index.njk",
      "./content/unstrung/docs/document.njk",
    ]);
    const reports = results
      .filter((r) => r.outputPath && r.outputPath.endsWith(".html") && r.url !== "/unstrung/app/")
      .map((r) => ({ r, problems: articleProblems(fs.readFileSync(r.outputPath, "utf8")) }))
      .filter(({ problems }) => problems.length);
    const text = (list) => list.map(({ r, problems }) => `${r.url} (${r.inputPath}):\n- ${problems.join("\n- ")}`).join("\n");

    const warnings = reports.filter(({ r }) => fromRelease.has(r.inputPath));
    if (warnings.length) {
      console.warn(
        `[eyesunstrung] WARNING: heading problems in pages built from the unstrung release.\n${text(warnings)}\n` +
          "The site is built anyway. Fix them in unstrungApp's user-docs; they reach the site with the next release.",
      );
    }
    const errors = reports.filter(({ r }) => !fromRelease.has(r.inputPath));
    if (errors.length) {
      throw new Error(`Heading problems:\n${text(errors)}\nSee docs/article-format.md.`);
    }
  });

  // Checks every link within the site, on every page: the page or file it
  // points to must exist, and so must the heading id after a #. The same for
  // every src that names a file of the site. Stops the build on a broken
  // link. Links to other sites are not checked.
  //
  // Links within the site are written from its root, starting with "/". A
  // relative one, such as "introduction/", cannot be checked this way, so on
  // the site's own pages it stops the build too. The web app's page is the
  // app's own markup and keeps its relative addresses.
  eleventyConfig.on("eleventy.after", ({ dir, results }) => {
    const pages = results.filter((r) => r.outputPath && r.outputPath.endsWith(".html"));
    const html = new Map(pages.map((r) => [path.resolve(r.outputPath), fs.readFileSync(r.outputPath, "utf8")]));
    const broken = [];

    for (const page of pages) {
      const source = html.get(path.resolve(page.outputPath));
      if (page.url !== "/unstrung/app/") {
        for (const [, attribute, value] of source.matchAll(/\s(href|src)="([^"]*)"/g)) {
          // Fine: from the root, a section of this page, another site
          // (a scheme, or // for one), or nothing.
          if (!/^(\/|#|[a-z][a-z0-9+.-]*:|$)/i.test(value)) {
            broken.push(`${page.inputPath}: ${attribute}="${value}" is a relative address; write it from the site's root, starting with /`);
          }
        }
      }
      for (const [, href] of source.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
        const [target, hash] = href.split("#");
        let file = path.resolve(dir.output, "." + decodeURI(target.split("?")[0]));
        if (target.endsWith("/")) file = path.join(file, "index.html");
        if (!fs.existsSync(file)) {
          broken.push(`${page.inputPath}: ${href} does not exist`);
        } else if (hash && !new RegExp(`\\sid="${hash}"`).test(html.get(file) ?? fs.readFileSync(file, "utf8"))) {
          broken.push(`${page.inputPath}: ${href} has no heading with the id ${hash}`);
        }
      }
    }
    if (broken.length) {
      throw new Error(`Broken links:\n- ${[...new Set(broken)].join("\n- ")}`);
    }
  });

  // The articles in the order of their headings on the /articles/ page,
  // content/articles/index.md: each "## [Title](/articles/name/)" there puts
  // that article next in the eyesunstrung Articles panel and the Articles
  // dropdown. Joel orders the articles by moving their sections on that page,
  // so an article can go before ones already published. Articles have no
  // date. An article with no heading there stops the build; a heading linking
  // to an article that does not exist is caught by the link check.
  eleventyConfig.addCollection("articlesInOrder", (collectionApi) => {
    const indexFile = "content/articles/index.md";
    const order = Array.from(
      fs.readFileSync(indexFile, "utf8").matchAll(/^##\s+\[[^\]]*\]\((\/articles\/[^)\s#]+)\)/gm),
      (match) => (match[1].endsWith("/") ? match[1] : match[1] + "/"),
    );
    const articles = collectionApi.getFilteredByTag("articles");
    const unlisted = articles.filter((article) => !order.includes(article.url));
    if (unlisted.length) {
      throw new Error(
        `${unlisted.map((article) => article.inputPath).join(", ")}: not listed in ${indexFile}. ` +
          "Each article needs its heading there, which also sets its place in the article lists. " +
          "See docs/article-format.md.",
      );
    }
    const byUrl = new Map(articles.map((article) => [article.url, article]));
    return order.filter((url) => byUrl.has(url)).map((url) => byUrl.get(url));
  });

  eleventyConfig.addGlobalData("layout", "base.njk");
  // The site's address, for the few places that need a full one: canonical
  // links, the tags apps read to preview a shared link, and the sitemap.
  eleventyConfig.addGlobalData("siteUrl", "https://eyesunstrung.vip");
  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());
  // The day the site was built, for "Site last updated" in the footer. Every
  // publication is a build: a push to main, or the workflow run by hand after
  // an unstrung release, which changes the app and its documentation with no
  // commit here. So the build's date is the right one, not the last commit's.
  // The workflow's clock is UTC; the date is given in Joel's time zone, so an
  // evening publication is not dated the next day.
  eleventyConfig.addGlobalData("updated", () => {
    const now = new Date();
    const timeZone = "America/Los_Angeles";
    return {
      iso: now.toLocaleDateString("en-CA", { timeZone }),
      readable: now.toLocaleDateString("en-US", { dateStyle: "long", timeZone }),
    };
  });
}

export const config = {
  dir: {
    input: "content",
    output: "_site",
  },
  markdownTemplateEngine: "njk",
};
