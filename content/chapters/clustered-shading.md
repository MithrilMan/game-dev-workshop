## Sort the lanterns by where their light reaches

Divide the view into screen tiles and then divide those tiles into depth ranges. A lantern near the camera and another far down the street may occupy the same screen tile yet reach completely different surfaces. A separate light list per three-dimensional cluster can keep those candidates apart.

At shading time each surface consults its cluster’s list and evaluates the remaining lights. A large lamp may belong to many clusters. Inspect the distribution of list lengths in a dense scene. The cost of building and storing the lists has to earn its place through cheaper shading.
