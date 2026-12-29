## Let the camera arrive a little late

A runner turns a corner. A camera that snaps to every change can make the environment jerk, while a camera that approaches the desired position over time reveals a little of the runner’s acceleration. The gap grows as the target moves away and closes when the target stops.

Try a fast reversal near a wall. A long catch-up can put the player behind scenery or outside the useful part of the frame. Limit the separation, account for collision and reset accumulated lag after a teleport so the camera avoids crossing an entire level.

## Why the gap grows before a stop

In the driving study set Smoothing high and advance Turn progress. The car keeps gaining ground while the camera catches up. The wider the gap, the faster this follower moves. At a steady target speed the gap can approach a constant size. The study ends during travel, so use the next comparison to reason about stopping.

## What happens after a stop?

Move Elapsed time in the diagram and follow the gap between the amber target and the view center. The largest change happens early in the approach. Near the end the camera has less distance left to travel and can settle gently without an abrupt brake.

One way to author that feel is to halve the remaining separation every tenth of a second. If the camera starts four meters behind its intended position, it will be two meters behind after the first interval, then one, then half a meter. This example approaches its destination without overshooting. A spring model can continue past the destination and swing back if it has enough momentum.

## A delay the player can feel

A fixed fraction applied on every frame changes the camera behavior with the frame rate. A machine drawing twice as many frames performs twice as many reductions in the same second. Basing the fraction on elapsed time helps the camera return at a consistent speed.

Try moving the character with the view direction fixed, then looking around while standing still. You might want the follow position to ease after a sprint while aiming responds immediately. Treating those two motions independently can preserve the sensation of weight without adding an unwanted delay to the player’s look controls.
