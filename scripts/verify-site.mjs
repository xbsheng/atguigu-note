// 构建产物校验：新域名 / 根路径 / Vercel 分析脚本 / sitemap 与 robots 一致性
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const DIST = '.vitepress/dist'
const ORIGIN = 'https://ai-note.quarkcode.cn'
const read = (p) => readFileSync(join(DIST, p), 'utf8')

const index = read('index.html')
assert.doesNotMatch(index, /\b(?:href|src)="\/atguigu-note(?:\/|")/, 'index.html still contains stale /atguigu-note/ paths')
assert.ok(
  index.includes(`<link rel="canonical" href="${ORIGIN}/">`),
  'index.html canonical is not the new root URL',
)
assert.ok(index.includes('/_vercel/insights/script.js'), 'missing Vercel Web Analytics script')
assert.ok(index.includes('/_vercel/speed-insights/script.js'), 'missing Vercel Speed Insights script')
assert.ok(index.includes('window.va=window.va||'), 'missing Web Analytics stub')
assert.ok(index.includes('window.si=window.si||'), 'missing Speed Insights stub')
assert.ok(index.includes('hm.baidu.com/hm.js?7a1e6eb3ba3fbae26e9f64cd365ee357'), 'Baidu analytics script removed')
assert.ok(index.includes(`"url":"${ORIGIN}/"`), 'JSON-LD WebSite url is not the new root URL')
assert.ok(!index.includes('https://xbsheng.github.io/atguigu-note'), 'index.html still references old domain')

const sitemap = read('sitemap.xml')
assert.ok(sitemap.includes(`<loc>${ORIGIN}/</loc>`), 'sitemap root URL is missing')
assert.ok(!sitemap.includes('xbsheng.github.io'), 'sitemap still references old domain')
assert.ok(!sitemap.includes('/atguigu-note'), 'sitemap still contains legacy path')

const robots = read('robots.txt')
assert.ok(robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`), 'robots.txt sitemap is not the new domain')

const runtimeDemo = 'langgraph/课件/langgraph-runtime-viz/index.html'
const langgraphChapter = read('langgraph/课件/01-LangGraph基础入门.html')
assert.ok(
  langgraphChapter.includes('href="./langgraph-runtime-viz/index.html"'),
  'LangGraph chapter is missing the relative link to the runtime demo',
)
assert.equal(read(runtimeDemo), readFileSync(runtimeDemo, 'utf8'), 'runtime demo differs from the course asset')

const pythonReadme = read('python/README.html')
const pythonCode = 'https://github.com/xbsheng/atguigu-note/tree/main/python/' +
  [ '代码', '第1章' ].map(encodeURIComponent).join('/')
assert.ok(pythonReadme.includes(`href="${pythonCode}"`), 'Python code directory must link to GitHub')
assert.ok(pythonReadme.includes('href="./课件/01-必备基础知识"'), 'Python chapter must remain a site link')

console.log('site verification passed: metadata, redirects base, LangGraph runtime demo, course repository links')
