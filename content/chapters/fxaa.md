## Smooth an edge using only the final image

An FXAA pass can find a steep brightness change, estimate the direction of the edge and blend nearby samples to soften a visible stair step. It can act on a completed frame, including edges that came from a shader, without needing access to the original triangles.

Compare a thin diagonal cable with the small printed letters on a sign. Both contain local contrast that looks like an edge to the filter. The cable may improve while the letters soften. Details already missed entirely by the original sampling remain difficult to restore.

## What clues are left in the picture?

Follow the light and dark squares on either side of the diagonal in the illustration. Along a straight stretch of uniform color, neighboring brightness values agree. Near the step, the brightness changes abruptly in one direction. Checking surrounding values gives the filter clues about which way the edge runs and how far a replacement sample should shift towards the neighboring color.

Now watch the short colored stroke above that diagonal. It loses some definition too. The filter has no object label telling it that this stroke is a deliberate accent on a sign while the staircase below came from sampling a much smoother shape. The drawing illustrates the trade with enlarged pixels.

## Play the cable shot at half speed

Keep the sign still and pan the camera slowly. A cable that covers very few pixels can appear as a solid line in one frame and several disconnected dots in the next. Smoothing each of those pictures independently can soften the dots while leaving a visible flicker between frames.

A useful comparison is to pause on a strong diagonal, then replay the same shot without stopping. The first view reveals the shape of the softened edge. The second shows whether rapid changes in the underlying samples remain distracting. A single-frame treatment has no saved view of yesterday’s cable to consult.
