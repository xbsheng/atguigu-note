// 为 GitHub Pages 旧项目站路径生成客户端跳转页。
// 旧地址：https://xbsheng.github.io/atguigu-note/...
// 新地址：https://ai-note.quarkcode.cn/...
// GitHub Pages 无法返回 301，因此只部署极简跳转页，不部署文档内容。
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const LEGACY_BASE = '/atguigu-note'
export const NEW_ORIGIN = 'https://ai-note.quarkcode.cn'
export const DIST_DIR = '.vitepress/dist'
export const OUT_DIR = '.vitepress/legacy-dist'

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function jsString(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

function normalizePath(pathname) {
  let path = pathname || '/'
  if (!path.startsWith('/')) path = '/' + path
  if (path === LEGACY_BASE) return '/'
  if (path.startsWith(LEGACY_BASE + '/')) path = path.slice(LEGACY_BASE.length)
  if (path === '/index.html') return '/'
  if (path.endsWith('/index.html')) return path.slice(0, -'index.html'.length)
  if (path === '/404.html') return '/'
  return path
}

export function legacyPathToTargetPath(pathname) {
  return normalizePath(pathname)
}

export function buildTargetUrl(pathname, search = '', hash = '') {
  return NEW_ORIGIN + normalizePath(pathname) + search + hash
}

// 构建产物中的 HTML 相对路径 → 新站路由（VitePress cleanUrls，去掉 .html）
export function routeFileToTargetPath(relPath) {
  const rel = relPath.split(sep).join('/')
  if (rel === 'index.html') return '/'
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length)
  return '/' + rel.replace(/\.html$/, '')
}

export function renderRedirectHtml(targetPath) {
  const staticTarget = NEW_ORIGIN + targetPath
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Redirecting…</title>
<script>
location.replace(${jsString(staticTarget)} + location.search + location.hash)
</script>
</head>
<body>
<p>Redirecting to <a href="${escapeHtml(staticTarget)}">${escapeHtml(staticTarget)}</a>…</p>
</body>
</html>
`
}

export function renderFallbackHtml() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Redirecting…</title>
<script>
(function () {
  var base = ${jsString(LEGACY_BASE)};
  var origin = ${jsString(NEW_ORIGIN)};
  var path = location.pathname || '/';
  if (path === base) path = '/';
  else if (path.indexOf(base + '/') === 0) path = path.slice(base.length);
  if (path === '/index.html') path = '/';
  else if (path.slice(-11) === '/index.html') path = path.slice(0, -10);
  else if (path === '/404.html') path = '/';
  if (path.charAt(0) !== '/') path = '/' + path;
  location.replace(origin + path + location.search + location.hash);
})();
</script>
</head>
<body>
<p>Redirecting to <a href="${escapeHtml(NEW_ORIGIN)}/">${escapeHtml(NEW_ORIGIN)}/</a>…</p>
</body>
</html>
`
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const p = join(dir, entry.name)
    return entry.isDirectory() ? walk(p) : [p]
  })
}

export function generateLegacyRedirects({ distDir = DIST_DIR, outDir = OUT_DIR } = {}) {
  const htmlFiles = walk(distDir)
    .filter((p) => p.endsWith('.html'))
    .map((p) => relative(distDir, p).split(sep).join('/'))
    .filter((rel) => rel !== '404.html')
    .sort()

  rmSync(outDir, { recursive: true, force: true })
  mkdirSync(outDir, { recursive: true })

  for (const rel of htmlFiles) {
    const outPath = join(outDir, ...rel.split('/'))
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, renderRedirectHtml(routeFileToTargetPath(rel)))
  }

  writeFileSync(join(outDir, '404.html'), renderFallbackHtml())
  return htmlFiles.length
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isMain) {
  const count = generateLegacyRedirects()
  console.log(`legacy redirect pages: ${count} routes + 404.html -> ${OUT_DIR}`)
}
