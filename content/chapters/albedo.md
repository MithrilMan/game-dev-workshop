## The shadow that follows the crate

A photograph of a crate taken in sunlight contains the brown paint, a blue cast from the sky and a dark patch beneath the handle. Put the photograph directly into a base color slot and the patch stays put even when a lantern shines up from underneath.

For a diffuse painted surface, aim for the color of the paint under neutral illumination. Preserve stains and worn patches while separating lighting cues that should change. In a metallic workflow the same texture slot can describe the colored reflection of exposed metal, so read it together with the metalness map.

## Compare two bricks before sampling their colors

Look at the part of the illustrated wall crossed by a shadow. A single brick can have two very different pixel values on opposite sides of the shadow line. If you choose a new base color for every visible shade, that brick acquires a permanent stripe. Follow the clay and mortar across the line to infer which changes belong to the wall.

Move a light across the cleaned version. A dark stain should remain visible as the brighter region passes over it, while the cast shadow should move with its blocker. This gives a practical distinction between variation to preserve and variation to remove.

## A number needs a color space

Imagine two ideal matte paint samples under the same white light. One reflects twice the fraction of light in the red channel. In a linear representation its red reflectance is twice as large. An ordinary image prepared for display usually stores a nonlinear encoding, so doubling a channel in an image editor can produce quite a different result.

A game engine typically decodes a color texture to linear values before using them in lighting. Check how the texture was authored and how the engine interprets it. If the whole material looks washed out under every light, an encoding mismatch is worth checking before repainting the carefully matched brick colors.
