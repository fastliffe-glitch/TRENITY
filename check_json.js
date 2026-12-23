var fs = require("fs");
var j = JSON.parse(fs.readFileSync("CATALOG.json","utf8"));
var projects = j.projects;
for (var i = 0; i < projects.length; i++) {
  var p = projects[i];
  console.log("ID " + (i+1) + " name: " + p.name + " spdxId: " + p.spxdId + " spdxId2: " + p.spdxId);
'