// Injects server-rendered HTML into dist/index.html so crawlers and link
// previews see real content, not an empty <div id="root">. React then
// hydrates it in the browser.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = process.cwd()
const htmlPath = path.join(root, 'dist', 'index.html')
const ssrDir = path.join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const template = await readFile(htmlPath, 'utf8')

const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error('Could not find root element in dist/index.html')

await writeFile(htmlPath, template.replace(marker, `<div id="root">${render()}</div>`))
await rm(ssrDir, { recursive: true, force: true })
console.log('Pre-rendered dist/index.html')
