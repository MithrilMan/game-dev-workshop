## Where would you put the paint?

Take a ball and draw a circle around its equator. Hold it with the north pole facing you. The circle runs around the edge of your view. Now turn the ball a quarter turn. The line you drew runs straight across the middle.

A glowing shield in a game might need to do the opposite. Wherever you stand, the glow should hug the outline. The artist can give the material a rule for choosing the glowing parts every time the game draws the shield.

## Find the places you can barely see head on

Imagine sticking a short pin into the ball at right angles to its surface. The direction of the pin sticking out is called the surface normal. Put one right in the middle of the part facing you and it points straight at your nose. Put another close to the outline and it points almost sideways.

In the drawing, imagine you’re standing on the left looking along the gold arrows. Each blue arrow is one of those pins. Which of the three points would you color if you wanted a thin line around the ball?

## How wide should the glow be?

The shader compares the direction of each pin with the direction back to your eye. A handy calculation called a dot product gives a score for how closely two directions agree. With both arrows set to unit length, it gives one for a surface facing you directly and zero when you’re looking along the surface.

We want the glow strongest at that second extreme. Subtract the score from one and you’ve got a simple mask. Black in the middle, bright at the edge, shades of gray in between.

Try increasing Rim exponent in the drawing. Suppose a patch halfway through the gray range has a weight of one half. Square it and you get one quarter. Square that again and you get one sixteenth. Meanwhile a weight of one stays one. That’s how the band gets narrower while the very edge stays bright.

## Look at the white mask before the blue light

In the temple, compare Broad rim with Tight rim. Isolate shows which parts of the surface the shader picked. Look at the dark sphere first, then at the flat stone faces nearby. The sphere gives you a smooth band. A whole flat face can have nearly the same angle, so the stone picks up much larger patches.

Try raising Cutoff to remove the weaker parts of the mask. Now turn Rim strength down to zero. Switch between Scene and Isolate. The blue disappears from the scene, but the mask still knows exactly where you asked it to go.

## Why is it called Fresnel?

Real reflections often get stronger as your view skims a surface. The Fresnel lesson shows that happening at a boundary between air and water. Here the artist borrows that change with angle and gets to choose the color, width and strength of the glow. There needn’t be a blue lamp anywhere in the room.

Now imagine the shield has a raised lion on its face. The sides of the lion’s nose turn away from you too. If you like the little blue accents around the engraving, this trick is doing useful work. If the design calls for a line exactly two pixels outside the shield, start from its silhouette in the picture instead. This material can only color the surface it draws.
