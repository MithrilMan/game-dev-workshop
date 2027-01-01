## Start with a striped board

Imagine a sheet of lined paper. To decide how dark a point should be, measure how far down the page it lies. Every few millimetres draw a dark line, with paler wood in between. A shader can repeat that calculation wherever it needs a colour.

Set Knot strength to zero in the drawing. Pick a line that passes close to the middle. Raise the control and follow that same line in from the edge. Notice how the lines on either side go along for the ride.

## Bend the measuring tape

Suppose we change the distance we give the stripe calculation. Near the knot we ask for the colour a few rows farther up the sheet. A little farther away we shift by just one row. Out at the ends we use the original distance. Neighbouring points now look up their colours along a curve.

Choose Parallel grain and then Bent grain. Both use eleven growth bands. Try changing Growth bands while keeping the knot strong. Can you pack the lines closer together without moving the knot? The shader calculates the spacing and the bend separately. It adds small ripples too, so even the straight board has some irregularity.

## Build a floor from it

Ten copies of your board will give you ten knots in a suspiciously tidy row. Give each board its own starting offset for the knot and keep that choice fixed as the camera moves. Keep the colour range and spacing similar so the boards still belong together.

You can run these calculations while drawing the floor, or save a few favourite boards as images beforehand. Either way, keep the recipe. A request for finer grain across the whole floor just got a lot easier.
