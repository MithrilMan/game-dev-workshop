## Four times as many places to fill

Suppose your game shades a scene at 1920 by 1080 and displays it at 3840 by 2160. The output is twice as wide and twice as tall. That gives you four places to fill for every colour you calculated.

You could copy each colour into a square of four pixels. But if a slender bar passed between the original sample positions, all four copies might show the bright glass. Where could you get a second look?

## Move the grid a fraction

In the drawing, add a frame at a time. The edge stays put while the places you sample shift slightly. A new sample might land on stone where the previous one found glass. If you know where each came from, you can use both to describe the edge on a finer grid.

Try One phase and Ten phases on the wing. Each phase is a different placement of the sampling grid. The source still has 28 columns. Compare the continuity of the right stripe with the large steps on the left. Then increase Source width. That's a different way to help the edge, by taking more samples in every frame.

## Turn back towards the window

The wing stays perfectly still. This example combines shifted views of it so you can examine the sampling idea. Unreal Engine’s Temporal Super Resolution (TSR) also has to find which old samples still belong to the surfaces visible now.

Try approaching the window slowly and then spinning round to face it. The stonework can fill exactly the same part of the screen at the end of both moves. On the quick turn, much of it may have been behind you a moment ago. That's the view I'd check before choosing how low to set the game's internal resolution.
