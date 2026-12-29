## Read a number as a place

Stand at the edge of a circular island with a radius of ten meters. With the convention that inside is negative, the shoreline reads zero, the center reads minus ten and a point three meters out to sea reads plus three. Many individual positions share each reading. Draw a line through them and you have a contour parallel to the shore.

## Moving the boundary

Color everything below zero as land. Change the cutoff to plus two and a two-meter strip of sea becomes land. Choose only values between minus one and plus one and you get a band straddling the coast. One field now describes a filled shape, an expanded shape and a shoreline effect.

## Where distance earns its name

In empty space the distance to the nearest surface gives a conservative step for tracing a ray when the field is exact. A sampled grid, a warped shape or a combination of fields may lose that guarantee. An exaggerated estimate can skip a thin wall. A sign alone is enough for some masks, but a tracing algorithm needs to know how much it can trust the magnitude.

## Cut a tunnel through the sphere

In the temple, imagine standing inside both the turquoise sphere and the cylinder used as a drill. The sphere alone gives a negative reading there. To remove the tunnel, reverse the sign of the cylinder reading and keep the larger of the two numbers. Your point now reads positive, so it belongs to empty space. A point inside the sphere but outside the drill still has two negative readings and stays solid.

This rule locates the new boundary even where its value only gives a lower bound on the true distance. A ray can take that shorter step safely. Near the gold rim it may need many small steps. Reduce Step budget and switch to Isolate. An orange ray ran out of steps before it could settle the question of a hit.

## Move the shore past a stationary probe

Open the separate Effect lab and place the probe just outside the white circle. Leave it there and increase Radius by ten units. The signed reading should fall by ten. If it started at plus four, it now reads minus six. The yellow segment shrinks to zero at the crossing and then grows again on the other side.

Adjust Band without moving the probe. The highlighted strip changes width, but the reading stays the same. Radius changed the shape whose distance you asked for. Band changed which answers you chose to highlight.

## When several answers point to the shore

At the center of the island every point on the circular coast is equally near. The distance is perfectly well defined even though a unique direction towards the nearest shore no longer exists. A diagram can draw one valid segment there. A character using that direction to decide which way to swim may need an additional preference.

The lab evaluates the circle directly. A stored field on a grid has a different limitation. A channel narrower than the spacing between samples can pass through the grid without any sample falling inside it. Interpolating the surrounding positive values then misses the channel entirely. Choose the grid spacing with the narrowest important opening in mind.
