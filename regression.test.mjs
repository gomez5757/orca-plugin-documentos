import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
const html = readFileSync(new URL('./panel.html', import.meta.url), 'utf8')
const extract = (start, end) => html.slice(html.indexOf(start), html.indexOf(end, html.indexOf(start)))
const docs = []
const env = { docs, URL, idCounter: 0, classifyFile: () => ({ kind: 'text' }),
  MAX_TEXT_BYTES: 100, render() {}, hideStatus() {} }
runInNewContext(extract('let batchGeneration', 'function createPdfFallback') +
  extract('function clearAllDocs()', 'btnOpenPdf.addEventListener'), env)
function file(content) {
  return Object.assign(new Blob([content]), { name: 'same.txt', lastModified: 1 })
}
const wait = () => new Promise(resolve => setImmediate(resolve))
const a = file('A')
env.addFiles([a, a, file('B')])
await wait()
assert.deepEqual(docs.map(x => x.textContent).sort(), ['A', 'B'])
env.addFiles([file('C')])
env.clearAllDocs()
await wait()
assert.equal(docs.length, 0)
