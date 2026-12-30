import fs from "node:fs";
import path from "node:path";
import { contentConceptSchema, isPublishedConcept } from "../src/content";

const [fixtureArg, manifestArg] = process.argv.slice(2);
if (!fixtureArg || !manifestArg) {
  console.error("Usage: validate-content <fixture-json> <approved-manifest-json>");
  process.exit(1);
}

const fixturePath = path.resolve(process.cwd(), fixtureArg);
const manifestPath = path.resolve(process.cwd(), manifestArg);

const fixtures = JSON.parse(fs.readFileSync(fixturePath, "utf8")) as unknown[];
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as unknown[];

const ids = new Set<string>();
let fixtureErrors = 0;

for (const [index, fixture] of fixtures.entries()) {
  const parsed = contentConceptSchema.safeParse(fixture);
  if (!parsed.success) {
    fixtureErrors++;
    console.error(`fixture ${index}: ${parsed.error.issues.map((issue) => issue.path.join(".")).join(", ")}`);
    continue;
  }
  if (ids.has(parsed.data.id)) {
    fixtureErrors++;
    console.error(`fixture ${index}: duplicate id ${parsed.data.id}`);
  }
  ids.add(parsed.data.id);
  if (parsed.data.reviewStatus !== "draft") {
    console.error(`fixture ${index}: demo fixture must remain draft`);
    fixtureErrors++;
  }
}

const manifestIds = new Set<string>();
let manifestErrors = 0;
for (const [index, record] of manifest.entries()) {
  const parsed = contentConceptSchema.safeParse(record);
  if (!parsed.success) {
    manifestErrors++;
    console.error(`manifest ${index}: invalid record`);
  } else if (!isPublishedConcept(parsed.data)) {
    manifestErrors++;
    console.error(`manifest ${index}: ${parsed.data.id} is not publishable`);
  } else if (manifestIds.has(parsed.data.id)) {
    manifestErrors++;
    console.error(`manifest ${index}: duplicate id ${parsed.data.id}`);
  } else {
    manifestIds.add(parsed.data.id);
  }
}

console.log(`fixtures=${fixtures.length} fixture_errors=${fixtureErrors}`);
console.log(`approved_manifest=${manifest.length} manifest_errors=${manifestErrors}`);
if (fixtureErrors || manifestErrors) {
  process.exit(1);
}
