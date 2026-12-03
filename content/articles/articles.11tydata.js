// Data for every page in content/articles/.
//
// Tags each one as an article, so it appears in the article lists, and checks
// its front matter. index.md, which is the /articles/ page, opts out of the
// lists with eleventyExcludeFromCollections: true, and the layout reads that
// same flag to leave off the articles panel; its own contentsPanel: true gives
// it the contents panel. A missing title or description stops the build with
// a message naming the file. Articles have no date: their order in the lists
// comes from their headings in index.md (the articlesInOrder collection in
// eleventy.config.js). docs/article-format.md describes the format.

function checkFrontMatter(data) {
  // index.md, the /articles/ page, is not an article and needs no description.
  const required = data.eleventyExcludeFromCollections ? ["title"] : ["title", "description"];
  const missing = required.filter((key) => !data[key]);
  if (missing.length) {
    throw new Error(
      `${data.page.inputPath}: front matter is missing ${missing.join(", ")}. ` +
        "See docs/article-format.md.",
    );
  }
  return true;
}

export default {
  tags: "articles",
  eleventyComputed: {
    frontMatterChecked: checkFrontMatter,
  },
};
