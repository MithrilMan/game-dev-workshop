## Generate a dungeon that can be finished

A dungeon generator might make a connected graph of rooms first, assign an entrance, a key and a locked door, then fit corridors and decoration around that plan. A pretty arrangement of rooms alone cannot guarantee that the key is reachable before its own lock.

Run a traversal with the same movement and inventory constraints as the player. Preserve the seed and generation settings for layouts that fail. Designers can then change a rule and revisit the offending case, while hand-authored landmarks give different runs something recognizable to navigate by.

## What changes when the seed changes?

Move Seed in the clearing illustration. Pick a tree beside the path and watch its position across several layouts. Then follow the route to the destination. The placements can vary because the generator draws a new sequence of choices. The road remains open because a rule excludes it from those choices.

Imagine a designer adds a bridge midway through the route. A rule protecting only the road center can still put a tree across the bridge entrance. Reserve the full approach including the space a player needs to turn. Each new requirement should have a place in the data the generator reads or in the checks applied to its output.

## A connected map can still strand the player

Represent a dungeon as rooms connected by doors. On paper a line from the entrance to the exit proves they belong to the same connected region. To check a lock, start with the doors the player can actually open. Collect the keys reachable from those rooms, then repeat the search with the new options.

That check assumes keys remain available. A dungeon where opening a door consumes a key needs to distinguish routes that spend it differently. The generator can propose many layouts, but the definition of a usable one depends on the game’s actual choices and consequences.
