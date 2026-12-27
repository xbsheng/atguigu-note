import assert from 'node:assert/strict'
import test from 'node:test'
import { resolveRepositoryLink } from '../.vitepress/repository-links.mjs'

const repository = 'https://github.com/xbsheng/atguigu-note'
const githubPath = (kind, path) => `${repository}/${kind}/main/${path.split('/').map(encodeURIComponent).join('/')}`

test('course source and materials link to their repository files and directories', () => {
  assert.equal(
    resolveRepositoryLink('python/README.md', './代码/第1章/'),
    githubPath('tree', 'python/代码/第1章'),
  )
  assert.equal(
    resolveRepositoryLink('agent_skills/课件/实战篇/README.md', '../../代码/ecommerce-agent/README.md?plain=1#setup'),
    githubPath('blob', 'agent_skills/代码/ecommerce-agent/README.md') + '?plain=1#setup',
  )
  assert.equal(
    resolveRepositoryLink('agent_skills/课件/技术篇/10-手工制作第一个Skill.md', './资料/第10章/故障记录B.txt'),
    githubPath('blob', 'agent_skills/课件/技术篇/资料/第10章/故障记录B.txt'),
  )
})

test('site pages, anchors, external URLs and missing resources retain their original links', () => {
  for (const href of [
    '#课程目录',
    './课件/07-CodexDesktop.md#实践',
    'https://example.com/代码/example.py',
    './代码/AICoding/codex/',
  ]) {
    assert.equal(resolveRepositoryLink('vibe_coding/README.md', href), undefined)
  }
  assert.equal(
    resolveRepositoryLink('agent_skills/课件/技术篇/README.md', './资料/第02章/README.md'),
    undefined,
  )
})
