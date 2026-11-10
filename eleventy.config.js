import fs from "node:fs";

export default function (eleventyConfig) {
  const site = JSON.parse(fs.readFileSync("./src/_data/site.json", "utf8"));

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/files");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addFilter("htmlDateString", (d) => new Date(d).toISOString().slice(0, 10));

  const MONTHS = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
  eleventyConfig.addFilter("polishDate", (d) => {
    const x = new Date(d);
    return `${x.getUTCDate()} ${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("newest", (items, n = items.length) =>
    [...items].sort((a, b) => b.date - a.date).slice(0, n)
  );

  // "Sobota 4:00 pm, 5:30 pm; Niedziela 9:00 am, ..." – items with "hideInSummary" are skipped.
  eleventyConfig.addFilter("daySummary", (items) => {
    const days = [];
    for (const item of items.filter((i) => !i.hideInSummary)) {
      const last = days[days.length - 1];
      if (last && last.day === item.day) last.times.push(item.time);
      else days.push({ day: item.day, times: [item.time] });
    }
    return days.map((d) => `${d.day} ${d.times.join(", ")}`).join("; ");
  });
  eleventyConfig.addFilter("limit", (items, n) => items.slice(0, n));

  // Past events are dropped at build time, so the site must be rebuilt daily.
  eleventyConfig.addCollection("upcomingEvents", (api) => {
    const now = new Date();
    const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    return api
      .getFilteredByTag("events")
      .filter((e) => e.date.getTime() >= today)
      .sort((a, b) => a.date - b.date);
  });
  eleventyConfig.addCollection("groupsSorted", (api) =>
    api.getFilteredByTag("groups").sort((a, b) => a.data.order - b.data.order)
  );

  // The custom domain file is only shipped when the demo switch is off.
  if (site.demo === false) {
    eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  }

  // Yellow review note for unchecked content. Renders nothing when demo is off,
  // so notes cannot reach the live site.
  eleventyConfig.addPairedShortcode("check", function (content) {
    if (!this.ctx?.site?.demo) return "";
    return `<span class="do-sprawdzenia"><strong>do sprawdzenia:</strong> ${content.trim()}</span>`;
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
