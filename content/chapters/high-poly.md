## Where to spend a million faces

An engraved breastplate can have individually modeled rivets, dents along the rim and deep cuts in a crest. That geometry lets an artist judge how each detail catches light and gives a baker a surface to measure when creating maps for a simpler mesh.

Think about the destination of each feature. Fine scratches may survive as changes in shading. A raised crest that breaks the outline needs enough geometry in the final asset to preserve its profile. The production sculpt and the object eventually seen by the player can have very different budgets.

## Density belongs to a particular feature

Compare the fine cuts around the edge in the drawing. A narrow notch needs points on both lips and enough points inside to describe its depth. Adding hundreds of triangles to the flat region beside it cannot help if the edge still crosses the entire notch in one straight line.

Take one lion curl from the shoulder plate and imagine slicing it across its width. A simple semicircle might need only a few points in the source model. A curl folding back on itself needs an underside, a small gap and a second ridge. Even a very dense patch can fail if its points are all on the front.

## Which information reaches the player?

Light the source from the side and compare it with a baked version from the intended camera. Watch the highlight run over a rivet. A normal map can reproduce much of the changing highlight, while the actual rivet can also hide the engraving immediately behind it.

Repeat the inspection on the smallest texture size expected in the game. If several source ridges now occupy one texture sample, their individual forms may be lost in filtering. The artist can group them into broader ridges, enlarge the allocated texture area or retain the source for a closer asset. The useful density depends on how the result will be delivered.
