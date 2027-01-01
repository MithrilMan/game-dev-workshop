## Give a position like a clock

If a teammate asks where the crack in the portal is, you might say “at two o'clock, halfway out”. You've just given them polar coordinates. The clock tells them which direction to look. The distance from the centre is the radius.

Move Column through the drawing. The squares stacked above one another share a clock direction, so they line up along one spoke. Where do you think all the squares in a horizontal row end up? They share a radius, which puts them on one ring.

## Looking up the artwork

For every pixel of the portal the shader measures how far it lies from the centre and which way it's pointing. It uses the direction to pick a spot along the strip and the distance to pick a row. That also explains why the last column in the drawing ends up right next to the first. If your pattern ends halfway through a mark, you'll see the join.

## Make the portal swirl

Start with Radial bands. Compare the straight pattern on the left with the nine spokes on the right. Imagine turning the whole picture a quarter turn. Would that bend the spokes?

Try Spiral bands. Twist adds a little more turn at each successive radius. The outer part of a spoke gets farther ahead of the inner part, so the spoke curves. Follow one ring all the way around. You still cross nine repetitions. Move Twist through zero to wind them the other way.

## Leave room for the marks

Near the centre the same nine repetitions have very little room. At the exact centre there's no direction to measure. This shader hides that spot with a dark core. For lettering or symbols I'd use a narrow strip near the outer rim, where there's enough space to read them.
