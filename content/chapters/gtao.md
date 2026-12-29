## Why the direction of the opening matters

Two corners can leave the same amount of sky visible. One opening sits directly above the floor and the other hugs the horizon. Diffuse illumination weights directions nearer the surface normal more strongly. A visibility estimate that simply counts open directions can miss this distinction.

GTAO estimates horizon angles in slices through the depth image and integrates a cosine-weighted contribution across those slices. The underlying reference quantity is well defined, but the depth image is still an incomplete account of the room. Test thin objects and screen boundaries before judging the result.

## Cut a hemisphere like an orange

Take a thin vertical slice through the imaginary dome above a paving stone. The blockers on either side leave part of the arc open. In the first panel follow the gold line from the white floor point to the top of the wall. It divides the open directions from those the wall hides. In the second panel look for the long cyan spoke pointing straight up. Compare its length with the short spokes almost parallel to the floor. Their lengths illustrate how strongly each direction contributes.

A patch of sky seen straight above the stone illuminates more of its projected area than an equally bright patch near the horizon. The calculation integrates the open part of the slice with this angular weighting. Repeating the operation in rotated slices estimates the full diffuse response. A stone tilted towards an opening can therefore receive more light without changing the size of the opening.

## What does ground truth refer to?

The reference problem asks how much diffuse illumination remains when directions are blocked under a uniform environment. Given sufficiently complete geometry, an artist can estimate the answer with a large number of rays. That reference makes it possible to measure how close a faster solution comes on a particular scene.

Try a railing above a tiled floor. From one camera angle the gaps expose floor. From another, the rails hide it. A screen-space approximation has to infer what lies behind the near surfaces. Agreement with a visibility integral cannot supply the missing layers of that depth image.
