## Where would you put the light for a moving guard?

Imagine you’ve calculated how the fire lights every stone on the tavern floor. You can save the result in a texture called a lightmap. Every time you draw the floor, you look up the lighting for the same stones in the same places.

The guard’s coat is a different problem. It passes through the firelight, turns at the bar and heads outside again. You could try borrowing the light from the floor under the guard’s feet, but what if the floor is in shadow and the guard’s shoulders are in sunlight?

Instead, imagine holding a little matte ball at shoulder height and walking it along the route. Stop every few steps and record how the surroundings light the ball. Now you have samples out in the space where the coat is going to be.

## Walk between two samples

In the drawing, start at the blue probe and slide the marker towards the warm one. Watch the two lines. The thicker a line gets, the more influence that sample has on the ball. Stop halfway. What does an even split tell you about the two lights?

It tells you how the example is using them at this position. The probes can store completely different colours and still get an equal vote. At the end of the walk one line disappears because the other sample now supplies the whole result.

## How wide should the doorway feel?

Choose Between probes in the 3D study. The samples are two metres apart, one metre on either side of the centre. Move the figure 85 centimetres to the right with Near right probe. That leaves just 15 centimetres to the warm sample. The figure now gets 92.5% of its tint from gold and 7.5% from blue.

Leave the figure there and bring the probes closer together. Once the figure is past the gold probe, it keeps the gold colour. Move back across the centre. With a smaller spacing the change happens over a shorter walk. That can help where a doorway makes the light change quickly.

The example gives the entire figure one colour. A real probe can also describe which directions the light comes from. The side of a coat facing the fire can look warmer than the side facing the courtyard, even when both use the same probe.

## Walk through the wall next to the door

Imagine repeating the experiment a metre to the side, where solid stone separates the two samples. You’d get exactly the same blend. Now the guard is picking up orange light through a wall.

When placing probes, try carrying that matte ball along the outside of the tavern as well as through the doorway. If the firelight follows you down the street, check which samples are being mixed. You may need separate groups on either side of the wall or a way for the renderer to test what each point can see.
