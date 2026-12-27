## The instant a window breaks

An intact window and a frame with jagged glass can be separate assets sharing a pivot and dimensions. At impact the game replaces one with the other, adding a short spray of shards to bridge the change. The new shape and damage state can persist without simulating every fragment.

Step through the change one frame at a time. Misaligned hinges, a floating frame or an old shadow can reveal the swap. Collision and navigation need to change consistently too. A visibly open window that still blocks the player creates a much more consequential mismatch.

## Why a pivot matters after the impact

In the diagram, follow the hinge rather than the changing outline. Picture the door already open at forty degrees when the hit arrives. Its position and rotation are applied to the new model around that new model’s local origin. If the artist centered the broken version on its remaining wood, the hinge will jump sideways as soon as the swap happens.

One way to check a pair of assets is to draw both in the same place with different wireframe colors. Rotate the pair through the full opening arc. The intended frame, lock plate and hinge pins should continue to agree wherever the design says they survived.

## A crack today, a hole tomorrow

A gate can have three authored states. The first heavy hit selects a cracked panel, the second leaves an opening. A saved game only needs enough information to choose the right state and restore its pose. The short impact effect has already done its job and need not play again when the area loads.

Now let a player cut a hole anywhere on that gate. Every possible cut would need a matching replacement. A small library works well for a limited set of recognizable outcomes. A freely placed opening points towards geometry that can be modified where the hit occurs.
