## Why a cape stretches or clips

A cloth simulation tracks many connected points. Attach the top row to a character’s shoulders, let gravity pull the rest and constrain nearby points to resist stretching and bending. Collision shapes around the body keep much of the fabric outside the moving character.

Test a slow turn followed by a sudden sprint. Large changes between simulation steps can carry cloth through a thin collider. Smaller steps, simpler collision shapes or tighter animation constraints can stabilize the result. A very stiff cape may instead need different bending behavior to retain its intended folds.
