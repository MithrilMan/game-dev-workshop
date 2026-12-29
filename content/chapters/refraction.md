## The broken oar at the waterline

An oar looks displaced where it enters water because light changes direction crossing between water and air. The angle of the incoming path and the refractive indices of the two media determine the bend. The apparent position also depends on how far the light travels after crossing the boundary.

In a screen-based approximation the shader samples a shifted position in an image of the background. Move the oar near the edge of the frame. The correct sample may be outside the available picture, producing stretched borders or an abrupt fade.

## Use the vertical line as a reference

Look at the point where the ray meets the water in the illustration. Increase Lower medium index and follow the turquoise floor mark as it pulls away from the dotted path. The incoming angle stays at 45°. Entering a higher index turns the transmitted ray closer to the vertical normal.

Snell’s law says that the refractive index multiplied by the sine of the angle is equal on the two sides. With air treated as 1.00 and glass as 1.50, the sine drops from about 0.71 to 0.47. That gives an angle of about 28°. In the live example, set Incident angle to 45° and Lower index × 100 to 150 to check that prediction.

Aim straight along the normal instead. The path can cross into a different medium without changing direction. The interface can still reflect some light. A visible reflection does not require the submerged image to shift sideways at that point.

## A step near the surface and a coin below it

Imagine two identical marks directly below the same sloped ray, one on a shallow step and one much farther down. A change in the ray’s direction produces a larger sideways difference by the time it reaches the deeper plane. A screen distortion using one fixed offset for both can make the pool appear oddly flat.

A pane with parallel faces offers another useful comparison. The ray bends on entering and bends back on leaving into the original medium. It can emerge parallel to its original direction yet be displaced sideways. A curved bottle changes the normal at the second crossing and can redirect the outgoing ray as well.
