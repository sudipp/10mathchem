import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import STORY from '../src/review/storyVideo.js'
import { CHAPTERS } from '../src/review/content.js'
import { chapterClip, clipOf } from '../src/review/story.js'

const dir = fileURLToPath(new URL('../public/videos/story/', import.meta.url))
const chapterIds = Array.from({ length: 15 }, (_, i) => `ch${i + 11}`)

// Length in seconds from the MP4's own header (the movie header box, 'mvhd').
function mp4Seconds(file) {
  const buf = readFileSync(file)
  const i = buf.indexOf('mvhd')
  assert.ok(i > 0, `${path.basename(file)} has a movie header`)
  const v1 = buf[i + 4] === 1
  const timescale = buf.readUInt32BE(i + (v1 ? 24 : 16))
  const duration = v1 ? Number(buf.readBigUInt64BE(i + 28)) : buf.readUInt32BE(i + 20)
  return duration / timescale
}

test('there is one clip for each of chapters 11 to 25, plus the start, connection and final clips, and nothing else', () => {
  assert.deepEqual(Object.keys(STORY.clips).sort(), [...chapterIds, 'connect', 'final', 'start'].sort())
  const files = readdirSync(dir).sort()
  assert.deepEqual(files, Object.keys(STORY.clips).flatMap(id => [`${id}.jpg`, `${id}.mp4`]).sort(), 'no stray or missing files')
})

test('chapter 10 is not in the story and has no clip; every other review chapter does', () => {
  assert.equal(chapterClip(10), null)
  for (const c of CHAPTERS.filter(c => c.n >= 11)) assert.ok(chapterClip(c.n), `chapter ${c.n} has a clip`)
  assert.equal(clipOf('ch99'), null)
})

test('every clip is a real, small video: its length matches the manifest and it is far below the 100 MB GitHub limit', () => {
  for (const [id, clip] of Object.entries(STORY.clips)) {
    const file = `${dir}${id}.mp4`
    assert.ok(existsSync(file) && existsSync(`${dir}${id}.jpg`), `${id} files exist`)
    assert.ok(statSync(file).size > 1e6 && statSync(file).size < 12e6, `${id} size ${statSync(file).size}`)
    assert.ok(Math.abs(mp4Seconds(file) - clip.seconds) < 1, `${id}: manifest ${clip.seconds}s`)
    assert.ok(clip.seconds > 100 && clip.seconds < 200, `${id} is a few minutes long: ${clip.seconds}s`)
    assert.ok(clip.title.length > 5)
  }
  assert.ok(Math.abs(Object.values(STORY.clips).reduce((s, c) => s + c.seconds, 0) - STORY.total) < 0.5)
})
