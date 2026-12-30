## Watch what happens when the dots go out of focus

Choose Random dots. The top two pictures are identical. Find the little knot of gold lights near the upper right corner of each one. Just below it there's a patch with almost nothing in it.

The blue pictures underneath show what happens when we blur those same dots. Think of a camera going out of focus. Each light spreads over a small area. Where several lights sit close together, their contributions add up. Can you find the bright patch that came from that knot of lights?

Now choose Best of 42. The top right picture still contains 120 dots. Look at the blue picture below it. Most of the deep shadows and bright pools have gone away. The left side hasn't changed.

You can put a number to that difference. Imagine measuring how crowded the dots are in many small neighborhoods across the lake. Some will be busier than average, others quieter. The percentage below the study tells you how much those measurements typically vary compared with their average. With these particular dots and this amount of blur, the variation drops from 43% on the left to about 13.5% on the right.

## Where would you put the next firefly?

Imagine you're placing the dots by hand. You've already placed twenty. I offer you two possible locations for the next one. One is right beside a dot you just placed. The other sits in the middle of a gap. Which would you choose?

That's roughly how the right side works. For each new dot, we try a handful of random positions. At each position we find the nearest dot we've already placed. Then we pick the position that leaves the most room between the two. The Candidates slider sets how many positions we get to try each time. At one, there's no choice at all.

Drop Sample count to 24 and drag Candidates back and forth. Sometimes a few more choices make for a less even result. An early decision changes which gaps are available later, and even the best of several bad choices can land close to another dot.

We also imagine copies of the picture laid side by side, like tiles. A dot just inside the left edge can be very close to a dot at the right edge of the copy beside it. We take that distance into account too.

## What makes the noise blue?

Color the fireflies red. Nothing about the spacing changes. The name comes from a different use of the word frequency.

Run your eye across a picture with a few broad shadows. It might go from light to dark and back again only once or twice. Cross a patch of fine grain and the brightness changes many times over the same distance. The first pattern has a low spatial frequency. The second has a high one.

Blue light has a higher frequency than red light. By analogy, we call a noise pattern blue when it has little of the slow, broad variation and much more activity at fine scales.

The charts below measure those two arrangements of 120 dots. Start at the first bar, which measures some of the broadest changes. The height of each bar measures the strength of the variation, called power. A value of one is what we expect on average from independently scattered dots. In the first band it falls from about 1.15 to 0.06. Now move the highlight to band nine. This time the bar on the right is taller.

That's why blurring the two patterns gave us such different results. A blur is good at smoothing away fine detail. The broad patches in the random picture are big enough to survive it. A regular grid would also spread the dots evenly, but it would give us strong repeating lines at particular spacings and directions. Those runway lights would be back.

## What does that buy us in a game?

Look at the shadow of a railing on a sunny path. At the soft edge, any one point on the ground can see only part of the sun. A game might be able to afford just one test per pixel. Pick one spot on the sun and ask whether the railing blocks it. Each test gives a hard yes or no, but we want a soft gray edge.

If nearby pixels keep testing much the same part of the sun, a whole patch can come out too dark. Artists sometimes describe the result as a dirty shadow. A well-chosen blue noise texture can help neighboring pixels try different locations. A small blur can then turn that fine grain into a smoother edge.

The fireflies demonstrate the spacing behind that idea. A shadow renderer still has to turn its pattern into useful tests of the light. Try judging the result on a moving character as well as a still path. A pattern that looks beautiful in a screenshot can stick to the screen like dirt on a window. Choosing how the samples change from frame to frame is a separate part of the job.
