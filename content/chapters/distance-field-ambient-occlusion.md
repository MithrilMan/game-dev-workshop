## Put your eye down on the stone

Imagine a tiny camera sitting in the gold ring on the floor. Point it straight up and fit a lens wide enough to see the whole sky, from one horizon to the other. With the short roof you’d get a big patch of open sky and a slice of the building on the right. Pull the roof out and you’d see a lot more green tile.

In the actual game you’re looking down at the floor, of course. But it’s the view from the stone that explains why it gets darker. On a cloudy day even a patch of sky well off to one side can help light the terrace. Block enough of those patches and you’ll notice the difference long before the roof is directly overhead.

Try Short roof and Long roof. The dial gives you a rough idea of that tiny camera’s view. The gold circle in the middle points straight up. The outer circles look toward the sides. A full blue dot means light can get through from that part of the sky. A small dot means only some of it gets through. With the long roof even the middle circle is empty, but a few directions near the edges are still open. That’s why you can have shade without a sharp line across the floor.

## Would you need a camera on every tile?

A game could spend a great deal of time drawing pictures from all those different viewpoints. For this job it can get surprisingly far with a much simpler question. If you picked a point in the air above the floor, how far would you have to go in any direction before you touched something?

Imagine inflating a balloon around that point. Stop the instant it touches the roof or the wall. The radius of the balloon tells you how far away the nearest surface is. You can move anywhere inside that ball without hitting anything. Out in the open you can cover a lot of ground in one step. Near the corner of the roof you have to tread more carefully.

A distance field gives you that radius at many places in space. One way to build it is to surround a model with a three-dimensional grid and store a distance at each grid point. A signed distance field also tells you whether a point is inside the object. If a truck parks beside the terrace, a game can move the field that belongs to the truck along with it. Suddenly the stone has less sky on that side too.

## What if you can see straight past the edge?

Set Overhang width to 165 cm in the study. The gold ring is 190 cm from the wall. There’s still a gap of 25 cm between a line going straight up from the ring and the edge of the roof. If all we did was follow that line, we’d mark it clear.

But a blue dot in the dial stands for a whole patch of sky. Picture the beam of a flashlight pointing up from the stone. It starts narrow and gets wider as it travels. Some of the beam can hit the roof even while the middle of it continues straight into the sky.

In the drawing, the beam would have a radius of 64 cm at a height of two meters. At the underside of this roof, 155 cm above the floor, its radius is already 49.6 cm. Our imaginary balloon can grow to just 25 cm there. That’s a clue that something is in the way. Pull the roof back in the drawing until the circle fits. Now push it out until it touches the white dot itself.

The live study makes this comparison at several points along each of 25 directions. It keeps the tightest squeeze it finds on each trip and uses that to estimate how much light gets through. Back on the terrace, leave the roof at 165 cm and try both ends of Cone radius at 2 m. The middle dot shrinks as you ask it to cover a wider patch of sky. The roof hasn’t moved. You’ve changed the estimate.

## Walk under the roof and look down

Suppose you’re examining a clue on the paving. You step closer until the roof disappears off the top of the screen. Should the clue suddenly get brighter?

A technique that looks only at the depths in the current picture can lose track of an object that goes out of view. A distance field can still describe that roof. This is a useful reason to keep a representation of the surroundings that’s independent of the player’s camera.

There’s a price to keeping a second description of the world. The example uses a formula for the distance to two simple boxes. A game that stores distances in a grid has to choose how fine to make it. Replace the roof with a row of narrow wooden slats. A coarse grid might miss the openings between them, making the terrace look as dark as it did under solid tiles. If you see that happen, look at the shape stored in the field before you start turning up the light.
