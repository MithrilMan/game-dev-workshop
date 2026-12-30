## A line nobody painted

Start with the sunset on the left. The strip above it shows the four colors available for the sky. Look at the tip of the mast and follow the edge of the pink stripe to the right. That line is almost as easy to pick out as the horizon.

Imagine the artist working down the picture one row at a time. At the top, the first color in the strip is a good match. A little farther down, the sky should be just a touch warmer. The first color is still the closest one, so the artist uses it again. Eventually the second color becomes a better match. Every pixel across that row makes the same jump at once.

Choosing from a limited set of values like this is called quantization. It happens even in games that look very close to a photograph. Usually there are enough shades that you hardly notice the jumps. A long, gentle change across an empty sky is a particularly good place to catch them. The stripes you see are called banding.

In the study, choose Two colors. With only purple and peach left, the line at the mast is impossible to miss. Now choose Add dither. The artist still has the same two pots of paint. Look just above the flag on the right. What did they do differently?

## How much peach goes into a purple sky?

Take a tiny patch that ought to be a quarter of the way from purple to peach. If you have to choose one color for the whole patch, purple is the better bet. But you’ve got sixteen pixels to work with. What if you give four of them to peach?

Try it in the drawing below. The Target swatch shows the color we’d like to have if there were no restrictions. The large square lets you count the pixels. The little strip marked Actual repeats those same sixteen pixels at a smaller size. Look at that strip from a little farther away. Which version gets closer to the target?

Now ease the slider from 49% to 50%. Look at how much changes on the left. On the right you still have eight dots of each color. A moment later, as you pass 53%, just one more pixel turns peach.

## Why the dots make a checkerboard

Four peach dots would fit nicely in the top row of that square. Imagine repeating it across the whole sky, though. You’d draw a thin peach line every fourth row. You’ve gone to a lot of trouble to get rid of stripes and now you have a whole new set.

It helps to put the first few dots as far apart as you can. Look at 25% again. Each little group of two by two has one peach dot. At 50% the new dots have filled in the opposite corners. That’s where the checkerboard comes from.

You can give each position in that square a turn. One pixel switches to peach almost as soon as the sky starts to warm up. Another waits until the sky is nearly peach already. The game repeats this arrangement across the picture. This is called ordered dithering, and the particular order we used comes from a Bayer matrix.

Go back to the boat and slide Dither amount slowly up from zero. With two sky colors, the first dots appear right by the tip of the mast. As you give the pixels more freedom to switch early or late, the pattern spreads up and down the sky. The mast and the sail stay sharp the entire time.

## Would you keep the dots?

Try increasing Sky colors from two to ten. You can now spend most of the picture mixing much closer shades. Watch the dots above the flag get harder to spot even with Dither amount all the way up.

A pixel artist might miss that checkerboard. It gives the sky a texture of its own. Someone working on a realistic night scene might pick up on the repeating pattern straight away, especially when the camera moves. Open the Effect lab for a different approach. There, a little noise nudges the colors before the game rounds them. You get a grainy texture without the little checkerboards.

There’s a catch if you’re trying to repair a sky that already has stripes in it. Suppose you save the two flat bands on the left as an image and throw away the original sunset. Pick a spot just above the mast and another at the very top. Both now have exactly the same purple. How would the game know which one should have more peach dots?

That’s why the study starts with the artist’s smooth sunset every time you move a slider. It can still tell how warm each row was supposed to be when it decides where to put the dots.
