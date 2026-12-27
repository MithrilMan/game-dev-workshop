## Turning height into a lighting direction

Imagine a grayscale image of raised lettering. A bump shader compares heights across nearby texels to estimate the local slope. The uphill and downhill sides tilt the shading direction in opposite ways, creating a light rim and a dark rim as a lamp moves past.

A flat white plateau and a flat black floor can have identical slopes in their interiors. Most of the visible change occurs along their boundary. Increasing height exaggerates that slope. It cannot reveal the side of a letter beyond the original mesh outline.
