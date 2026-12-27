## Build a larger picture over time

A frame rendered at a smaller internal resolution has fewer samples than the target display. By slightly shifting the sampling pattern each frame and mapping previous observations onto the output grid, a temporal upscaler can recover detail that a single low-resolution frame missed.

Stop in front of a distant wire fence and let the view settle. Then turn sharply to reveal another fence. The first has a useful history while the second must rely much more heavily on current information. Fine moving effects and newly visible regions expose the reconstruction’s toughest decisions.

## Four output pixels for each input pixel

Consider a game producing a 3840 by 2160 picture from a 1920 by 1080 scene. Halving each input dimension leaves one quarter as many input pixels. If a wire passes between two samples this frame, simply repeating each color in a two-by-two square gives the wire no new chance to appear.

Look at the two grids in the diagram. A slight change in sampling position on the next frame may catch the wire. Unreal Engine’s Temporal Super Resolution can use information from earlier frames aligned to the current view to inform a finer output. The drawing represents the sampling problem. It cannot predict how a particular reconstruction will treat a fence.

## Paying for the first glimpse

Round a corner slowly, then repeat with a sudden turn. A narrow strip of freshly exposed brick has little reliable history on either pass. A fast turn can expose much more of the frame at once. Observe how the brick pattern settles relative to the stationary wall beside it.

Now add sparks in front of the bricks. Their brightness can change independently of the wall’s motion. Rejecting old information too slowly can leave a trail. Rejecting it everywhere can make the fine wall texture unstable. The two layers ask for different amounts of history in the same region.
