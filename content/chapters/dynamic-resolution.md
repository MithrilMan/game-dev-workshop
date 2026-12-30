## A deadline for the next picture

Imagine trying to follow the archer on the roof while you turn. At 60 frames per second, the game has roughly 16.7 milliseconds to produce each new view. If a frame takes too long, the old view may sit on screen a little longer. Your hand keeps moving across the mouse pad and suddenly the archer seems to jump past your sights.

Why would one fireball make that happen? Think of the smoke as a stack of translucent sheets. To draw one patch of the market, the graphics processing unit (GPU) might have to work out the color of a roof and then blend in half a dozen sheets of smoke. Up close, the plume can cover almost every pixel on the screen.

There's a useful choice here. You can draw the world into a smaller picture first, then enlarge that picture to fill the screen. A game can draw the crosshair and menus at the final size afterward. That's why a crisp sight can sit on top of a very coarse scene like the one in the illustration.

## Can the game see the fireball coming?

Try the two little skylines below. They show the same flash at the same instant. One game draws every frame at full size. The other remembers how long the last frame took and uses that information to pick a size for the next one. The white mark on each bar is our deadline.

Move the Frame slider back to frame 1. On a keyboard, try Home and then Page Up to move forward one frame at a time. Both games take 14 milliseconds. Step forward to frame 3, when the flash begins. Which game makes the deadline?

Both take 20 milliseconds. The game using dynamic resolution picked a size based on a perfectly ordinary view of the towers. By the time it learns that frame 3 was expensive, that frame is already drawn.

Advance one more frame. The dynamic version now uses 48 pixels across and 16 down. It still fills the same space as the 60 by 20 picture at full scale. Look at the roof peaks and the narrow windows. What happened to the crosshair?

## Why a small change can save so much work

We kept 80% of the width and 80% of the height. Multiply those together and you get 64% of the original pixels. For a full-sized example, a scene drawn at 1920 × 1080 would drop to 1536 × 864.

The time bars use an invented budget so you can follow the arithmetic. During the flash we allow 8 milliseconds for work that stays the same and 12 for work that scales with the pixel count. At 80% scale that second part takes about 7.7 milliseconds. Add the 8 back and the total comes to 15.7. That's just inside the deadline.

Suppose the same 20 milliseconds included only 4 milliseconds of work that got cheaper with fewer pixels. We'd spend 16 plus about 2.6. We'd still be late. A good way to find out which kind of problem you have is to force a much lower scale for a moment and measure the GPU time on the same scene.

## What does half size cost you?

In the live example, choose Full scale. The Isolate view magnifies the center of the temple scene six times. Follow the bright blue stripe down the sword. The fine grid shows the actual pixels in the picture before it's enlarged.

Switch to Half scale. The squares are now twice as wide and twice as tall. The stripe has fewer chances to land inside one of them, especially down near the point. Look at the dimensions in the corner. Each side is about half as long, rounded to whole pixels, so the renderer has about a quarter as many pixels to fill.

Choose Scene and turn Bilinear filter off. Each source pixel supplies a block of the enlarged picture. Turn the filter back on to blend neighboring colors. The steps look softer. Check Isolate again and you'll find the very same samples. Smoothing the edges can't tell you exactly where the fine blue line used to end.

You're setting the scale by hand here. The demo also draws a full-size view so you can drag a divider across the two versions in Compare. Measuring the speed of this page would include that extra work.

## When should the tiles come back?

Return to frame 8 in the skyline. The flash is gone. The dynamic version still uses the smaller grid because the previous frame took 15.7 milliseconds, close to the limit. Now there's time to spare. Whenever a frame takes less than 13 milliseconds, our example raises the scale by ten percentage points on the next frame, up to full size. Watch it climb back over frames 9 and 10.

Imagine a second fireball arriving just then. Returning to full size too eagerly could make the roofs pulse in and out of focus with every shot. Waiting too long leaves them soft while you're trying to find the archer again. That's a reason to test a whole fight as well as a single spectacular explosion.
