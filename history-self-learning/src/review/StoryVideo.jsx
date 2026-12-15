import { useState } from 'react'
import { SITE_URL, clipOf, clock, storyOffline, storyUrl } from './story.js'

// One narrated story clip for one step of the review. `id` is 'start', 'ch11' … 'ch25', 'connect' or 'final'.
export default function StoryVideo({ id }) {
  const [failed, setFailed] = useState(false)
  const clip = clipOf(id)
  if (!clip) return null
  const label = `Story video: ${clip.title}`

  if (storyOffline()) {
    return <div className="rv-clip">
      <p className="rv-kicker">STORY VIDEO · {clock(clip.seconds)}</p>
      <h3>{clip.title}</h3>
      <p>The narrated story videos play on the website, not from a saved copy of this page. <a href={SITE_URL}>Open the review online</a> to watch this one.</p>
    </div>
  }

  return <div className="rv-clip" role="region" aria-label={label}>
    <p className="rv-kicker">WATCH THE STORY FIRST · {clock(clip.seconds)}</p>
    <h3>{clip.title}</h3>
    <video key={id} controls playsInline preload="metadata" poster={storyUrl(`${id}.jpg`)} src={storyUrl(`${id}.mp4`)} aria-label={label} onError={() => setFailed(true)} />
    <p className="rv-clip-note">{id.startsWith('ch')
      ? 'Narrated, with captions. It covers this chapter’s key terms, cause and effect, a “Careful!” warning, an exam answer recipe and one line to remember. The written story below has the same facts.'
      : 'Narrated, with captions. Everything in it is also written below.'}</p>
    {failed && <p className="rv-notice" role="alert">The video could not load. Check your connection; the written story below has everything in the video.</p>}
  </div>
}
