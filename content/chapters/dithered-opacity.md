## A pane of blue glass and a mosquito screen

Look at the moon in the two pictures. It’s a good place to start because most of it is a single, pale yellow color. Select Large squares and take Opacity down to zero. You can see the same yellow moon above each guard. Now bring Opacity back to 50%.

On the left, the entire moon has picked up a blue tint. The renderer works out a new color at each pixel by mixing the color of the gate with whatever was behind it. The number that controls the mix is called alpha, which is where the name alpha blending comes from.

On the right, look for a little square of the original yellow. There are lots of them. Right beside each one sits a square of solid blue. Think of looking through a mosquito screen. A strand of the mesh might completely hide the piece of sky behind it, yet from a few steps away you can see the whole view quite well.

Choose One pixel and the two moons look much more alike. Try switching back and forth while watching the guard’s shield. The gate on the right covers the same share of the picture in both settings. All you’ve changed is how big the individual squares are. If you see stripes or a second, coarser pattern, try enlarging the study. Resizing a fine grid to fit a screen can create patterns of its own.

## Which squares do you leave open?

Imagine cutting out a tiny piece of the picture, just four squares across and four down. If you want the gate to cover half of it, you need eight blue squares. You could paint the top two rows blue and leave the bottom two alone. Repeat that little pattern across the gate and you’ll get stripes.

Instead, give each square a number that tells it when to turn blue. Start with squares far apart. As the gate becomes more opaque, fill in some of the gaps between them. The drawing shows the same order used by the gate in the live example.

Set the drawing to 25% and look for the four lowest numbers. See how each group of two by two gets one blue square? Move on to 50% and the pattern becomes a checkerboard. This particular arrangement of numbers is called a Bayer matrix. There are other ways to distribute the dots, including patterns that make the repetition much harder to see.

Try moving Opacity from 46% to 47%. The outlined square, number eight, turns blue. Move up another percentage point and nothing happens. Our example rounds the number of blue squares to the nearest whole square. That gives you just seventeen different amounts of coverage, including the empty and solid gate. A very slow fade can give away those little jumps.

## Why would a game go to all this trouble?

Imagine the guard gets a little closer. Now the tip of the spear pokes through the gate. The game has to work out what’s in front at every pixel. For solid objects it can keep a record of the depth of the nearest surface it has drawn so far. A piece of the gate behind the tip of the spear loses that contest. A piece in front of the shield wins.

Dithering lets the gate play by those same rules. Where the shader keeps a blue square, it writes the gate’s depth. Where it throws a square away, the shield behind it can show through. This is handy when you want to fade a solid object such as a tree that gets between the camera and the player.

For an ordinary transparent surface, the nearest color alone won’t give you the final picture. You also need the color behind it. If you’re looking through several overlapping panes, the order in which you combine them can matter. Dithering avoids that particular problem, but you have to live with the pattern you’ve chosen.

## What happens at a second gate?

Suppose the guard is standing behind two gates, each set to half coverage. You might expect the second gate to cover half the view you still have through the first one.

Look at the checkerboard again. Pick a yellow square and imagine putting an identical checkerboard directly behind it. If the holes line up exactly, you can still see the moon through every one of them. Move the second pattern sideways by just one square and every gap now has a blue square behind it. The moon disappears completely.

That’s a good reason to try a camera move before you settle on this effect. In the demo the pattern stays fixed to the screen. Turn the view a little and watch the guard move behind those squares. If the game needs you to read a tiny crest on that shield through several layers of glass, a few missing pixels in the wrong places could hide the very clue you’re trying to show.
