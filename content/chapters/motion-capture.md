## What did the cameras actually see?

Put a small reflective marker on the outside of your elbow and bend your arm. The marker travels with your skin. The point your arm rotates around is somewhere inside it. That little difference matters when you want to animate bones.

In one common optical setup, several cameras see the same markers from different directions. Together those views let the system estimate where the points are in three dimensions. A calibration pose helps establish how the markers relate to the performer’s skeleton. From there, software estimates a sequence of joint poses that fits the measurements. Animators call that step the solve.

## Could two poses fit the same dots?

Move Capture time in the drawing. Watch the two points that rise past the shoulder. Now look at the connected arm. The lines show one interpretation of the points.

Rest your own elbow on a table, hold your forearm upright and turn your palm away from you. How much did the positions of your elbow and wrist change? A single point at each joint can tell you where the forearm goes while leaving you guessing which way the palm faces. Extra markers can help resolve that ambiguity.

## Where did the reach fall short?

The live study uses 21 invented samples so you can examine one part of the transfer. Choose Matching reach. Look for the cyan wrist at the gold target. Now choose Shorter arm. Both figures are still on sample 17. The upper arm and forearm still point the same way. Follow the gap from the wrist to the target.

Take Arm scale past 100%. The hand now reaches too far. Applying motion to another skeleton is called retargeting. Copying the angles alone works beautifully in this example right up to the moment the hand has to be in a particular place.

## Put the cup back

Compare the performer, the solved skeleton and the game character at the instant of contact. If the solve already misses, check whether the shelf hid a marker. If only the game character misses, you could guide its hand to the cup with inverse kinematics. For a very short character, try a different performance. Reaching up on tiptoe might be the most convincing part of the shot.
