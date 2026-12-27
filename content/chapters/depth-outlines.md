## The step between a crate and a wall

Sample the distance at one screen pixel, then at its neighbor. Across a crate silhouette the first sample may hit wood a meter away and the next hit a wall ten meters away. That sudden step is evidence for an outline even when both objects have identical paint.

Slide the crate up against the wall. A small depth difference may now fall below the threshold. On a sloping floor the reverse can happen. Neighboring pixels naturally have different depths. Comparing distances in meaningful units and allowing for viewing distance helps separate slopes from true boundaries.
