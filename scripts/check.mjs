// Parses every JSON manifest and checks the OpenAI submission limits on .codex-plugin/plugin.json.
// Run: node scripts/check.mjs
import { readFileSync, existsSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const manifests = [
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
  ".cursor-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".agents/plugins/marketplace.json",
  ".mcp.json",
  "mcp.json",
];
for (const path of manifests) read(path);

const codex = read(".codex-plugin/plugin.json");
const ui = codex.interface;
const review = codex.extensions["com.openai"].review.test_cases;
const problems = [];
const max = (label, value, limit) => {
  if (value.length > limit) problems.push(`${label}: ${value.length} > ${limit}`);
};

if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(codex.name)) problems.push("name: lowercase letters, numbers and single hyphens only");
max("name", codex.name, 64);
max("description", codex.description, 4000);
max("interface.displayName", ui.displayName, 30);
max("interface.shortDescription", ui.shortDescription, 30);
max("interface.longDescription", ui.longDescription, 4000);
max("interface.developerName", ui.developerName, 80);
max("interface.defaultPrompt", ui.defaultPrompt, 3);
ui.defaultPrompt.forEach((p, i) => max(`interface.defaultPrompt[${i}]`, p, 128));
max("interface.capabilities", ui.capabilities, 20);
ui.capabilities.forEach((c, i) => max(`interface.capabilities[${i}]`, c, 120));
max("keywords", codex.keywords, 25);
for (const key of ["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"]) {
  if (!ui[key]?.startsWith("https://")) problems.push(`interface.${key}: must be an https:// URL`);
}
for (const key of ["composerIcon", "logo"]) {
  if (!existsSync(ui[key])) problems.push(`interface.${key}: ${ui[key]} is missing`);
}
if (review.positive.length !== 5) problems.push(`test_cases.positive: ${review.positive.length}, needs 5`);
if (review.negative.length !== 3) problems.push(`test_cases.negative: ${review.negative.length}, needs 3`);
review.positive.forEach((c, i) => {
  for (const key of ["description", "prompt", "tools_triggered", "expected_behavior"]) {
    if (!c[key]) problems.push(`test_cases.positive[${i}].${key} is missing`);
  }
});

// WCAG contrast of brandColor against white and brandColorDark against #212121; both need 2:1.
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
if (contrast(ui.brandColor, "#ffffff") < 2) problems.push("brandColor: under 2:1 against white");
if (contrast(ui.brandColorDark, "#212121") < 2) problems.push("brandColorDark: under 2:1 against #212121");

const placeholders = manifests.concat("README.md").filter((path) => readFileSync(path, "utf8").includes("SUPPORT_CONTACT_TBD"));
if (placeholders.length) console.warn(`SUPPORT_CONTACT_TBD still in: ${placeholders.join(", ")}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`ok: ${manifests.length} JSON files parse; OpenAI limits hold`);
