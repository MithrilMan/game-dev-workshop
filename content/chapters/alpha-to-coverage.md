## Where does the fern end?

Suppose you had to build that fern out of triangles. How many would you need to follow every little tooth along the edge of a leaf? Now imagine filling a hillside with them.

A much cheaper way to build the hillside is to put a picture of a fern on a rectangle made of two triangles. Artists often call this a card. Alongside the color of each little square in the texture we store an extra number called alpha. Give the green parts an alpha of one and the empty spaces an alpha of zero. The game can use those numbers to decide where to draw the fern.

Now the fern has two outlines. There’s the straight edge of the card, which the graphics hardware knows about as soon as it draws the triangles. Then there’s the intricate outline of the plant, tucked away inside the texture. You could be looking straight through a gap between two leaves and still be well inside a triangle.

## How far does a leaf have to move to gain a pixel?

Look at the gold square in the left magnifier. As the tip creeps across it, the renderer samples the texture between a patch of leaf and a patch of empty space. Filtering gives it a value somewhere between zero and one. What should it do with, say, 0.49?

The left view makes a perfectly reasonable decision. Less than half? Leave the sky alone. Half or more? Draw the leaf. The trouble comes when the tip moves just far enough to change 0.49 to 0.51. A tiny movement replaces a whole square of bright sky with a much darker green. With hundreds of tips doing this at different moments, the hillside seems to sparkle.

Switch between Shift 0.46 px and Shift 0.60 px. The fern moves less than a sixth of a pixel. At the left you can watch the tip grow by a whole square. On the right, look for a square that’s partway between the two colors. Try Play to see what those little differences look like in motion.

## How do you draw half a leaf pixel?

With four-sample multisample anti-aliasing (4× MSAA), a pixel has four places where the renderer can keep track of what’s visible. Imagine four little windows looking out at the sky. A triangle that covers two windows can change the color behind those two and leave the other two alone. Combining the four colors into one for the screen is called a resolve.

That explains why the wall looks smooth. Along its outline, some of the windows see wall and some see sky. At the fern tip, all four windows look through the card. If the shader makes a single yes or no decision for the whole group, four windows give you exactly the same result as one.

Alpha-to-Coverage gives the texture a say in which windows the leaf can use. At about half alpha, it might pick two. Now we have two samples of green and two of sky. Each sample still holds one solid color. It’s when we average the four that the intermediate color appears.

What if the leaf runs right up to the edge of a triangle? In the diagram, the triangle covers positions 1, 3 and 4. Set alpha to 50%. Our example picks positions 1 and 2. How many can the leaf actually use?

## The missing second spot

Only position 1 passes both tests. Try moving alpha between 25% and 50%. The extra spot lights up in the Alpha box, but the pixel color stays put. Spot 2 is outside the triangle. Move to 75% and spot 3 joins in. Now the leaf gets half the pixel.

That set of yes or no answers is called a coverage mask. We’ve numbered the positions to make it easy to follow one possible mask. Graphics hardware has some freedom to choose the pattern, even from one pixel to the next.

In the fern experiment you’re back inside the card. The dots predict one way the samples could be divided up. If the readout says WebGL resolve, the percentages above the dots come from rendering the two views. At 8×, try the second position again. You might get five samples of leaf where simple rounding predicts four. Even if the counts agree, the dots can’t tell you which positions the browser used. Simulated resolve means the requested setup was unavailable and we used the dot model to draw the image too.

## Would you use this for a window?

Imagine looking through two overlapping leaves. Both happen to pick the same two samples. The nearer leaf can hide the farther one completely, leaving the other two samples showing sky. Pick different samples and the two leaves could hide all the sky between them.

That’s a useful way to think about solid leaves with gaps between them. A pane of green glass does something quite different. It can tint the light coming from a tree directly behind it, even where the glass covers every bit of the pixel. For that you’ll need a way to combine light along the same line of sight.

For the hillside, try changing 2× to 4× and then 8×. With two samples your choices are no leaf, half leaf or all leaf. With eight, you can gain or lose an eighth at a time. The question for your game is whether those smaller jumps still catch your eye when you’re walking past the fern at normal speed.
