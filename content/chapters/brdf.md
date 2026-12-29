## Follow one direction in and one out

Fix a lamp above a table and walk around a polished tile. The bright reflection appears only from a narrow range of positions. Replace the tile with matte paper and reflected light reaches a much wider set of viewers. A BRDF describes that directional distribution at one surface point.

The renderer evaluates the function for incoming light and the direction towards the eye, accounting for the angle at which illumination falls on the surface. Repeating that contribution across a whole environment produces a reflection. A narrow peak can be very bright while still returning little total energy.

## Read a lobe as a graph

Place an imaginary viewer on the right side of the diagram. Draw a line from the surface point towards that viewer. The distance from the point to the lobe boundary along that line represents the strength of the response in that direction. A longer line means a brighter return for the same incoming illumination.

Move View from normal past +45 degrees in the diagram. The cyan eye crosses the glossy peak while the gold light stays still. The live plot above shows a range of viewing directions together and lets you move the incident light. Its peak follows the mirror direction, and the graph compresses strong values to fit. The lobe is a graph of possible responses. It has no physical size in the room. A real material constrains how the peak moves as the incident direction or surface orientation changes.

## Why matte spheres still have shading

An ideal diffuse reflector has the same BRDF value for every viewing direction. Walk around a tiny patch while keeping it equally illuminated and its apparent brightness stays constant. Turn the patch away from the lamp instead and the same bundle of incoming rays spreads across a larger area. Each square centimeter now receives less light.

A matte sphere contains a range of those orientations, so it develops a gradient even with a constant diffuse BRDF. A polished sphere adds a strong dependence on viewing direction. To judge the total light it sends back, you have to account for all those outgoing directions and the projected surface area seen from each.
