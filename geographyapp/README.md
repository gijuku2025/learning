# Junior High Geography

**Publish:** upload `index.html` to a GitHub repository, then Settings > Pages > Deploy from a branch > main / root. Open the github.io address it gives you.

**Add a chapter:** create `data/ch02.js` in the same shape as the "Chapter 1" block in `index.html` (`window.CHAPTER={parts,groups,dict}`), then add it to `window.CHAPTERS`.

**Use MP3s:** change a line from `"This is the Earth."` to `["This is the Earth.","audio/1-1-1.mp3"]`.

## Record audio with Kokoro
1. In Terminal: `source ~/kokoro-env/bin/activate`, then `cd` into this folder.
2. Test: `python3 make_geography_audio.py --test`
3. Record everything: `python3 make_geography_audio.py`
4. Upload the `audio` folder next to `index.html`.
