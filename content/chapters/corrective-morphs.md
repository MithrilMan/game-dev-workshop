## Restore the shoulder at the top of a reach

A character’s arm looks fine at rest but the shoulder caves in when the hand rises overhead. Sculpt a correction while looking at that exact pose. Store the displacement needed to turn the deformed result into the intended contour and drive it from the joint configuration.

Lower the arm slowly. The corrective shape should fade before it creates an artificial bulge in the neutral pose. A pose-dependent driver can distinguish reaching forward from lifting sideways even when a single rotation component is similar in both movements.

## Keep the change that the pose needs

Imagine bending a character’s elbow until the forearm nearly touches the upper arm. The skeleton has already put the wrist in the right place. What looks wrong is the surface around the joint. A useful correction describes the gap between the deformed sleeve you have and the rounded fold you want at that bend.

Move Correction slowly on the illustration. The arm stays bent while the outer contour fills out. In a working rig the elbow angle might control this amount automatically. If the correction also repeated the arm rotation that was already present, the hand could drift every time the fold appeared.

## Two good corrections can collide

A shoulder rig may include one correction for a high reach and another for reaching across the chest. At a diagonal reach both can become active. If each restores the same missing volume, applying both at full strength can create a lump at the front of the shoulder.

Draw the hand through a circle at shoulder height, then repeat above the head. Watch where the surface changes abruptly while the hand moves smoothly. Adjust the activation ranges or introduce a sculpt for the combined pose. The transitions into and away from a correction deserve as much attention as the fully corrected frame.
