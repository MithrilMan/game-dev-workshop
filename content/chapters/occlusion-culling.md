## Looking the right way is only the first test

Turn your back on the market. A renderer can leave out stalls that fall outside the region the camera sees. That’s called frustum culling. Turn around again. The stalls are now inside that region, but a wall might still hide the whole market.

The wall is an occluder. If the game can establish that it blocks every part of a stall, it can skip work on that stall. Testing a simple box around the stall can be much cheaper than drawing every apple on the counter.

## Would you keep the outside boxes?

In the drawing, look down on the scene from above. Start with a narrow gold wall. Imagine stretching a string from the eye on the left past each end of that wall. The two strings outline the area hidden behind it.

Increase Wall width. The middle box disappears from the draw list first. By the end three boxes are hidden. Look at the two outside boxes. Most of each may be behind the wall, but a corner still sticks out. Keeping them costs a little extra work. Dropping them could leave a hole in the picture.

## Try the opposite experiment

In the live model the control widens the opening, so raising it lets you see more. Choose Narrow gap and find the beacon immediately beside the central one. Follow its two lines back towards the eye. Slowly open the gap. Does the whole beacon have to clear the wall before it turns cyan?

Leave Observer position at 50% and step Wall opening from 8% to 9%. The count jumps from one to three. Only the inner edge of each new beacon has a clear path through the opening. That sliver is enough to keep it.

This example checks the two ends of a short horizontal span at each beacon. Move Observer position and see which ends line up with the opening. It’s a top view with a single straight wall. A real scene might have several openings at different heights.

## A window in the wall

A loose box around the cart can keep it in the draw list longer than necessary. What happens if you put an equally loose solid box around the wall? You could fill in a window and accidentally hide the cart through it.

Try running past the gate as someone opens it. Watch the first sliver of wheel. If the cart pops in late, check whether the visibility information still describes a closed gate. When the answer is uncertain, keeping the cart for another frame is often the safer choice.
