## Put a dot on the fox’s nose

Take two pictures a frame apart. Suppose the dot was 100 pixels from the left edge and is now 112 pixels from it. Draw an arrow from the old spot to the new one. Its length and direction tell you the dot moved twelve pixels to the right in the picture.

Now start with the new picture. Where should you look for that dot in the old one? Twelve pixels to the left. Both directions are useful. Before reading a motion vector from a game, check which end of the arrow the game starts from.

## Follow the mark on a crate

Try Motion in the drawing. The white mark on the crate goes up and to the right. The horizontal number grows, but why is the vertical number negative?

Here we count rows from the top of the image downwards. At full travel the mark is 134 pixels farther right and 37 rows nearer the top. The arrow shows the move from the previous picture to the current one. Other tools may give you the distance as a fraction of the screen instead of a pixel count.

## Let the camera do some of the work

In the driving study, choose Stationary view. Compare the arrow on the car with the dots over the skyline. Now choose Track the car. Which set of marks has turned into arrows?

At 60% Travel the car would move right by 21.6% of the picture width. At 80% Camera pan the whole scene moves left by the same amount. The car stays in place on screen while the skyline slides past. This example only handles horizontal movement. For the fox you’d also need the changing pose of each leg.

## When the old picture lies

A game can use a vector to line up a new image with a previous one and combine information from both. Imagine the fox has just come out from behind a tree. Follow the nose back by exactly the right distance. The old picture shows bark.

Before trusting that old colour, the renderer needs a way to tell whether it found the same surface. Checking how far the visible surface was from the camera can help. You’ve found a place where getting the motion right solves only half the problem.
