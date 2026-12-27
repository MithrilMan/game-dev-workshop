## The step between a crate and a wall

Sample the distance at one screen pixel, then at its neighbor. Across a crate silhouette the first sample may hit wood a meter away and the next hit a wall ten meters away. That sudden step is evidence for an outline even when both objects have identical paint.

Slide the crate up against the wall. A small depth difference may now fall below the threshold. On a sloping floor the reverse can happen. Neighboring pixels naturally have different depths. Comparing distances in meaningful units and allowing for viewing distance helps separate slopes from true boundaries.

## Why the emblem disappeared

Study the decorated door in the comparison. A painted emblem can cover half the door and have no measurable effect on the distance from the camera. The outline survives around the frame because the view beyond it is farther away. Painting the emblem white would give a color detector more evidence and leave the depth detector unchanged.

Raise the emblem into a shallow metal relief. A close view may now reveal its sides, yet its depth step could still be too small to trigger the effect. If the goal is to show a selected emblem, a separate selection mask can describe that identity directly.

## Which side owns the ink?

On one side of a silhouette the camera sees the crate. On the other it sees the distant wall. Both pixels can detect the same jump if they compare their neighbors in every direction. Marking both sides makes a broader stroke than marking only the nearer pixel.

That distinction matters around a narrow window. A line extending into the opening can cover a distant target. One extending onto the frame preserves the opening but can hide details of the frame. Test the outline while aiming through the window at several distances. A stroke fixed in screen pixels occupies a larger fraction of a shrinking object.
