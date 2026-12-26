---
name: look-test
description: Build one finished, moving screen of a game to final quality before making any other assets, then stop for approval. Use before mass producing art, when a game looks generic, or when a style was picked but never proven in motion.
metadata:
  title: One finished screen
  order: 2
  line: Prove the look on a single moving screen before you make a hundred assets.
---

A style picture is a promise. A finished screen is proof. Until one screen looks right while moving, every extra asset is work you may throw away.

## Use it when

- You picked a style, but nothing has moved yet
- The game "works" but looks like a prototype
- The agent wants to generate a big batch of art

## The prompt

```prompt
Make one screen of [game] to final quality. This is the look test. Everything after it copies this screen.

On screen: [hero], [one enemy], [one place].
What happens, about 6 seconds: the hero idles, moves, attacks once, the hit lands, the enemy reacts, everything settles.

It must include:
- Final art for the hero, the enemy and the background. No placeholders.
- Animation with weight: a wind up, a fast hit, a slow recovery
- One clear light direction, shared by everything on screen
- A reaction to the hit: short freeze, small camera move, dust or sparks that fit the style
- Sound for the step, the swing and the hit
- The score or health display in the same style as the world

It must not include: menus, other levels, extra characters, settings.

Then:
1. Run it. Take 3 screenshots and one short clip from the running game.
2. Shrink a screenshot to 200 pixels wide. If you cannot tell which game it is, fix that first.
3. Tell me the 3 weakest things on the screen.
4. Stop. Make nothing else until I say yes.
```

## How to judge it

| Ask yourself | If the answer is no |
|---|---|
| Would I post this screenshot today? | Change the art direction, not the details |
| Can I find the hero in half a second? | Calm the background, strengthen the outline |
| Does the hit feel heavy with the sound off? | Longer wind up, longer freeze, faster swing |
| Could this only be my game? | Go back and pick a bolder look |

## Common mistakes

- **Approving a still picture.** Bad movement ruins good art. Watch the clip.
- **"We will polish it later."** Later there are a hundred assets with the same problem.
- **Judging it in the editor.** Look at the running game at the size players will see.
