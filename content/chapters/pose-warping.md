## Fit a stride to the distance traveled

A run clip was recorded at one speed. Slow the game character without changing that motion and its feet travel too far during each stride, sliding along the ground. Stride warping modifies the reach of the legs to fit the distance the character actually covers.

Orientation warping addresses a different mismatch by adapting the lower body to a travel direction while the upper body can keep aiming forward. Check the extremes of either adjustment. Very short steps or sharp twists often need another source animation to retain believable weight.

## Keep the sights on the doorway

Imagine the player walking sideways around a parked car while aiming into a doorway. Change Travel angle in the diagram. The footprints and their direction turn together while the aim stays fixed. To preserve both intentions a character rig can rotate the lower body towards travel and distribute an opposing adjustment along the spine.

Try keeping the chest rigidly forward and taking a very large sideways step. The hips quickly reach an awkward angle. A recorded strafe gives the system a better starting point for that part of the movement range. Smaller adjustments can then fill in directions between recorded clips.

## Check the ground under a stance foot

Mark the heel position at the start of contact. The character advances during the next few frames, so the foot must travel back relative to the body far enough to stay on its mark. If the character advances less than expected, the animated foot can drift backwards in world space.

A stride adjustment changes that relative travel. Speeding up the entire clip would also change arm swing, head movement and the duration of contact. When the character must keep time with a piece of choreography, changing the distance of each step can preserve a rhythm that changing playback speed would lose.
