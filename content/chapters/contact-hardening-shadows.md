## The shadow of a leaning ladder

A ladder rests against a sunlit wall. Its feet nearly touch the ground and cast crisp contact shadows. Higher rungs sit farther from their shadow receivers. From those receivers more positions can see part of the light around a rung, so the boundary becomes softer.

One approximation first searches for blockers in a shadow map, estimates how far they are from the receiver and uses that separation to choose a filtering width. Overlapping rungs complicate the estimate. A single average blocker distance can miss the distinction between close and distant objects.

## A card makes a useful ruler

Hold a playing card a few millimeters above a sheet of white paper under a broad desk lamp. Raise one end slowly. The edge still close to the paper keeps a firm boundary. At the raised end a longer stretch of paper sees part of the lamp around the card. The changing softness tells you which end lifted even if the card itself is hidden.

Vary Separation in the diagram. The lamp keeps its size and the shaded object keeps its shape. The growing gap gives paths from opposite edges of the lamp more space to diverge before they reach the floor.

## Two searches at a soft edge

One family of shadow-map techniques first looks for potential blockers near a receiver’s projected position. Their depths provide an estimate of the gap. A second set of visibility comparisons covers a region chosen from that gap and the apparent size of the emitter. Near contact a small region preserves crisp detail.

Try two cards at different heights casting overlapping shadows. A search can collect depths from both and estimate a single intermediate blocker. Neither card really occupies that height. When an edge grows abruptly softer near an overlap, check which blockers enter the search before simply increasing the number of filter samples.
