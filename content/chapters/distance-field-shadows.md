## Look at the lamp from the star

Choose High ball. On the left you’re facing the mosaic. The white disk in the center of the star catches the light, and the ball casts a dark shadow across the very top of the design.

The side view on the right turns the same puzzle through a quarter turn. The wall is the brown vertical line. The white dot marks the center of the star. Imagine you could put your eye right there and look toward the lamp, the yellow bar at the other end. The solid line runs to the middle of that lamp. The dashed lines run to its top and bottom.

Now choose Near miss. The solid line still gets through, but the upper dashed line runs straight into the ball. From the star you could still see the middle of the lamp and the whole bottom edge. Part of the top would be missing. That’s why the star can sit in the soft edge of the shadow, called the penumbra, even though the middle of the lamp is clearly in view.

There’s an interesting problem here for the game. It could check the path to dozens of places on the lamp, count how many are visible, and do the whole thing again for the next spot on the mosaic. Can it learn something useful about that soft edge on a single trip to the middle?

## How far can you go with your eyes closed?

Imagine standing in a dark room. Someone tells you the closest thing to you is 49 centimeters away. You don’t know whether it’s a chair in front of you or a bookcase behind you. You still know that taking a step of 40 centimeters in any direction will keep you clear of it.

A distance field gives the game a similar piece of information at each point in space. The game starts on the wall and asks for the distance to the nearest obstacle. It can safely travel that far toward the lamp. At the end of the step it asks again. This way of following a line through a distance field is called sphere tracing. Imagine drawing a sphere of empty space around each stopping point and walking to the edge of it.

Follow the steps in the drawing. We’ve swapped the ball for a block with a flat underside so you can see exactly what sets the length of each step. The first circle touches the corner of the block. The arrow takes you about 49 cm toward the lamp. You cover a lot of empty space in one go.

At step two the closest surface is directly overhead, just 10 cm away. You’re walking parallel to the underside of the block, so you have to take those short steps again and again. Once you get clear of the far corner, the steps grow. On the last step the lamp is closer than the nearest obstacle. You can stop at the lamp.

## What did those short steps tell you?

Go back to the blue ball and switch between High ball and Near miss. The length of the trip to the lamp stays the same. The number of steps goes from five to ten. Look where the gold dots bunch up. That’s where the path has the least room to spare.

Imagine running a piece of string from the star to every point on the lamp. The strings start together and fan out as they approach the light. Near the star, a gap as wide as your finger might let the entire bundle pass. Near the lamp, the same gap might let only a few strings through.

Our shader compares the distance to the ball with the width of that bundle at each stop. More precisely, it divides the clearance by the radius of the bundle and keeps the smallest result, up to a maximum of one. In Near miss that gives about 48% at the star. The number is a useful way to shade the mosaic. You’d need more information to say exactly how much of the lamp’s face you could see.

## When is the puzzle solved?

Lower Ball above star to 65 cm with the lamp still at 9°. The line stops at the ball. The estimate drops to zero. A wide lamp could still peek out around the ball in some arrangements, but this simple rule gives up as soon as the middle is blocked.

Press Play and watch the shadow climb past the star. First the middle of the lamp comes into view. Then the last bit of shadow slips away. Which moment should open the temple door?

If the inscription says the player must light the whole star, checking a single line from its center could open the door while the upper points are still dark. A puzzle designer might check a few positions around the star as well. The shadow helps the player see how close they are. The game still has to decide what counts as success.
