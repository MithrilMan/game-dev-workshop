## Where did the cable go?

A 4K screen has room for 3,840 pixels across and 2,160 down. Suppose the game draws the scene at 1,920 by 1,080 instead. Halve both dimensions and the graphics card has only a quarter as many pixels to shade in that part of the frame. That can save a lot of work.

The screen still has all those pixels to fill. The simplest way to fill them is to take each color from the smaller picture and repeat it in a square two pixels across and two down. That’s what you see on the left in the study.

Follow the red markers on the cable to the left of the tower. In places the markers seem to hang in empty air. Imagine looking at the sky through a sheet of paper with a regular grid of pinholes. A thin wire can run between two holes. You’d see blue through both, and making the holes in your photograph look bigger afterwards wouldn’t bring back the wire.

Now slide the paper over a little and take another look.

## Four looks at the same sky

The picture on the right uses the same number of pinholes each time. What changes is where they are. In one picture you look through a hole near the upper left of each little square. The next time you look a fraction of a pixel farther to the right. Two more looks cover the lower half. In graphics, deliberately nudging the sampling positions like this is called jitter.

Choose Track the tower. Both panels start with a picture just 56 pixels wide. Both show a result 112 pixels wide. On the right, the older pictures supply three of the four colors in each little square where the views overlap. Look for the upper cable with the red markers again. You can follow much more of it now. You can even make out some of the cross braces inside the tower.

This is a small experiment you can inspect pixel by pixel. It gives you a way to see what the earlier pictures contribute. The real DLSS software has a much harder job than arranging four samples in a square.

## The tower stayed still. Why are there two lights?

Between the older pictures and the one you’re seeing now, the camera moved to the right. The tower ended up eight pixels farther left in the small picture. To find the old color of the light at the top, you need to look eight pixels to the right of where you see it now.

That little instruction to look somewhere else is a motion vector. A game can give the renderer a whole image of these directions and distances. A plane flying in front of the tower could have a very different arrow from the tower behind it.

Set Missed motion to 50%. The study now looks only four pixels to the right. Find the red light at the top of the left tower and compare it with the right picture. Some of the dots on the right still put the light where it belongs. The others place it four input pixels farther right. Choose Miss the pan to see what happens if the game reports no movement at all.

Even a perfectly measured camera move leaves a problem. Look along the right edge of the picture. A narrow strip of the world has just come into view. There are no earlier observations for those eight columns, so the study repeats the current colors there.

DLSS Super Resolution gets the smaller color image, motion vectors and depth information from the game. Depth tells it how far away the visible surfaces are. A network trained by NVIDIA uses the available information, including feedback from earlier frames, to estimate the image at the requested resolution. One of the challenges is deciding when an old observation is still useful. The dots in this exercise show what goes wrong when you always accept it. They tell you about the inputs. You’d need to run DLSS itself to see how its model handles the mistake.

## What about Frame Generation?

You might find a second switch with DLSS in its name. Frame Generation can insert an extra picture between two frames the game renders. Think about what you’d see if you turned your head to follow the tower as it went past.

In the drawing, the game produces a frame every 40 milliseconds. Stop at 20 milliseconds. On the left you’re still looking at the first picture. On the right there’s an extra view of the tower partway across the sky. Advance to 40 milliseconds and the pictures agree again.

The timing here is just an example, with one extra image per interval. Both sides can use Super Resolution to draw a clearer cable. Frame Generation changes how many positions you see the tower pass through on the way across the screen. It doesn’t give the game another chance to read your flight controls between those two frames.
