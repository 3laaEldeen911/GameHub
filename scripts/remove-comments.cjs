const fs = require('fs')
const path = require('path')

const extensions = ['.js', '.jsx', '.css', '.html', '.toml']
const ignoredDirs = new Set(['node_modules', 'dist', '.git'])

const walk = (dir) => {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  return entries.flatMap((entry) => {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (ignoredDirs.has(entry.name)) return []
      return walk(fullPath)
    }
    if (extensions.includes(path.extname(entry.name).toLowerCase())) {
      return [fullPath]
    }
    return []
  })
}

const httpRegex = /https?:\/\//g
const blockComment = /\/\*[\s\S]*?\*\//g
const lineCommentJs = /(^|[^:\w@"'`\/])\/\/.*$/gm
const htmlComment = /<!--([\s\S]*?)-->/g
const tomlComment = /(^|\s)#.*$/gm

const files = walk(process.cwd())
let changedCount = 0

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8')
  const original = content

  if (file.endsWith('.html')) {
    content = content.replace(htmlComment, '')
  }

  content = content.replace(blockComment, '')

  if (file.endsWith('.js') || file.endsWith('.jsx')) {
    content = content.replace(lineCommentJs, (match, prefix) => {
      if (httpRegex.test(match)) {
        httpRegex.lastIndex = 0
        return match
      }
      return prefix || ''
    })
  }

  if (file.endsWith('.toml')) {
    content = content.replace(tomlComment, (match, prefix) => prefix || '')
  }

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8')
    changedCount += 1
    console.log('Processed:', file)
  }
}

console.log(`Completed comment cleanup: ${changedCount} file(s) updated.`)
