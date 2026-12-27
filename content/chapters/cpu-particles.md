## When one ember matters to the game

An ember lands on a dry patch of grass and starts a fire. If a gameplay system must read that contact immediately, keeping the relevant state on the CPU can make the interaction straightforward. The simulation can update position and lifetime, query collision and notify the fire system in the same domain.

A large shower of harmless sparks may follow quite different rules. Use a few meaningful embers to decide where fires begin and let a denser visual system describe the shower. The number of visible sparks then stays independent of the number of gameplay decisions.
