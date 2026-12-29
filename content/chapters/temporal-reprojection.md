## Borrow the previous view of the same stone

A noisy shadow estimate on a paving stone may be improved by combining it with earlier estimates. First locate the stone in the previous image using motion information or its reconstructed position. This realignment lets the renderer reuse history even while the camera moves.

Now let a character uncover the stone. The old location may contain the character’s boot, which is unrelated evidence. Depth, surface orientation and color comparisons can help reject it. Accept too much history and the boot leaves a trail. Reject too much and the shadow becomes noisy again.

## Move the image back into alignment

Suppose the camera pans and a crack in the stone travels five pixels to the right. Combining the previous color at the same screen coordinate with the current one would mix different points on the paving. Instead, start at the crack’s current location and look five pixels to the left in the saved picture. The result can now describe the same patch of stone.

In the car study raise Motion correction until the two plates coincide. The example can slide a complete car layer across an intact road. A saved frame usually contains just the combined image.

In the diagram, increase Displacement and follow the white point on the violet square. Its previous location can supply useful history. Look behind the trailing edge. The gold stripes mark background completely hidden by the square in the older view. That transition is called disocclusion.

## When the stone stays still and the light changes

Hold the camera steady and sweep a torch across the paving. Its shadow moves while each point on the floor retains its screen position, depth and surface orientation. All of those geometric checks can agree with the previous frame and still return the wrong brightness.

A renderer might reduce the weight of older samples when they disagree strongly with current neighbors. This lets a new shadow appear sooner, but gives up some of the smoothing that made the dark floor stable. Reprojection supplies a candidate. The history test decides how much to trust it.
