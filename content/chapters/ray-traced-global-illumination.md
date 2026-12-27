## Follow a bounce around the corner

From a visible patch of wall, trace directions into the surrounding scene. A ray might hit a sunlit orange floor outside the camera view. Evaluating light returning from that hit adds a warm contribution to the wall. Many such paths estimate the indirect lighting.

Try the scene with a tiny bright doorway. Most directions miss it and a few contribute strongly, so neighboring samples can disagree sharply. Denoising and reusing samples across frames help stabilize the estimate. Sudden changes then test how quickly old lighting is discarded.

## Count useful hits as well as rays

Increase Samples in the diagram. Follow the directions from a single patch of floor and imagine painting most of the wall charcoal except for a small sunlit square. Two neighboring patches on the floor can face almost the same view. One sample set may find the square several times while the other misses it completely.

Each sampled direction provides an estimate of incoming light. The renderer combines those estimates with the receiving material’s response and accounts for how directions were selected. Concentrating more work on likely bright directions can help a difficult scene, provided the weighting still represents the intended distribution.

## A path has more than one end

A ray can identify a point on the wall, yet that point’s brightness is itself a lighting question. One method evaluates lamps and shadows where the ray lands. Another looks up a cached result there. Longer paths can continue to further surfaces. These choices affect both cost and how quickly a change reaches the floor.

Try moving a colored screen in front of the bright square. Watch for a noisy transition, a delayed one or a contribution that remains after the square is covered. Those symptoms suggest different places to inspect in the sampling, history and scene data.
