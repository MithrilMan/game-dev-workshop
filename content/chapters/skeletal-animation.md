## Why a sword follows the hand

A character skeleton is a hierarchy of coordinate frames. Turning the shoulder carries the elbow, wrist and fingers along because each child transform is evaluated relative to its parent. A sword attached to a socket on the hand inherits that entire chain.

Play a swing while displaying only the joints and sword. If the blade points the wrong way, check the hand attachment and joint orientation. If the sword travels correctly but the wrist collapses, the problem is likely in how the visible mesh follows those joints.
