## Paint the hole black

Suppose you paint a black dot in the middle of a green leaf. Hold it against the sky and you see a black dot. Hold it against a brick wall and you still see a black dot. A hole should show you blue one moment and brick the next.

Put the dot in a separate picture instead. Let white mean keep the leaf and black mean leave a hole. This picture is a mask. Its values are often stored in a texture channel called alpha. At each place the renderer is about to draw, it can read that number before deciding whether to put any leaf there at all.

## Why is the whole rectangle green?

Set Alpha cutoff to zero in the drawing. Look at a black corner of the mask and find the same spot on the green card. Why hasn’t it disappeared?

The rule here is to discard a value if it’s below the cutoff. Zero is equal to zero. Move the control up just one step and the grid appears through the corners. The grey cells survive a little longer. Keep going and watch the narrow stalk. Can you find the point at which it disappears?

## Give the mask a soft edge

Choose Leaf cutout in the live example. Raise Edge softness and inspect the greys around the shape on the left. Now look at the checkerboard on the right. Can you see it faintly through a translucent band of green?

The input can change gradually while each decision stays abrupt. A surviving part of the leaf can cover whatever lies behind it and write its distance into the depth buffer. In a discarded part, another leaf farther back can show through.

## Where did the branches go?

Imagine a smaller copy of the mask made by averaging four neighbouring values. One is white stem, worth one. Three are empty, worth zero. Their average is a quarter. A cutoff of one half throws the whole patch away.

Repeat that across a tree and the canopy can thin out as you back away. Compare how much sky shows through at several distances. If it changes dramatically, try making the smaller texture levels preserve the fraction of samples that pass the test.
