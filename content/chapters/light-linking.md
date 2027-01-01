## When aiming the lamp isn’t enough

Imagine trying to light one owl with a narrow spotlight. You could aim it at the owl’s face and shrink the cone until it just misses the second statue. Now put an outstretched wing on the first owl. Can you still catch the tip of the wing without lighting its neighbour?

In a renderer that supports light linking you can give that lamp a list of objects. When the renderer works out the lighting for a surface, it checks whether the object is on the list. An object allowed to receive that light is called a receiver.

The selection is useful even if the two owls are the same distance from the lamp. One can receive the warm accent and the other can keep the cooler lighting it already had.

## Change the guest list

In the drawing, compare the ordinary lamp with the linked one. Start at None and go through Left, Right and Both. The arrows show which figures the lamp can affect. Notice that you can get the result in the first picture simply by including both figures.

In a game, being on the list gives the light permission to contribute. You may still need a clear path to the lamp, and a surface turned away from it might receive very little direct light.

## Give each lamp its own list

Choose Both on left in the live example. Follow the gold and blue lines from the two lamps. They meet at the faceted object on the left. The knot on the right gets neither contribution.

Switch to Split receivers. Only the cool link moves. The left object loses its blue tint and the knot picks it up. Try sending the warm link to the right as well. Can you put both colours on the knot without moving either lamp?

The model draws each link and adds the selected colours to the object’s material so you can see exactly which choices are active. It doesn’t calculate whether one object casts a shadow on the other.

## What happens when the owl moves?

Imagine the unlit owl sliding in front of the lantern as the door opens. Should its shadow sweep across the glowing owl? Some renderers let you choose which objects can block a light separately. That control is called shadow linking.

For the secret door, try watching the whole opening animation. If the light is a magical clue, you might want the glow to survive the crossing. If it’s meant to look like ordinary lantern light, a passing shadow could be the detail that makes the movement convincing.
