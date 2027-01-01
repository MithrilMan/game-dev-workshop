## Look into the joint

Hold a pencil upright on a table and look down at its tip. Now lean over without moving the pencil. The tip lines up with a different part of the table. That apparent shift between things at different depths is called parallax.

The bricks give us a second clue. As you lean farther, a raised edge can hide a piece of the joint entirely. That’s the occlusion in the name. To find out which colour to show, the renderer needs to work out what your line of sight would hit first.

## Start with the slice through the wall

A height map gives each point in a texture a height. Imagine white for the top of a brick and black for the deepest part of the mortar. Think of the horizontal lines in the drawing as a ruler for measuring how far down you’ve gone.

Start with Viewing angle at zero. The cyan dot marks where your line of sight enters the layer. The pink dot marks where it reaches the bottom of this wide joint. They line up vertically. Now tilt the ray. The cyan bracket shows how far sideways you have to move across the texture to find the point you actually see.

## What happens if you take a shortcut?

Look at the small cross section below each live wall. The left lookup goes straight down. On the right, follow the white line to the gold dot. At each step the shader compares how deep it has travelled with the height stored at its new position. Once it crosses the surface, it estimates the hit between the last two samples.

Choose Two layers and then Many layers. Both look along the wall at 72 degrees. Where does the gold point end up relative to the sloping brick edge? With just two steps the estimate lands inside the brick. With forty, the dot sits on the slope. Look at the double edges that disappear in the wall above it. Try changing the sign of View tilt and watch which side of the joint gets in the way.

## Walk to the end of the wall

The shader uses that apparent hit to decide where to read the brick texture. If you also have a patch of wet mortar, read its roughness at the same place or the reflection may slip across the brick.

Look at the last brick against the sky. You’ll still see a straight edge. If that broken outline is important from the player’s route, give the corner some real geometry.
