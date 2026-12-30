## What does the white arrow measure?

Balance a small coin on the very top of the dome. It would lie flat. Now stand a pencil on its point at the center of the coin, at a right angle to its face. The pencil points along the white arrow. In computer graphics we call that direction the surface normal.

If you moved the coin partway down the curved side of the dome, the pencil would tilt with it. But what if you left the coin in place and knocked down the cliff? The pencil would still point straight up. Your view of the sky, on the other hand, would change quite a bit.

This is the distinction between the two arrows. The white one describes the surface under your feet. The orange one tells you something about the space around you.

## Count the gaps, then ask where they are

In the study, we've taken a small patch of level ground and put a large round stone above it. Imagine sending a handful of very thin sticks out from the same point on the ground, like the spokes of an opened umbrella. Some hit the stone. The rest make it all the way to the edge of the umbrella.

Here the sticks are imaginary lines called rays. The green dots mark the ends of the clear rays. The pink dots show where others ran into the stone. Turn the view a little. Some of the rays that seem to run right through the stone actually pass in front of it or behind it.

Choose Stone on left and count the clear rays using the readout. Now switch to Stone on right. In both cases 63 out of 78 get through. If you were trying to decide how sheltered the spot is, that fraction would be a useful clue. It's the kind of information you get from an ambient occlusion calculation.

But suppose you wanted to know which way to look for daylight. A count of 63 gives you no help at all. That's where the gold arrow in the study comes in.

## How do you average a direction?

Imagine each clear ray pulling on a little knot at the center of the umbrella. Every ray pulls equally hard. If one pulls up and to the left and another pulls up and to the right at the same angle, the sideways pulls cancel. Together they pull the knot straight up.

Put the stone on the right. It takes away some of the pulls on that side, so the knot would move up and to the left. The game adds the directions together in just this way. It usually scales the resulting arrow to a standard length. That last step is called normalization. You can no longer read the amount of open sky from the length of the arrow, so it's useful to keep the count as well.

Here's why the direction can make a visible difference. The drawing below shows a slice through two courtyards. In each, a wall blocks three of nine directions. Imagine choosing a color for the paving by looking up the sky color at the tip of each arrow. Which courtyard gets the warmer light?

Move Sky colors through the halfway point. The stone tints come together, then trade places. The arrows stay put because the walls haven't moved. A game can reuse the same bent normals as the color of the sky changes. The drawing makes a single color choice to show the idea. Real stone receives light from many directions at once.

## Can the arrow point straight into a rock?

Try to predict this before moving the slider. Leave Stone radius at 86 centimeters and set Stone position to zero. Now the stone is directly overhead. There are plenty of clear rays around its sides, but every sideways pull has a partner pulling the other way.

The gold arrow points straight up. The readout says that the average hits the stone. Both observations are correct. None of the clear rays had to pass through the stone for their average to point right into it.

Keep the stone centered and shrink its radius to 16 centimeters. Now all 78 rays miss it, even though the average still hits it. The stone is small enough to fit between the directions we chose to test. We can catch that second problem by sampling more densely. Even a perfect count would leave the first problem intact. An average can still point into the middle of an obstacle.

This matters when you put the idea to work. Suppose the only light in a room comes through two small windows with a thick pillar between them. Looking up the lighting in just the average direction could give you the color of the pillar and miss both windows. If the shape of those openings matters, you need more information than one arrow can hold.

Back on top of the dome, the cliff cuts off a broad section of sky on just one side. That's a case where an average is quite helpful. The orange arrow leans out over the valley. The coin under your feet hasn't tilted at all.
