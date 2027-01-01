## Ask a question along a line

A ray has a starting point and a direction. Send one from your eye through a pixel and several objects might lie along its path. Which would you see?

Move Sphere position in the drawing. At first the ray reaches the box. Slide the sphere across its path. The box is still there and the line still points towards it. For an opaque surface the closest hit wins.

## Let the surface decide what happens next

Choose First hit. Follow the line to the first mirror. Imagine a short stick sticking straight out of the surface at that point. A reflected ray leaves at the same angle to that stick as the incoming ray made on arrival.

Predict which way the line should turn, then choose Continue the ray. The first stretch stays put. Each new segment starts just off the last surface so a tiny rounding error won't register an immediate hit on the same spot. Change Ray angle a little. How far along the chain can you get before the path changes dramatically?

The experiment intersects spheres and room boundaries. It draws the path so you can inspect the geometry. To show the actual red ball in a mirror we'd still have to calculate the light coming back along that path.

## When can we stop?

Imagine testing whether a lamp two metres away can light a desk. A single opaque blocker anywhere in those two metres answers the question. A wall three metres away is irrelevant.

A game can save more work by grouping nearby objects inside boxes. Miss a building's box and you can skip every chair inside it. Enter the box and you'll need a closer look. That's one reason a game can afford to trace selected shadows or reflections even when it draws the rest of the picture another way.
