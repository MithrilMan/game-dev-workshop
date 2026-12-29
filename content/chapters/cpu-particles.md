## When one ember matters to the game

An ember lands on a dry patch of grass and starts a fire. If a gameplay system must read that contact immediately, keeping the relevant state on the CPU can make the interaction straightforward. The simulation can update position and lifetime, query collision and notify the fire system in the same domain.

A large shower of harmless sparks may follow quite different rules. Use a few meaningful embers to decide where fires begin and let a denser visual system describe the shower. The number of visible sparks then stays independent of the number of gameplay decisions.

## Read the update as a small ledger

Slide Elapsed time in the drawing. The three records start together but accumulate different travel distances over the same interval. A simulation can hold a position and velocity for each one. On each step it adds the displacement associated with that velocity and the elapsed time. Gravity changes the velocity for the next part of the flight.

A processor can update many such records in batches. The useful distinction here is where the data lives and which other systems can inspect it conveniently. An ember can pass its contact location to a sound system while a renderer receives only the data needed to draw the result.

## Separate population from work per particle

In the live fountain set Births per second to 50 and Lifetime to 1,600 milliseconds. You get 80 active particles. Try 100 births per second and 800 milliseconds instead. The population remains 80, but a steady emitter would now create twice as many records each second. Watch the older embers near the floor disappear from the shorter-lived shower.

A game doing expensive setup at birth can feel that difference. Another effect dominated by a collision check on every living particle may see a smaller change. The fountain rebuilds a snapshot in JavaScript by stepping each ember forward from birth. It keeps counting embers below the floor until their lifetime expires. The separate Effect lab gives sparks a bounce instead. Neither view measures the cost of a running game.
