## Two panes that exchange places

Place two translucent panes so they cross. On one side of the intersection the blue pane is in front, on the other the red pane is. Sorting entire objects back to front cannot choose one order that is correct for every pixel.

Depth peeling can recover individual layers by rendering successive depths. Weighted blended approaches accumulate color and transmission estimates without keeping a complete sorted list. They can handle dense smoke efficiently but approximate the ordering of strongly colored glass. The name describes independence from submission order, even when the solution is approximate.

## Why swapping two layers changes the color

Imagine a black background and two sheets, one red and one blue. Each contributes half of its own color and passes through half of what lies behind it. Draw blue first and red second. The red contribution reaches one half, while the blue contribution has passed through both operations and reaches only one quarter.

Reverse the layers and blue dominates instead. Both pictures leave the same fraction of the background visible. The color difference comes from which layer was in front. A correct order-independent method should let the application submit the meshes in either sequence while the actual arrangement of the sheets in space stays meaningful.

## How much of the stack should survive?

A method that keeps the individual fragments can sort them by depth at each pixel before combining their colors. A dense tangle of hair may generate a very long list in one small region even when most of the picture is empty.

A weighted method can accumulate contributions as they arrive, often favoring nearby fragments, and estimate how much background should remain. In the live example, set Cyan opacity to 100% and leave Amber opacity high. The checkerboard disappears from the overlap on both sides, yet the weighted side still contains amber. Multiplying the two transmissions correctly removes the background even when averaging the two pane colors gives the wrong foreground.

Look at the overlap of the two colors in the diagram. A blended intermediate hue may work beautifully for soft smoke. It can be less convincing when the player expects to distinguish which strongly tinted pane is closest.
