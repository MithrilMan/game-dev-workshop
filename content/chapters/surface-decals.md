## One bullet hole, many possible receivers

At impact, orient a small projection volume along the surface normal. For each visible point inside it, the renderer can compute coordinates on a painted bullet mark. The wall mesh requires no new cut and several hits can use the same source image at different rotations.

Fire near a corner. A deep projection may also mark the adjacent wall or an approaching character. Limit its depth, filter receiving surfaces or reject unsuitable angles. A visible dark center still leaves the physical wall intact, so penetration and collision belong to separate gameplay logic.

## A symbol spanning several bricks

Look at the red mark and its square projection region in the drawing. A point on one brick and a point on the neighboring brick can both sample the same symbol. The projector supplies coordinates across the whole mark. It has no need to know how either mason chose to lay out the original stone texture.

Imagine applying a painted warning to a wall with deep mortar. Let the paint change the color while keeping much of the original surface direction. A moving lamp can then pick out the underlying grain through the pigment. A thick sticker might cover that grain and introduce its own smoother reflection instead.

## What should happen when the door opens?

Project a warning across two sliding doors. If the projection stays fixed in the doorway, both panels can slide through the mark. When they separate, the symbol may appear on a wall behind them if the projection extends that far. The scene looks like light from a projector rather than dry paint.

For a painted symbol, split the mark between the panels and attach each part to its own moving surface. A temporary pool of projected light might deliberately stay in the doorway. Whether a mark is attached to an object or to a place matters just as much as the shape of the texture.
