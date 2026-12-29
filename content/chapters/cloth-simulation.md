## Why a cape stretches or clips

A cloth simulation tracks many connected points. Attach the top row to a character’s shoulders, let gravity pull the rest and constrain nearby points to resist stretching and bending. Collision shapes around the body keep much of the fabric outside the moving character.

Test a slow turn followed by a sudden sprint. Large changes between simulation steps can carry cloth through a thin collider. Smaller steps, simpler collision shapes or tighter animation constraints can stabilize the result. A very stiff cape may instead need different bending behavior to retain its intended folds.

## A flag held at two corners

Follow the two amber points in the illustration as you raise Wind. They stay in place while the lower rows move sideways. The connecting lines show how attached and free regions can behave differently. This drawing prescribes the shape.

The live flag adds a third pin at the middle of the top edge and solves for the other points. With the wind off, watch the sag between the pins. Gravity first pulls free points down. Each pass brings connected pairs closer to their intended separation. Moving a point to fix one edge can stretch its neighbor, so several passes can make the same fabric hang much more tightly. This solver skips collisions between folds.

Imagine marking one square of the fabric with ink. It can bend out of the picture plane and appear narrow without much change in the length of its edges. A simulation that lets those edges stretch freely can make a canvas banner behave like rubber. Resistance to bending and resistance to stretching control different aspects of the result.

## Give the solver a shape it can represent

A wide cape represented by only a handful of points has very few places to fold. A tiny decorative crease painted into its texture can suggest detail in a still image, but it cannot fold around an elbow or change the outer contour.

Compare the cape from the side during a jump. If it forms a few rigid panels, consider where the mesh needs more freedom to bend. If finer folds exist but slide through the shoulder during fast motion, additional collision checks or smaller updates may be more helpful than another row of vertices.
