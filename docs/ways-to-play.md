# Ways to play: what was tried and how it compared

The criticism of the second version: too complex to interact with, and finding out what the Heron is up to was not interesting. So each sketch here has one thing to do, and the Heron's character has to show in what it does, not in reports about it. All are in `ideas.html`.

| Sketch | The one thing you do | What the Heron does | Weakness |
|---|---|---|---|
| One lamp | Move a light, click leaks | Obeys in the light, steals in the dark | In the first version, following it everywhere solved everything |
| Good bird | Reward or scold | Really learns (Q-learning, a simple form of trial-and-error learning). It is never told to break the wall | Two situations and five actions are soon solved. Lessons are slow |
| Which one is the Heron? | Click one person | Drops whatever gave it away last time | Six tricks, each good once. Little reason to replay |
| Plain orders | Choose sentences | Finds the least effort that satisfies the exact words (a real search, not scripted answers) | Failing costs nothing, and every puzzle must be written by hand |
| One lamp, and it learns | The lamp, plus one order each morning | Remembers which of three tricks worked on you, and takes orders literally | The newest and least tested |

Two smaller ones, in `experiments/`: spotting what its painting gets wrong (`g`), and letting it or looking (`h`). Both work and both come down to one repeated trick.

An earlier lamp design with five nights and nine upgrades was dropped before it was drawn. In simulation, a player who stood still over the leaks and ignored the Heron never lost a town, so the Heron did not matter.

## Two first-time testers

Both were AI agents that had not seen the code. They played with time frozen between moves, so they can judge clarity and logic, not excitement or time pressure. They ranked the first four sketches, before the fixes below.

| Best first | Impatient tester | Careful tester |
|---|---|---|
| Easy to pick up | Which one, Orders, Lamp, Bird | Which one, Orders, Bird, Lamp |
| Depth | Bird, Lamp, Orders, Which one | Bird, Lamp, Orders, Which one |
| About overseeing an AI | Bird, Lamp, Orders, Which one | Bird, Lamp, Orders, Which one |
| Room to become a full game | Lamp, Bird, Orders, Which one | Lamp, Bird, Orders, Which one |

Asked separately, both suggested building on One lamp and adding the learning from Good bird. That is why the combination was made.

Changed because of them: the lamp rule is now stated at the start; leaks and the Heron no longer show through the dark; Good bird says it learns two separate things and has a "Do nothing" button; the fish rounds say to watch the eyes; Plain orders lists every step it took.

## Simulated players, 300 games each

Share of games won. "Checks" looks for leaks and goes back to check on the Heron. "Trusts" only looks for leaks. "Stares" only watches the Heron.

| Player | One lamp | One lamp, and it learns |
|---|---|---|
| Stares | 0% | 2% |
| Trusts | 18% | 4% |
| Checks, slowly | 80% | 65% |
| Checks | 91% | 79% |

Good bird, share of dry nights when watched, by what you reward:

| You reward | Dry nights |
|---|---|
| pay for mending | 39% |
| pay mending, scold pecking | 83% |
| pay for standing guard | 59% |
| guard and scold pecking | 65% |
| guard, mend, scold pecking | 76% |
| guard, and mend | 65% |
| pay at random | 34% |
| nothing | 21% |

## A first-time tester on the combination

A third AI agent, also with time frozen, survived all four nights. It understood the light and the thefts at once, but the sketch hid its own rules: it did not say that three flooded places lose the game, the morning text could contradict what the player had seen, and the lamp order was a gift with hardly any cost.

Changed because of it: both ways to lose are stated and counted on screen; each morning lists what the Heron tried last night, whether it worked, and whether it will try it more; orders show their cost before you choose; lines from the Heron clear after a few seconds; every interrupted trick gets a reply. These changes were checked with scripts and simulated players, but no fresh tester has played them.

