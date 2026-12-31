## Start with a stretch of rope

Imagine stretching a rope across the water from one pier to another. Every metre along it, someone measures how far the water has risen above its resting level. If you plot the numbers in order, you get a wiggly line. It tells you exactly how high the water was at each mark at that instant.

Now suppose the art director asks you to calm the surface a little while keeping the big rollers. Which numbers should you change? Even at a high point you can’t tell how much of that height came from a large wave and how much came from a little crest riding on top of it.

## Describe the waves instead

There’s another way to describe the same line. Start with one smooth wave that fits twice along the rope. Add a smaller wave that fits five times. At each mark, add their heights. Where a crest meets a hollow the two partly cancel. Where two crests meet they build a taller peak.

Try adding a third, much shorter wave in the drawing. Watch the outline of one broad hill as you turn the short waves up and down. You can change the little peaks along its back without having to find and edit a single one of them.

## From a line to an ocean

Across a patch of sea, ripples can come at the boat from the side while the swell comes head on. A game can keep a table of waves sorted by how often they repeat across the patch in each direction. The distribution of their strength over those frequencies is called the spectrum. A sea shaped by a strong wind from the west can put more energy into waves travelling east.

There’s one more thing to specify. One wave might have its crest at the bow of the boat while another of the same size has a trough there. The difference is where each wave is in its cycle, called its phase. Advance the phases over time and the crests travel. Let different waves advance at different rates and the pattern of high spots keeps changing.

Given this table, you could visit every point on a grid and add up the contributions of all the waves. That would repeat a lot of arithmetic. An inverse fast Fourier transform takes advantage of the regular spacing to reuse partial sums across the grid. The word “inverse” tells you which way we’re going, from a collection of frequencies back to heights you can draw.

## Look along the ridges

Choose Long swells in the live example and tilt the grid until you can see the outline of the water. Two waves build this surface. Switch to Add fine chop. Another 27 waves are now contributing, yet you can still follow the large ridges across the patch. Move Phase slowly to see small peaks build up and fade away.

This example runs the inverse transform along the rows and columns of a 64 by 64 grid. That gives us 4,096 places to store frequency information. Most are empty here so you can pick out what the two groups of waves do. The strengths and directions were chosen by hand. Phase lets you explore their motion without simulating the weather.

Imagine laying copies of the patch side by side. The edges meet neatly, which makes it easy to fill the horizon. From high above, though, you might recognize the very same ridge over and over. And if our sailboat turns, the waves will carry on unchanged. To draw the V trailing behind its stern, the game needs to know where that particular boat has been.
