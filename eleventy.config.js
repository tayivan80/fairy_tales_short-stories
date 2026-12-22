const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const ICONS = {
  moon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M34 30.5A15 15 0 1 1 17.5 14a12 12 0 0 0 16.5 16.5Z" fill="currentColor"/><path d="M37 8l1.4 3.6L42 13l-3.6 1.4L37 18l-1.4-3.6L32 13l3.6-1.4Z" fill="currentColor"/></svg>',
  planet: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="10.5" fill="currentColor"/><ellipse cx="24" cy="24" rx="20" ry="6.5" fill="none" stroke="currentColor" stroke-width="3.4" transform="rotate(-18 24 24)"/><path d="M39 5l1.1 2.9L43 9l-2.9 1.1L39 13l-1.1-2.9L35 9l2.9-1.1Z" fill="currentColor"/></svg>',
  paw: '<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><ellipse cx="24" cy="31" rx="9" ry="7.5"/><circle cx="10" cy="22" r="4.4"/><circle cx="18" cy="15" r="4.8"/><circle cx="29" cy="15" r="4.8"/><circle cx="38" cy="22" r="4.4"/></svg>',
};
const GEAR =
  '<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="M24 6l2.6 5.4 5.9-1.2 1 6 5.8 1.8-2.4 5.5 4 4.6-5.2 3.1 1 5.9-6-.6L28 42h-8l-2.7-5.5-6 .6 1-5.9-5.2-3.1 4-4.6L8.7 17.9l5.8-1.8 1-6 5.9 1.2Z" transform="scale(.92) translate(2 2)"/><circle cx="24" cy="24" r="6.5" fill="rgba(0,0,0,.28)"/></svg>';

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Stories, newest first (publication date descending).
  eleventyConfig.addCollection("stories", (api) =>
    api
      .getFilteredByTag("story")
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  );

  // "18 December 2026" — the display format the original site used.
  eleventyConfig.addFilter("formatDate", (value) => {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  });

  eleventyConfig.addFilter("take", (arr, n) => (arr || []).slice(0, n));

  eleventyConfig.addFilter("authorById", (authors, id) =>
    (authors || []).find((a) => a.id === id)
  );

  eleventyConfig.addFilter("storiesByAuthor", (stories, id) =>
    (stories || []).filter((s) => s.data && s.data.authorId === id)
  );

  eleventyConfig.addFilter("ageChipClass", (ageGroup) =>
    ageGroup === "3-5" ? "age-3" : ageGroup === "5-7" ? "age-5" : ageGroup === "6-8" ? "age-6" : "age-9"
  );

  eleventyConfig.addFilter("icon", (icon) => ICONS[icon] || GEAR);

  // { newer, older } neighbours in the newest-first stories collection.
  eleventyConfig.addFilter("neighbors", (stories, slug) => {
    const idx = (stories || []).findIndex((s) => s.fileSlug === slug);
    return {
      newer: idx > 0 ? stories[idx - 1] : null,
      older: idx >= 0 && idx < stories.length - 1 ? stories[idx + 1] : null,
    };
  });

  // Heading name on an author page: "the Professor" or the author's first name.
  eleventyConfig.addFilter("shelfName", (name) => {
    const first = String(name || "").split(" ")[0];
    return first === "Professor" ? "the Professor" : first;
  });

  return {
    dir: {
      input: ".",
      includes: "src/_includes",
      layouts: "src/_includes/layouts",
      data: "src/_data",
      output: "_site",
    },
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    // GitHub Pages project page prefix (repository name).
    pathPrefix: "/fairy_tales_short-stories",
  };
};
