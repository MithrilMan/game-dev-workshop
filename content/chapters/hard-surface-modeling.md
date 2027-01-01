## Start with the space between the parts

Try bending your elbow while holding a book against the inside of your arm. It doesn’t take a very thick book to get in the way. Now look at the gap between the white plates on the mechanical arm above. You can learn something about the joint just by looking at the space the artist left empty.

The same question comes up when you build a supply case for a game. The lid is rigid, the box is rigid, yet the two together have to move. Before you spend time on screws or chipped paint, make a shallow box and a slab for the lid. These simple shapes are enough to try the opening motion.

## How can you tell which piece comes off?

Look at the plain casing below. If you had to get inside it with a screwdriver, where would you start? Now trace the angled line around the inset panel on the second casing. You can follow it almost all the way around the part you’d expect to lift.

The screw heads suggest what holds the panel down. The pair of orange hinges suggests which edge would stay attached. The seven narrow slots inside the boundary have a different job. They suggest air can get through the panel. Imagine removing the screws and lifting the cover. Which of those details would come with it?

## Find the point that barely moves

Try the simpler hinged case in the live example. Turn it until you can look along the two gold cylinders at the back. Start with the lid closed and open it slowly. Follow the little gold latch at the front. It sweeps through a long arc. Now do the same thing while watching the back edge of the lid.

A line through the centres of those cylinders is the axis of rotation. The farther a point is from that line, the farther it travels for the same turn. The two cylinders stay with the box. The latch, the main slab and the darker panel underneath all turn together.

Keep going past 90 degrees. The lid is now reaching behind the case. Even if the hinge clears the rim, what happens if a level designer puts the case flush against a wall? A game can play this exact rotation through solid scenery. The example has no collision test to stop it. That’s why it pays to try the motion in the space where the player will actually use it.

## How much of a slot needs to be real?

Go back to the vents in the drawing. For a prop high on a wall, dark strokes in a texture may be enough. Put a spinning fan behind the panel at eye level and the player could reasonably expect to see the blades flicker through the openings.

One way to model such a slot is to push a narrow solid through the panel and subtract the volume where the two overlap. Modeling tools call this a Boolean difference. Stop the cutter partway through and you get a recess. Take it all the way through and you get an opening.

A small bevel replaces a sharp edge with a narrow band of faces that can catch the light as you walk past. Leave enough material between adjacent slots for those bands. If the panel can open, look at its underside as well. That’s the view you bought yourself by making the hinge work.
