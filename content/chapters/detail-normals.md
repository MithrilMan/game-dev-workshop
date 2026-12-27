## Two scales of shape on a rock

The main normal map describes large chisel cuts and weathered corners unique to a stone block. When the player leans close, a second, densely tiled normal map can supply tiny mineral pits. Each pit should perturb the direction already established by the larger cut.

Compare a flat area with the steep side of a groove. A simple average can weaken both patterns and flatten the cut. Normal-aware blending preserves the larger orientation while adding local variation. Reduce the fine layer at distance if it breaks highlights into an unstable sparkle.

## Tilt the whole patch first

Imagine laying a small sheet of corrugated foil over a beach ball. The ridges have a local up direction on the sheet. Carry the foil around to the side of the ball and those ridges should now face sideways. A detail normal describes a tilt relative to the surface underneath it. That reference frame matters as much as the tilt itself.

One useful check is to supply a perfectly neutral detail map. The original lighting should survive exactly. Then make the base neutral instead. The fine pattern should retain its original strength. A blend that weakens both tests will make it hard to predict the result when two strong slopes meet.

## Read the water by its reflections

In the wave illustration, change Detail while following one broad crest. Its overall direction stays readable under the fine changes. In a water material, reflect a bright horizontal strip across the same crest. Small ripples should break the strip into shorter glints that ride together as the swell rolls.

Try keeping the fine layer fixed in space while the larger wave passes. That may suit wind-driven ripples. For embossed lettering on a rubber raft, the same sliding motion would be an obvious error. The mapping controls where detail lives, and the normal blend controls how that detail faces the light.
