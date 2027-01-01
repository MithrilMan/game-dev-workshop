## Imagine laying a ruler along the road

Put a stake every hundred metres, all at the same height. At each stake balance a ruler and tilt it by a random amount. Near a stake, draw the road along its ruler. As you walk towards the next stake, gradually give its ruler more say in where the road goes.

The two rulers might point uphill towards each other. You'll get a crest somewhere in between. Turn them both the other way and you'll get a dip. The important part is how gently one ruler hands over to the next.

## From a line to a landscape

That's the idea behind Perlin noise in one dimension. The tilt is a gradient. On a field, each corner of a grid square gets a direction of steepest climb. A point inside the square gets a height suggestion from each corner. A smooth blend lets you cross into the next square without hitting a crease. Ask again at the same spot with the same grid and you get the same answer.

In the drawing, follow the dotted outline as you raise Fine detail. Two shorter sets of hills are being added to that first shape. Can you still find the main valley?

## Decide how bumpy the drive should be

Choose Base ridge and change Persistence. Nothing should happen yet. Each layer of noise is called an octave, and persistence tells the next layer how strong to be. So far there's only one.

Choose Layered ridge. Here each octave packs twice as many hills into the same distance. With persistence at 65 percent, the second has 65 percent of the strength of the first, the third about 42 percent. Turn persistence down and watch which ridges survive.

## Take a look at the road surface

The experiment moves points on a mesh with a fixed spacing. Eventually a whole bump could fit between two points. For a drivable road I'd use the broad shape for the ground and put the finest grit in the material. The tyres can follow the hillside without bouncing over every speck.
