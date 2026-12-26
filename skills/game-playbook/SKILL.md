---
name: game-playbook
description: Ten steps for building a game with an AI coding agent, from a one line idea to a published link, with approval stops so it does not turn into the same game everyone else gets. Use when someone wants to plan, build or rescue a game project.
metadata:
  title: The game playbook
  order: 1
  line: All ten steps, from a one line idea to a link people can play.
---

Work through the steps in order. Every step has one prompt to paste and one check to pass before you move on. Replace anything in [brackets].

Three steps end with a stop: **the look, the plan and the first scene**. The agent has to show you something and wait. Most bad AI games come from skipping those stops.

## The short version

Paste this if you only want one prompt. It makes the agent run the whole playbook and stop where your taste matters.

```prompt
You are the lead developer and art director on a new game. I make the taste decisions, you make the technical ones.

The idea: [one sentence]
Where people play it: [browser link / desktop / phone]
A game I love, and what I would change about it: [game, change]
What I am tired of seeing: [list]

Work in this order and do not skip ahead:
1. Ask me at most 3 questions, only about things you cannot decide yourself.
2. Show me 4 looks that share no palette, no hero type and no setting. STOP. I pick one or reject all four.
3. Write a one page plan: modes, core loop, systems, tech, quality checks. STOP.
4. Build ONE finished screen: hero, one enemy, one background, real animation, sound. STOP.
5. Only after I say yes: the asset set, then the scenes, then the full build.
6. Keep the game rules and the drawing code in separate files, so the art can be replaced without touching the rules.
7. Write a bot that plays the game and run it hundreds of times. Fix what breaks.
8. Look at your own screenshots and list the 5 weakest things. Fix them. Do this at least 3 times.
9. Publish it and send me the link.

Rules: original characters only. No placeholder art in anything you call finished. Tell me plainly what you did not test.
```

## 1. Set the house rules

These go at the top of the project (`CLAUDE.md`, `AGENTS.md` or the first message). They stop you repeating yourself in every chat.

```prompt
House rules for this project:
- You are the expert. Make the technical choices yourself and tell me what you chose. Ask only when it is a matter of taste, money or something you cannot undo.
- Think before you build. If the direction is weak, say so before you spend hours on it.
- Nothing low effort: no grey boxes, no default shapes, no stock looking menus in anything you call done.
- Movement and physics have to feel right, not just run.
- It has to stay smooth on an average laptop and a phone. Measure it.
- Everything is original. Take the feeling of a game I mention, never its characters, layout or palette.
- Look at the running game before you say something works. A clean build is not proof.
- Report honestly: what works, what you skipped, what you could not test.
```

**Done when:** the rules are saved in a file the agent reads every time.

## 2. Get the idea onto one page

```prompt
Interview me about this game idea: [idea].
Ask one question at a time, 5 at most. Offer a sensible default for each, so I can just say "yes".
Then write one page:
- One sentence a stranger would repeat to a friend
- What the player does every 10 seconds, every minute, and by the end
- The one thing no other game does this way
- What we are NOT building
- The smallest version worth playing
```

**Done when:** you can say the one sentence out loud without explaining it.

## 3. Choose a look nobody can mix up

Ask for one style and you get the average of everything. Ask for four opposites and you get a real choice.

```prompt
Give me 4 art directions for this game. Make one picture for each: a real gameplay view, not a poster.
The four must differ in palette, line, material, hero shape and setting. If two could belong to the same game, replace one.
Ban list: hooded hero, purple night city, glowing particles everywhere, blue mist, floating islands, neon grid, [add yours].
For each one tell me:
- What makes it recognisable as a tiny thumbnail
- How it moves, and whether we can really animate it well
- The biggest risk
Recommend one. Then stop and wait for me.
```

**Done when:** you picked one, and you could describe it without naming another game.

## 4. Write the plan

```prompt
Write PLAN.md for the approved idea and look. Keep it to one page:
- Modes and the core loop
- Characters or units, one line each, with what makes each play differently
- The system in detail: every action, what beats it, what it costs
- Difficulty: which behaviour changes. No cheating numbers.
- Tech: engine, file layout, fixed update rate, target frame rate, download size limit
- Quality gates: checks that can fail, with numbers
- Build order, starting with the riskiest part
Mark every guess as a guess. Then stop and wait for me.
```

**Done when:** each quality gate is something a script can check.

## 5. Finish one screen first

This is the step that saves the project. Use the [look-test](../look-test/) skill.

```prompt
Build one screen of this game to final quality: the hero, one enemy, one background, one attack that lands.
Final means final: real art, real animation, light, sound, hit reaction, camera.
Record a short clip and take 3 screenshots from the running game. Show me those, not a description.
Do not make any other assets yet. Stop and wait for me.
```

**Done when:** you would post that screenshot today.

## 6. Make the asset set

Only now. Everything is drawn against the approved screen. The [asset-sheet](../asset-sheet/) skill has the full version.

```prompt
Make the asset list for the smallest version of the game: every character pose, prop, tile, effect and icon, with size and purpose.
Generate each group using the approved screen as the reference image. Same line, same light direction, same palette.
Put them all on contact sheets and check them yourself first: wrong hands, drifting faces, different line weight, cut edges.
Redraw the bad ones, then show me the sheets.
```

**Done when:** a stranger would believe one person made all of it.

## 7. Compose the scenes

A scene is a composition, not a pile of assets. The [scene-brief](../scene-brief/) skill sets the rules.

```prompt
Build the scene [name]. Mood: [mood]. What happens here: [event].
Compose it in layers: foreground frame, play lane, middle, far, sky.
Keep the area behind the characters calmer than the characters.
One main light, one accent colour, one thing that moves.
Take a screenshot from the left, middle and right of the camera range. Judge them hard and improve them at least 5 times.
```

**Done when:** you can find the player in half a second in every screenshot.

## 8. Build it so the art can change

On Moonfang Dojo the fight rules lived in their own file. The game went from flat shapes to painted art to 3D, and the rules carried over each time.

```prompt
Build the game from PLAN.md.
- The rules run at a fixed 60 updates per second and know nothing about drawing.
- Drawing only reads the state of the rules and smooths between updates.
- Every hit has anticipation, contact, a short freeze, a reaction and a sound.
- Input is buffered, so a press slightly too early still counts.
- Keyboard, touch and gamepad go through one input layer.
Get one full round working from start to finish before you add content.
```

**Done when:** one round can be played from the title screen to the result and back.

## 9. Let bots break it

The [bot-playtest](../bot-playtest/) skill has the details.

```prompt
Write a headless test that plays this game without drawing it. Run at least 500 full rounds with different seeds and characters.
Fail the test on: a crash, a stuck state, a character out of bounds, a round that never ends, a harder bot losing to an easier one.
Then play every screen once in a real browser and take screenshots.
Fix the causes, not the symptoms. Show me the final numbers.
```

**Done when:** the test passes twice in a row and you have played it yourself.

## 10. Be your own worst critic, then ship

```prompt
Look at the latest screenshots as if a rival made them.
List the 5 things that look cheapest, generic or unfinished, worst first. For each one: what is wrong, and the exact fix.
Fix them, take the same screenshots again, and compare old and new side by side.
Repeat until you cannot name 5 honest problems.
Then publish the game, open the public link yourself, play one round there, and send me the link with what you did not test.
```

**Done when:** the public link works on your phone, not only on the computer that built it.
