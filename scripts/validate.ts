import fs from 'fs';
import { DISCIPLINES } from '../src/data/knowledgeMap.ts';
import { MODULE_MANIFESTS } from '../src/data/modules/index.ts';

const errors: string[] = [];

// 1. Validate discipline taxonomy & DAG integrity
const discById = new Map<string, (typeof DISCIPLINES)[number]>();
for (const d of DISCIPLINES) {
  if (discById.has(d.id)) errors.push(`Duplicate discipline id: ${d.id}`);
  discById.set(d.id, d);
}

for (const d of DISCIPLINES) {
  for (const up of d.upstreamIds) {
    const u = discById.get(up);
    if (!u) {
      errors.push(`Missing upstream discipline "${up}" referenced by "${d.id}"`);
    } else if (!u.downstreamIds.includes(d.id)) {
      errors.push(`Asymmetric edge: "${up}" missing downstream "${d.id}"`);
    }
  }
}

const visitState = new Map<string, number>();
function hasCycle(id: string): boolean {
  const s = visitState.get(id) ?? 0;
  if (s === 1) return true;
  if (s === 2) return false;
  visitState.set(id, 1);
  const node = discById.get(id);
  if (node) {
    for (const up of node.upstreamIds) {
      if (hasCycle(up)) return true;
    }
  }
  visitState.set(id, 2);
  return false;
}
for (const d of DISCIPLINES) {
  if (hasCycle(d.id)) errors.push(`Cycle detected involving discipline "${d.id}"`);
}

// 2. Ensure modules/index.ts uses lazy dynamic imports only (no static module imports)
const registrySource = fs.readFileSync('src/data/modules/index.ts', 'utf8');
if (/^import\s+.*from\s+['"]\.\/(?!index)/m.test(registrySource)) {
  errors.push('src/data/modules/index.ts must not statically import discipline modules.');
}

// 3. Validate each registered manifest against its lazily loaded module
async function main() {
  for (const [key, manifest] of Object.entries(MODULE_MANIFESTS)) {
    if (!discById.has(manifest.disciplineId)) {
      errors.push(`Manifest "${key}" references unknown disciplineId "${manifest.disciplineId}"`);
    }
    const mod = await manifest.load();
    const chapterIds = new Set<string>();
    const chapterNums = new Set<string>();

    for (const ch of mod.chapters) {
      if (chapterIds.has(ch.id)) errors.push(`[${key}] Duplicate chapter id: ${ch.id}`);
      if (chapterNums.has(ch.number)) errors.push(`[${key}] Duplicate chapter number: ${ch.number}`);
      chapterIds.add(ch.id);
      chapterNums.add(ch.number);
    }

    if (manifest.chapterCount !== mod.chapters.length) {
      errors.push(`[${key}] chapterCount mismatch: manifest=${manifest.chapterCount} actual=${mod.chapters.length}`);
    }
    if (manifest.modelCount !== mod.models.length) {
      errors.push(`[${key}] modelCount mismatch: manifest=${manifest.modelCount} actual=${mod.models.length}`);
    }
    const totalCatalog = mod.catalogs.reduce((sum, c) => sum + c.entries.length, 0);
    if (manifest.catalogEntryCount !== totalCatalog) {
      errors.push(`[${key}] catalogEntryCount mismatch: manifest=${manifest.catalogEntryCount} actual=${totalCatalog}`);
    }
    if (manifest.timelineCount !== mod.timeline.length) {
      errors.push(`[${key}] timelineCount mismatch: manifest=${manifest.timelineCount} actual=${mod.timeline.length}`);
    }
    if (manifest.schoolCount !== mod.schools.length) {
      errors.push(`[${key}] schoolCount mismatch: manifest=${manifest.schoolCount} actual=${mod.schools.length}`);
    }
    if (manifest.glossaryCount !== mod.glossary.length) {
      errors.push(`[${key}] glossaryCount mismatch: manifest=${manifest.glossaryCount} actual=${mod.glossary.length}`);
    }
    if (manifest.quizCount !== mod.quiz.length) {
      errors.push(`[${key}] quizCount mismatch: manifest=${manifest.quizCount} actual=${mod.quiz.length}`);
    }

    // Check manifest chapter & model title parity
    for (const mCh of manifest.chapters) {
      const actual = mod.chapters.find((c) => c.id === mCh.id);
      if (!actual) errors.push(`[${key}] Manifest chapter "${mCh.id}" missing in module`);
      else if (actual.title !== mCh.title || actual.number !== mCh.number) {
        errors.push(`[${key}] Manifest chapter "${mCh.id}" metadata out of sync`);
      }
    }
    const modelIds = new Set(mod.models.map((m) => m.id));
    for (const mModel of manifest.models) {
      if (!modelIds.has(mModel.id)) {
        errors.push(`[${key}] Manifest model "${mModel.id}" missing in module`);
      }
    }

    // Check foreign keys
    for (const ch of mod.chapters) {
      if (ch.relatedModel && !modelIds.has(ch.relatedModel)) {
        errors.push(`[${key}] Chapter "${ch.id}" links unknown model "${ch.relatedModel}"`);
      }
    }
    for (const cat of mod.catalogs) {
      const entryIds = new Set<string>();
      for (const entry of cat.entries) {
        if (entryIds.has(entry.id)) {
          errors.push(`[${key}] Duplicate catalog entry id "${entry.id}" in "${cat.id}"`);
        }
        entryIds.add(entry.id);
        if (!chapterNums.has(entry.relatedChapter)) {
          errors.push(`[${key}] Catalog "${cat.id}/${entry.id}" references missing chapter "${entry.relatedChapter}"`);
        }
      }
    }
    for (const g of mod.glossary) {
      if (!chapterNums.has(g.chapterNumber)) {
        errors.push(`[${key}] Glossary "${g.term}" references missing chapter "${g.chapterNumber}"`);
      }
    }
    const quizIds = new Set<string>();
    for (const q of mod.quiz) {
      if (quizIds.has(q.id)) errors.push(`[${key}] Duplicate quiz id "${q.id}"`);
      quizIds.add(q.id);
      if (!chapterNums.has(q.chapterNumber)) {
        errors.push(`[${key}] Quiz "${q.id}" references missing chapter "${q.chapterNumber}"`);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`Validation failed (${errors.length}):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log(
    `OK: ${DISCIPLINES.length} disciplines (acyclic DAG), ${Object.keys(MODULE_MANIFESTS).length} module(s) validated.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
