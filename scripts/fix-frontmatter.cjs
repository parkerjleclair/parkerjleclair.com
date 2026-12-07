const fs = require("node:fs");
const path = require("node:path");

const sourceDir = path.join(__dirname, "..", "src");

function processDirectory(directory) {
  for (const entry of fs.readdirSync(directory, {
    withFileTypes: true
  })) {
    const filePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      processDirectory(filePath);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith(".njk")) {
      continue;
    }

    const original = fs.readFileSync(filePath, "utf8");

    // Remove BOM and invisible whitespace before YAML front matter.
    const cleaned = original.replace(
      /^[\uFEFF\u200B\s]+(?=---(?:\r?\n))/u,
      ""
    );

    if (cleaned !== original) {
      fs.writeFileSync(filePath, cleaned, "utf8");
      console.log("Fixed front matter:", filePath);
    }
  }
}

processDirectory(sourceDir);
