## A mirror small enough to fit inside a pixel

Picture a patch of brass covered in tiny flat mirrors. Each one, called a microfacet, sends the strip light in one particular direction. To see the strip in a mirror, you need its tilt to be just right. Tip it a little and the reflection misses your eye.

Start with the flat row in the drawing. All five rays arrive together and leave in the same direction. Raise Roughness and follow just the two outside rays. Would someone standing off to the side have a better chance of catching one now?

## Counting the mirrors you can't see

The shader, the program that works out the colour at this spot, can use a statistical description of those tilts. It knows the directions to the viewer and the lamp. The tilt it needs faces halfway between them. How common is that tilt on this finish?

On polished brass most mirrors face almost the same way. Get the angle right and a great many send light to your eye. On scuffed brass fewer line up perfectly there, but now you can catch the light from more places across the buckle. The model also estimates how much light reflects at that angle and how many mirrors their neighbours hide from the light or from you.

## Watch a reflection lose its shape

Select Smooth conductor. A conductor here is bare metal. Find a bright panel in the sphere and pick out the dark gap next to it. Before switching to Rough conductor, predict what will happen to that gap.

Only Roughness changes. The reflection spreads into the gap as its brightest part loses definition. Try lowering Environment. How easy is it to judge the finish once the panels disappear?

## Choosing a finish

For a well worn buckle I'd try a rough body and polish the raised edges where hands rub against them. Both parts can stay metallic. If I wanted the player to recognise a particular gouge, I'd draw that detail into the surface as well. A distribution of tilts can't tell you where a single scratch runs.
