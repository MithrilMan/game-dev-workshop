## Two edges on the same leaf

Imagine a fern painted on a transparent rectangle. Zoom in until a single tip fills the screen. The rectangle extends well past the end of the green paint. At the tip, all four samples in a 4× MSAA pixel can land inside the rectangle, even when most of that pixel should show sky. The rasterizer sees the edges of triangles. The texture describes the much finer outline inside them.

The texture stores an alpha value of one inside the leaf and zero in empty space. Filtering near the boundary mixes neighboring values. With a cutoff of 0.5, a filtered alpha of 0.49 removes the whole fragment. Move the camera a fraction of a pixel and the new value might be 0.51. Suddenly the entire pixel turns green. Repeat this across a hedge and you see a crawling fringe.

## Freeze the fern

Press Play, watch the enlarged tips and pause halfway through the movement. Both views use the same texture and slide it by at most one pixel. Look for an intermediate shade on the right where the left jumps straight from sky to leaf. Step through the shift with the arrow keys to catch the transition.

In the sample model, half alpha selects two of four samples. On the interior of the card all four are eligible, so the two selected samples can receive leaf color. The other two retain the sky. Averaging the four colors gives a half-covered edge, even with color blending disabled. Each surviving sample can also write depth.

## Why two masks matter

Now try the diagram with the triangle covering only three locations. One of the locations chosen by alpha lies outside the triangle. Predict the result before moving the slider. Only the positions shared by both masks survive. Multiplying the two coverage percentages loses the information about which positions overlap.

Switch from 2× to 8× in the study. Two samples give just three possible counts, including zero. Eight give nine. More levels can make a moving edge steadier, at the cost of more sample storage and bandwidth. The diagram uses a fixed order to make counting easy. Real hardware can choose a different mask at each pixel.

## Where the trick breaks down

A2C works well when the material is solid and alpha represents how much of a pixel it occupies. Try picturing two half-covered leaves at different depths. If both select the same samples, the front leaf can hide the back leaf completely while half the sky remains visible. Tinted glass needs a different treatment because light from both layers should contribute along the same line of sight.

Check the actual render target before enabling A2C. A single-sample pass followed by a full-screen smoothing filter has no extra samples for the mask to select. Also check the distant mip levels of the leaf texture. If filtering has already reduced a thin stem to zero alpha, extra samples cannot bring it back.
