## There's a flat picture in the dust

A game can draw a puff as a soft image on a rectangle facing the camera. The outer edge fades beautifully. But where the rectangle crosses a solid step, one pixel is in front and the next is behind. The usual visibility test cuts the picture cleanly in two.

Increase Fade width in the drawing. Watch the part just above the floor, then the top of the puff. Could you get the same result by making the entire image more transparent?

## Measure the gap at each pixel

Imagine the dust is ten centimetres in front of the stone along the camera's depth axis. Give it a fade distance of twenty centimetres. A simple linear fade keeps half its original opacity there. Farther than twenty centimetres it keeps everything. Right at the stone it contributes nothing.

Choose Hard meeting and Soft meeting. Both put the centre of the dust at the ledge. The right view uses the gap to a simulated sloping surface. The bottom fades while the top has more room. Now raise Sprite height until the two sides look alike. A particle well clear of the stair doesn't need help hiding an intersection.

## When the fade eats the cloud

Try lowering the dust with a large Fade depth. A small puff close to the floor can almost disappear. I'd set the distance while looking at the smallest puff I want to keep.

If the edge looks right against stone but stays sharp at a glass shield, check the depth image. A transparent surface can add colour without recording its distance. The dust may be measuring all the way to the wall behind it.
