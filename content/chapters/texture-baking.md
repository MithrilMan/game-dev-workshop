## What would you like to save?

You could take a photograph of the carving and paste it onto a flat door. But walk past with a torch and the bright side of every curl in the photograph would stay bright, even when the light came from the other side.

Instead, record which way the stone faces at each spot. Imagine a tiny arrow sticking straight out of the surface. That's the surface normal. The three colour channels of an image can store the three components of that arrow.

## From the carving to a flat image

A baker can start at a spot on a simple door, follow a ray to the detailed carving and record the direction it finds there. The simple model's texture coordinates tell it where to put that answer in the image. In the drawing, increase the number of samples and see whether the rays catch both slopes of each ridge.

Try Tiny bake and Detailed bake on the flower. Compare the tips of the petals in the coloured map with the gold tile. Now swing Light direction from side to side. Which picture changes?

The exercise works out the slopes from neighbouring heights instead of casting rays at a sculpt. The gold surface stays flat. The lighting calculation reads the stored directions afresh every time you move the lamp.

## Which curls deserve real stone?

Look across the door almost edge on. If the lion's muzzle should stick out far enough to hide part of the mane, a change in brightness won't do it. I'd keep the muzzle and the main outline on the model, then bake the small grooves that make torchlight ripple across the curls.
