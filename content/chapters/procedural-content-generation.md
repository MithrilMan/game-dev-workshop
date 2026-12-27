## Generate a dungeon that can be finished

A dungeon generator might make a connected graph of rooms first, assign an entrance, a key and a locked door, then fit corridors and decoration around that plan. A pretty arrangement of rooms alone cannot guarantee that the key is reachable before its own lock.

Run a traversal with the same movement and inventory constraints as the player. Preserve the seed and generation settings for layouts that fail. Designers can then change a rule and revisit the offending case, while hand-authored landmarks give different runs something recognizable to navigate by.
