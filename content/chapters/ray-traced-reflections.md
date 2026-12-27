## What the polished shield sees behind you

A ray leaving the visible shield follows the mirror direction into a structure representing nearby geometry. It can hit the tower behind the player even though the main image contains no tower pixels. The renderer must then work out what color and lighting belong at the hit.

Rougher metal spreads reflected energy across a range of directions. With only a few rays per pixel the result can become grainy. Follow the reflection while turning. A missing tower suggests checking the tracing scene, while a noisy tower suggests looking at sampling and denoising.
