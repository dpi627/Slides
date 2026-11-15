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
const DECK_PATH = 'pub/dotnet-skills/index.html';
const check = process.argv.includes('--check');
const START = '/* SKILL_DATA:BEGIN */';
const END = '/* SKILL_DATA:END */';
const required = (condition, message) => { if (!condition) throw new Error(message); };

try {
  const metadata = JSON.parse(await readFile(METADATA_PATH, 'utf8'));
  const skills = metadata.skills;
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

  const deck = await readFile(DECK_PATH, 'utf8');
  const head = deck.indexOf(START);
  const tail = deck.indexOf(END);
  required(head !== -1 && tail > head, 'Missing or unordered generated data markers');
  required(deck.indexOf(START, head + START.length) === -1, 'Duplicate start marker');
  required(deck.indexOf(END, tail + END.length) === -1, 'Duplicate end marker');
  required(deck.slice(Math.max(0, head - 20), head).includes('const SKILL_INDEX='),
    'Generated region is not next to SKILL_INDEX assignment');
  const safeJson = JSON.stringify(skills).replace(/</g, '\\u003c');
  const output = deck.slice(0, head + START.length) + safeJson + deck.slice(tail);
  required(output.includes('const SNAPSHOT="' + metadata.source.commit + '"'),
    'Player source commit differs from metadata');

  if (check) {
    if (output !== deck) {
      console.error('Skill data is stale; run node tools/build-dotnet-skills-data.mjs');
      process.exitCode = 1;
    } else {
      console.log('Skill data verified: ' + skills.length + ' Skills / ' + plugins.size + ' Plugins');
    }
  } else {
    if (output !== deck) await writeFile(DECK_PATH, output, 'utf8');
    console.log('Embedded ' + skills.length + ' Skills / ' + plugins.size + ' Plugins in ' + DECK_PATH);
  }
} catch (error) {
  console.error('Skill data generation failed:', error.message);
  process.exitCode = 1;
}
