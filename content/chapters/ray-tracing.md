## A ray needs a question and a stopping rule

A shadow query may only need to know whether anything lies between a point and a lamp. A mirror query usually needs the nearest hit, its material and the lighting there. Both start with an origin and direction, yet the work after an intersection differs considerably.

Spatial acceleration structures let the renderer skip groups of surfaces that a ray cannot reach. Moving geometry can require updates to those structures. A game can trace selected reflections while using ordinary rasterization for the main image, so identifying ray tracing alone says little about the rest of the pipeline.

## The wall behind a lamp

Imagine a point on a desk, a lamp two meters away and a wall another meter beyond it. Extend a ray from the desk through the lamp. The wall is on that line, but it cannot block light arriving from the lamp. The interval of interest stops at the light. Move the wall between desk and lamp and the very same kind of intersection becomes a shadow.

In the diagram, follow the ray through the first and second surfaces. For an opaque camera view the nearest hit wins. If the first surface were clear glass, the renderer could continue from that hit along a refracted direction. The second intersection on the original straight line might then cease to matter.

## Why test a box before a triangle?

Enclose each building of a street in a box. A ray that misses the whole box can skip the thousands of triangles inside it. A ray that enters the box might pass through an empty courtyard, so the renderer still has to test smaller groups and eventually actual surfaces.

This hierarchy trades preparation and storage for fewer detailed tests. If a cart moves beyond the box that used to contain it, the hierarchy has to reflect its new position before a ray can find it reliably.
