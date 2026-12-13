#!/usr/bin/env python3
"""Record every line and word with Kokoro. Run in the folder that holds index.html:
   python3 make_geography_audio.py --test      (first 3 lines only)
   python3 make_geography_audio.py             (everything, Isabella's voice)
   python3 make_geography_audio.py af_bella    (a different voice)
Files already recorded with the same settings are skipped;
delete an MP3 and run again to redo just that one.
"""
import glob, json, os, re, sys
try:
    import numpy as np, soundfile as sf
    from kokoro import KPipeline
except ImportError:
    sys.exit("Kokoro is not available. First run:  source ~/kokoro-env/bin/activate")

SPEED = 0.9   # lower is slower, 1.0 is normal
RATE = 24000

args = [a for a in sys.argv[1:] if a != "--test"]
if len(args) > 1: sys.exit(__doc__)
VOICE, TEST = (args[0] if args else "bf_isabella"), "--test" in sys.argv
pipeline = KPipeline(lang_code=VOICE[0], repo_id="hexgrad/Kokoro-82M")   # b = British, a = American

def speak(text):
    """Return the audio and each word's start time (None if they cannot be matched)."""
    chunks, starts, offset, new_word = [], [], 0.0, True
    for result in pipeline(text, voice=VOICE, speed=SPEED):
        audio = np.asarray(result.audio)
        for token in result.tokens or []:
            if new_word: starts.append(None)
            start = getattr(token, "start_ts", None)
            if starts[-1] is None and start is not None: starts[-1] = round(offset + start, 2)
            new_word = bool(token.whitespace)
        chunks.append(audio)
        offset += len(audio) / RATE
        new_word = True
    ok = len(starts) == len(text.split(" ")) and None not in starts
    return np.concatenate(chunks), starts if ok else None

def speak_word(word):
    """Say the word at the end of a phrase so its ending sounds natural, then cut it out."""
    audio, times = speak(f"The word is, {word}.")
    if times:
        # cut at the quietest moment just before the word starts
        at, step = int(times[-1] * RATE), RATE // 100
        spots = range(max(0, at - 15 * step), min(len(audio) - step, at + 3 * step), step)
        cut = min(spots, key=lambda i: np.abs(audio[i:i + step]).mean(), default=at)
        audio = audio[cut:].copy()
    else:
        audio = speak(word + ".")[0]
    fade = min(len(audio), RATE // 200)
    audio[:fade] *= np.linspace(0, 1, fade)
    return np.concatenate([audio, np.zeros(RATE // 4)]), None

def key(token):  # same rule as the app
    return re.sub(r"^[^a-z0-9]+|[^a-z0-9%]+$", "", token.lower())

def save_json(path, value, prefix="", suffix=""):
    with open(path, "w", encoding="utf-8") as f:
        f.write(prefix + json.dumps(value, ensure_ascii=False) + suffix)

os.makedirs("audio", exist_ok=True)
try: cache = json.load(open("audio/cache.json", encoding="utf-8"))
except FileNotFoundError: cache = {}

def record(path, text, word=False):
    """Make one MP3 (unless it is already up to date) and return each word's start time."""
    settings = [text, VOICE, "kokoro", SPEED] + (["phrase"] if word else [])
    if os.path.exists(path) and cache.get(path, {}).get("settings") == settings:
        return cache[path]["times"]
    audio, times = speak_word(text) if word else speak(text)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    sf.write(path, audio, RATE, format="MP3")
    cache[path] = {"settings": settings, "times": times}
    save_json("audio/cache.json", cache)
    print(path, text, "" if times or word else "(word timing will be estimated)")
    return times

sources = [(1, "index.html")] + [(int(re.search(r"ch(\d+)\.js$", f).group(1)), f) for f in sorted(glob.glob("data/ch*.js"))]
lines, words = {}, {}
for chapter, source in sources:
    found = re.search(r"parts:\s*(\[.*?\])\s*,\s*groups:", open(source, encoding="utf-8").read(), re.S)
    if not found: sys.exit(f"No chapter text found in {source}")
    for p, (title, part) in enumerate(json.loads(found.group(1)), 1):
        for n, line in enumerate(part, 1):
            if TEST and len(lines) == 3: break
            text = line[0] if isinstance(line, list) else line
            path = f"audio/ch{chapter:02}/{chapter}-{p}-{n}.mp3"
            lines[text] = [path, record(path, text)]
            for k in filter(None, map(key, text.split(" "))):
                if k not in words and not TEST:
                    words[k] = "audio/words/" + k.replace("%", "pct").replace(",", "") + ".mp3"
                    record(words[k], k, word=True)
save_json("audio/manifest.js", {"lines": lines, "words": words}, "window.AUDIO=", ";")
print(f"Done: {len(lines)} lines, {len(words)} words. Upload the whole 'audio' folder.")
