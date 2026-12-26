# Skills

Prompts and playbooks for building games and other things with AI, without ending up with the same result as everyone else.

**Read and copy them here: https://yogeshwar-cm.github.io/skills/**

![First and latest version of the same fighting game](site/img/share.jpg)

Both pictures are from [Moonfang Dojo](https://yogeshwar-cm.github.io/moonfang-dojo/), about 17 hours apart.

## What is inside

| Skill | What it does |
|---|---|
| [game-playbook](skills/game-playbook/SKILL.md) | All ten steps, from a one line idea to a link people can play |
| [look-test](skills/look-test/SKILL.md) | Prove the look on one finished screen before making more assets |
| [asset-sheet](skills/asset-sheet/SKILL.md) | Art that looks like one artist made it |
| [scene-brief](skills/scene-brief/SKILL.md) | A brief and a contract, so every scene fits |
| [game-feel](skills/game-feel/SKILL.md) | Movement and hits with weight |
| [bot-playtest](skills/bot-playtest/SKILL.md) | Bots that play hundreds of games to find bugs |
| [sameness-check](skills/sameness-check/SKILL.md) | Find and replace the generic choices |
| [before-after-post](skills/before-after-post/SKILL.md) | Honest before and after posts from your git history |

## Install

```sh
npx skills add Yogeshwar-CM/skills
```

Or open a skill, copy it, and paste it into any AI chat.

## Add a new one

1. Copy `templates/TEMPLATE.md` to `skills/your-skill-name/SKILL.md`. The folder name and `name` must match.
2. Write it. Put paste-ready text in a ` ```prompt ` block.
3. Push to `main`. The website updates by itself in about a minute.

You can do all of this on github.com, no tools needed. The build stops if something required is missing, so a typo cannot break the live site.

To preview on your computer: `npm install`, `npm run build`, then open `_site/index.html` through any local web server.

The live site counts visits and copy taps anonymously with [GoatCounter](https://www.goatcounter.com), with no cookies. If you publish your own copy, remove `site/stats.js` or put in your own account.

## License

[MIT](LICENSE) for the text and code. The fonts in `site/fonts` have their own [open licenses](site/fonts).
