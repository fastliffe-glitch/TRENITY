const fs = require("fs");
const j = JSON.parse(fs.readFileSync("CATALOG.json", "utf8"));
const known = ["MIT", "BSD-3-Clause", "GPL-3.0", "Apache-2.0"];
j.projects.forEach(p => {
  if ([48, 50, 53, 66].includes(p.id)) p.spxdId = "MIT";
  else if (!known.includes(p.spxdId)) p.spxdId = "UNKNOWN";
});
fs.writeFileSync("CATALOG.json", JSON.stringify(j, null, 2));
console.log("Done");