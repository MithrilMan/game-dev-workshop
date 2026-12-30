## A sun with twelve rays

Take the queen’s emblem and hang it on two banners. Look at the top ray of each sun. Both point at a little gold diamond. Now look inside the disk at the center. Can you see what the artist has done to the banner on the right?

Choose Coarse weave and follow a row of threads from the purple cloth into the gold. The color changes at the rim of the sun, but the weave carries straight on through. Now choose Fine weave. You can fit many more threads inside the disk. Count the rays again. There are still twelve.

That leaves you with two quite different ways to change the fabric. Weave repeats tells you how many copies of a little square fit down the height of the banner. The more copies you fit in, the smaller the threads get. Thread contrast controls how strongly the light and dark parts of those threads show up. Bring it down to zero. You should be left with two copies of the same print, right down to the shadows in the folds.

## What’s in the little square?

A texture is an image the game can look up while it draws a surface. Think of the artist laying a print on a table and giving each point on the cloth an address on that print. The tip of a ray might be near the top of the image. The center of the sun is halfway across. Artists call these two directions U and V.

For the banner on the right we look up a second image at the same time. It’s a square just 64 pixels across. Two threads run up and down and two run across. At each crossing one goes over and the other goes under. The square is designed so that when you place a copy beside it, the weave continues across the join.

As you travel from the top of the banner to the bottom, you go through the picture of the sun once. With Weave repeats set to ten, you go through the square of thread ten times on that same journey. The game can keep reading the same small image from the beginning. It never has to store a picture of every thread on the cloak.

Of course, it will repeat anything you put in there. In the drawing below there’s a single stray stitch in the weave. Start with one tile and increase Tiles across. How quickly does it turn into a pattern?

## How can a gray thread turn gold?

The little texture in the live demo holds shades of gray. We use them as instructions for changing the brightness of whatever is underneath. Imagine looking up the color at the center of the sun. We get a shade of gold. Now we look up the weave. If that bit of thread is light, we brighten the gold. If it’s dark, we darken it. Halfway gray leaves it alone.

This is why the same piece of thread can carry on into the purple. We’re using the color of the print at every step. This also explains a limitation you can see if you turn the banners almost sideways. The folds really do curve away from the camera, but the threads never stick up from the surface. The little ridges you see are painted in light and dark.

## What happens at the other end of the hall?

Set the repeats to forty and zoom out. At some point one screen pixel has to stand in for several parts of the weave. Picking just one of them could turn the pixel bright or dark depending on which strand the camera happened to catch. A small movement might make the whole cloth shimmer.

To help with that, the graphics card keeps smaller, filtered copies of the square, called mipmaps. Imagine reducing a black and white checkerboard to a single pixel. A sensible value for that pixel would be gray. The same idea lets the weave settle toward its average as the banner gets smaller.

Here’s why we cared about halfway gray. If the little square were mostly dark, the whole cloak could look dull from a distance, even after you lost sight of the threads. For this fabric we’ve kept the average close to neutral so the purple and gold can carry the design across the room.

Now think about a costume detail the player is meant to spot. A missing ray might be the clue that this is an impostor. Which of the two images would you change to make sure it’s still missing when the queen reaches the far door?
