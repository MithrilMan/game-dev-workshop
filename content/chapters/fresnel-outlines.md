## Why the rim appears inside the object

Imagine looking straight down at the center of a polished ball. The surface faces you there. Near the contour your view skims across it. A shader can raise that grazing response to a power and use it to blend in an accent color.

Increasing the power usually squeezes the band towards the rim. Try the same rule on a flat cube and a rounded rock. A whole cube face can light up at once because it has one orientation. The technique needs visible surface pixels and cannot draw a stroke beyond the silhouette by itself.

## One point on the shield

Suppose the cosine between the normal and the direction to the viewer is one half. Subtracting it from one gives a rim weight of one half. Squaring that weight gives one quarter. Raising it to the fourth power gives one sixteenth. A patch at a perfectly grazing angle keeps a weight of one through every change.

Increase Rim tightness in the illustration and watch the region between the center and the contour. That is where the difference is easiest to see. The diagram shows the visual consequence of narrowing the response. The slider position itself has no universal conversion to a physical viewing angle.

## A bright seam in an unexpected place

Imagine an embossed crest in the middle of the shield. The flanks of the raised letters can face sideways even at the center of the image. They may pick up the same glow as the outer rim. Fine normal-map detail can introduce many more such patches if the mask uses the perturbed shading normal.

A smooth underlying normal gives a quieter effect. If the design calls for an uninterrupted line exactly two pixels outside the shield, an image mask of the shield is a better starting point. The artistic angle trick borrows an idea from Fresnel reflection, but a power slider alone describes neither a particular material nor a fixed stroke width.
