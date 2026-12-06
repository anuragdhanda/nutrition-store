import fs from 'node:fs'
import path from 'node:path'
import * as lucide from 'lucide-react'

const files = []
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (/\.(tsx?|jsx?)$/.test(entry.name)) files.push(full)
  }
}
walk('src')

const missing = {}
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8')
  const matches = source.matchAll(/import\s*\{([\s\S]*?)\}\s*from\s*['"]lucide-react['"]/g)
  for (const match of matches) {
    const names = match[1]
      .split(',')
      .map((item) => item.trim().split(/\s+as\s+/)[0])
      .filter(Boolean)
    for (const name of names) {
      if (!lucide[name]) (missing[file] ??= []).push(name)
    }
  }
}
console.log(JSON.stringify(missing, null, 2))
