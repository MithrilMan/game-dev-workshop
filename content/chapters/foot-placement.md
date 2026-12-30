## One foot on the curb

A flat-ground walk cycle has both legs expecting the same ground height. Probe the surface beneath each foot and a curb appears as two different target heights. A small pelvis adjustment can let both legs reach naturally before the ankles align with the local ground slopes.

Watch the planted shoe as the character moves forward. Following a fresh probe every frame can slide the foot across a step edge. Use the timing of the authored stance to hold a contact, then release it for the swing so the toe can clear the next step.

## Where is the bottom of the shoe?

Follow the arrow down to the raised step in the diagram. A ground query gives a point on the step, yet the ankle joint usually sits above the sole. Placing the joint directly at the hit would bury much of the shoe. The target needs an offset consistent with the boot and its orientation.

Test a character wearing thick boots and another in sandals on the same stairs. If one set of feet sinks by a constant amount on every step, inspect the sole offset before changing the leg solver. If only the toes penetrate on sloped ground, investigate the orientation of the target instead.

## A stair edge has two answers

Pause with the ball of the foot over the next tread and the heel over empty space. A probe under the heel can report the lower step. A second probe under the toe can report the higher one. A rigid shoe cannot follow both heights as though the step were a smooth ramp.

Use the intended contact to decide which part supports the weight at that moment. A toe pushing off can tolerate a raised heel. A descending heel strike needs a different pivot. Watch how the foot rolls through the edge and whether the pelvis responds smoothly to the changing support.

## A planted foot on moving ground

On a moving platform, a motionless ankle can be a sign of foot sliding. Compare the sole marker with the diamond on the tread at ticks 0, 6 and 12. Both boots begin and finish the plant at the same spot. Which one moved across the tread in between?

Foot locking needs a frame of reference. Store the plant in the support’s coordinates, then transform it back into the world for the leg solver each tick. On stationary ground this gives the same target as keeping the initial world point. At lift, release the lock. Move the tread under the boot again and the free swing should be independent of that motion.

## Is the turn late, or is the foot still planted?

At 60 ticks per second a pose search interval of six ticks spans 100 ms. A turn requested at tick 1 reaches the next search at tick 6, five ticks later. The selected path can change while the right foot is still committed to this step. The search chooses a clip. Contact timing determines when to free the foot.

Request the turn for ticks 1 through 4 only. With the slower search, both samples straddle the brief request and the character never selects the turn. Searching every tick catches it. Neither search changes the lift at tick 12. A real game might buffer input, blend the new pose or deliberately interrupt the plant to make a faster turn.
