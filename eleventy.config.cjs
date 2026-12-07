module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy({"assets":"assets"});
  // Keep original GIST 604B pages and supporting files available until migrated.
  if (require('node:fs').existsSync('uagist/gist604b')) {
    eleventyConfig.addPassthroughCopy({'uagist/gist604b':'uagist/gist604b'});
  }
  // Preserve existing individual project pages while migrating.
  for (const folder of ['projects/adk-landslides','projects/wedding-trail-map','projects/oak-hill','contact','uagist/604a-cartography-final','uagist/604a-weekly-maps']) {
    if (require('node:fs').existsSync(folder)) eleventyConfig.addPassthroughCopy(folder);
  }
  return {
    dir:{input:'src',includes:'_includes',output:'_site'},
    templateFormats:['njk','html','md'],htmlTemplateEngine:'njk'
  };
};
