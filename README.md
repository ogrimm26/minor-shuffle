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

The minor polkas, written out whole in `src/music.js`, are the model. Every theme in `build/themes.txt` is made their way.

- **The King's opening** starts nearly every card, moved to that card's harmony.
- **The suits** shade both bars of a card, and head for the same notes. Spades break the chord, hearts lean and have a trill or a turn, diamonds curl round a note, clubs crush a note or shake a quick triplet, and hop.
- **The ten and the nine are one line of four bars.** The ten states a figure and moves it, the nine moves it once more and lands on the dominant. In the major that line lies in the minor or passes through it.
- **The Queen, the ace and the nine end on a rest**, so the phrases breathe.

One thing to a beat: a busy beat has a plain one beside it, and a chromatic note leads into the next one and is never part of a run. `test/density.js` and `test/cohesion.js` measure this against the minor polkas.

To change a theme:

```sh
npm run build     # lays build/themes.txt out as src/themes.js first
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
