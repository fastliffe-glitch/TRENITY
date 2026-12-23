var fs = require("fs");
var j = JSON.parse(fs.readFileSync("CATALOG.json","utf8"));
var projects = j.projects;

// Step 1: Normalize spdxId for all projects
j.projects.forEach(function(p) {
  if (p.spxdId !== undefined && p.spdxId === undefined) {
    p.spdxId = p.spxdId;
    delete p.spxdId;
  }
  if (p.spdxId === undefined) {
    p.spxdId = "UNKNOWN";
  }
  // also delete any residual
  delete p.spxdxId;
});
// Verify
let ok = true;
j.projects.forEach(function(p) {
  if (p.spxdId === undefined) { ok = false; console.log("Missing spdxId on project", p.id); }
});
console.log("Normalization ok:", ok);
// Count MIT
var mit = j.projects.filter(function(p) { return p.spxdId === "MIT"; });
console.log("MIT count:", mit.length);
mit.forEach(function(p) { console.log(" -", p.id, p.name); });
// Write
fs.writeFileSync("CATALOG.json", JSON.stringify(j, null, 2));
console.log("Written");
'