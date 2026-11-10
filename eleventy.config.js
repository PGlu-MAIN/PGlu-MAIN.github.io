import fs from "node:fs";

export default function (eleventyConfig) {
  const site = JSON.parse(fs.readFileSync("./src/_data/site.json", "utf8"));

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/files");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addFilter("htmlDateString", (d) => new Date(d).toISOString().slice(0, 10));

  // The custom domain file is only shipped when the demo switch is off.
  if (site.demo === false) {
    eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  }

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
