# Midnight Cinnamon-Roll Toast

[![competition](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/jehan771/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/jehan771/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

One slice, four pantry staples, five minutes — a cinnamon roll without the
bakery, made on toast at 2 a.m.

## The entry

> Midnight Cinnamon-Roll Toast
>
> One thick slice of white bread, toasted golden and crisp at the edges.
>
> Mash 1 tbsp soft butter with 1 tbsp brown sugar, 1/2 tsp cinnamon and a few
> drops of vanilla extract into a soft, speckled paste. Spread it edge to
> edge, then toast once more until the sugar bubbles and the kitchen smells
> like a bakery at 2 a.m.
>
> Warm, buttery and caramel-sweet, with a cinnamon hum in every bite and
> crisp, sugared edges that shatter. Eat it hot, in the dark, straight off
> the plate.
>
> One slice. Four pantry staples. Five minutes.

550 characters, one slice of bread, four ordinary pantry ingredients (butter,
brown sugar, cinnamon, vanilla extract). The twist is the cinnamon-roll one:
butter, brown sugar, cinnamon and vanilla whipped into a paste and toasted a
second time until the sugar bubbles turns a plain slice into something that
smells and tastes like a fresh cinnamon roll — no dough, no oven, no waiting.
A toaster and a spoon are the only equipment, so a first-time cook cannot
really fail it.

## How it works

`main.ts` writes the recipe to `/output/entry.txt` and gates itself first:
the text must be 1–600 characters, not only whitespace, name exactly one
slice, and contain all four pantry ingredients. The file is read back to
confirm it is byte-identical to the recipe. The program is fully
deterministic — same output on every run.

```sh
node main.ts
```

## About

- Competition: https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
- Topic: makefun
- Entry: free, judge-based toast recipe, pot $2, 1 paid place
