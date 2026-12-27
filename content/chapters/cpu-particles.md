## When one ember matters to the game

An ember lands on a dry patch of grass and starts a fire. If a gameplay system must read that contact immediately, keeping the relevant state on the CPU can make the interaction straightforward. The simulation can update position and lifetime, query collision and notify the fire system in the same domain.

A large shower of harmless sparks may follow quite different rules. Use a few meaningful embers to decide where fires begin and let a denser visual system describe the shower. The number of visible sparks then stays independent of the number of gameplay decisions.

## Read the update as a small ledger

Slide Elapsed time in the drawing. The three records start together but accumulate different travel distances over the same interval. A simulation can hold a position and velocity for each one. On each step it adds the displacement associated with that velocity and the elapsed time. Gravity changes the velocity for the next part of the flight.

A processor can update many such records in batches. The useful distinction here is where the data lives and which other systems can inspect it conveniently. An ember can pass its contact location to a sound system while a renderer receives only the data needed to draw the result.

## Separate population from work per particle

Pause the spark lab, choose an emission of 100 per second and set Lifetime to 1,000 milliseconds. The steady population is about one hundred. Double the emission and halve the lifetime. The estimate stays close to one hundred while twice as many new records are created each second.

A game doing expensive setup at birth can feel that difference. Another effect dominated by a collision check on every living particle may see a smaller change. The lab reconstructs a stylized shower in JavaScript. It lets you compare the distributions without assigning a performance figure to either implementation.
