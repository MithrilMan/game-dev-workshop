## A glowing sign in a dark alley

Turn off the alley lights. A painted red sign becomes dark along with the wall, while an emissive sign can still produce bright red pixels. Three separate observations matter here. Can you see the lettering, is there a halo around it, and does it cast red light onto the bricks?

The material supplies the bright lettering. A bloom pass can spread its image into neighboring pixels. Illuminating the wall requires a lighting solution that accounts for the emitter or a separately placed light. Test each contribution in isolation before raising the sign’s intensity.

## Find the source of the brightness

Adjust Emission in the diagram. Follow the edge of the sign, then look at the wall. Only the symbol brightens. There is no bloom in this drawing. A pool of light cast across an uneven wall would also respond to the orientation of each brick.

In the live temple, set Scene lights and Halo to zero. Raise Emission to find the cyan parts of the sword. Now increase Halo. Brightness spreads across neighboring pixels, even though no light travels from the gem to the guard in this experiment. Isolate shows the contribution before that spread.

## Give the cracks their own control

For the floating stone, paint a mask with bright seams and black rock. Multiply a chosen emission color by that mask and a separate intensity. The artist can now pulse the seams without changing the daylight appearance of the rock. Intermediate mask values give the cracks a softer edge.

Try the same stone at noon and in a cave. The emitted contribution can stay constant while its prominence changes dramatically with the background and camera exposure. If the cracks become a featureless white patch in the cave, inspect the display mapping and bloom separately before making the mask thinner.
