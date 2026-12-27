## Turning height into a lighting direction

Imagine a grayscale image of raised lettering. A bump shader compares heights across nearby texels to estimate the local slope. The uphill and downhill sides tilt the shading direction in opposite ways, creating a light rim and a dark rim as a lamp moves past.

A flat white plateau and a flat black floor can have identical slopes in their interiors. Most of the visible change occurs along their boundary. Increasing height exaggerates that slope. It cannot reveal the side of a letter beyond the original mesh outline.

## Read three samples of a ridge

Take a low point, a high point and another low point in a row. Moving across them, the height rises on the first interval and falls on the second. The surface directions lean away from the top in opposite directions, just as the arrows in the drawing suggest. Shine light from the left and one side catches it while the other turns away.

Now add the same small amount to all three heights without clipping them. The differences are unchanged. A shader using those differences alone gives the same lighting even though every value in the image is brighter. Increasing the contrast around a midpoint has a different effect because it changes the slopes.

## Scale the label as well as the bottle

Imagine a raised logo one millimeter high and a centimeter wide. Stretch it to twice the width while keeping the height fixed. Its sides become gentler. A material that uses a fixed strength in texture coordinates can miss this relationship when the same image is reused at a different scale.

For an embossed stamp, retaining the height image makes it easy to soften the slopes or reverse them into a recessed mark. A baked normal map supplies surface directions directly. Recovering a unique height profile from those directions is a separate problem, especially when an artist has edited the lighting by hand.
