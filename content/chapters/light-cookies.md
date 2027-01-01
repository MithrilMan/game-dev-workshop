## Start at the corner of the room

Look at the patch of orange light where the wall meets the floor. Pick one petal and follow it across the joint. The petal stretches out as it crosses the tiles. You can almost point to the window without seeing it.

Painting the pattern on the stones could work for a still. Now imagine a guard walking through that patch of light. For a moment you’d expect to see orange petals on the guard’s coat too. How can the pattern find its way onto an object that wasn’t there when you painted the floor?

## Give the image to the light

In the drawing, compare the two pools on the floor. Both lamps send light into a cone of the same size. In the second one we’ve put a little image of a grate partway down the cone. Add a few bars and follow one dark stripe from that image to the floor.

The stripe widens because the beam spreads as it travels. In this example the floor is twice as far from the light as the little image, so each gap on the floor is twice as wide as the bar that made it.

The renderer can do this without putting a grate in the scene. When a point on the guard’s coat receives light from the lamp, the renderer finds the corresponding place in the lamp’s image. A bright part lets the coat receive the light. A dark part cuts that contribution down.

## Follow one stripe over the stonework

The small square at the top left of the live view is the actual pattern used by the spotlight. Choose Down to the right and trace one stripe until it reaches a projecting pillar. It crosses the pillar at a different depth from the wall behind it.

Switch to Up to the right. The stripes turn in the little square and across the stonework together. Now increase Grate frequency. You’re packing more repeats into the same image, so the bands get narrower. The demo draws a new texture for the light each time. There’s no hidden metal grate.

## What colour is a gap in the beam?

Imagine a second, blue lamp lighting the same room. Under one of the dark bars the guard’s coat could look blue. The cookie has taken away the orange lamp’s contribution and left the other light alone.

If the player can pick up the orange lamp and carry it away, decide what should move with it. A pattern built into a lantern belongs on the light. A rose window belongs to the building. When the player can test that difference, the window may be worth building after all.
