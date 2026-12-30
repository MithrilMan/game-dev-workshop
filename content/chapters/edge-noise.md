## Why the circle looks wrong

Take a look at the first treasure map. The edges of the paper are brown, bits of the rim still glow and there’s a great black hole where most of the route used to be. Yet the hole looks remarkably tidy for something a fire made.

It’s easy to see how a game might produce that shape. Pick the spot where the paper caught fire. For each point on the map, measure how far it is from that spot. If it’s less than ten centimeters away, the paper is gone. Everywhere else, keep the map. Every point exactly ten centimeters away sits on a perfect circle.

Now imagine drawing that circle in pencil. You want to tear along the line by hand. You’ll go a little wide here, leave a bit of paper sticking out there. If you hold the map at arm’s length you’ll still recognize the circle. Look closely and you can tell how it was made.

## How far can a tear wander?

Give the game a second picture the same size as the map. Imagine patches of light and dark pouring into each other like clouds. A light patch gives the fire permission to go a little farther. A dark patch holds it back. A middle gray leaves the original circle alone.

This smoothly varying pattern is a kind of noise. Nearby points tend to get similar values. That’s why a little tongue of fire can eat into a whole stretch of coastline. If each pixel made an independent coin toss instead, you’d get a spray of pinholes.

In the drawing, set Offset strength to 25%. At this setting we allow the pattern to add or subtract at most one centimeter. What happens to a spot eight centimeters from the center? Even if the fire falls a full centimeter short, it reaches nine. That spot is gone. A spot twelve centimeters away is safe even if the fire reaches eleven.

Only the orange ring is in doubt. Its inner and outer limits tell you where to look for surprises. The actual cut can turn back well before it reaches either limit.

## One big bite or a hundred little ones?

In the demo, choose Broad bites. The first map is your pencil circle. On the second map, look at the coast on the left and the X near the bottom right. Try to follow the edge with your finger. Now switch to Fine bites. You may have to lift your finger to trace all the little holes.

We kept the same maximum reach in both pictures. What changed was the size of the patches in the noise. Imagine laying a square grid over the map, giving each corner a random shade and blending between corners. The control called Cells across the hole counts how many grid squares fit across the original twenty-centimeter opening. With three cells the shades change gradually over long stretches of paper. With twenty-seven, a light patch and a dark patch can fit quite close together.

Try reducing Offset strength to zero. Now move the cell count from one end to the other. The pattern is still there, but it has no say in how far the fire gets. Both holes stay round. Bring the strength back up and watch the coast again.

## Can you save the treasure?

Suppose the nearest stroke of the X is twelve centimeters from the center of the burn. You want a ragged edge, but the player has to know where to dig. Would you make the noise pattern finer?

Small patches can still be very bright. A single bright patch under the X might be enough to take a bite out of it. At full strength the fire can reach fourteen centimeters. At a quarter strength it can reach only eleven. That gives the mark a centimeter to spare in this example.

There’s one last trick to making the result convincing. Follow the orange embers around a notch. They turn with the cut. The game already knows how close each point came to burning away, so it can use that same answer to color the surviving sliver of paper along the edge.

If you animate the fire spreading, keep the pattern attached to the map and increase the radius over time. That lets the same stubborn patch of paper hold out for a moment as the rest of the edge goes past. The player gets a glimpse of fire working its way through the sheet, even though the game never simulated a single flame.
