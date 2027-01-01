## Where the other wingtip lives

Imagine a second glider just beneath a perfectly clear sheet of ice. For each point on the real glider, put its twin the same distance below the ice. When the left wingtip drops ten centimetres, its twin rises ten centimetres. The gap closes by twenty.

Try Bank left and Bank right. Pick a wingtip and follow its dashed guide through the water. Which end of the guide moves towards the surface? Now raise Altitude. The water still cuts each guide in half. The example makes a second glider and flips its vertical axis so you can inspect this geometry directly.

## Why flipping a screenshot fails

The drawing shows the same idea from the side. Lift the figure and compare the growing gap beneath its feet with the base of the tree. Now picture yourself looking down on the glider from above. Your screenshot shows the cockpit. Where in that screenshot could you find the landing gear to put in the lake?

## Put the camera under the water

A game can mirror the camera across the surface and draw the scene again from there. From this new viewpoint the underside of the glider is in plain sight. The renderer cuts away geometry on the wrong side of the waterline so a submerged rock won't appear to float in the sky. The lake displays the result where the player sees a reflection.

## Which surfaces can share a view?

Several patches of open water between reeds on the same flat lake can all use that image. A vertical glass wall on the boathouse needs a different mirrored camera, and another view can cost much of another frame's work. I'd spend it on the lake if judging that wingtip gap mattered to the landing. For choppy seas even a perfect view across one plane would soon look wrong.
