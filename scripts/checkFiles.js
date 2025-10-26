// Simple check script to ensure no .ts/.tsx files are present in a JS-only project
const fs = require('fs')
const path = require('path')

function walk(dir) {
  let results = []
  const list = fs.readdirSync(dir)
  list.forEach((file) => {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)
    if (stat && stat.isDirectory()) results = results.concat(walk(filePath))
    else results.push(filePath)
  })
  return results
}

const root = path.resolve(__dirname, '..')
const files = walk(root)
const bad = files.filter((f) => f.endsWith('.ts') || f.endsWith('.tsx'))

if (bad.length > 0) {
  console.error('❌ Found TypeScript files in the project when using a JS setup:')
  bad.forEach((f) => console.error('-', path.relative(root, f)))
  process.exitCode = 1
} else {
  console.log('✅ No .ts or .tsx files found — JS-only project OK.')
}
