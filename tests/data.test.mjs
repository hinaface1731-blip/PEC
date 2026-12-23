import test from 'node:test'
import assert from 'node:assert/strict'
import { projects, projectRegions } from '../lib/projects.ts'
import { localizedPath, languageFromPath } from '../lib/site-language.ts'
import { attachmentFor, validEmail } from '../lib/submission.ts'
import { existsSync } from 'node:fs'
test('Project identity, translation, assets and geographic totals', () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length)
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length)
  assert.equal(
    projectRegions.reduce((n, r) => n + r.projectCount, 0),
    projects.length,
  )
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9-]+$/i)
    assert.ok(p.task && p.taskEn && p.works.length === p.worksEn.length)
    assert.ok(existsSync('public' + p.image))
  }
})
test('Switch language with query and hash', () => {
  const path = '/projects?year=2026#project-3'
  assert.equal(localizedPath(localizedPath(path, 'en'), 'ru'), path)
  assert.equal(languageFromPath('/en/career'), 'en')
})
test('Reject unsafe addresses and mismatched file contents', async () => {
  assert.ok(validEmail('test@example.invalid'))
  assert.ok(!validEmail('test@example.invalid\r\nBcc: other@example.invalid'))
  assert.equal(await attachmentFor(new File(['hello'], 'file.pdf')), null)
  assert.ok(await attachmentFor(new File(['%PDF-1.4'], 'file.pdf')))
})
