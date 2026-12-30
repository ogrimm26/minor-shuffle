# Deal me a dance

A deck of cards that writes piano dances. Deal eight cards, press Play, and they become a polka or a galop in a minor key, while a shadow couple dances on a small stage.

The King picks one of four tunes for each dance, and rules every bar of it. The Queen answers him, the Jack brings the tune back, the Ace closes the first half, the ten and nine develop it, the eight is the climax and the seven goes home. Every card is two bars, and any suit can follow any other: 65,536 hands for each dance.

| | ♠ | ♥ | ♦ | ♣ |
| --- | --- | --- | --- | --- |
| Polka | The spring | The sigh | The turn | The hop |
| Galop | The rocket | The plea | The friska | The csárdás |

The star keeps a dance and its key in your top 10, the ? says how it all works, and each deal can bring a new key (there is a switch for that in the menu).

The idea comes from [*Cartes magiques musicales*](https://www.quaritch.com/books/playing-cards/cartes-magiques-musicales-1001-danses-pour-piano-magical-musical-cards-or-thousand-and-one-dances-for-piano/F2120/), a deck printed in Paris in the 19th century. The order of the ranks is theirs. The music and the pictures here are new.

## Build it

You need Node, Python 3, and nothing else to make the page.

```sh
npm ci
npm run build     # engraves the score in every key, then writes dist/
python3 -m http.server -d dist
```

`dist/` holds `index.html`, the piano recording and `score/`, one file for each dance and key. It has to be served: opened straight from the disk, the browser won't fetch the sounds and the score. "Save the score" uses the download feature of claude.ai, so it only works there. The title and text fonts come from Google Fonts.

## What is where

| Path | What it is |
| --- | --- |
| `src/music.js` | The polkas, and how cards turn into notes. The notation is explained at the top |
| `src/themes.js` | The galops. Written by the build: change `build/themes.txt`, not this file |
| `src/player.js` | Phrasing, tempo and sound |
| `src/export.js` | MusicXML and MIDI |
| `src/cards.js`, `brush.js`, `stage.js` | The painted cards, the stage and the dancers |
| `src/ui.js`, `index.html`, `style.css` | The page |
| `snd/` | The piano recording, with a table of where each note starts |
| `build/` | Engraving, the themes, and the page itself |
| `test/` | The checks |

## How a theme is written

The polkas, written out whole in `src/music.js`, are the model. The galops in `build/themes.txt` are made their way.

- **The tune goes somewhere.** The King's opening comes back when the tune does, on the Jack and the eight. In a polka it comes back on his own notes in every suit, with a new chord under it or a new ending. Between times another idea answers it, lower or higher.
- **It breathes.** King and Queen are one phrase, Jack and Ace the next, ten and nine the third, eight and seven the last. In a polka the Queen works at the King's idea and takes a breath while the left hand walks on, the Jack asks it again, the Ace closes, and the ten starts something fresh in a major key. Each phrase ends in a rest, whatever the suit.
- **It winds up and lets go.** The King climbs in his first bar and falls in his second onto a note that wants to resolve. In a polka the home chord then stays away until the Ace, and the tune reaches higher each time it comes back.
- **The King is heard in every suit.** His first beat opens at least half the other cards, whatever their suit, and every Jack. A suit has its say after that, in the rest of the bar, or grows the figure its own way: under the King of clubs spades open his triplet into broken chords, diamonds run on from it, and hearts sigh on the note it climbs to and trill on the way down.
- **The harmony leaves home.** It borrows the dominant of the chord to come, or closes the first half in another key, and keeps the tonic back until it counts.
- **The suits** shade both bars of a card, and head for the same notes. Spades break the chord, hearts lean and shake, diamonds curl round a note, clubs crush a note, shake a quick triplet or stamp.
- **An ornament sits at the head of a bar** and leads on. It never holds up the end of one.
- **The ten and the nine are one line of four bars**, landing on the dominant.

One thing to a beat: a busy beat has a plain one beside it, and a chromatic note leads into the next one and is never part of a run. `test/density.js`, `test/cohesion.js` and `test/journey.js` measure all this against the polkas.

To change a theme:

```sh
npm run build     # lays build/themes.txt out as src/themes.js first
```

The script that cut the piano sounds was not kept, so `snd/piano.webm` and `snd/piano.json` are the only copies here.

## Test it

```sh
npm test                       # the music: joins, all the hands, how much each theme holds together, how busy it is, how far it travels
node test/drive.js whole       # plays the page in a stand-in browser. Also: key, hands, odd, king, home, extras
node test/bugs.js blank        # also: keyboard, loading, first, spades, retry, pill, hidden, end, live
node test/sound.js && python3 test/sound.py
node test/export.js && python3 test/export.py
```

`drive.js` and `bugs.js` need `dist/` to be built. The sound checks need numpy and ffmpeg, and `export.py` needs music21 and mido. The tests that draw pictures look for `abril.ttf` (Abril Fatface) and `figtree.ttf` (Figtree) in `test/fonts/`, or in the folder named by `FONTS`. Both are on Google Fonts and are not included.
