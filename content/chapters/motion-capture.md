## The performance and the skeleton differ

A performer picks up a cup. Cameras or sensors record evidence of movement, and a solving step estimates a coherent pose over time. That performance then has to fit the proportions and joint conventions of the game character. The actor’s reach and the character’s reach may differ considerably.

Watch the instant the fingers close around the cup. A small mismatch that was invisible during the approach suddenly matters. Retargeting, contact constraints and animation cleanup can preserve the intent of the gesture while adapting it to the virtual prop.

## A marker is evidence about a joint

An optical marker on the outside of an elbow sits above the skin. The joint rotates around a point inside the arm. A capture setup can use several landmarks and a calibration pose to estimate where that internal center lies. The drawing connects a few visible points to make the large pose easy to read.

Cover the wrist point with your finger. The remaining landmarks constrain the shoulder and elbow, but several hand orientations can fit them. A solver may use nearby frames and joint limits to choose a plausible answer. A smooth result still needs checking against the performance, especially where a prop hid the actor’s hand.

## Preserve a planted interval

Film a person stepping onto a marked spot and waiting there while the torso turns. During that interval the planted shoe should remain at the mark. If the tracked points wobble around it, investigate the capture or solve. If the solved skeleton stays put and the game character slides, investigate the transfer to its legs and root motion.

Smoothing a track can remove distracting jitter, but too much smoothing can soften the instant a heel strikes the ground. Keep a reference recording of the performance so the cleaned motion retains the timing that made the step look decisive.
