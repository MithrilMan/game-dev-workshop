## Follow one spot on the shield

Imagine aiming a laser pointer from your eye at that spot. The beam turns at the surface and heads into the room. A mirror sends it away at the same angle at which it arrived, measured from a line perpendicular to the surface. On a curved shield that line points a slightly different way at every spot.

The renderer can follow this reflected ray through a description of the room. It might hit the torch, or it might hit a guard standing in front of it. Once it finds the first surface, it needs to work out what that surface looks like from the shield.

## Scratch up the polish

A scuffed patch has many tiny slopes. Within a single pixel some slopes can reflect the flame while others catch the sky. Increase Roughness in the drawing. Watch the sample ends spread out. How does the colour at the bottom change as fewer of them land on gold?

Try Polished orb. Find the little amber lamp reflected in the sphere. Switch to Rough orb. The lamp hasn't moved. The example tries eighteen directions around the mirror direction and uses sky colour whenever a ray misses the lamp. The patch widens and turns grainy because nearby pixels can get different numbers of lamp hits.

## A missing torch or a noisy one?

Bring Roughness back down and swing Lamp angle. The sharp reflection should travel round the orb. The example only has a mathematical lamp and sky to search. In a game, if a torch never appears in a polished shield, check whether it's included in that search. If it appears but sparkles on rough metal, try more rays or better noise filtering before changing the finish.
