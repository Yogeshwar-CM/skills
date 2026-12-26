---
name: asset-sheet
description: Generate a consistent set of game art with an image model, with a locked style, reference images, clean cut-outs and contact sheets to catch errors. Use when making characters, poses, props, tiles, effects or icons that must look like one artist drew them.
metadata:
  title: Assets that match
  order: 3
  line: Generate characters, poses and props that look like one artist made them.
---

Image models drift. Faces change, lines get thicker, light moves to the other side. This routine locks the style first and checks everything on one sheet, where drift is easy to see.

## 1. Lock the style in words

Write it once and paste the same text into every image prompt. Never reword it.

```prompt
Study the approved screen and write a style lock of at most 70 words.
Cover: line weight and colour, shading method, number of tones, light direction, palette as hex values, texture, level of detail, head to body ratio.
Add one line listing what never appears.
Write it so another artist could match it without seeing the picture.
```

## 2. Make the master pose

```prompt
[STYLE LOCK]
Character: [name, body shape, 3 features you can recognise in silhouette, outfit, what they hold].
One full body figure, neutral stance, facing right, nothing cropped.
Flat solid [green #00ff00] background, no shadow on the ground, no text.
```

Pick a background colour that is nowhere in the character. Use magenta for a green character.

## 3. Make the poses from the master

Always attach the master picture as the reference. Never build a pose from another pose, because small errors add up.

```prompt
Same character as the reference picture: same face, same outfit, same proportions, same line and light.
[STYLE LOCK]
Pose: [describe where the weight is, where each hand is, where the eyes look].
Same scale as the reference. Flat solid [green #00ff00] background. One figure, nothing cropped, no text.
```

For an attack you need at least four: ready, wind up, contact, recovery. The contact pose is the most stretched one.

## 4. Cut, line up and check

```prompt
Cut every picture out of its background with clean soft edges and no colour fringe.
Put all frames of a character on the same canvas with the feet on the same spot.
Make a contact sheet per character on a mid grey background, with file names.
Look at the sheets and list every problem: extra fingers, a changed face, a different outfit, light from the wrong side, thicker lines, cropped edges, wrong scale.
Redraw those from the master picture. Show me the final sheets.
```

## 5. Keep the receipts

```prompt
Write ART.md: the style lock, the exact prompt for every asset, the reference used, and the tool.
Anything we add in a month must match from this file alone.
```

## Done when

- Every sheet passes at arm's length: same person, same light, same pen
- Every silhouette is recognisable filled in solid black
- You can add a new pose next month without guessing the prompt
