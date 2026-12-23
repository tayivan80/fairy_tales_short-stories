// Applies to every story in this folder, including new bot-authored stories:
// they only need the front matter in AUTHORING.md, no template changes.
module.exports = {
  layout: "story.njk",
  tags: ["story"],
  permalink: "/stories/{{ page.fileSlug }}/",
};
