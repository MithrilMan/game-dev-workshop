## A window you’ll never see

Suppose you’re making a game set on this street. You’ve spent an afternoon getting the shop windows right. They catch the light from the sky, the paint on the frames is beginning to peel and there’s dust in the corners of the panes. The game has to combine several images and do a little math to give each spot on the window the right color. That work is called shading.

Pick a spot in the middle of the sign. Somewhere behind it is the wooden bar across a window. If the game draws the shop first, it has every reason to work out just how much paint is left on that bar. So far, nothing is in the way.

Then the game draws the sign. It’s closer to us, so a patch of perfectly ordinary gray replaces the peeling paint. We’ve paid for a detail that will never reach the screen.

You could ask the game to draw the sign first. That’s a very good idea. Games often try to draw nearby objects early for exactly this reason. But imagine walking around a corner. A long building can be close to you at one end and behind a dozen other things at the other. It can be hard to find a good order for the whole picture.

## What if we worked out the order at each pixel?

For the first trip down the street we’ll leave the paint, the reflections and the dust alone. We’ll draw the solid shapes and keep one number at each spot in the picture. How far away is the closest surface we’ve seen so far? The place where the game keeps these numbers is called the depth buffer.

By the end of this first pass the spot we picked has the depth of the sign. Now the game draws the street again, this time with all the materials. When it reaches the wooden window bar, the graphics processor can compare its depth with the number already there. The bar is farther away. If the hardware can make that decision early enough, it can skip the work of figuring out the color of the paint.

Try the drawing with Overlap at zero. The white dashes mark one row of the picture. The shop covers six spots and the sign covers six more. In either version we have twelve colors to work out.

Now slide the sign halfway across the shop. The pictures at the top still agree. Look underneath them. In the first drawing we’ve shaded the whole shop before covering part of it up. In the second, three of the shop squares are crossed out. We can get the same view with nine color calculations. Slide the sign the rest of the way. How many are left?

There’s a catch. We haven’t counted what it cost to draw the shapes the first time. The game still had to position all those triangles on the screen, find out which pixels they covered and keep track of the nearest ones. Saving half the color calculations in this little example doesn’t mean we can draw the frame in half the time.

## Catch the depth test in the act

In an ordinary picture, it’s hard to tell whether the game did all that extra painting behind the sign. The result should look the same either way. So in the live street we’ve asked the game to draw just the edges of the objects. That gives the trick away.

Choose Keep the frame. Drag the divider all the way to the right. Can you follow the middle window’s vertical bar from the arch to the sill? The game is drawing the lines themselves. There’s nothing in the middle of the sign to stop a line behind it showing through.

Now drag the divider left. On this side the game first draws the solid shapes into the depth buffer, without putting any color on the screen. It then tries to draw exactly the same set of lines. The middle window has lost its bars, but you should still see the top of the arch peeking over the sign.

Choose Isolate to see in amber where lines disappeared. Try turning the camera a little. You can watch the outline of the hidden window shift across the board. We’re showing a difference between two pictures here. If two lines crossed and one survived, that spot may still have a line in both pictures.

## Can the sign hide itself?

Choose Lose the frame and look at the top rail on the right. Even the lines on the front of the sign start to break up. Why would the game throw those away?

A thin line and a solid triangle can land at slightly different depths when the game fits them to a grid of pixels. In this example Depth offset gives the solid surfaces a small nudge in the depth buffer. A positive setting gives the lines on the surface a little room. Push the stored surface toward the camera instead and it can get in the way of its own lines.

Go back to Keep the frame and choose Scene. Move Near plane to about six meters. That tells the camera to cut away anything closer, including the face of the sign. There’s the missing window, complete with its bars. The game had the shape of the window all along. What changed was whether a closer surface got there first.
