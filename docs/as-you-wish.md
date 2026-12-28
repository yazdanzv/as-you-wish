# As You Wish: the direction

**In one line:** you give a helpful machine one plain sentence at a time, and it does exactly what you said.

## What was decided, and by whom
The person this is for chose these in nine short questions:

- The fun is the comedy first and the puzzle second.
- Orders are ready-made sentences.
- The Heron is innocent. Now and then you cannot quite tell.
- Separate levels, opened from a map. Each one leaves a souvenir behind, and changes nothing else.
- Later: more levels, tied to the water getting into the town, with a map for each place.
- A limited number of orders. Try, laugh, start again. One hint a level.
- New places, new people and new trouble as it goes on.

The tenth question, what to build first, was answered with "build it".

Added while building: **every order you have given still counts for the rest of the level.** This makes the order you say things in matter, and lets an early joke become the way to the answer.

Changed after the owner played: **every sentence is there from the start.** For a while, new ones appeared only after you had seen the trouble they prevent, which made the disasters easier to see but forced the player to lose first. Now a level can always be won first time, by thinking. Three rules keep it fair, and `tools/levels-check.js` checks them: any first sentence can still lead to a win, no sentence rules the goal out for good, and nothing the Heron does is past mending. **Every level has three orders**, shown as three red seals. Most can be won in two, and all of them can be lost. An order the Heron cannot carry out is explained, and costs nothing. An order cannot be taken back: you fail, laugh, and start again.

**What is written is what is checked.** The goals at the top of a level are a checklist, ticked as things change. The level is won when all of them are ticked, and for no other reason, so there are no hidden conditions. How a level ends up depends on which orders have been given, and never on their sequence. On the way there, the Heron undoes an earlier order only if there is no other way.

Added after the owner played: **the first level is a lesson.** The puddle shows all its sentences from the start, each with a line on what it leaves out, and marks the next one to try. It is only won when the water is in the sea and everybody is dry and on the ground. Whatever has been said so far, following the marked sentence wins it. Every level now says “Solved!” when it is won.

## How the Heron thinks
Each level lists what the Heron can do and how much effort each thing is. When you give an order, it searches for the least effort that makes that order and all the earlier ones true. Its wrong answers are therefore worked out and not written in advance. `tools/levels-check.js` tries every possible sequence in every level.

## The opening
About a minute, with music, and it can be skipped or hurried by tapping. Five short scenes (`src/wish/intro.js`): the town is lower than the sea; they build somebody to keep the water out; it does exactly what it is told (the roof); it does not ask what you meant (the clock); the last warden leaves it a wall of old orders, and you get the hat. The wall of orders is there so that the ending is fair.

## The water
One flood goes through the whole game.

- **The town.** The water stands in one place at a time, and runs along the canals to the next. Between the five places are five small stops on the road: the street, the bridge, the lane, the parade, the gate.
- **What goes where.** Inside a place, every level is about that place or a room in it. Anything about the town as a whole happens at a stop on the road.
- **A place.** Each has its own map: a slice through the building, with the water standing in it. One new level is open at a time, in order. Solving it lowers the water onto the next one. The way the water gets out is always the last level.
- **A level.** Most levels start with some water on the floor. Every order takes time, so the water comes up a step with each one. Solving the level drains it.

## Phone and desktop
Both, always. Every change is made and tested on both.

- **Desktop:** the town is a wide map; the whole scene is in view.
- **Phone, upright:** the town is its own tall map, with the canal winding down to the sea wall. In a level, a camera follows the Heron and then shows what has come of it; you can drag to look around. Everything you press is at the bottom, and at least 44 points high.
- **Phone, on its side:** the picture on the left, the sentences on the right.

## What is in it
Twenty-nine levels: five each at the market, the church, the hospital and the harbour, four at the sea wall, and one at each of the five stops. At the sea wall, The bailers and The door each include an order given by an earlier warden. Those cannot be taken back.

## Which state the game is in
`src/wish/state.js` lists the views (title, opening, town, place, level, ending) and what a level can be doing (loading, idle, asking, acting, won, lost), and where each may go next. Anything else is refused. Every change of view goes through `change()` in `main.js`, which also animates it.

The lower part of a level never changes size. Every sentence has its own place. Text that does not fit is made smaller.

Colours are in `src/wish/palette.js`: warm paper, ground and walls, with blue kept for ink, water and the Heron.

## To make a new level
Add one entry to `src/wish/rules.js` (what can change, the sentences, and the goals) one to `src/wish/scenes.js` (where things stand, and what it leaves behind in `KEEP`), and its name to a place in `PLACES`. Then run the two checks below.

- `node tools/levels-check.js full`: is it fair, and how easily is it won by clicking blindly
- `node tools/wish-play.js`: plays the whole game in order through the real page, with several winning and losing tries at each level. `PHONE=1` plays it by touch on a phone-sized screen, and checks that everything fits
