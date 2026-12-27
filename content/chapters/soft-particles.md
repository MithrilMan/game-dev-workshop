## Where a smoke card meets a stair

A smoke puff is often a flat, translucent rectangle carrying a soft image. Its outside edges may look perfect until a stair cuts through its middle. The ordinary depth test draws a ruler-straight intersection across the cloud, revealing the hidden rectangle.

Compare the depth of the particle with the depth already stored for the stair. Reduce opacity as the two approach one another so the fog appears to meet the step gradually. A long fade can erase an entire small puff, especially when it travels close to a floor.

## Use the distance left before contact

Imagine a dust pixel lying ten centimeters in front of an opaque floor along the camera’s depth axis. With a linear fade covering the last twenty centimeters, the shader keeps half its original opacity. A point more than twenty centimeters away keeps all of it. One exactly at the floor contributes none.

Move Fade width in the drawing and follow a point just above the floor line. As the interval widens that point becomes fainter. The upper portion of the puff can remain dense. Changing the opacity of the whole particle would fade the top and the bottom together.

## Why the fix may work on stone but fail on glass

A typical effect reads the nearest opaque surface from a depth texture. A stone stair appears there. A transparent pane of glass might only have been blended into the color image, so the recorded surface could be the wall several meters behind it. The dust then has no evidence of the pane at the intended intersection.

Try the same puff against a floor, a vertical wall and a transparent shield. If only the shield produces a hard edge, inspect what its rendering pass contributes to depth before increasing the fade width for every material.
