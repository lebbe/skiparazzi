# Skiparazzi

Called Paparaski for a while (v0.19 to v0.27). The storage key and the course seed never changed.

A mobile ski game with a new mountain every day. Hold to go fast, drag to steer, release to jump, and stay ahead of the paparazzo for as long as you can. One clear photo and the run is over. The run ends in a Polaroid you can share.

Plain JavaScript and canvas. No build step, no dependencies, no tracking. Scores stay in the player's own browser, and for players who log in also on the high score lists at [blurt.trade](https://blurt.trade). The game works without them.

## Run it

```sh
npm start      # serves the folder; any static file server will do
npm test       # checks the rules and the courses, needs Node 20 or later
```

Opening `index.html` straight from disk does not work, because browsers block JavaScript modules there.

Add `?debug` to the address to reach the running game as `window.skiparazzi` in the console.

## Deploy

Upload the folder to any static host, served over HTTPS. Sharing the photo as a file needs HTTPS. The address printed on the Polaroid is set in `js/move.js` (`HOME`), and in the `og:` tags in `index.html` and `christmas/index.html`.

### skiparazzi.blurt.trade

`*.blurt.trade` points at the blurt.trade server. `deploy/setup.sh` puts a game on it, next to the app: nginx serves the files, and a timer fetches the newest version every five minutes. Run this on the server, once:

```sh
curl -fsSL https://raw.githubusercontent.com/lebbe/skiparazzi/main/deploy/setup.sh -o setup.sh
sudo bash setup.sh
```

The next game that is only static files can use the same script. This serves it at `othergame.blurt.trade`: `sudo bash setup.sh othergame https://github.com/lebbe/othergame`

Keep GitHub Pages on, without a custom domain. As soon as the new address answers, the old one sends its players there with their album (`js/move.js`). With a custom domain, GitHub redirects before the game can hand over anything. Anything new that is kept in the store must be added to `merge` in `js/move.js`, or it stays behind.

For every release, raise the version in both `package.json` and `js/version.js`. Players on an older copy then get an update button.

## How it fits together

| File | What it does |
| --- | --- |
| `js/sim.js` | The rules and all tuning numbers. Fixed 60 steps a second, no drawing. |
| `js/course.js` | Builds the day's course from its number, and the bot that test-skis it. |
| `js/tutorial.js` | The stretch above the start line that new players begin on. |
| `js/hazards.js` | What else is on the mountain, how it moves, and which three it is today. |
| `js/cast.js` | Draws everyone else: boarders, tourists, tuba players, the dog. |
| `js/scene.js` | Draws the mountain, for the game and for the Polaroid. |
| `js/skier.js`, `js/paparazzo.js` | The two characters: poseable rigs that render to canvas or SVG. |
| `js/snowwoman.js` | What she, or he, looks like after a crash. |
| `js/who.js` | Her or him: the choice, the texts that change, and the portraits on the buttons. |
| `js/endings.js` | Every photo in the album, and how one is chosen. |
| `js/stunts.js` | The stunts she gets points for, how many it takes, and the count while skiing. |
| `js/stunts/` | Three photos for each stunt, one file per stunt. |
| `js/sets.js` | Backdrops, figures and creatures shared by the photos. |
| `js/album.js` | The photo album. |
| `js/leap.js` | Swiping between photos: the star leaps from one pose into the next. |
| `js/guide.js` | How to get each photo, as the album explains it. |
| `js/art.js` | Small drawing kit shared by game and photos. |
| `js/share.js` | Polaroid, share text and challenge links. |
| `js/flags.js` | Flags where runs ended, and the challenge link. |
| `js/daily.js` | Day number, attempts, best score and streak. |
| `js/tape.js` | Records a run, plays it again, and shows others' runs as ghosts. |
| `js/exact.js` | Sines and the like that are the same in every browser. |
| `js/sound.js` | Synthesised sound effects and a eurodance tune. |
| `js/christmas.js`, `christmas/` | The Christmas link: its own page and share image, and hats in December. |
| `js/blurt.js` | Loads accounts and high scores from blurt.trade, where they are kept. |
| `js/move.js` | Hands the album over from the old address to the new one. |
| `js/version.js` | The version shown on screen, and the update button. |
| `js/device.js` | Phone or computer, and the words that speak of a mouse instead of a finger. In doubt it is a phone. |
| `js/main.js` | Touch input, game loop and screens. |

