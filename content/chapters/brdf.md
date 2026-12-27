## Follow one direction in and one out

Fix a lamp above a table and walk around a polished tile. The bright reflection appears only from a narrow range of positions. Replace the tile with matte paper and reflected light reaches a much wider set of viewers. A BRDF describes that directional distribution at one surface point.

The renderer evaluates the function for incoming light and the direction towards the eye, accounting for the angle at which illumination falls on the surface. Repeating that contribution across a whole environment produces a reflection. A narrow peak can be very bright while still returning little total energy.
