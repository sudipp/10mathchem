"""Render the whole World History story video: python build_story.py [render|join|publish|all]

render   builds and renders every part (prologue, act1..act5, epilogue) in parallel -> out/hist-story/<id>.mp4
join     joins the parts into one MP4 with chapter markers, a poster image and a timestamp list
publish  cuts the parts into one clip per chapter (11-25) plus a start clip (prologue) and two epilogue clips, each with a
         poster, into ../history-self-learning/public/videos/story/ and writes the site's manifest (src/review/storyVideo.js).
         The review page shows each clip on its own step. The single joined file is not published (GitHub rejects files over 100 MB).
"""
import json, pathlib, re, subprocess, sys, time
import imageio_ffmpeg

ROOT = pathlib.Path(__file__).parent
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
PARTS = ["prologue", "act1", "act2", "act3", "act4", "act5", "epilogue"]
ACT_CHAPTERS = {"act1": [11, 12, 13], "act2": [14, 15, 16], "act3": [17, 18, 19], "act4": [20, 21, 22], "act5": [23, 24, 25]}
OUT = ROOT / "out" / "hist-story"
FINAL = OUT / "world-history-story-ch11-25.mp4"
SITE = ROOT.parent / "history-self-learning"


def duration(path):
    err = subprocess.run([FFMPEG, "-i", str(path)], capture_output=True, text=True).stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err)
    return int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])


def render():
    OUT.mkdir(parents=True, exist_ok=True)
    jobs = {}
    for p in PARTS:
        subprocess.run(["node", "build.mjs", f"hist-story/{p}"], cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
        log = open(ROOT / "build" / "hist-story" / p / "render.log", "w", encoding="utf-8")
        jobs[p] = (subprocess.Popen([sys.executable, "make_video.py", f"hist-story/{p}"], cwd=ROOT, stdout=log, stderr=subprocess.STDOUT), log)
    t0 = time.time()
    while jobs:
        time.sleep(20)
        for p, (proc, log) in list(jobs.items()):
            if proc.poll() is not None:
                log.close()
                print(f"[{time.time() - t0:5.0f}s] {p}: exit {proc.returncode}", flush=True)
                del jobs[p]
                if proc.returncode:
                    raise SystemExit(f"{p} failed; see build/hist-story/{p}/render.log")
    for p in PARTS:
        print(f"{p}: {duration(OUT / (p + '.mp4')):.1f}s")


def chapter_marks():
    """(start seconds, title) for every chapter of every part, from the narration timelines."""
    marks, offset = [], 0.0
    for p in PARTS:
        tl = json.loads((ROOT / "build" / "hist-story" / p / "timeline.json").read_text(encoding="utf-8"))
        names = tl["chapters"]
        last = None
        for s in tl["scenes"]:
            if s["ch"] != last:
                last = s["ch"]
                if p == "prologue":
                    title = f"Prologue · {names[last]}"
                elif p == "epilogue":
                    title = f"Epilogue · {names[last]}"
                elif last < len(ACT_CHAPTERS[p]):
                    title = f"Act {p[-1]} · Chapter {ACT_CHAPTERS[p][last]}: {names[last]}"
                else:
                    title = f"Act {p[-1]} · Recap"
                marks.append((offset + s["start"], title))
        offset += tl["scenes"][-1]["start"] + tl["scenes"][-1]["dur"]
    return marks, offset


def join():
    durations = {p: duration(OUT / f"{p}.mp4") for p in PARTS}
    listing = OUT / "parts.txt"
    listing.write_text("".join(f"file '{(OUT / (p + '.mp4')).as_posix()}'\n" for p in PARTS), encoding="utf-8")
    joined = OUT / "joined.mp4"
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(listing), "-c", "copy", str(joined)], check=True)
    total = duration(joined)
    marks, tl_total = chapter_marks()
    print(f"parts sum {sum(durations.values()):.1f}s, joined {total:.1f}s, timelines {tl_total:.1f}s")
    # chapter markers use the real (joined) clock: scale by the measured/part durations
    scale = total / tl_total if tl_total else 1
    meta = [";FFMETADATA1", "title=World History Story: Chapters 11 to 25", "artist=AP World History semester review"]
    lines = []
    for i, (t, title) in enumerate(marks):
        end = marks[i + 1][0] if i + 1 < len(marks) else tl_total
        meta += ["[CHAPTER]", "TIMEBASE=1/1000", f"START={int(t * scale * 1000)}", f"END={int(end * scale * 1000)}", f"title={title}"]
        s = int(t * scale)
        lines.append(f"{s // 3600:d}:{s % 3600 // 60:02d}:{s % 60:02d}  {title}")
    mfile = OUT / "chapters.ffmetadata"
    mfile.write_text("\n".join(meta) + "\n", encoding="utf-8")
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", str(joined), "-i", str(mfile), "-map_metadata", "1", "-map_chapters", "1", "-c", "copy", "-movflags", "+faststart", str(FINAL)], check=True)
    joined.unlink()
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-ss", "6", "-i", str(FINAL), "-frames:v", "1", "-q:v", "3", str(OUT / "world-history-story-poster.jpg")], check=True)
    (OUT / "world-history-story-chapters.txt").write_text("World History story, chapters 11 to 25\n\n" + "\n".join(lines) + "\n", encoding="utf-8")
    print(f"Wrote {FINAL} ({FINAL.stat().st_size / 1e6:.1f} MB, {total / 60:.1f} min) with {len(marks)} chapter markers")


