import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { NARRATED, OUTSIDE } from '../src/review/videos.js'

const here = rel => fileURLToPath(new URL(rel, import.meta.url))
const read = rel => readFileSync(here(rel), 'utf8')
const manifest = n => JSON.parse(read(`../src/videos/chapter-${n}.json`))
const lessons = read('../src/lessons123.js') + read('../src/lessons5.js')
const narratedSource = read('../src/narrated.js')
const app = read('../src/App.jsx')

test('every published narrated video is listed once under its own chapter, and nothing unpublished is listed', () => {
  for (const n of [1, 2, 3, 5]) {
    const paths = NARRATED[n].map(([path]) => path)
    assert.ok(paths.every(p => p.startsWith(`chapter-${n}/`)), `chapter ${n} paths`)
    assert.deepEqual(paths.map(p => p.split('/')[1]).sort(), Object.keys(manifest(n)).sort(), `chapter ${n} matches its manifest`)
  }
})

test('each narrated video has its mp4, webm and poster on disk', () => {
  for (const [path] of Object.values(NARRATED).flat()) {
    for (const ext of ['mp4', 'webm', 'jpg']) assert.ok(existsSync(here(`../public/videos/${path}.${ext}`)), `${path}.${ext}`)
  }
})

test('listed titles are the lesson titles, or the exam-review titles from narrated.js', () => {
  for (const [path, title] of Object.values(NARRATED).flat()) {
    const lesson = new RegExp(`narrated: '${path}', chapter: \\d, title: '([^']*)'`).exec(lessons)
    if (lesson) assert.equal(lesson[1], title, path)
    else assert.ok(narratedSource.includes(`path: '${path}', title: '${title}'`), `${path} should be a lesson or an exam-review video`)
  }
})

test('Chapter 4 lists the outside videos its lessons already use, without duplicates', () => {
  const videos = OUTSIDE[4]
  assert.ok(videos.length >= 8)
  assert.equal(new Set(videos.map(v => v.id ?? v.url)).size, videos.length)
  for (const v of videos) {
    assert.ok(v.title && v.by && v.topic, v.title)
    if (v.id) assert.ok(app.includes(`video: '${v.id}', videoTitle: '${v.title}', creator: '${v.by}'`), `${v.id} is a video in App.jsx`)
    else {
      assert.ok(app.includes(`const khan = '${v.url}'`), 'the Khan Academy link is the one in App.jsx')
      assert.ok(app.includes(`khan: true, videoTitle: '${v.title}', creator: '${v.by}'`))
    }
  }
})

test('every chapter from 1 to 5 has at least one video', () => {
  for (const n of [1, 2, 3, 4, 5]) assert.ok((NARRATED[n]?.length ?? 0) + (OUTSIDE[n]?.length ?? 0) > 0, `chapter ${n}`)
})
