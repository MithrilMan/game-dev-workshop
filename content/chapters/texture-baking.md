## Projecting a latch onto a simpler door

Imagine expanding a thin envelope around a simplified door until it surrounds the engraved original. During a bake, rays associate locations on the simpler surface with details on the sculpt. The result can store surface directions, occlusion or other measurements in the door’s UV layout.

A nearby handle can intercept a ray intended for the panel and leave a mysterious mark. Inspect the projection cage and try baking the handle separately. Padding around UV islands matters too. At smaller texture sizes, neighboring colors can bleed into a seam that looked clean up close.

## Follow a single square of the output

Choose a pixel in the target texture. Its location falls inside a triangle laid out in UV space. The baker can find the corresponding place on the simple model, then search along a projection direction for the detailed surface. At the hit, a normal bake asks which way that surface faces.

Trace the rays above the ridge in the diagram. The recorded directions lean differently on either side of the crest, although the destination remains flat. Later the renderer decodes those colors and applies the current lighting. The image contains information that can respond to a new lamp without another bake.

## What changes when the latch opens?

A fixed curl of engraving on the latch can travel with it. An occlusion mark baked onto the wood beneath a closed latch has a problem. The dark patch stays behind after the player lifts the handle. Which parts should influence one another during baking depends on which relationships remain fixed during play.

Try a neutral material on both objects and display each baked result separately. A sharply misplaced piece of the neighboring object suggests a projection problem. Correct detail that turns dark in the wrong direction under a moving lamp suggests a mismatch in how the normal data is interpreted. These failures call for different changes.
