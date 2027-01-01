## Make a window without cutting a hole

Try the experiment with a piece of card. Cut an arch out of it and lay it over a photograph. Now slide just the card. The edge of the opening travels across the photograph, hiding one building and revealing the next.

A graphics card can do something similar with a little extra storage called a stencil buffer. Imagine a grid of zeros laid over the screen. Draw the shape of the arch into that grid, writing a one wherever it covers a sample. At this point nothing in the colour picture needs to have changed.

## What happens at a single pixel?

The game now tries to draw the landscape. At one spot on the wall the stencil still holds zero. The test asks whether the number is one, so that part of the landscape gets skipped. Inside the arch the same test succeeds and you see the city.

Compare Left window and Right window. Then move the opening slowly past the sun. Widen it without touching its position. The example uses a real stencil test and a single stationary picture of the skyline. You can reveal more of it, but you can't look around the back of a tower.

## Now put a guard in the doorway

What would happen if the guard had already been drawn and the arch stamped a one right across their face? The landscape could cover them too.

In that scene you could first record how far away the guard is in the depth buffer. Let the arch write its mark only where it passes the depth test. The guard keeps a patch of zeros in the middle of the opening. The rule for drawing the city can stay exactly the same.
