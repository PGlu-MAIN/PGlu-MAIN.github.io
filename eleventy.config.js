import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  const site = JSON.parse(fs.readFileSync("./src/_data/site.json", "utf8"));

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  // Uploaded photos are not copied as they are: the image plugin below publishes
  // resized versions to /img/, and small preview copies go to /images/ (see
  // "eleventy.after"). Only drawn SVGs (favicon, hero placeholder) are copied as is.
  eleventyConfig.addPassthroughCopy("src/images/*.svg");
  eleventyConfig.addPassthroughCopy("src/files");
  eleventyConfig.addPassthroughCopy("src/admin");
  // Every <img> on the site (photo fields and pictures inserted in text) becomes a
  // <picture> with WebP and JPEG in several widths, so phone photos of 4–5 MB load fast.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"],
    widths: [480, 960, 1600, 2400],
    svgShortCircuit: true,
    // A deleted or broken photo must not stop the whole site from publishing.
    failOnError: false,
    htmlOptions: { imgAttributes: { loading: "lazy", decoding: "async" } },
  });

  // /admin shows thumbnails from /images/<file>. Instead of publishing the full-size
  // uploads there, publish copies at most 1200 px wide (same name and format).
  eleventyConfig.on("eleventy.after", async ({ directories }) => {
    const from = "src/images";
    const to = path.join(directories.output, "images");
    fs.mkdirSync(to, { recursive: true });
    for (const name of fs.readdirSync(from)) {
      if (!/\.(jpe?g|png|webp|gif)$/i.test(name)) continue;
      const src = path.join(from, name);
      const out = path.join(to, name);
      if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) continue;
      try {
        await sharp(src).rotate().resize({ width: 1200, withoutEnlargement: true }).toFile(out);
      } catch (e) {
        console.warn(`[images] preview copy skipped for ${name}: ${e.message}`);
      }
    }
  });

  eleventyConfig.addFilter("htmlDateString", (d) => new Date(d).toISOString().slice(0, 10));

  const MONTHS = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
  eleventyConfig.addFilter("polishDate", (d) => {
    const x = new Date(d);
    return `${x.getUTCDate()} ${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
  });
  // Editors can delete every entry of a section; Eleventy then has no collection at all
  // (undefined, not an empty list). Every list helper treats a missing list as empty.
  eleventyConfig.addFilter("newest", (items, n) => {
    const list = Array.isArray(items) ? [...items] : [];
    return list.sort((a, b) => b.date - a.date).slice(0, n ?? list.length);
  });

  // Groups schedule items by consecutive day: [{ day: "Sobota", times: ["4:00 pm", "5:30 pm"] }, …].
  // Items with "hideInSummary" are skipped (used for the homepage summary).
  const dayGroups = (items) => {
    const days = [];
    for (const item of (Array.isArray(items) ? items : []).filter((i) => i && !i.hideInSummary)) {
      const last = days[days.length - 1];
      if (last && last.day === item.day) last.times.push(item.time);
      else days.push({ day: item.day, times: [item.time] });
    }
    return days;
  };
  eleventyConfig.addFilter("dayGroups", dayGroups);
  eleventyConfig.addFilter("daySummary", (items) =>
    dayGroups(items).map((d) => `${d.day} ${d.times.join(", ")}`).join("; ")
  );
  eleventyConfig.addFilter("limit", (items, n) => (Array.isArray(items) ? items.slice(0, n) : []));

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
    // A group without a number goes last instead of breaking the order.
    api.getFilteredByTag("groups").sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999))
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
