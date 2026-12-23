var fs = require("fs");
var j = JSON.parse(require("fs").readFileSync("CATALOG.json","utf8"));
var projects = j.projects;

// List all projects spdxId status
for (var i = 0; i < projects.length; i++) {
  var p = projects[i];
  console.log("Project", i+1, ":", p.name, "spdxId:", p.spxdId, "spdxId2:", p.spdxId);
'