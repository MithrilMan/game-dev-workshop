## Four pixels of clear sky

Imagine four neighbouring pixels arranged in a square. They're all inside the same triangle and the shader would give each one almost exactly the same blue. What if you worked out that colour once and used the answer four times?

In the drawing, each large grey square stands for one such calculation. Each little cyan square gets its own. Widen the central strip and watch the count below it. There are still 200 places to show a colour. What's changing is how many times you work one out.

## Make the driver check the verge

Try Band over car and find the rear plate. The cyan lines mark the region that keeps fine detail. Move the band to the verge and watch the lettering break into blocks. Set Peripheral rate to one and look at the plate again.

This example takes a picture and shares one colour sample across each block outside the band. It lets you see what detail might be at risk. Those block sizes are choices for the illustration, and you can't use it to measure a hardware speedup.

## Does the silhouette have to go too?

On hardware with VRS the renderer can still test which pixels a triangle covers more finely than it shades them. A painted stripe within a triangle can suffer even when the geometric edge stays clean. Where several triangles meet, one block may also need more than one calculation.

For a racing game I'd check the mirrors before settling on a central band. They sit near the edges of the screen and the driver needs to spot a small car in them. Then I'd measure how much time the affected shading work actually takes.
