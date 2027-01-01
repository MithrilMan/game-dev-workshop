## What would you change in the workshop?

Hold a white card up beside a polished brass handle. A bright yellow shape appears on the handle. Take the card away and the shape goes with it. If you'd painted that bright patch into a texture, it would have followed the handle into the corridor.

Physically based rendering starts by giving the surface properties you can keep when the lighting changes. The renderer works out how much light reaches it, which way the surface sends that light and what the camera sees. There's a budget. A surface that doesn't emit light can't send back more energy than it receives.

## Where does the colour come from?

Imagine painting half the guard orange. Some light bounces straight off the paint's surface. Some enters the paint, scatters around inside and comes back out coloured by the pigment. We call those two contributions specular and diffuse. In a common game material the base colour of the paint describes that second contribution.

Bare metal gets its colour from the reflection itself. In the diagram both rows have the same orange base colour. Cover the Result column and try to work out which row will keep its orange if you remove all the diffuse light. Move the key light to see where the colour goes.

## Put the guard in the dark

Choose Dark room. In this view we've switched off the direct lights. With nothing coming from the room either, the metal goes black. The cyan gem makes its own light, so you can still see it.

Choose Studio panels. What did we change to bring the guard back? Check Metalness, Roughness and Environment. The sphere gives you a curved surface to catch the same panels even when a flat part of the guard misses them.

## Back in the corridor

Our studio is a prepared reflection of a room. It can't tell us what's really around the sword in your level. If there's a bright doorway behind the player and no trace of it in the brass, check what the renderer is using for reflections. Painting a permanent yellow streak on the guard would fix one view at the expense of every other one.
