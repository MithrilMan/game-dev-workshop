## When every house is already cheap

Imagine a street with a hundred houses. You’ve given each house a much simpler model to use in the distance. The balconies have gone, the doors are painted on and the roofs have just enough shape to catch the light.

You’ve reduced the number of triangles. The game may still have a hundred separate things to check for visibility and prepare for drawing. From the middle of the bay, how often would you need to show one of those houses without its neighbours?

That’s the opportunity behind HLOD. At that distance you can make the street itself the unit you work with. One model can stand in for the row of houses. Farther away, a model of the district could stand in for several streets. Those different scales are what make the arrangement a hierarchy.

## What makes a street look like a street?

In the drawing, start with six separate buildings. Group them in pairs, then in threes, then put all six together. Count the gaps between buildings each time. What tells you that the long wall at the end might still belong to a street?

Here the regular rows of windows survive every merge, even when individual roof heights disappear. If the windows light up at dusk in your game, you could carry that pattern in a single image across the front of the proxy.

## Keep the roofs instead

The 3D study makes the opposite choice. Select Separate towers and follow the steps along the top of the block. Switch to One skyline. The windows are gone and the space between neighbouring towers is solid, yet you can still match the high and low points across the roof.

The view stayed at ten metres. You changed the distance at which the whole group gets replaced. Try setting Merge threshold to eleven metres and bring it down one step. At ten, the study switches to the proxy. The game doesn’t have to build that shape as you sail past. An artist or a tool can prepare it in advance.

This study scales the block to suggest distance and shows one change in the hierarchy. It doesn’t time the renderer. Even a single mesh can take several drawing commands if different parts need different materials.

## Take the ferry all the way in

Suppose a lit window tells players which inn to visit. A perfect outline won’t help them find it. You might keep that light separate so it can turn on at night, even while the rest of the block is a proxy.

Then watch the alley beside the inn as the boat docks. If the alley suddenly opens in a solid wall just as you line up with it, try splitting the group at the alley. You’ve found a useful boundary by looking at what the player needs to see.
