import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");

for (const id of [
  "sidebar", "mainNav", "viewRoot", "projectName", "saveState",
  "importBtn", "exportBtn", "importFile", "newProjectBtn", "menuToggle"
]) {
  assert.match(html, new RegExp('id="' + id + '"'), `Missing HTML element: ${id}`);
}

assert.match(html, /href="styles\.css"/, "Stylesheet must be linked");
assert.match(html, /src="app\.js"/, "Application script must be linked");
assert.match(js, /function render\(/, "Main render function must exist");
assert.match(js, /function architecture\(/, "Architecture editor must exist");
assert.match(js, /function budget\(/, "Budget view must exist");
assert.match(js, /function clamp\(/, "Import value validation helper must exist");
assert.match(js, /localStorage\.setItem\("hbl-project"/, "Local autosave must exist");
assert.match(js, /JSON\.stringify\(payload,null,2\)/, "JSON export must exist");
assert.match(js, /reader\.readAsText\(f\)/, "JSON import must exist");
assert.match(css, /@media\(max-width:700px\)/, "Mobile layout rules must exist");

console.log("HOME BUILD LAB smoke tests passed.");
