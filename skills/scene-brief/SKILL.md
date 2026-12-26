---
name: scene-brief
description: Write a brief and a technical contract for a game level, arena or background, so one or several agents can build scenes that fit together. Use when planning environments, splitting scenes between agents, or when a level looks empty, noisy or hard to read.
metadata:
  title: Scene briefs
  order: 4
  line: A brief and a contract, so every scene fits and the player stays readable.
---

Moonfang Dojo has four arenas. Each was built from the same two pages: a **brief** (how it should feel) and a **contract** (what it must not break). That way several scenes can be built at the same time and still belong to one game.

## The brief

```prompt
Build the scene "[name]" for [game].

Story in one line: [who was here, what just happened]
Time and weather: [for example, two in the morning, rain just stopped]
Main light: [source and direction]. Accent: [one colour, used in at most 3 places]
Layers, front to back:
- Foreground: a few dark shapes at the edges, never over the action
- Play lane: clean, with nothing the player could mistake for an object to use
- Middle: the detail that tells the story
- Far: big simple shapes
- Sky: one thing worth looking at
Moving parts: [2 or 3 slow ones, such as cloth, water, smoke]

Readability rule: the area right behind the characters has less contrast than the characters. No bright details at head height.
Quality rule: no bare flat surfaces, no repeating pattern you can spot, no object that floats.

Take screenshots at the left, middle and right end of the camera range. Judge them, fix them, repeat at least 5 times.
Report what changed in each round and what still bothers you.
```

## The contract

Give every scene the same limits, then they can all be swapped freely.

```prompt
Write SCENE_CONTRACT.md for [game], one page, so any scene can be built without asking questions:
- Units, ground height, character height
- Camera: position, angle, how far it moves
- The box that must stay empty for the action
- Which files a scene may create, and which it must never touch
- The exact interface a scene returns to the game
- Budgets: objects drawn, texture size, total download, frame time
- Which materials in the project folder a scene may use, and where to write down the credit
Then build one small test scene that follows it, to prove the contract works.
```

## Running several agents

```prompt
Build these scenes at the same time, one agent each: [list].
Every agent reads SCENE_CONTRACT.md first and writes only its own files.
If an agent needs a change in shared code, it describes the change in its report and does not make it.
When all are done, put one screenshot of each scene next to each other and fix whatever looks like it came from another game.
```

## Done when

- You find the player in half a second in every screenshot
- Two scenes side by side clearly belong to the same game
- Each scene is still recognisable in black and white
