# Minor shuffle

A deck of cards that writes piano dances. Deal eight cards, press Play, and they become a polka or a galop, in minor or major, for piano, while a shadow couple dances on a small stage.

The King picks one of four themes for each dance, and rules every bar of it. The Queen answers him, the Jack brings it back, the Ace closes the first half, the ten and nine develop it, the eight is the climax and the seven goes home. Every card is two bars, and any suit can follow any other: 65,536 hands for each dance and mode.

The idea comes from *Cartes magiques musicales*, a deck printed in Paris in the 19th century. The order of the ranks is theirs. The music and the pictures here are new.

## Build it

You need Node, Python 3, and nothing else to make the page.

```sh
npm ci
npm run build     # engraves the score in every key, then writes dist/
python3 -m http.server -d dist
```

`dist/` holds `index.html`, the piano recording and `score/`, one file for each dance, mode and key. It has to be served: opened straight from the disk, the browser won't fetch the sounds and the score. "Save the score" uses the download feature of claude.ai, so it only works there. The title and text fonts come from Google Fonts.

## What is where

| Path | What it is |
| --- | --- |
| `src/music.js` | The minor polkas, and how cards turn into notes. The notation is explained at the top |
| `src/themes.js` | The galops and the major polkas. Written by the build: change `build/themes.txt`, not this file |
| `src/player.js` | Phrasing, tempo and sound |
| `src/export.js` | MusicXML and MIDI |
| `src/cards.js`, `brush.js`, `stage.js` | The painted cards, the stage and the dancers |
| `src/ui.js`, `index.html`, `style.css` | The page |
| `snd/` | The piano recording, with a table of where each note starts |
| `build/` | Engraving, the themes, and the page itself |
| `test/` | The checks |

## How a theme is written

Every theme in `build/themes.txt` is one tune of sixteen bars, and the suits only shade it.

- **The King's opening** is about a beat long, and starts most of the questions, moved to each card's harmony.
- **The answers** are the same whatever the suit, so a mixed hand still adds up to the tune.
- **The suit** writes the rest of the question. Spades step through the chord, hearts hold or lean, diamonds run for one beat, clubs hop and leave a gap.
- **The nine is a lull.** The ten's answer has already turned to the minor, the nine stays there for both bars in long notes, and the eight wakes the tune up.

Keep it light: one ornament to a theme, in a few set places, and a chromatic note only to lead into the next one, never in a run. `test/density.js` measures this against the minor polkas, which are older and freer, and are written out whole in `src/music.js`.

To change a theme:

```sh
node build/themes.js
npm run build
```

The script that cut the piano sounds was not kept, so `snd/piano.webm` and `snd/piano.json` are the only copies here.

## Test it

```sh
npm test                       # the music: joins, all the hands, how much each theme holds together, how busy it is
node test/drive.js whole       # plays the page in a stand-in browser. Also: key, hands, odd, king, modes
node test/bugs.js blank        # also: keyboard, loading, first, spades, retry, pill, hidden, end, live
node test/sound.js && python3 test/sound.py
node test/export.js && python3 test/export.py
```

`drive.js` and `bugs.js` need `dist/` to be built. The sound checks need numpy and ffmpeg, and `export.py` needs music21 and mido. The tests that draw pictures look for `abril.ttf` (Abril Fatface) and `figtree.ttf` (Figtree) in `test/fonts/`, or in the folder named by `FONTS`. Both are on Google Fonts and are not included.
