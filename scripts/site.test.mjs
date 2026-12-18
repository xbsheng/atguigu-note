import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import vm from 'node:vm'
import {
  NEW_ORIGIN,
  buildTargetUrl,
  generateLegacyRedirects,
  legacyPathToTargetPath,
  renderFallbackHtml,
  renderRedirectHtml,
  routeFileToTargetPath,
} from './gen-legacy-redirect.mjs'

test('legacy root and deep paths map to new root domain', () => {
  assert.equal(legacyPathToTargetPath('/atguigu-note'), '/')
  assert.equal(legacyPathToTargetPath('/atguigu-note/'), '/')
  assert.equal(legacyPathToTargetPath('/atguigu-note/index.html'), '/')
  assert.equal(
    legacyPathToTargetPath('/atguigu-note/langchain/课件/01-LangChain概述'),
    '/langchain/课件/01-LangChain概述',
  )
  assert.equal(
    legacyPathToTargetPath('/atguigu-note/langchain/README/'),
    '/langchain/README/',
  )
  assert.equal(
    legacyPathToTargetPath('/atguigu-note/langchain/README/index.html'),
    '/langchain/README/',
  )
})

test('target URL preserves query string and hash', () => {
  assert.equal(buildTargetUrl('/atguigu-note/'), NEW_ORIGIN + '/')
  assert.equal(
    buildTargetUrl('/atguigu-note/langchain/README', '?from=old&x=1', '#install'),
    'https://ai-note.quarkcode.cn/langchain/README?from=old&x=1#install',
  )
  assert.equal(
    buildTargetUrl('/atguigu-note/langchain/README/', '', '#top'),
    'https://ai-note.quarkcode.cn/langchain/README/#top',
  )
})

test('built HTML routes map to clean target routes', () => {
  assert.equal(routeFileToTargetPath('index.html'), '/')
  assert.equal(routeFileToTargetPath('langchain/README.html'), '/langchain/README')
  assert.equal(routeFileToTargetPath('guide/index.html'), '/guide/')
})

test('404 fallback script maps legacy paths and keeps query and hash', () => {
  const html = renderFallbackHtml()
  const code = html.match(/<script>([\s\S]*?)<\/script>/)[1]
  const cases = [
    ['/atguigu-note/', '?a=1', '#top', 'https://ai-note.quarkcode.cn/?a=1#top'],
    ['/atguigu-note', '', '', 'https://ai-note.quarkcode.cn/'],
    [
      '/atguigu-note/langchain/README/',
      '?from=old',
      '#install',
      'https://ai-note.quarkcode.cn/langchain/README/?from=old#install',
    ],
    [
      '/atguigu-note/langchain/README/index.html',
      '?x=1',
      '#y',
      'https://ai-note.quarkcode.cn/langchain/README/?x=1#y',
    ],
  ]
  for (const [pathname, search, hash, expected] of cases) {
    let actual
    vm.runInNewContext(code, {
      location: {
        pathname,
        search,
        hash,
        replace(url) {
          actual = url
        },
      },
    })
    assert.equal(actual, expected)
  }
})

test('redirect pages preserve query and hash and avoid legacy base', () => {
  const html = renderRedirectHtml('/langchain/README')
  assert.match(html, /location\.replace\("https:\/\/ai-note\.quarkcode\.cn\/langchain\/README" \+ location\.search \+ location\.hash\)/)
  assert.doesNotMatch(html, /location\.pathname/)
  const fallback = renderFallbackHtml()
  assert.match(fallback, /location\.pathname/)
  assert.match(fallback, /location\.search \+ location\.hash/)
  assert.match(fallback, /\/atguigu-note/)
})

test('generator writes root, nested routes and 404 fallback only', () => {
  const dir = mkdtempSync(join(tmpdir(), 'legacy-redirect-'))
  try {
    const dist = join(dir, 'dist')
    const out = join(dir, 'out')
    mkdirSync(join(dist, 'langchain'), { recursive: true })
    writeFileSync(join(dist, 'index.html'), '<html>home</html>')
    writeFileSync(join(dist, '404.html'), '<html>old 404</html>')
    writeFileSync(join(dist, 'langchain', 'README.html'), '<html>doc</html>')

    const count = generateLegacyRedirects({ distDir: dist, outDir: out })
    assert.equal(count, 2)

    const root = readFileSync(join(out, 'index.html'), 'utf8')
    assert.match(root, /https:\/\/ai-note\.quarkcode\.cn\//)
    const nested = readFileSync(join(out, 'langchain', 'README.html'), 'utf8')
    assert.match(nested, /https:\/\/ai-note\.quarkcode\.cn\/langchain\/README/)
    const notFound = readFileSync(join(out, '404.html'), 'utf8')
    assert.match(notFound, /location\.pathname/)
    assert.doesNotMatch(root, /<html>home<\/html>/)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
