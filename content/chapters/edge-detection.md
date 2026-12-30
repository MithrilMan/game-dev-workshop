## A test you can do with a strip of paper

Cover most of the shield with a piece of paper and leave a narrow slit across the middle. Slide your finger along the slit from the blue face onto the gold star. At some point the color under your finger changes quite suddenly. Even if you could see only that tiny strip, you'd have a good idea where the star began.

An edge detector can do the same thing all over the picture. Let's try one that sees only brightness. We've made a simpler version of the shield and given each part a number, from 0 for black to 100 for white. We've also taken the shine off the metal so each part has just one value.

Pick a pixel just inside the star. Its brightness is 70. Compare it with the pixels immediately above, below, left and right. If they're all inside the star, they all read 70. The biggest change you can find is zero. Move out to the edge of the star and one of those neighbors will be on the blue face of the shield. That one reads 30. Now the biggest change is 40 points.

Try it from the other side. Going from 30 up to 70 is just as revealing as going from 70 down to 30. Our detector cares about the size of the change, so it can light up pixels on both sides of the boundary.

## The star and the studs are equally bright

In the drawing, set Cutoff to zero. A pixel lights up wherever the detector finds a change larger than that. Find the eight studs around the rim. They have exactly the same brightness as the star. If you ask for a bigger change before drawing a line, will they disappear together?

Raise the cutoff to 20 points. The studs are gone. Each one sits in a bright rim with a value of 90. The difference between the stud and its surroundings is only 20, and we asked for more than 20. The star still stands out against the darker face behind it.

Try to get a drawing of just the outside of the shield. The two sides of the rim give you a hint. On the inside it meets the face, which has a value of 30. On the outside it meets the sky, which has a value of 10. A cutoff of 60 drops the inner circle and keeps the outer one. At 80 even that last circle goes.

The picture of bright lines is often called an edge mask. You could use it to put black ink on the shield, light it up in turquoise or soften the jagged edges of the original picture. Each of those jobs starts with finding the edges.

## What if a shadow crosses the shield?

A strong shadow can put a perfectly good line straight across the gold star. That's awkward if the player is supposed to read every line as a seam in the metal. You could raise the cutoff, but you've just seen how easy it is to lose the studs that way.

Instead, give the detector a different picture to read. As the game draws the scene, it can record how far into the scene it can see at each pixel. This picture of distances is called a depth buffer. A shadow passing over the shield leaves those distances alone. A stud that sticks out far enough might still get a line. What about a star painted flat on the metal?

Try Large depth changes in the courtyard. The white lines in Isolate trace the sword against the scenery behind it. You can even pick out the shape of the cloth tied to the sword. Can you tell what color it is? Choose Scene to check.

Switch to Small changes too. Look at the base of the sword and the clumps of leaves. More lines appear because we've lowered the threshold. In this example we compare each jump in depth with the distance to the pixel we started from. A threshold of 0.18 means the jump has to exceed 18% of that distance before a line starts to appear. The line brightens gradually as the jump grows.

Leave Isolate on and turn Ink opacity down to zero. The white marks stay put. Switch to Scene and the ink has gone. You've changed what the game does with the edges it found.

## How would you find a fold in a cloak?

A fold can turn the fabric toward the light without making much of a step in depth. This time you might compare surface normals, the little arrows that tell the game which way each piece of fabric faces.

You also have a choice of how to compare neighbors. Our shield takes the largest of four differences. A common alternative called the Sobel filter looks at a square of three by three pixels, weighing the change from left to right and from top to bottom. Combining those two measurements tells you how strong the change is, even along a diagonal.

Either way, think back to the star. If the artist painted it onto perfectly flat steel, the paint alone would change neither the distance nor the direction of the surface. To find the points of that star again, we'd have to let the game see the paint.
