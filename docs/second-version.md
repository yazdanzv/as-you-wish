# Second version: what changed and why

Asked for: talking to the Heron outside the scrolling panel, a simpler flow with a tutorial, and a timed part where the town visibly floods.

| Before | Now |
|---|---|
| Questions sat at the bottom of a long panel | The Heron stands on the map. Click it, or the button at the top right, to talk. It also speaks up in a bubble on the map |
| Every place was open every day | Only the places that matter that day are open, and visited ones are ticked |
| Instructions in paragraphs | A short checklist with the current step marked |
| Two lies on Monday, nine names on Thursday, a boat with two threads and a search on Wednesday | One lie, six names, and an ambush you watch happen |
| Five keys to choose between | One key each day, or the Heron's present |
| A turn-based storm on Friday only | Three timed nights: Monday, Tuesday and the storm on Friday. Each adds one or two controls |
| No tutorial | Notes pinned beside the thing they describe. At night the water waits while a note is showing |

## The timed rules were tested before they were drawn

`tools/flood-check.js` plays 400 nights for each kind of simulated player. The first draft was unfair: on Monday, even a quick player lost the basin every time. The cause was that the basin filled from inside the town with nothing the player could do. Now a full basin makes the houses behind it back up, and it is only lost if the sea is let in.

How often each kind of player keeps every place dry:

| Player | Monday | Tuesday | Friday, no keys | Friday, every key |
|---|---|---|---|---|
| Does nothing | 0% | 0% | 0% | 0% |
| Slow, acts about every 5 seconds | 34% | 42% | 7% | 70% |
| Steady, every 3 seconds | 54% | 83% | 50% | 93% |
| Quick, every 1.6 seconds | 92% | 99% | 96% | 100% |

Monday is easier in the real game than in this table, because the simulation does not include the tutorial notes that stop the clock.

These are simulated players. They show that the nights can be won and that keys matter. They do not show that the nights are fun.

The first version is still playable: `experiments/first-version.html`.
