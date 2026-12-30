## Follow a spark through the floor

A fast spark can move from above a thin floor to below it between updates. Testing only the new position may find empty space on both sides. A swept test along the traveled segment can detect the crossing and estimate a contact point.

At contact, the surface normal separates the component of velocity heading into the floor from motion along it. Reverse and reduce the incoming part for a bounce, then damp the sliding part for friction. Screen-depth collision is cheaper in some systems but cannot reliably catch a floor hidden by other geometry.

## Read the arrows component by component

Move Restitution in the diagram. The cyan arrow reaches the same horizontal position while its vertical extent changes. On a level floor the horizontal direction lies along the surface. The component perpendicular to the surface is the one that must reverse for a rebound. A tilted ramp would rotate both of those directions.

At a restitution of one half, an ideal collision returns half the incoming speed along the normal. For a vertical drop under constant gravity, the next rise is only a quarter of the original drop height. This squared relationship is why a modest reduction in speed can make a shower settle so quickly.

## Compare the diagram with the sparks

In the live trajectory, raise Friction to 100% and leave Restitution high. The spark still rises, but now it lands on the contact point because the floor has taken away its sideways speed. At zero restitution the drawing stops at contact even if some horizontal motion remains.

Open the Effect lab and start with Bounce near zero. Watch where sparks stop rising after their first contact. Raise the control and follow the fastest ones. The lab keeps gravity fixed while changing how strongly each spark leaves the floor. Each impact in that shower keeps 78% of the sideways speed. The paired diagram assumes a frictionless floor.

A useful engine test fires one particle vertically and another at a shallow angle onto the same plane. Compare the height after contact with the distance traveled along the floor. A particle that rebounds correctly but slides too far points to tangential damping as a separate decision.

## Follow a spark through the floor

A spark crosses the front of a plate at 9 ms. If you inspect its position every 10 ms you catch it inside. Try every 8 ms. One sample falls just short and the next is already past the plate. A swept test intersects the whole segment and reports that earlier entry when the update finishes. The replay deliberately lets the spark pass through so a bounce cannot disguise a missed detection.

Now hold the simulation fixed and reorder two snapshots. At arrival three the older snapshot can put the spark back inside the plate. Rejecting that snapshot removes the rewind. The newer state still records that contact happened even though the display never showed it inside. When debugging, compare the first disagreement in simulation time and display time before checking the final position.
