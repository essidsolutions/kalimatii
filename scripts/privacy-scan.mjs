import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("apps/web/out");
const forbidden = [
  "Fictional draft story",
  "Fictional draft vocabulary",
  "Draft printable resources",
  "Adult information — draft",
  "google-analytics",
  "gtag",
  "tracking"
];

if (!fs.existsSync(outDir)) {
  console.error("Static export missing");
  process.exit(1);
}

let findings = 0;
for (const entry of fs.readdirSync(outDir, { recursive: true })) {
  if (typeof entry !== "string") continue;
  const file = path.join(outDir, entry);
  if (!fs.statSync(file).isFile()) continue;
  if (!/\.(html|js|json|txt|xml|css)$/.test(file)) continue;
  const content = fs.readFileSync(file, "utf8");
  for (const marker of forbidden) {
    if (content.includes(marker)) {
      console.error(`${file}: forbidden marker ${marker}`);
      findings++;
    }
  }
}

console.log(`privacy_scan=findings:${findings}`);
if (findings > 0) process.exit(1);
