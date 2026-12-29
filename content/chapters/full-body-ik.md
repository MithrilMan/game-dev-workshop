## Reach high without losing the floor

A character stretches to pull a lever while one hand braces against a wall. Both feet should stay planted. With the shoulders fixed, an arm solver can run out of reach. Moving the whole torso to close that gap can pull the bracing hand off the wall or lift a foot. A full-body solver can distribute the effort across the spine, pelvis and limbs.

Move the lever farther away and the constraints eventually conflict. Priorities and allowed joint ranges determine which targets give way. A believable reach may need a heel to lift or a new step, decisions that still require coordination with the animation and gameplay systems.

## Decide which contacts can give way

Look at Body shift in the illustration. Follow the cyan feet first, then the shoulder. The foot targets stay fixed while movement higher in the chain brings the hand closer to the marker. In a real pose the knees and ankles can bend to permit that change while keeping the leg lengths fixed.

A solver needs guidance about which motion to prefer. A stiff spine and flexible shoulders produce a different reach from a loose spine and tightly constrained shoulders. Both might put the wrist on the same spot. The movement of the chest and head tells the player how much effort the reach required.

## Does the stance still make sense?

Try to picture the character leaning over a wide counter to reach a key. At some point the fingers can touch the key while both feet remain geometrically fixed, yet the body looks ready to topple. Matching target positions alone does not establish that the forces under the feet could hold the pose.

Let the free hand brace against the counter or move one foot forward. Either change introduces a new support for the reach. This is a useful dividing line between solving the current set of joint targets and choosing the next action the character should take.