Day 1 is 22 December 2026, and the course changes at local midnight. The day number picks the mountain and is stored with scores, photos, links and the lists at blurt.trade (`day-12`), so never move it. Players see another number: course #01 is day 12, 2 January 2027, when the lists began (`courseNo` in `daily.js`). Older photos show no number.

**Changing `course.js` or the speeds in `sim.js` changes every course, including today's.** Raise `RULES` in `daily.js` if old scores no longer compare. Release such changes at midnight, or give the generator a new version from a given day.

## Her and him

Both are drawn by the same rig in `js/skier.js` with the same poses. `Skier.star.who` says who is on, and everything drawn follows it: the game, the Polaroid and the whole album. Photos are earned once and shared. Texts are written and stored as if it were her; `js/who.js` holds the ones that change with him, and a test finds new ones that are missing. In a photo, check both when you add something that touches the head or the hands: he is a little taller and wider.

## How they ski

`STANCE` in `js/skier.js` holds the poses for skiing, and `live()` moves between them. `POSES` are for the photos.

- Finger down: a racing crouch and full speed. Finger up: standing, at 84 % (`STAND` in `js/sim.js`). On a keyboard, the left, right and down arrows count as finger down.
- In a turn the hips go in and the shoulders stay out over the outer ski: long outer leg, bent inner leg, chest down the hill.
- The arms do not steer (`quiet()`): the hands stay at the same place from the shoulders in every turn. The racing crouch, with the hands at the face, comes after half a second straight ahead (`s.low`).
- A jump goes from the crouch into a push, knees up in the air, legs down to meet the snow, and knees that give way on landing.

`python3 tools/og.py` draws `og.png` and `og-christmas.png` again. Run it when the characters change.

## Hazards and photos

Each day draws three of the twelve hazards in `js/hazards.js`: the après-ski bar, the snowboard gang, paparazzi in disguise, snowplough tourists, a runaway ski lift, a St Bernard, a snow groomer, a snow cannon, influencers with selfie sticks, a ski school, a sauna club and a snowball war. Within every twelve days each one turns up three times.

The influencers point their phones here and there. It looks random, but the moves come from the place on the course, so they are the same every time. What a phone sees is drawn as a cone (`VIEW` and `filmed` in `js/hazards.js`). Whoever is in it is live, and the run is over, on the ground or in the air. Touching the stick from the outside is an ordinary fall.

There are sixty-three photos, and more for stunts (see below): three for each hazard, three for skiing into an influencer's live stream, some for crevasses and open snow, one that only the tutorial can give, six feats, four lucky ones and the last one. The album explains how to get each of them (`js/guide.js`), so keep that text true when the rules change. The last thing that knocked her over (`s.felled`) decides which ones a run can give, so players can go hunting for the ones they miss. One run gives one photo, and only one it has qualified for. A new photo always beats one already in the album, and of several new ones she gets the finest feat (stars, a run without a fall, beers, finish, fifteen seconds at x5, beer to go), or else the most common. With nothing new, she gets her finest feat again. The lucky photos can't come with an empty album; the odds grow with it and reach 1 when only they are left. The last photo comes when all the others are found. `js/endings.js` is the full list, with spoilers.

**After any change to `sim.js`, `course.js` or `hazards.js`, run `npm run salts`.** It lets the test skier find a safe course for every day and stores the answer in `js/salts.js`, so phones do not have to. The table covers 730 days. After that the phone works it out itself.

