## Spend fewer pixels during the explosion

A renderer aiming for a steady frame interval can monitor recent GPU time and lower the internal resolution when a dense effect fills the view. Rendering at eighty percent on each axis produces about sixty-four percent as many pixels, before any fixed costs or reconstruction work.

After the explosion the controller can raise resolution again. Rapid changes may produce distracting pulses of sharpness, so systems often smooth the response. A scene dominated by CPU simulation or geometry work may gain little because the expensive part barely depends on pixel count.

## A frame that takes twenty milliseconds

A target of sixty frames per second leaves roughly 16.7 milliseconds per frame. Suppose a scene takes twenty milliseconds of GPU time. Twelve milliseconds go to work that scales directly with the internal pixel count and the remaining eight stay constant in this simplified budget.

At eighty percent on each axis, the twelve-millisecond portion falls to about 7.7 milliseconds. Add back the fixed eight and the total is about 15.7. Now suppose only four of the original twenty milliseconds scaled with pixel count. The same choice would leave roughly 18.6 milliseconds, still above the target. An expensive scene needs a breakdown of the cost before a scale change becomes predictable.

## A controller sees the past

In the diagram, move Render scale and follow the size of the internal cells against the unchanged display rectangle. The readout gives the actual grid dimensions, from 10 × 5 samples to 44 × 22. At 22 × 11 you have half the resolution on each axis and a quarter as many samples. Repeat the test in the live temple using Linear scale at 0.5. The source dimensions now depend on your viewport, so an odd number of pixels may introduce rounding. A game usually has to infer what the next frame will cost from timing data gathered on earlier frames.

A brief explosion may be over by the time the controller reacts. Holding the reduction for too long leaves the quiet scene blurry. Restoring detail too eagerly can cause a second drop during the next burst. Compare one isolated explosion with a continuous barrage when choosing how quickly to respond.
