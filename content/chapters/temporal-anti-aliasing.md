## A rope narrower than a pixel

Suppose the rope crosses a quarter of one pixel. If you ask only what's at the centre, you might see nothing but water. Move the camera a fraction and suddenly the answer is all rope. That's a big change for such a tiny movement.

Try taking four looks at slightly different spots. If one lands on rope and three on water, an equal average gives you a little rope colour mixed into the water. In the drawing, add frames and follow the gold ring. Each new position gives you another clue about the same edge.

## Why bother moving the sample?

The deliberate shift between frames is called jitter. In the wing example compare One frame and Twelve frames. Follow the staircase on the diagonal. The right picture has cells with colours in between the two sides of the edge.

Turn History weight to zero and change Jittered frames again. What happened to those intermediate colours? The study can work out the average and still give it no say in the final picture. It calculates all the samples on a stationary wing so you can examine that one choice.

## Can you trust yesterday's rope?

In a moving game the renderer first needs to find where the same bit of rope appeared in the previous picture. That's temporal reprojection. Even a perfect match in position can mislead you. Imagine a lantern on the handrail going out. The bright old sample describes the right lantern at the wrong time.

When tuning a game, try the gentle pan across the bridge, then watch a light go out with the camera still. A setting that steadies the ropes may also keep the lantern glowing a few frames too long.