## Fairness rules the tests protect

- The same day gives the same course.
- There is always a crash-free route to the finish.
- A ramp never lands you on a tree or a rock.
- Every crevasse can be hopped at 80 % of full speed.
- A photographer always warns at least half a second ahead. His ring closes as she gets nearer, and he shoots when it is shut. On the ground inside the dashed circle she is caught, whatever her speed.
- Flashes are at least 1.4 seconds apart, well below three a second, for players with photosensitive epilepsy.

## Known limits

The score in a challenge link can be faked. The run in it, and the lists at blurt.trade, can't be: see Recordings.

## Recordings

`js/tape.js` takes down what the thumb does, step by step. The recording goes to blurt.trade with the score, where the run is played again with a copy of the rules. So the rules must give exactly the same on every machine: `js/exact.js` has sines and the like that do, and a test stops `Math.sin` and its friends from coming back.

**After any change to `sim.js`, `course.js`, `hazards.js`, `tutorial.js`, `salts.js`, `exact.js` or `tape.js`:** raise `RULES` in `js/daily.js`, put the new fingerprint in `test/rules.test.js`, run `npm run game-rules` in blurt.trade, and deploy blurt.trade before this is pushed.

Ghosts: a challenge link from someone who was logged in ends with `-run-<id>`, and then the friend skis along, half see-through. "Race the leader" on the start screen does the same with whoever has the most points today. blurt.trade only hands out where they were, never the recording.

Fonts: Lilita One, Nunito and Permanent Marker, licences in `fonts/`.

## Menu

The pause button during a run (or Escape, or the phone's back button) opens a menu: continue, restart, album, switch star, sound, tutorial, start screen. The house on the end screen also leads to the start screen. A run that is left halfway keeps its score but gives no photo.

## Swiping in the album

Each photo is taken apart into what is behind the star, how she stands and what is in front of her (`js/leap.js`), so she can move from pose to pose while the photos slide. That works as long as a photo draws her once, with `her(...)`, and without flipping her. A photo that copies pieces of itself, like `corrupt`, needs `whole: 1`.

In the drawing code, whatever stands behind her must be drawn before `her(...)`, also when it does not touch her: she may leap past it.

## Flags

`js/flags.js` plants a flag where she fell last, one at the furthest place today, and one where a friend's run ended. They live in `store.marks` and are cleared with the day's best. They are nothing to steer around and give no points, so they change neither courses nor scores.

A shared link looks like `#beat-10688-day-3-at-17380-288`: score, course and place, and then the id of the run if blurt.trade has it. See Recordings.

## Stunt photos

Each stunt can have three photos: bronze for a few in one run, silver for many, gold for many and the finish. `js/stunts.js` says how many, and what the count is while skiing; 5 and 10 for the common ones, 3 and 6 for the middle ones, 2 and 3 for the rare and the hard ones (the snowplough tourists, the tables, the lift hooks and the snowballs). To add a stunt, draw a file in `js/stunts/` and list it in `FOR_STUNTS` in `js/endings.js`. All seventeen have their three, so the album holds 111 photos. The count is only shown while there is a photo of that stunt left to get. The end screen has a list of every trick in the run, with its points before and after the multiplier (`bill` in `js/stunts.js`).

They come on top of the sixty-three: neither luck nor the very last photo waits for them. Once they are found, bronze and silver are no finer than the ordinary photos, since most runs have a few close calls.

## The Christmas link

`christmas/index.html` exists for the preview: sites that show a link read the picture from the page and do not run its script. It sends people on to `../#christmas`, which `js/christmas.js` uses once and removes, so a refresh takes the hats off. Hats and the "Copy Christmas link" button only work in December, every year. The page has absolute addresses, like `index.html`: change them when the game moves. In a photo where something else sits on the star's head, put `hat: 0` in the pose.
