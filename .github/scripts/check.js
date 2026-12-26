// CI check for index.html: the script must parse, and the project constraints must hold.
const fs = require("fs");
const vm = require("vm");

const html = fs.readFileSync("index.html", "utf8");
const errors = [];

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]);
if (!scripts.length) errors.push("No <script> block found");
for (const code of scripts) {
  try { new vm.Script(code); } catch (error) { errors.push(`JavaScript syntax error: ${error.message}`); }
}

const banned = {
  "external resource": /<script[^>]+src=|<link[^>]+href=["']https?:|@import|url\(\s*["']?https?:/i,
  "browser persistence": /localStorage\.|sessionStorage\.|indexedDB\.|document\.cookie/,
  "native dialog": /(^|[^.\w-])(alert|confirm)\(/m,
  "!important": /!important/,
};
for (const [name, pattern] of Object.entries(banned)) {
  if (pattern.test(html)) errors.push(`Not allowed: ${name}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("index.html passed all checks");
