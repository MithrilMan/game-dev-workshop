## A contest at one dot

Imagine a heavy gate sliding down across the arch. Through the gaps between the bars, you can still see the tower. One bar passes right in front of a bright window. We only need to settle one question for now. Should the tiny spot in the middle of that window end up blue like the glass or gold like the bar?

Find the dot inside the ring in the drawing. Imagine two artists sitting side by side, drawing exactly that view. One starts with the tower. The other starts with the gate. Set Objects drawn to one.

The first artist has drawn a window at our dot and written down its distance, 9 meters. The second has already put a bar there and written down 3 meters. So far they disagree. Move the control to two.

The first artist finds that the bar is closer than the window. Out goes the blue. The artist paints the spot gold and replaces the 9 with a 3. The other artist already has a 3 on the page. The second artist sees that the window would be farther away and leaves the spot alone.

Now look just to either side of the bar. Both artists have drawn the rest of the window. Losing at one dot didn’t disqualify the whole tower.

## Where the game keeps those numbers

A game can do much the same thing as it draws the triangles of a scene. Think of two sheets lined up exactly. One holds the colors you’ll see. The other holds a number at each spot where the game will check visibility. That second sheet is the depth buffer, also called the Z-buffer.

At the start of this example the game clears the depth sheet to a value representing the far end of the view. As a triangle covers a spot, it offers a possible contribution there. You’ll hear this called a fragment. The renderer compares its depth with the one already on the sheet.

For the solid gate and tower, the nearer fragment can replace both the color and the depth. The farther one fails the test. That’s why drawing the objects in either order gave us the same view. We’ve used one spot per pixel to keep the picture simple. Some techniques test several spots within a pixel so the edge of a bar can cover only part of it.

## Why is the sword almost invisible?

Try Near at 0.1 m in the live temple. The right side looks almost white. Drag the divider to the right, past the ring in the middle. There’s a sword standing in the stone. Where was it hiding?

Both pictures come from the same depth buffer. They differ in how they turn the numbers into shades of gray. In the castle illustration at the top, the nearby arch is white. In the temple, closer surfaces look darker. The artist or programmer who makes a depth image gets to choose how you’ll read it.

On the Linear side, with Display exponent at 1, the demo recovers the distance along the camera’s forward axis. It uses a fixed scale that runs up to 18 meters. On the Perspective side, you’re looking at the values the camera used for depth testing. They run from 0 to 1 in this example.

You might expect halfway to the far end to mean 0.5. This camera spends much of that range very close to the eye. With the near plane at 0.1 meters, a surface just 0.2 meters away has already used up roughly half the range. By the time you reach the sword, the depth value is about 0.988. A lot of the stone behind it is very nearly the same shade of white.

Select Near at 6 m. The blade stands out. Look below the picture. The distance at the center is still about 7.23 meters, but the projected value is now about 0.188. We changed how the camera assigns numbers to distances. The sword didn’t move.

## Make the sword disappear for real

With Near at 6 m selected, choose Isolate. Press the plus button twice. Parts of the sword have started to disappear, but the ring still points at steel about 6.03 meters away. Predict what the distance will do if you take one more step toward it.

It jumps to over 13 meters. The near plane sets the closest distance the camera will draw. You’ve moved close enough that the blade at the ring is now on the wrong side of that plane. The ring sees right through to the scenery. Move Near plane back toward 3 meters without moving the camera. The blade comes back.

That’s the catch in moving the near plane farther out. It can help a conventional depth buffer tell distant surfaces apart, but a first-person game might suddenly cut off your own hands. Changing Display exponent is safe if all you want is a clearer inspection view. It changes what you see in the preview without changing which surface wins at the dot.
