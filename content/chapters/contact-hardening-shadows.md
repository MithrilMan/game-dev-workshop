## The shadow of a leaning ladder

A ladder rests against a sunlit wall. Its feet nearly touch the ground and cast crisp contact shadows. Higher rungs sit farther from their shadow receivers. From those receivers more positions can see part of the light around a rung, so the boundary becomes softer.

The region that sees only part of the light is the penumbra. An artist can read its width as a clue to contact. A wide, soft shadow directly under both ladder feet can make the ladder look as if it floats.

## A card makes a useful ruler

Hold a playing card a few millimeters above a sheet of white paper under a broad desk lamp. Raise one end slowly. The edge still close to the paper keeps a firm boundary. At the raised end a longer stretch of paper sees part of the lamp around the card. The changing softness tells you which end lifted even if the card itself is hidden.

Raise Floor gap in the diagram and follow the two rays that skim the right edge of the card. The lamp keeps its size and the shaded object keeps its shape. The growing gap gives paths from opposite edges of the lamp more space to diverge before they reach the floor.

## Two searches at a soft edge

The percentage-closer soft shadows (PCSS) algorithm first looks for potential blockers near a receiver’s projected position. Their depths provide an estimate of the gap. A second set of visibility comparisons covers a region chosen from that gap and the apparent size of the emitter. Near contact a small region preserves crisp detail.

The live disk uses a different way to estimate that edge. Each floor point tests 64 positions on a circular lamp. A point enters the penumbra when some paths clear the disk and others hit it. This lets you inspect the geometry that PCSS tries to approximate without introducing errors from the blocker search.

Try two cards at different heights casting overlapping shadows. A search can collect depths from both and estimate a single intermediate blocker. Neither card really occupies that height. When an edge grows abruptly softer near an overlap, check which blockers enter the search before simply increasing the number of filter samples.
