## What the polished shield sees behind you

A ray leaving the visible shield follows the mirror direction into a structure representing nearby geometry. It can hit the tower behind the player even though the main image contains no tower pixels. The renderer must then work out what color and lighting belong at the hit.

Rougher metal spreads reflected energy across a range of directions. With only a few rays per pixel the result can become grainy. Follow the reflection while turning. A missing tower suggests checking the tracing scene, while a noisy tower suggests looking at sampling and denoising.

## Trace one pixel of a polished floor

Choose a bright floor pixel beneath a shop sign. The camera tells the renderer how the floor is being viewed. The local normal determines the mirror direction at that point. A ray cast along that direction might hit the sign, but it might also hit a shopping cart parked between the sign and the floor.

Finding the hit is only the first step. The renderer needs a color for the cart as seen along that path. It may evaluate the material and lights at the hit or reuse stored lighting. These choices explain why a reflected object can have the correct outline yet lack detail in its shading.

## Follow the spread of hits

Raise Roughness in the illustration. The sample endpoints separate across the scene. Imagine the sign glowing white and the shop wall nearly black. A small sample set might hit the sign several times in one pixel and miss it entirely in the next. A noisy transition appears where a soft glow belongs.

For a closer diagnosis, keep the geometry still and switch off the sign. Noise concentrated near that bright source should diminish. A missing cart that stays missing deserves a different investigation into which geometry participates in the trace.
