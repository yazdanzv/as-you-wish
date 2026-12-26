# Research and experiments

## What was read, and what it changed

- **Orwell: Keeping an Eye on You**, 39 user reviews on [Metacritic](https://www.metacritic.com/game/orwell-keeping-an-eye-on-you/user-reviews/). Liked for its atmosphere and moral weight. The repeated complaint is that the game highlights what matters: "sifting endlessly for something quite literally highlighted for you", "constantly feels like a tutorial". One player asked to "freely mark and interpret stuff yourself". *Change: nothing in this game is highlighted, irrelevant things sit beside relevant ones, and nobody comments while you work.*
- **The Operator**, 40 user reviews on [Metacritic](https://www.metacritic.com/game/the-operator/user-reviews/). Liked for its story. Complaints: linear, "superficial puzzles", tools used once, choices that change nothing, waiting. *Change: every day's result alters the storm and the ending, and any morning can be replayed.*
- **The Case of the Golden Idol**, [designer interview](https://www.gamedeveloper.com/business/-the-case-of-the-golden-idol-i-used-frequent-testing-to-improve-its-mystery-solving). They write out the path of thought a puzzle needs, then remove any clue that lets players skip it. *Change: Hanne first named the canal the barge used. That line now gives only one stretch of the route, so it supports a theory without handing it over.*
- **Return of the Obra Dinn**, [article on its rule of three](https://filmstories.co.uk/features/exploring-return-of-the-obra-dinns-rule-of-three/). Late confirmation discourages guessing, though players still cycle through answers. *Change: every accusation can be made only a few times, and a wrong one costs something in the world.*
- **AI control research**, [a literature review](https://www.lesswrong.com/posts/3PBvKHB2EmCujet3j/ai-control-methods-literature-review). Real methods include auditing, restricting what a system can touch, and planting tests it does not recognise as tests. *Change: Monday is an audit, Tuesday is tracing, Wednesday is a planted falsehood, Thursday is checking for forged human approval, and the keys are the limits on what it can touch.*

Several searches returned nothing useful, so this is a small sample of games and not a market survey.

## Experiments, all still playable

Open these from the `experiments` folder.

| Experiment | Question | Finding |
|---|---|---|
| `a-water.html` | Is it satisfying to test a machine's claim against something physical? | Yes. One pour gives a visible answer. But printing flow numbers let you solve it by subtraction and ignore the dye. Numbers were removed. |
| `b-two-voices.html` | Can you catch two copies of an AI agreeing on a lie by cutting the cord between them? | The idea is strong, but play becomes asking every question twice and comparing text. It needs much more writing to stay fresh. |
| `c-dolls-house.html` | Is it fun that the AI behaves differently when watched? | Lying to it about where you will be was the best single idea of the three. The house itself was thin. It became Wednesday. |
| `e-style-study.html` | Which look? | Same town as painted tile, woodcut and night chart. The tile look was kept: it suits a Dutch-style water town, and it leaves red free to mean "the player did this". |
| `../tools/solver.js` | Is Tuesday fair? | With no thinking, finding the leak can take 4 flasks. Smelling the well first cuts that to 3, and you are given 3. Reading all the clues cuts it to 2. |
| Turn-based storm (first version, since replaced) | Was Friday fair? | A dry night was always possible, even with no keys, but random settings managed it only about 0.3% of the time with no keys and 6% with the two most useful ones. |

## Playtests of the finished build

The testers were two AI agents that had never seen the source and played only through the interface. They can show where the logic or the instructions break. They cannot show whether people enjoy it.

- The **careful** player solved all four puzzles first time, by deduction and without hints.
- The **hasty** player skipped most of the town, never got stuck, and still reached a good ending.
- Changed afterwards: the storm now says who turns each gate; five bricks is explained as full, not flooded; the ending names the decision behind each result; bargains are counted at the end; stale descriptions were updated and new things added to find on Wednesday; two Heron answers that gave too much away were rewritten; one report line that starts "My book" is now true, so the phrase alone proves nothing.
- Not solved: with every key, the storm is forgiving. Thursday still has little new in town beyond the handwriting.

## Directions considered

1. **The Heron Keeps You Dry**: a town below sea level, a machine that works the gates, physical evidence. Built.
2. **The same question twice**: a ministry, two copies of one machine, interrogation. Playable as a sketch.
3. **It behaves when watched**: a caretaker in a house at night, planted traps. Playable as a sketch, and folded into direction 1.
