# Minor shuffle

A deck of cards that writes piano dances. Deal eight cards, press Play, and they become a polka or a galop, in minor or major, for piano or chamber strings, while a shadow couple dances on a small stage.

The King picks one of four themes for each dance. The Queen answers it, the Jack brings it back, the Ace closes the first half, the ten and nine develop it, the eight is the climax and the seven goes home. Every card is two bars, and any suit can follow any other: 65,536 hands for each dance and mode.

The idea comes from *Cartes magiques musicales*, a deck printed in Paris in the 19th century. The order of the ranks is theirs. The music and the pictures here are new.

## Build it

You need Node, Python 3, and nothing else to make the page.

```sh
npm ci
npm run build     # engraves the score in every key, then writes dist/
python3 -m http.server -d dist
```

`dist/` holds `index.html`, the two sound files and `score/`, one file for each dance, mode and key. It has to be served: opened straight from the disk, the browser won't fetch the sounds and the score. "Save the score" uses the download feature of claude.ai, so it only works there. The title and text fonts come from Google Fonts.

## What is where

| Path | What it is |
| --- | --- |
| `src/music.js` | The minor dances, and how cards turn into notes. The notation is explained at the top |
| `src/major.js` | The major dances. Written by the build: change `build/themes.py`, not this file |
| `src/player.js` | Phrasing, tempo and sound |
| `src/quartet.js` | The four string parts |
| `src/export.js` | MusicXML and MIDI |
| `src/cards.js`, `brush.js`, `stage.js` | The painted cards, the stage and the dancers |
| `src/ui.js`, `index.html`, `style.css` | The page |
| `snd/` | The piano and string recordings, with a table of where each note starts |
| `build/` | Engraving, the major themes, the string sounds, and the page itself |
| `test/` | The checks |

To change a major theme:

```sh
python3 build/themes.py build/major-themes.txt
node build/major.js build/major-themes.txt
npm run build
```

To cut the string sounds again you need ffmpeg, numpy, and copies of the two sample libraries in [CREDITS.md](CREDITS.md):

```sh
python3 build/strings.py path/to/VSCO-2-CE/Strings path/to/karoryfer-bigcat.cello/Samples
```

The script that cut the piano sounds was not kept, so `snd/piano.webm` and `snd/piano.json` are the only copies here.

## Test it

```sh
npm test                       # the music: joins, all the hands, the string parts, how much each theme holds together
node test/drive.js whole       # plays the page in a stand-in browser. Also: key, hands, odd, king, voices
node test/bugs.js blank        # also: keyboard, loading, first, spades, retry, pill, hidden, end, live
node test/sound.js && python3 test/sound.py && python3 test/pitch.py
node test/export.js && python3 test/export.py
```

`drive.js` and `bugs.js` need `dist/` to be built. The sound checks need numpy and ffmpeg, and `export.py` needs music21 and mido. The tests that draw pictures look for `abril.ttf` (Abril Fatface) and `figtree.ttf` (Figtree) in `test/fonts/`, or in the folder named by `FONTS`. Both are on Google Fonts and are not included.
