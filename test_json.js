var fs = require("fs");
var j = JSON.parse(fs.readFileSync("CATALOG.json","utf8"));
var projects = j.projects;

// Check project 48
var p48 = projects.find(function(x) { return x.id === 48; });
console.log("Project 48:", p48.id, p48.name, "spdxId:", p48.spxdId, "spdxId:", p48.spdxId);

// Project 48 should have MIT license
console.log("Expected: MIT");

// Check project 4
var p4 = projects[3];
console.log("Project 4:", p4.id, p4.name, "spdxId:", p4.spxdId, "spdxId:", p4.spdxId);
'