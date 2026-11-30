#!/usr/bin/env node
/**
 * Asset compliance gate.
 * Scans project asset directories and requires every file to be registered in
 * docs/compliance/assets.md with source, license, commercial-use and evidence.
 * This checks provenance completeness, not legal validity.
 */
'use strict'

const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const manifestPath = path.join(root, 'docs', 'compliance', 'assets.md')
const dirs = ['assets', 'images', 'audio', 'fonts', 'sounds']
const errors = []
const files = []

function walk(dir, rel = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name)
    const relPath = path.posix.join(rel, entry.name)
    if (entry.isDirectory()) walk(abs, relPath)
    else if (entry.isFile()) files.push(relPath)
  }
}

for (const dir of dirs) {
  const abs = path.join(root, dir)
  if (fs.existsSync(abs)) walk(abs, dir)
}

let text = ''
try {
  text = fs.readFileSync(manifestPath, 'utf8')
} catch {
  errors.push(`missing manifest: docs/compliance/assets.md`)
}

const rows = []
if (text) {
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim().startsWith('|')) continue
    const cells = line.trim().split('|').slice(1, -1).map((c) => c.trim())
    if (cells.length < 8) continue
    if (cells.every((c) => /^-+$/.test(c.replace(/\s/g, '')))) continue
    if (cells[0] === '文件') continue
    rows.push(cells)
  }
}

const listed = new Map()
for (const cells of rows) {
  if (cells[0] !== '-' && cells[0] !== '') listed.set(cells[0].replace(/\\/g, '/'), cells)
}

const noExternal = /无外部素材|no external assets/i.test(text)
if (files.length === 0 && !noExternal) {
  errors.push('no asset files and manifest does not state 无外部素材')
}

for (const file of files) {
  const cells = listed.get(file)
  if (!cells) {
    errors.push(`unregistered asset: ${file}`)
    continue
  }
  const [, , source, license, commercial, modify, ai, evidence] = cells
  if (!source || /待|unknown|\?/i.test(source)) errors.push(`${file}: missing source`)
  if (!license || /待|unknown|\?/i.test(license)) errors.push(`${file}: missing license`)
  if (!/^(是|否|yes|no)$/i.test(commercial || '')) errors.push(`${file}: commercial must be 是/否`)
  if (!/^(是|否|yes|no)$/i.test(modify || '')) errors.push(`${file}: modify must be 是/否`)
  if (/^(是|yes)$/i.test(ai || '') && (!evidence || /待|unknown|\?/i.test(evidence))) {
    errors.push(`${file}: AI-generated needs model/date/evidence`)
  }
}

const result = {
  ok: errors.length === 0,
  files: files.length,
  manifestRows: rows.length,
  errors,
  checkedAt: new Date().toISOString(),
}

fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true })
fs.writeFileSync(path.join(root, 'artifacts', 'assets.json'), JSON.stringify(result, null, 2) + '\n')

if (errors.length) {
  console.error('asset-check: FAIL')
  for (const error of errors) console.error('  - ' + error)
  process.exit(1)
}
console.log(`asset-check: PASS (${files.length} external files, ${rows.length} manifest rows)`)