def encode_clip(src, start, end, out):
    """Cut [start, end] of a rendered part into its own web clip: exact cut, mono 96 kb/s narration, small file."""
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-ss", f"{start:.3f}", "-i", str(src), "-t", f"{end - start:.3f}",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-pix_fmt", "yuv420p", "-r", "30",
                    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
                    "-c:a", "aac", "-b:a", "96k", "-ac", "1", "-movflags", "+faststart", str(out)], check=True)


def clip_plan():
    """Which scenes of which part become which clip: the prologue, one clip per chapter 11-25, and two from the epilogue."""
    timelines = {p: json.loads((ROOT / "build" / "hist-story" / p / "timeline.json").read_text(encoding="utf-8")) for p in PARTS}
    plan = []

    def add(clip_id, part, scenes, title):
        sc = timelines[part]["scenes"]
        plan.append({"id": clip_id, "part": part, "start": sc[scenes[0]]["start"], "end": sc[scenes[-1]]["start"] + sc[scenes[-1]]["dur"], "title": title})

    add("start", "prologue", list(range(len(timelines["prologue"]["scenes"]))), "The big question and your toolkit")
    for p, numbers in ACT_CHAPTERS.items():
        sc = timelines[p]["scenes"]
        for k, n in enumerate(numbers):
            idx = [i for i, s in enumerate(sc) if s["ch"] == k]
            if k == 0:
                assert sc[idx[0]]["view"]["kicker"].startswith("ACT"), f"{p}: first scene should be the act opener"
                idx = idx[1:]  # the act opener belongs to the whole video, not to this chapter
            view = sc[idx[0]]["view"]
            assert view["kind"] == "title" and view["kicker"].startswith(f"CHAPTER {n}"), f"{p}: chapter {n} should open with its title scene"
            add(f"ch{n}", p, idx, f"{view['title']} {view['em']}")
    ep = timelines["epilogue"]["scenes"]
    add("connect", "epilogue", [i for i, s in enumerate(ep) if s["ch"] in (0, 1)], "Dates and the six threads")
    add("final", "epilogue", [i for i, s in enumerate(ep) if s["ch"] == 2], "Exam practice: six answers and the recipe")
    return plan


def publish():
    from concurrent.futures import ThreadPoolExecutor
    dest = SITE / "public" / "videos" / "story"
    dest.mkdir(parents=True, exist_ok=True)
    for old in dest.iterdir():
        old.unlink()
    plan = clip_plan()
    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(lambda c: encode_clip(OUT / f"{c['part']}.mp4", c["start"], c["end"], dest / f"{c['id']}.mp4"), plan))
    clips = {}
    for c in plan:
        subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-ss", "2", "-i", str(dest / f"{c['id']}.mp4"), "-frames:v", "1", "-vf", "scale=960:-2", "-q:v", "4", str(dest / f"{c['id']}.jpg")], check=True)
        clips[c["id"]] = {"title": c["title"], "seconds": round(duration(dest / f"{c['id']}.mp4"), 1)}
    total = round(sum(c["seconds"] for c in clips.values()), 1)
    manifest = {"title": "World History Story: Chapters 11 to 25", "total": total, "clips": clips}
    (SITE / "src" / "review" / "storyVideo.js").write_text(
        "// Generated by math-videos/build_story.py (publish). Do not edit by hand.\n"
        f"export default {json.dumps(manifest, indent=2, ensure_ascii=False)}\n", encoding="utf-8")
    size = sum(f.stat().st_size for f in dest.glob("*.mp4")) / 1e6
    print(f"Published {len(clips)} clips ({size:.1f} MB, {total / 60:.1f} min) to {dest}")


if __name__ == "__main__":
    step = sys.argv[1] if len(sys.argv) > 1 else "all"
    if step in ("render", "all"):
        render()
    if step in ("join", "all"):
        join()
    if step in ("publish", "all"):
        publish()
