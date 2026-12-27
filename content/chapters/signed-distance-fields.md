## Read a number as a place

Stand at the edge of a circular island with a radius of ten meters. With the convention that inside is negative, the shoreline reads zero, the center reads minus ten and a point three meters out to sea reads plus three. Many individual positions share each reading. Draw a line through them and you have a contour parallel to the shore.

## Moving the boundary

Color everything below zero as land. Change the cutoff to plus two and a two-meter strip of sea becomes land. Choose only values between minus one and plus one and you get a band straddling the coast. One field now describes a filled shape, an expanded shape and a shoreline effect.

## Where distance earns its name

In empty space the distance to the nearest surface gives a conservative step for tracing a ray when the field is exact. A sampled grid, a warped shape or a combination of fields may lose that guarantee. An exaggerated estimate can skip a thin wall. A sign alone is enough for some masks, but a tracing algorithm needs to know how much it can trust the magnitude.
