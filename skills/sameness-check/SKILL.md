---
name: sameness-check
description: Critique a game, site or app that looks like every other AI build, name the generic choices, and replace them with specific ones. Use when a result feels bland, familiar or low effort, or before publishing anything visual.
metadata:
  title: The sameness check
  order: 7
  line: Find the choices that make your build look like everyone else's, then replace them.
---

AI picks the most likely answer every time you leave a choice open. One likely choice is fine. Twenty of them in a row is the look everybody recognises.

## The check

```prompt
Look at these screenshots of my [game / site / app]: [screenshots].
Pretend 100 other people gave an AI the same request. List every choice here that most of them would also have received.
Go through: palette, hero, setting, camera, type, layout, icons, effects, names, first sentence, sound.
For each one: how common it is (almost everyone, many, few) and what makes it feel generic.
Do not be polite, and do not fix anything yet.
```

## The replacement

```prompt
Take the 3 most generic choices from your list. For each one give me 3 replacements that come from THIS project: its story, place, people or materials. Not from other games.
A good replacement passes these tests:
- You could describe it in a sentence nobody has said about another game
- It changes how the thing plays or reads, not only the colour
- We can build it to a high standard with the tools we have
Recommend one for each. Apply them after I choose.
```

## Swap the word, not the volume

"Make it better" and "make it insane" only turn up the effects. Say what you want instead.

| Instead of | Say |
|---|---|
| Make it look better | Name the 3 cheapest looking things and replace them |
| Top tier graphics | One light direction, four tones, no flat surface larger than a character |
| Make it unique | Show me 4 looks that could not belong to the same game |
| More realistic | Heavier movement, real materials, less glow |
| Like [famous game] | The feeling of [moment] in [famous game], with none of its characters, colours or layout |
| No bugs please | Fail the test if any of these 6 things happen: [list] |

## The compare loop

```prompt
Save the current screenshots as "before". Apply the changes. Take the same screenshots from the same place.
Put them side by side and answer: which one would a stranger remember tomorrow, and why?
If it is not clearly the new one, undo it and try the second option.
```

## Done when

- You can cover the logo and people still know it is yours
- Your list of "almost everyone" choices has at most 2 items left, and you kept those on purpose
