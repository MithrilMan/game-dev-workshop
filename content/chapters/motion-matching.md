## Choose the next footfall from a library

A running character receives a sharp left input halfway through a stride. The system can search recorded motion for frames with a compatible current pose, similar foot velocities and a future path bending left. A good match provides a natural entry into a turn already performed by an actor.

Give the desired path too much weight and the chosen pose may jump. Favor the current pose too strongly and steering feels sluggish. Try a turn at several points in the stride. Gaps in the recorded library often appear only when a particular foot is planted.

## Why the nearest pose can be a poor choice

Two recorded frames show a runner with the left foot ahead and the right heel raised. In one, the runner is accelerating. In the other, the runner is about to plant hard and stop. A search based only on joint positions can consider these nearly interchangeable even though their next few frames imply opposite intentions.

Including velocities and samples of the future trajectory gives the search additional evidence. During play the game estimates the desired future from current movement and input. For the recorded library it can inspect what actually happened in the frames after each candidate.

## What changes at the switch?

Move Desired turn gradually through the diagram. A highlighted path changes when a different candidate better fits the amber points. The diagram isolates trajectory choice. In the live search, keep the desired turn straight and change the leading foot. The straight clip starts on the left foot. Asking for a right lead can make a turning clip win, even though its path misses the straight request. A complete search also considers the current body state and can discourage needless changes when the current clip is already close.

Try a recorded library containing only gentle curves and ask for an immediate reversal. The closest continuation can still take several steps to turn. A transition blend can smooth the join and a small warp can align a step, but a convincing hard stop may require recording the missing braking action itself.
