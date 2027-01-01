## Paint the lighting scale

Imagine a card that runs from black to white. Find the grey that matches one spot on a shaded sphere. Directly below it, on a second card, put the colour you'd like that spot to have. Do that all the way along and you've made a colour ramp.

In the drawing, pick a middle grey and follow it into the coloured example. Move the white marker past that value. Which faces change together? The brightest ones stay gold because we're editing only the first boundary.

## Where does the red go?

Look at the strips below the two spheres. In this example a surface facing straight at the light reads the right end. A surface facing away reads the left. A patch facing sideways sits halfway along. The shader works that out by comparing the surface's outward direction, called its normal, with the direction to the light.

Choose Thin red strip. Where on the sphere does that middle sliver of red show up? Try Wide red strip. The light stays at 40 degrees and the smooth sphere stays exactly the same. A larger range of angles now gets red on the painted sphere.

## Turn the character

Move Light angle and watch the band travel. You can now turn your character without painting another frame of sunset. For a crisp graphic style, keep the abrupt changes used here. If you want a softer edge, blend neighbouring colours across a short stretch of the strip.

Before painting a whole palette for another game, try three loud colours. Some shaders give every surface facing away from the light a value of zero. You might spend an afternoon choosing five beautiful shadow blues and see only the first one.
