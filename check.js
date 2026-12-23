var fs = require("fs");
var j = JSON.parse(require("fs").readFileSync("CATALOG.json","utf8"));
var projects = j.projects;

// Count by spdxId
var counts = {};
projects.forEach(function(p) {
  var k = p.spxdId;
  counts[k] = (counts[k] || 0) + 1;
});
console.log("spdxId counts:", counts);

// List MIT projects
var mit = projects.filter(function(p) { return p.spxdId === "MIT"; });
console.log("MIT count:", mit.length);
mit.forEach(function(p) { console.log(" -", p.id, p.name); });

// List UNKNOWN projects
var unknown = projects.filter(function(p) { return p.spxdId === "UNKNOWN"; });
console.log("UNKNOWN count:", unknown.length);
unknown.forEach(function(p) { console.log(" -", p.id, p.name); });
'