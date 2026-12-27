## One bullet hole, many possible receivers

At impact, orient a small projection volume along the surface normal. For each visible point inside it, the renderer can compute coordinates on a painted bullet mark. The wall mesh requires no new cut and several hits can use the same source image at different rotations.

Fire near a corner. A deep projection may also mark the adjacent wall or an approaching character. Limit its depth, filter receiving surfaces or reject unsuitable angles. A visible dark center still leaves the physical wall intact, so penetration and collision belong to separate gameplay logic.
