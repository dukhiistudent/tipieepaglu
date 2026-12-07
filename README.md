# Happy 17th, NGA

**To view it:** double-click `index.html`. It works offline. The fonts need internet, but the page still looks fine without them.

## Things to add or change
- **Background song ("Symphonia IX" by Current Joys):** save your own copy as `assets/song.mp3`. It fades in when she taps "Open it" and plays across the whole site and the Wrapped story. It fades out while one of her voice notes plays, comes back after, and pauses if she switches apps. While it plays, a small "Symphonia IX · Current Joys" label shows briefly.
- **Photos:** put them in `assets/photos/` named `1.jpg` to `6.jpg`. To add more, or to give them captions, edit the `PHOTOS` list near the bottom of `script.js`. Any photo that is missing shows a "photo coming soon" box, so fill them all in before sending.
- **Guzarish:** `assets/guzarish.mp3`. It plays from the Song tile in "Proof I remember".
- **Stickers:** `assets/stickers/<name>.webp` or `.png`. Any missing one shows an emoji placeholder.
  - Still needed: `ghungroo.png` for the Bharatanatyam promise.
  - Done: `kinderjoy`, `donut` (Arun's Oreo donut), the mochi-cat and sweet-meme-cats stickers.
- **Posters:** all 10 are in `assets/posters/`.
- **Photo dump:** a pile she swipes through (tap flips a photo to a note on the back). Back-side notes are the `BACKS` list in `script.js`; give a photo its own with `back: '...'` in `PHOTOS`.
- **Game ("Merge her up"):** lives in `game/`. Pieces and their names are in `game/pieces.js`, the images in `game/assets/tier1-4.jpg`.
- **Sounds:** the little effects are made in code (`SFX` in `script.js`), no files. The song keeps playing under voice notes, just quieter (`BGM_VOL` / `DUCK_VOL`).
- **Top 5 songs:** these are `assets/voice/track1.m4a` to `track5.m4a`, converted from her voice notes so iPhones can play them.
  1. The WhatsApp note from Dec 6.
  2. Her poetry, from Aug 4, 2025.
  3. The night before her maths board exam.
  4. Your farewell night.
  5. May 10, the "Aien??" one.
  - To rename a song or change its play count, edit the `TRACKS` list in `script.js`.
  - To swap a song, replace its file and keep the same name.
- **Top-artist photo:** set `ARTIST_PHOTO` in `script.js`.
- **Wrapped story:** the slides are in `wrapped.js` and the styles in `wrapped.css`. To preview one slide, open `index.html?wrapped=4` (slides are numbered from 0).
- **Text:** everything else is at the top of `script.js` and in `index.html`.

## Sharing
- The page has `noindex`, so search engines won't list it. Only ever send her the link privately.
- If you host it, upload the whole `site` folder, but delete `assets/WhatsApp Ptt ….ogg` first. That's the original file, and the site uses the converted `voice/track1.m4a` instead.
