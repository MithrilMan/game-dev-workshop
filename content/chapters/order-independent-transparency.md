## Why the last colour gets an advantage

Take a black background and two sheets, one red and one blue. Imagine a simple blending rule. Each sheet contributes half its own colour and lets half of what you already see come through.

Lay down blue first. Half the result is blue. Put red over it and only half of that blue survives. Now you have half red and a quarter blue. Reverse the order and blue gets the larger share. Both arrangements let through the same amount of background.

That’s fine if the last sheet you draw really is the nearer one. At the two crossings in the picture, the nearer ribbon changes. Sorting whole objects can’t get both crossings right at once.

## What should stay the same?

Raise Layer opacity in the drawing. Compare Cyan last with Red last. The overlaps in the first panel drift towards different colours. The second panel combines equal contributions from the two colours and keeps track of how much background is still visible. Now reversing the drawing order gives the same answer.

We want the artist to be able to submit the ribbons either way. We still want moving one ribbon in front of the other to matter. Can the simple average tell the difference?

## Give cyan the easiest possible test

Choose Amber only in the live example. Find a piece of the amber circle that lies outside the other circle. It should stay amber throughout this test.

Switch to Opaque cyan over amber. In the overlap on the left, cyan completely covers the amber. On the right, the checkerboard vanishes but some amber remains. This approximation gives each colour a share based on opacity. It gets the amount of background right even when it gives too much weight to the surface behind.

## Which mistake would you notice?

For soft puffs of smoke, a gentle mixture can be more convincing than a sudden change as two particles trade places. For a painted glass panel passing behind an opaque sign, colour leaking through the sign would be hard to miss.

One more expensive option is to keep the contributions at each pixel, sort them by actual depth there and then blend them. The price depends on how many layers you have to keep. Look at a tiny patch where all the ribbons cross. That’s where a single pixel may have a very long list.
