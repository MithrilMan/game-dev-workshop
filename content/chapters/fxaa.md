## How did a smooth roof get steps?

Imagine drawing that roof on graph paper. You’ve got a black pen and an orange one, and you have to fill in whole squares. Along a horizontal beam the job is easy. Along the slope of the roof, some squares contain a little of each color.

Say you choose the color under the centre of each square. For a while, all the centres along a row land on the roof. Then one just misses and lands in the sky. You’ve made a stair step. That’s one way a smooth shape can acquire a jagged edge when a game draws it on a grid of pixels. The general problem is called aliasing.

You could go back and take more samples inside each square. But suppose someone hands you the finished picture. The roof model is gone. All you have are the colored squares.

## What can you tell from the picture?

Pick a dark square and look at the squares around it. If they’re just as dark, you’re probably somewhere in the middle of the roof. If the ones above it are bright orange and the ones below are dark, you’ve found a likely edge.

FXAA uses differences in brightness to find places worth a closer look. By following the pattern of light and dark nearby it can estimate which way an edge runs and shift the color it reads a little toward the other side. A dark square at the corner of a step might pick up a little orange. From a normal viewing distance, that intermediate color can make the slope look smoother.

Try increasing Edge blending in the drawing. Watch the steps first. Then repeat the experiment while looking at the short cyan stroke above them. Would you keep the same setting if that stroke were a letter you needed to read?

## Try the same decision on a wing

In the live comparison, the left wing keeps its original pixels. Switch between Strict threshold and Sensitive threshold while following the diagonal on the right. A lower threshold lets smaller differences in brightness qualify for smoothing. Find the narrow stripe painted on the wing. Does it stay as crisp?

Now leave the threshold low and turn Blend strength down to zero. You’ve left the filter free to find edges but taken away its ability to change their colors. The two sides should agree again.

This example deliberately uses large pixels. It checks neighbours above, below and to either side, then uses those differences to choose a direction for the blend. A fuller FXAA implementation can search farther along the edge to see where a run of steps ends. Both have to make their decisions from the picture. Neither gets a note from the artist saying “please leave this stripe alone.”

## Walk past the building

The roof might look lovely in a still. Now imagine a thin wire stretched between two rooftops as the camera moves. One frame catches the wire at several pixel centres. The next misses it almost entirely. Smoothing each picture on its own can leave the wire flickering in and out.

When you choose a setting, pause to judge the roof and the window frames, then walk past them. If the thing that bothers you is the disappearing wire, turning up the blur on the pictures that caught it won’t put it back in the ones that missed it.
