#!/usr/bin/env node
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const cwd = process.cwd();
const tagArg = process.argv[2];
let tag = tagArg || process.env.GITHUB_REF_NAME || '';
if (!tag) {
  try {
    tag = execSync('git describe --tags --exact-match HEAD', { cwd, encoding: 'utf8' }).trim();
  } catch {
    throw new Error('Could not determine tag name from arguments or current commit.');
  }
}
if (!tag) {
  throw new Error('Tag name is required to generate changelog.');
}
const version = tag.startsWith('v') ? tag.slice(1) : tag;
const changelogPath = resolve(cwd, 'CHANGELOG.md');
const rawChangelog = readFileSync(changelogPath, 'utf8');
const versionHeader = `## ${version}`;
if (new RegExp(`^${versionHeader.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}$`, 'm').test(rawChangelog)) {
  console.log(`CHANGELOG already contains entry for ${version}`);
  process.exit(0);
}

const tags = execSync('git tag --sort=v:refname', { cwd, encoding: 'utf8' })
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean);
const previousTag = tags.filter((t) => t !== tag).pop();
const range = previousTag ? `${previousTag}..${tag}` : tag;
let commits = [];
try {
  commits = execSync(`git log ${range} --pretty=format:%s --no-merges`, { cwd, encoding: 'utf8' })
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
} catch (error) {
  throw new Error(`Failed to collect commit messages for range ${range}: ${error.message}`);
}
if (!commits.length) {
  commits = ['No changelog-worthy commits found.'];
}
const entryLines = [`## ${version}`, '', ...commits.map((line) => `- ${line}`), ''];
let updated = '';
if (rawChangelog.startsWith('# Changelog')) {
  const withoutHeader = rawChangelog.replace(/^# Changelog\s*\n?/i, '');
  updated = `# Changelog\n\n${entryLines.join('\n')}\n${withoutHeader}`;
} else {
  updated = `# Changelog\n\n${entryLines.join('\n')}\n${rawChangelog}`;
}
writeFileSync(changelogPath, updated, 'utf8');
console.log(`Generated changelog entry for ${tag}`);
