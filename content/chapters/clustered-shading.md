## A lantern down the street

Imagine stopping by a wooden cart near the entrance to the street. You lean down and look between the spokes of a wheel. In the gap you can see a door at the far end of the street, lit by a lantern just above it.

Consider two pixels next to one another on your screen. One shows a piece of wood on a spoke. The other shows the door. In the picture they’re almost touching. In the world they might be twenty meters apart.

That difference can cost a game quite a bit of time. To decide what color to draw the wood, the game needs to work out how much light reaches it. The lantern above the door is a poor prospect. For our example, the artists have given each lamp a range. Beyond that distance the game treats its contribution as zero.

You could go through every lamp in the city, measure its distance to that bit of wood and discard the ones that are too far away. Then you’d do much the same work for the next bit of wood. And the next. How much of that work could you share?

## Give the neighbors a list

First think about a map of the street. Break it up into small patches. For each patch, make a list of the lamps that could light any part of it. Now every paving stone in that patch can start with the same list. A lamp at the other end of the street never even comes up.

Try making one of those lists in the diagram. We’re looking down on a short street with five lamps. Each circle shows the reach of one lamp. Move Cluster depth to the first cell. Only lamp 1 reaches it. Now move one cell farther along the street. Can you see why you’d want to put lamp 2 on the list even though it can’t reach the entire cell?

Pick cell 5. Try naming the lamps before you check the second picture. If you got 3 and 4, you’ve done the main piece of reasoning the renderer needs. Leaving out a lamp that reaches even a corner of the patch could make part of its light disappear when someone steps across the boundary.

## What went wrong at the cart?

A convenient place to start making groups is the screen itself. Divide the picture into small squares called tiles. Think of one tile as a tiny window you can look through. Close to your eye, the window admits a narrow view. Farther away, the same view covers a wider part of the street.

In a simple tiled lighting system, all the pixels in that window can share a list of lights. This works nicely if the whole window looks onto one stretch of wall. But remember the cart. The window that includes the spoke also gives you a view of the door. You have to put the distant lantern on the shared list because some of those pixels really do need it.

Choose One depth slice. We’ve stepped outside the camera so you can see its view from the side. The camera is on the left, looking down the street to the right. Follow the widening strips from the camera. The two white dots mark the wood and the door. The gold circle shows how far the door’s lantern reaches.

The strip containing the two dots turns teal because it touches the circle. Look at the readout for the cart. It says “check” even though you can see a great deal of empty space between the cart and the light.

## Cut the view into shorter pieces

Choose Eight depth slices. Look at the dots again. The camera, the two surfaces and the circle have stayed put. What changed is who shares a list with whom.

The strip is now divided into shorter cells. The cart’s cell lies entirely outside the lantern’s reach, so the cart can skip that lamp. The door still checks it. In three dimensions these groups occupy small volumes extending across the picture and into the scene. We call them clusters. The live example shows a cut through one column of them.

There’s a surprise in the numbers. We went from five highlighted cells to ten. Did we just make things worse? Look at the area they cover. Several small cells fit inside what used to be a single long strip. A lot of the street can now skip the lamp even though the lamp appears on more lists.

## What does “check” actually mean?

Keep eight slices and lower Light reach to 10 percent. The circle no longer includes the dot on the door. Yet the door still checks the lamp. The list made a promise about the whole cell. It never promised that every point in it would receive light.

That last decision belongs to the calculation for the surface itself. Is the point close enough? Does it face the light? If the lamp casts shadows, is there a wall in the way? Clustered shading helps by cutting down how often the game has to ask those questions. Your view through the wheel should look just as it did before.
