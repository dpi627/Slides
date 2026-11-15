#!/usr/bin/env node
/**
 * Embed source-backed Skill metadata into the standalone Slides HTML player.
 *
 *   node tools/build-dotnet-skills-data.mjs
 *   node tools/build-dotnet-skills-data.mjs --check
 *
 * No runtime fetch, network request, npm dependency, or source regeneration.
 * Source of truth: doc/dotnet-skills/skills-metadata.json
 */
import { readFile, writeFile } from 'node:fs/promises';

const METADATA_PATH = 'doc/dotnet-skills/skills-metadata.json';
const RISK_PATH = 'doc/dotnet-skills/risk-assessments.json';
const ART_PATH = 'doc/dotnet-skills/illustrations.json';
const DECK_PATH = 'pub/dotnet-skills/index.html';
const check = process.argv.includes('--check');
const START = '/* SKILL_DATA:BEGIN */';
const END = '/* SKILL_DATA:END */';
const RISK_START = '/* RISK_DATA:BEGIN */';
const RISK_END = '/* RISK_DATA:END */';
const ART_START = '/* ART_DATA:BEGIN */';
const ART_END = '/* ART_DATA:END */';
const required = (condition, message) => { if (!condition) throw new Error(message); };

try {
  const metadata = JSON.parse(await readFile(METADATA_PATH, 'utf8'));
  const skills = metadata.skills;
  const riskData = JSON.parse(await readFile(RISK_PATH, 'utf8'));
  const assessments = riskData.assessments;
  const artData = JSON.parse(await readFile(ART_PATH, 'utf8'));
  const artworks = artData.artworks;
  required(metadata.schemaVersion === 2, 'Unsupported Skill schema version');
  required(metadata.source?.repo === 'dotnet/skills', 'Unrecognized source repository');
  required(/^[0-9a-f]{40}$/.test(metadata.source?.commit ?? ''), 'Invalid source commit');
  required(Array.isArray(skills) && skills.length === 108, 'Expected 108 Skill records');
  const identifiers = new Set();
  const plugins = new Set();

  for (const skill of skills) {
    const { id, plugin, name, source, files, fileTotal, subdirs, capabilities } = skill;
    required(typeof plugin === 'string' && typeof name === 'string', 'Invalid plugin/name');
    required(id === plugin + '/' + name, 'Invalid stable Skill ID: ' + id);
    required(!identifiers.has(id), 'Duplicate Skill ID: ' + id);
    identifiers.add(id);
    plugins.add(plugin);
    required(source?.repo === metadata.source.repo && source?.commit === metadata.source.commit,
      'Inconsistent upstream snapshot: ' + id);
    required(source?.path === 'plugins/' + plugin + '/skills/' + name + '/SKILL.md',
      'Unexpected source path: ' + id);
    required(Array.isArray(files) && files.includes('SKILL.md'), 'Missing SKILL.md: ' + id);
    required(new Set(files).size === files.length, 'Duplicate file in Skill: ' + id);
    required(files.every(p => typeof p === 'string' && !p.startsWith('/') && !p.includes('..')),
      'Invalid relative file path: ' + id);
    required(fileTotal === files.length, 'Incomplete source file tree: ' + id);
    required(Array.isArray(subdirs) && Array.isArray(skill.keywords), 'Missing navigation data: ' + id);
    required(Boolean(capabilities) &&
      capabilities.hasScripts === subdirs.includes('scripts') &&
      capabilities.hasReferences === subdirs.includes('references'),
      'Incorrect directory flags: ' + id);
    required(typeof skill.desc === 'string' && typeof skill.official === 'string',
      'Missing learning content: ' + id);
  }
  required(plugins.size === 17, 'Expected 17 Plugin groups');
  required(riskData.schemaVersion === 1 && Array.isArray(assessments) &&
    assessments.length === 108, 'Expected 108 risk assessments');
  const riskIds = new Set();
  const levels = ['S0', 'S1', 'S2', 'S3'];
  const flagNames = ['readsFiles','writesDocs','writesCode','executesCommands',
    'executesBundledScripts','installsDependencies','networkAccess','externalMutation',
    'secretsAccess','systemMutation','destructiveAction','spawnsAgents'];
  for (const risk of assessments) {
    required(identifiers.has(risk.id) && !riskIds.has(risk.id), 'Invalid or repeated risk ID: ' + risk.id);
    riskIds.add(risk.id);
    required(risk.sourceCommit === metadata.source.commit, 'Risk source snapshot mismatch: ' + risk.id);
    required(levels.includes(risk.suggestedLevel), 'Invalid suggested risk level: ' + risk.id);
    required(['pending','verified','needs-review'].includes(risk.reviewStatus), 'Unknown review status');
    required(risk.level === null || levels.includes(risk.level), 'Invalid final risk level: ' + risk.id);
    if (risk.reviewStatus !== 'verified') required(risk.level === null, 'Unverified rating masquerades as verified: ' + risk.id);
    if (risk.reviewStatus === 'verified') required(Boolean(risk.level && risk.reviewedAt), 'Missing verified rating evidence: ' + risk.id);
    required(Array.isArray(risk.reasons) && risk.reasons.length > 0, 'Missing risk rationale: ' + risk.id);
    required(Array.isArray(risk.evidence) && risk.evidence.length > 0, 'Missing risk evidence: ' + risk.id);
    required(flagNames.every(name => typeof risk.flags?.[name] === 'boolean'),
      'Missing risk behavior flags: ' + risk.id);
  }

  required(artData.schemaVersion === 1 && Array.isArray(artworks) && artworks.length === 10,
    'Expected exactly ten original illustration assets');
  const artIds = new Set();
  for (const art of artworks) {
    required(identifiers.has(art.skillId) && !artIds.has(art.skillId), 'Unknown or duplicate illustration: ' + art.skillId);
    artIds.add(art.skillId);
    required(typeof art.alt === 'string' && art.alt.length > 2, 'Illustration requires alt text');
    required(typeof art.svg === 'string' && art.svg.startsWith('<svg ') && art.svg.endsWith('</svg>'),
      'Illustration must be a complete inline SVG');
    required(!/<script|onload=|foreignObject|<image|xlink:href/i.test(art.svg),
      'Inline SVG must not contain executable or external content');
  }
  const deck = await readFile(DECK_PATH, 'utf8');
  const head = deck.indexOf(START);
  const tail = deck.indexOf(END);
  required(head !== -1 && tail > head, 'Missing or unordered generated data markers');
  required(deck.indexOf(START, head + START.length) === -1, 'Duplicate start marker');
  required(deck.indexOf(END, tail + END.length) === -1, 'Duplicate end marker');
  required(deck.slice(Math.max(0, head - 20), head).includes('const SKILL_INDEX='),
    'Generated region is not next to SKILL_INDEX assignment');
  const safeJson = JSON.stringify(skills).replace(/</g, '\\u003c');
  let output = deck.slice(0, head + START.length) + safeJson + deck.slice(tail);
  const riskHead = output.indexOf(RISK_START);
  const riskTail = output.indexOf(RISK_END);
  required(riskHead !== -1 && riskTail > riskHead, 'Missing or unordered risk data markers');
  required(output.indexOf(RISK_START, riskHead + RISK_START.length) === -1, 'Duplicate risk start marker');
  required(output.indexOf(RISK_END, riskTail + RISK_END.length) === -1, 'Duplicate risk end marker');
  required(output.slice(Math.max(0, riskHead - 20), riskHead).includes('const RISK_DATA='),
    'Generated risk array not adjacent to RISK_DATA assignment');
  const safeRisk = JSON.stringify(assessments).replace(/</g, '\\u003c');
  output = output.slice(0, riskHead + RISK_START.length) + safeRisk + output.slice(riskTail);
  const artHead=output.indexOf(ART_START), artTail=output.indexOf(ART_END);
  required(artHead >= 0 && artTail > artHead, 'Missing illustration markers');
  required(output.indexOf(ART_START, artHead+ART_START.length) === -1 &&
    output.indexOf(ART_END, artTail+ART_END.length) === -1, 'Duplicate illustration markers');
  required(output.slice(Math.max(0,artHead-20),artHead).includes('const ILLUSTRATIONS_DATA='),
    'Illustration array must be adjacent to assignment');
  const safeArt=JSON.stringify(artworks).replace(/</g,'\\u003c');
  output=output.slice(0,artHead+ART_START.length)+safeArt+output.slice(artTail);
  required(output.includes('const SNAPSHOT="' + metadata.source.commit + '"'),
    'Player source commit differs from metadata');

  if (check) {
    if (output !== deck) {
      console.error('Skill data is stale; run node tools/build-dotnet-skills-data.mjs');
      process.exitCode = 1;
    } else {
      console.log('Skill and risk data verified: ' + skills.length + ' Skills / ' + plugins.size + ' Plugins');
    }
  } else {
    if (output !== deck) await writeFile(DECK_PATH, output, 'utf8');
    console.log('Embedded ' + skills.length + ' Skills / ' + plugins.size + ' Plugins in ' + DECK_PATH);
  }
} catch (error) {
  console.error('Skill data generation failed:', error.message);
  process.exitCode = 1;
}
