## A ray needs a question and a stopping rule

A shadow query may only need to know whether anything lies between a point and a lamp. A mirror query usually needs the nearest hit, its material and the lighting there. Both start with an origin and direction, yet the work after an intersection differs considerably.

Spatial acceleration structures let the renderer skip groups of surfaces that a ray cannot reach. Moving geometry can require updates to those structures. A game can trace selected reflections while using ordinary rasterization for the main image, so identifying ray tracing alone says little about the rest of the pipeline.
