## Move the points just before drawing

Imagine a fence made of posts joined by straight wires. You can draw a wave by lifting each post a different amount. The wires follow because they still connect the same pairs of posts.

A mesh has vertices where its triangles meet. When drawing each one, the vertex shader can add a small movement to its position in the world. In Unreal Engine the material input for this is called World Position Offset. In the drawing, follow the guides from the original points to their new positions.

## Leave a marker at each tip

Choose Rest tips. The red dots show where the front row ends before the wind acts. Switch to Wind bent and look for the gap between each tip and its dot. Now change Wind phase. Which parts of the blades stay put?

The example runs a vertex shader that uses the position of each blade to choose a point in a wave. The movement grows with height, leaving the roots anchored. The dots use the original positions. A banner with only four corners would have the same problem as a fence with two posts. There's nowhere in the middle to put a fold.

## Which version does the game see?

Suppose only the bent tips reach into the camera's view. The renderer might first check a box around the upright grass and skip drawing it altogether. Check that the box leaves enough room for the strongest gust.

For a moving walkway there's another test. Put a ball on it. If the surface rises straight through the ball, the physics system may still be using the original flat floor. A movement calculated for drawing doesn't automatically move the surface the ball stands on.
