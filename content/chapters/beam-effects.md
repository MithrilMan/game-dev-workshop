## A platform that needs power

Suppose you're building a lift in a fantasy game. There's a crystal on a pedestal beside the shaft. As soon as the player activates it, the platform begins to rise. You want someone seeing this room for the first time to understand that the crystal is powering the lift. How would you show that without stopping the game to explain it?

You could make the crystal glow. That tells the player something happened to the crystal. Run a beam of light from it to a gold socket on the platform and you've told them something about both objects. You can even suggest a puzzle. What might happen to the lift if you put something between the crystal and the socket?

There's a small trap in building that effect. Say you ask the game where the socket is when the lift starts moving. You draw the beam to that point and leave it there. It looks perfect for exactly one frame. Move the lift in the illustration below and watch what happens next.

## What does the beam have to remember?

Press Play in the study. The crystal stays on its pedestal while the gold socket travels up the rail. Watch the white spot at the end of the blue line. It rises with the socket, even as the line changes angle.

A game artist can mark a spot on a model where another effect should attach. This attachment point is often called a socket. It travels with the model, just as a button travels with the front of a coat. Every time the game draws the connection, it can ask where the two attachment points are now. For a straight beam, those positions give it everything it needs to draw the line down the middle.

The line still needs some width to show up on screen. One common trick is to stretch a narrow strip of triangles between the points and turn the wide face toward the camera. A bright stripe down the center can fade toward transparent edges, giving the impression of a glowing core. The lift study uses small round tubes instead, so you can turn the view and inspect the path from the side.

## How do you bend the beam without losing the target?

Choose Direct beam. Imagine marking the middle of the line with a pen. Now push that mark up a little, keeping both ends in place. If you draw through the mark, you get a bend. Put a whole row of marks along the line and push each one a different distance. You're most of the way to drawing a lightning bolt.

Try Jagged arc. Here the game joins 25 points, making 24 short sections. The two end points sit exactly on the contacts. The points in between can wander up, down, toward you or away from you. The closer they are to a contact, the less freedom they get. This keeps the bolt from turning sharply just as it leaves the crystal.

Look at the gold dots. They trace the straight route the beam could have taken. At a target height of 80 centimeters the contacts are about 4.89 meters apart. With Arc jitter all the way up, the glowing path covers about 8.20 meters. Rotate the view to see some of the detours that are hard to pick out from the front.

Now press Play with the jagged shape selected. You can watch the whole path stretch and tilt with the lift. The study deliberately repeats the same bends so you can follow one of them. A lightning artist might change the pattern every few frames to make the discharge flicker.

## Did anything actually travel down that line?

Imagine a little spark leaving the crystal and taking half a second to reach the socket. You could animate that spark along the beam. The platform could start moving straight away, wait until the spark arrives or ignore the spark entirely. Drawing the connection and deciding when power reaches the lift are separate jobs.

This also explains a useful difference between a beam and a trail. Imagine tying a glowing ribbon to the lift and letting it hang in the air wherever the lift has just been. As the platform rises, that trail would trace a vertical line up the shaft. The beam keeps pointing back at the crystal because the far end is still attached to it.

Return to the flying ship. If the beam is supposed to drill into one particular plate, put its end on that plate and follow the ship. If the gun is fixed and the ship flies past it, the hit should slide along the hull and eventually miss. The artwork can be identical. What makes the shot believable is choosing which two points the beam really connects.
