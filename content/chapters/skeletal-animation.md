## Why a sword follows the hand

A character skeleton is a hierarchy of coordinate frames. Turning the shoulder carries the elbow, wrist and fingers along because each child transform is evaluated relative to its parent. A sword attached to a socket on the hand inherits that entire chain.

Play a swing while displaying only the joints and sword. If the blade points the wrong way, check the hand attachment and joint orientation. If the sword travels correctly but the wrist collapses, the problem is likely in how the visible mesh follows those joints.

## What the elbow inherits

Change Shoulder angle and follow the orange wrist point. The whole bent arm swings around the shoulder. The forearm keeps the same bend relative to the upper arm, yet the wrist changes both its world position and the direction in which it points. The clip can create that broad motion by changing a single joint.

Now imagine rotating only the forearm. The hand still follows, but the shoulder remains in place. Information traveling down the hierarchy gives the animator a predictable way to layer a wrist flourish on top of a full swing. Holding the wrist at a fixed point while the shoulder moves requires additional coordination.

## Transfer the swing to a larger character

A tall opponent can inherit the timing of the swing while tracing a wider arc because its arms are longer. If the blade must strike a particular shield, playing identical rotations on both skeletons will rarely give identical contact.

Compare their resting poses before copying animation. One skeleton may describe raising the arm as a rotation about a different local axis. Retargeting accounts for those reference frames and may adapt the reach. Watch the tip of the blade and the planted feet to judge the result, since both have to meet objects outside the joint hierarchy.
