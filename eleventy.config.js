export default function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("./src/css/");
    eleventyConfig.addWatchTarget("./src/css/");
    eleventyConfig.addPassthroughCopy("./src/images");

    eleventyConfig.addShortcode(
        "headers",
        (title, subtitle) =>
            `<h1>${title}</h1>
             <p>${subtitle}</p>`,
    );

    return {
        dir: {
            input: "src",
            data: "_data",
            includes: "_includes",
            layouts: "_layouts",
        },
        htmlTemplateEngine: "njk",
        markdownTemplateEngine: "njk"
    };
};
