import { useRef, useState } from 'react'
import { minutes, videoInfo } from '../narrated.js'
import { NARRATED, OUTSIDE } from './videos.js'

const SITE_URL = 'https://perspireai.com/chemistry/#/review'
const FRAME = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'

// Chapters 1, 2, 3 and 5 have the site's narrated lessons; Chapter 4 lists the outside videos its lessons use.
function shelfItems(n) {
  const own = (NARRATED[n] ?? []).flatMap(([path, title]) => {
    const info = videoInfo(path)
    return info ? [{ kind: 'site', key: path, title, seconds: info.seconds, base: info.base }] : []
  })
  const other = (OUTSIDE[n] ?? []).map(v => ({ ...v, kind: v.id ? 'youtube' : 'link', key: v.id ?? v.url }))
  return [...own, ...other]
}

// `start` is true once the student has picked a video from the list, so it may begin right away.
function Player({ item, start }) {
  const [loaded, setLoaded] = useState(start)
  const [failed, setFailed] = useState(false)
  if (item.kind === 'site') return <>
    <div className="cr-player">
      <video controls playsInline preload="none" autoPlay={start} poster={`${item.base}.jpg`} aria-label={`Video: ${item.title}`}>
        <source src={`${item.base}.mp4`} type={'video/mp4; codecs="avc1.640028, mp4a.40.2"'} />
        <source src={`${item.base}.webm`} type={'video/webm; codecs="vp9, opus"'} onError={() => setFailed(true)} />
      </video>
    </div>
    {failed && <p className="cr-note" role="alert">This video could not load. Check your connection and try again; the cards above have the same key ideas.</p>}
  </>
  if (item.kind === 'youtube') return <div className="cr-player">
    {loaded
      ? <iframe title={item.title} src={`https://www.youtube-nocookie.com/embed/${item.id}?rel=0${start ? '&autoplay=1' : ''}`} allow={FRAME} allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      : <button className="cr-primary" onClick={() => setLoaded(true)}>▶ Load video</button>}
  </div>
  return <div className="cr-player"><a href={item.url} target="_blank" rel="noreferrer">▶ Watch “{item.title}” on {item.by} ↗</a></div>
}

// The videos for one chapter, shown at the bottom of its Visual tab: one player and a list to choose from.
export default function VideoShelf({ n }) {
  const items = shelfItems(n)
  const [sel, setSel] = useState(0)
  const [start, setStart] = useState(false)
  const box = useRef(null)
  if (!items.length) return null
  const narrated = items.filter(i => i.kind === 'site')
  const summary = narrated.length ? `${items.length} videos · ${Math.round(narrated.reduce((s, i) => s + i.seconds, 0) / 60)} min` : `${items.length} videos from other teachers`
  const watchUrl = i => i.id ? `https://www.youtube.com/watch?v=${i.id}` : i.url

  if (window.location.protocol === 'file:') return <section className="cr-videos" aria-label={`Chapter ${n} videos`}>
    <h3>Videos for this chapter <span>{summary}</span></h3>
    <p>{narrated.length ? 'The narrated videos play on the website, not from a saved copy of this page.' : 'These videos need an internet connection.'} <a href={SITE_URL}>Open the review online</a> to watch them here.</p>
    <ul>{items.map(i => <li key={i.key}>{i.kind === 'site' ? `${i.title} · ${minutes(i.seconds)}` : <a href={watchUrl(i)} target="_blank" rel="noreferrer">{i.title} · {i.by}</a>}</li>)}</ul>
  </section>

  const choose = i => { setSel(i); setStart(true); box.current?.scrollIntoView({ block: 'nearest' }) }
  const item = items[sel]
  return <section className="cr-videos" aria-label={`Chapter ${n} videos`}>
    <h3>Watch it <span>{summary}</span></h3>
    <p className="cr-note">{narrated.length
      ? 'Short narrated lessons made for your class notes, with captions. Watch one, then cover the cards above and say the answers back. When a “Your turn” timer appears, pause and try it on paper first.'
      : 'Chapter 4 has no narrated lessons yet, so these are the videos from other teachers that its lessons already use. They need an internet connection, may be blocked on some school networks, and external players may use cookies.'}</p>
    <div ref={box}><Player key={item.key} item={item} start={start} /></div>
    <p className="cr-vnow" aria-live="polite">Now showing: <strong>{item.title}</strong></p>
    <ol className="cr-video-list" aria-label={`Videos for Chapter ${n}`}>
      {items.map((v, i) => <li key={v.key}><button aria-current={i === sel ? 'true' : undefined} onClick={() => choose(i)}>
        <span className="cr-vnum">{i + 1}</span>
        <span className="cr-vtext"><b>{v.title}</b><small>{v.kind === 'site' ? `${minutes(v.seconds)} · narrated` : `${v.by} · ${v.topic}`}</small></span>
      </button></li>)}
    </ol>
  </section>
}
