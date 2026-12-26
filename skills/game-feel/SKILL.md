---
name: game-feel
description: Tune movement, hits, camera and sound so a game feels heavy and responsive instead of floaty. Use when controls feel late, attacks feel weak, jumps feel like the moon, or a game works but is not fun to touch.
metadata:
  title: Hits that feel heavy
  order: 5
  line: Fix floaty jumps, late controls and weak attacks with real numbers.
---

"Make it feel better" gets you more particles. These prompts ask for the things that create weight: timing, freeze, reaction and camera.

## Good starting numbers

These are starting points for a fast action game at 60 frames per second. Tune them by hand from here.

| What | Start with | Too low feels | Too high feels |
|---|---|---|---|
| Freeze on a light hit | 3 to 5 frames | like hitting air | like lag |
| Freeze on a heavy hit | 8 to 12 frames | weak | like a crash |
| Press remembered early | 6 to 8 frames | like ignored buttons | like ghost moves |
| Jump allowed after leaving a ledge | 5 to 7 frames | unfair | odd |
| Fall gravity compared with rise | 1.5 to 2 times | floaty | sudden |
| Wind up of a light attack | 3 to 5 frames | without weight | slow |

## The movement pass

```prompt
Tune the movement in [game]. Put every number in one settings object with a short comment on each.
- Full speed in under 0.12 seconds, a stop in under 0.1
- Fall faster than you rise, and jump lower when the button is let go early
- Remember a jump press just before landing, and allow a jump just after leaving a ledge
- Squash on landing, lean into the run, dust from the feet
Then test: tap, hold, turn around, jump at the very edge, land and jump again at once.
Write down the measured time from button press to first visible movement.
```

## The impact pass

```prompt
Make every hit in [game] feel heavy without adding more sparks.
In this order:
1. Attack: a readable wind up, then a very fast swing with a stretched contact pose
2. Contact: freeze both characters. Longer for heavier hits.
3. Reaction: the body gives way at the point that was hit, then slides
4. Camera: a small push in the direction of the hit. Shake only on heavy hits.
5. Sound: a low thump, a sharp crack and a tail. Change the pitch slightly every time.
6. Effects last, and smaller than you want
Make a sheet of 8 frames through one light and one heavy hit, and check the poses yourself.
```

## The mute test

```prompt
Play 30 seconds with the sound off, then 30 seconds with effects off.
With the sound off: can you still tell a light hit from a heavy one?
With effects off: does the hit still have weight from the poses and the freeze alone?
If either answer is no, fix the poses and timing. Do not add effects.
```

## Done when

- A friend can tell light from heavy hits without being told
- Nobody says "I pressed it"
- Screen shake is so rare that you notice it
