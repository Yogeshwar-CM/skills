---
name: bot-playtest
description: Make a bot play a game hundreds of times without drawing it, to catch crashes, stuck states and unfair difficulty before people do. Use before publishing a game, after big changes, or when bugs only appear sometimes.
metadata:
  title: Bots that find the bugs
  order: 6
  line: Hundreds of games played by bots before the first human sees it.
---

You can play twenty rounds by hand. A bot can play hundreds while you make coffee, and it does not politely avoid the broken corner.

## What you need

The rules of the game must run without drawing. If yours cannot do that yet, start here.

```prompt
Split [game] so the rules can run without a screen:
- One function that creates a match from a seed and settings
- One function that advances it by exactly one step from the player inputs
- All randomness comes from the seed, so the same seed always gives the same match
- No timers, drawing or sound inside the rules. They send out events instead.
Prove it: run the same seed twice and compare the final state.
```

## The test

```prompt
Write test/sim.js. It plays full games with bots on both sides, no drawing, as fast as it can.
Cover every character, level and difficulty, at least 500 games in total.

After every step, fail with the seed and step number if:
- a number is missing or not a number
- a character is outside the level or inside a wall
- a character stays in the same state longer than any move can last
- health is below zero or above the maximum

After every game, fail if:
- it never ended
- winner and score do not match

At the end print: games played, average length, win rate per character, win rate per difficulty.
Every bug you find gets its own small test with the seed that caused it.
```

## The fairness check

```prompt
Use the simulation to check the balance.
- Each harder bot must beat the next easier one in clearly more than half of the games
- No character wins more than 60% or less than 40% overall
- Bots use the same buttons as the player. They get better reactions and choices, never extra damage.
Change one number at a time and show the table before and after.
```

## Then the part bots cannot do

```prompt
Open the real game and go through every screen once like a new player: title, choose, play, pause, lose, win, play again.
Also: resize the window, switch tabs in the middle of a round, hold three keys, use touch.
Take a screenshot of each screen and list anything ugly, confusing or slow.
```

A passing bot test means the game does not break. It does not mean it is fun. A person still has to decide that.
