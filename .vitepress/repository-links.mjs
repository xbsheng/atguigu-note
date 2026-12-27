import { statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const repository = 'https://github.com/xbsheng/atguigu-note'
const courses = new Set(['python', 'langchain', 'langgraph', 'vibe_coding', 'agent_skills'])
const siteOrigin = 'https://docs.invalid'

export function resolveRepositoryLink(page, href) {
  if (!page || !href || /^(?:#|\?|\/\/|[a-z][a-z\d+.-]*:)/i.test(href)) return

  const url = new URL(href, new URL(page, siteOrigin))
  if (url.origin !== siteOrigin) return

  const path = url.pathname.slice(1).replace(/\/$/, '')
  const parts = path.split('/').map(decodeURIComponent)
  if (parts.some((part) => !part || /[\\/\0]/.test(part) || part === '.' || part === '..')) return

  const [course, section] = parts
  const isSource = courses.has(course) && section === '代码'
  const isCourseMaterial =
    parts.slice(0, 4).join('/') === 'agent_skills/课件/技术篇/资料' && parts.length > 4
  if (!isSource && !isCourseMaterial) return

  const targetPath = join(root, ...parts)
  const target = statSync(targetPath, { throwIfNoEntry: false })
  if (!target) return

  // VitePress already builds ordinary Markdown pages and directory index pages in 资料.
  if (isCourseMaterial && !parts.some((part) => part.startsWith('.'))) {
    if (/\.md$/i.test(path) || (target.isDirectory() && statSync(join(targetPath, 'index.md'), { throwIfNoEntry: false }))) return
  }

  const kind = target.isDirectory() ? 'tree' : 'blob'
  return `${repository}/${kind}/main/${parts.map(encodeURIComponent).join('/')}${url.search}${url.hash}`
}

export function repositoryLinks(md) {
  md.core.ruler.push('repository_links', ({ tokens, env }) => {
    for (const token of tokens) {
      for (const child of token.children ?? []) {
        if (child.type !== 'link_open') continue
        const link = resolveRepositoryLink(env?.relativePath, child.attrGet('href'))
        if (link) child.attrSet('href', link)
      }
    }
  })
}
