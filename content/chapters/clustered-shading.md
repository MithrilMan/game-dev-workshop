## Sort the lanterns by where their light reaches

Divide the view into screen tiles and then divide those tiles into depth ranges. A lantern near the camera and another far down the street may occupy the same screen tile yet reach completely different surfaces. A separate light list per three-dimensional cluster can keep those candidates apart.

At shading time each surface consults its cluster’s list and evaluates the remaining lights. A large lamp may belong to many clusters. Inspect the distribution of list lengths in a dense scene. The cost of building and storing the lists has to earn its place through cheaper shading.

## A cart in front of a doorway

Suppose a cart stands two meters from the camera and a doorway twenty meters away is visible through its spokes. Both can contribute pixels in a single square of the image. A lantern on the cart reaches three meters. A second lantern hangs just inside the doorway.

A list built for the whole square may include both lights. Divide the square’s viewing volume into near and far regions and the two lanterns can fall into different lists. A shader drawing the doorway can then skip the cart lantern before doing any work to evaluate its color or direction.

## A candidate still needs a test

Move Cluster depth in the diagram and watch when a colored circle first touches the violet cell. The touch is enough to put the light on a conservative list. Most points in the cell may still lie outside that circle. In the live study, hold Light reach fixed and raise Depth slices. Compare the total area highlighted before looking at the count. More small cells can be touched while covering less empty space. The illustration shows a flat slice through the selection process. A real light volume can also miss a cluster in depth.

A lantern just across a wall might pass all of these distance tests. A shadow test can still be needed to decide whether its light reaches a particular point. Crowding dozens of lanterns into one tiny room leaves a long list even when the rest of the city is cheap to shade.
