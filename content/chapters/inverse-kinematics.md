## Start at the other end

Hold your upper arm still and bend your elbow. Your hand sweeps out an arc. Turn your shoulder and you carry the whole arc somewhere else. Starting with joint rotations and finding out where the hand ends up is called forward kinematics.

Now put a fingertip on the corner of your desk. Try moving your elbow while keeping your finger there. You’ve given yourself the opposite problem. You already know where the end of the chain needs to be. Which joint angles will let it stay there?

That’s useful when a character opens a door. You can attach a target to the handle. As the handle swings around the hinge, the solver gets a new destination for the hand on every frame.

## Find the elbow with two circles

Draw a circle around the shoulder with a radius equal to the length of the upper arm. Wherever the elbow goes, it has to stay on that circle. Now draw a second circle around the wrist target, this time using the length of the forearm.

Where could you put the elbow so both bones keep their length? Look for the places where the circles cross in the drawing below. There are usually two possible answers here. The example uses the lower one.

Move the wrist outwards. Watch the two answers approach each other. When the circles just touch, you’ve used every last bit of the arm’s length.

## Miss the handle by one centimetre

In the 3D example choose Reachable grip. The handle is level with the shoulder. The two links measure 175 and 166 centimetres, so the farthest the hand can travel from its mount is 341 centimetres.

Why does the grip fail long before Handle X reaches 341? The slider gives you a position in the scene. The shoulder sits at −194 centimetres on that same scale. Add the full reach and you get 147.

Leave Handle Y at 14 and try 147, then 148. Watch the elbow straighten and look for the gap reading. Choose Distant grip to make the separation obvious. The crosshair keeps moving and the claw stays behind. The bones keep their lengths.

## Reaching the handle is only half the job

Try the fingertip exercise again. You can often move your elbow a surprising distance while keeping the fingertip planted. In three dimensions the elbow has room to swing around the line from shoulder to wrist. A separate hint, often called a pole target, can tell the solver which way you’d like it to bend.

The example picks one bend in a plane. It doesn’t know where a character’s ribs are or which way the palm should face. For the wider door, check the hand as the door swings open. If the elbow straightens too early, a small step towards the handle may do more for the performance than any adjustment to the wrist.
