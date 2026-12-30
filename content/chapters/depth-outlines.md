## Could you find the door with your eyes closed?

Imagine walking along that stone wall with your hand out. If the door sticks out a little, you’ll feel the step where the stone ends and the wood begins. Run your fingers over the sun and you’ll probably have no idea where its rays start or stop. Paint the sun red and your hand would tell you exactly the same thing.

A game can do something similar with a picture it already has. While it draws the scene, it keeps a record of how far into the scene it can see at each pixel. This record is called the depth buffer. The game uses it to work out which surfaces hide others. Here we’ll borrow it to draw lines.

Imagine the door as a flat panel with the sun painted on it. We’ll leave out the handles and hinges for a moment. Our camera faces the panel square on. The wood is four meters away. What would happen if the stone on either side were exactly four meters away too?

Set Depth gap to zero in the drawing. Now move the stone back slowly. The view from above shows how far you’d have to reach to touch each surface. The other picture shows you where the game would put ink if you were standing in front of the door.

## When does a step count?

You might expect the faintest change in distance to be enough. Try that rule on a path that leads away from you. Each paving stone is farther from the camera at the top of the picture than at the bottom. Even on a perfectly smooth stretch, almost every pixel could ask for a line.

That’s why our drawing gives the game a threshold. Start on the wood and look one pixel to the side, just across the edge. How big is the change compared with the four meters between us and the door?

At 20 centimeters the step is exactly five percent of that distance. We’re still at the limit. Try 21, 23 and then 25 centimeters. The line brightens as the step clears the limit. Start on the stone and look back at the wood and you get a slightly different answer. The step is the same size, but you’re comparing it with a slightly longer distance. That’s why the outer half of the stroke takes a little longer to fill in.

Now picture the same door at the far end of a hall, eight meters away. That 25 centimeter step comes to just over three percent. This particular filter would let the door disappear into the wall again, even if you could still see the painted sun perfectly well.

## How a thin line eats a sword

Try Look 1 pixel away in the courtyard. Follow the blade from the blue jewel down to the stone base. There’s a fine dark line on each side of the silver. Switch to Isolate and you can see exactly where the game decided to draw. The white parts get the most ink.

At each pixel the game checks four other pixels, one above, one below and one to either side. It uses whichever one gives the biggest change in depth. Imagine standing on a silver pixel three pixels in from the edge of the sword. If you only look one pixel to the side, you’re still on metal. Look five pixels away and you might be looking at a tree halfway across the courtyard.

Try Look 5 pixels away. Even pixels well inside the blade can now see past the edge. Pixels on the tree can reach across to the sword too. The stroke grows in both directions. Look at the gaps between the leaves to see just how much of a picture those extra few pixels can swallow.

You can try the path problem here too. Relative threshold starts at 0.05, the same five percent you used for the door. Move it all the way to the left. How much of the paving turns white? Raise it to the other end and see which outlines survive.

Choose Look 5 pixels away again and switch to Isolate. Try bringing Ink opacity down to zero while you’re in Isolate. The white lines are still there. Go back to Scene and the drawing is gone. You’ve found the two decisions the game makes. Where should a line go? How much of the original picture should show through it?

## What was the clue?

Suppose the puzzle has six doors, each bearing a different sign. A line around each doorway might help you find all six. If you want someone to recognize the sun at a glance, you could compare colors across the wood and the paint. Of course you’d pick up every dark streak in the wood grain too.

There’s another possibility. Carve the sun in relief. Now your hand can feel the shape of the rays. Whether the game can trace them depends on how high they stand, how close you get and where you set that threshold.
