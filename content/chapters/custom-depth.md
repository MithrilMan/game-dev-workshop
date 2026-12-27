## A second record of a hidden object

The main depth buffer at a wall pixel contains the wall. A character standing behind it leaves no visible depth there. A separate depth pass restricted to selected objects can record the character’s distance at that same pixel, leaving both measurements available to a later effect.

Compare the two distances to decide where the selected object is hidden. Compare neighboring selected depths to find its border. If two selected characters overlap, the extra buffer usually retains only the nearer one at each point. Additional layers need a different representation.

## Three pixels across a doorway

Suppose the first pixel lands on a wall three meters away. A selected ally stands eight meters away along that same view direction. Express both depth values as distances from the camera. The gap between three and eight tells the effect that the ally lies behind the wall.

The next pixel looks through the open doorway at the ally. Both measurements now agree within the precision of the two passes. The third pixel sees only the far room. The selected pass has no ally there, so the clear value in that buffer must be recognized as empty. Treating every empty pixel as a very distant ally would tint the entire wall.

## Distance and identity

Look at the separate views in the diagram. You can reconstruct the hidden outline because the wall did not participate in the selected pass. Put the wall in that pass too and its nearer surface can overwrite the very information the effect was meant to retrieve.

Two selected figures at the same distance can produce identical depth values. To show a blue teammate and a gold quest giver, a rendering system can attach an additional stencil value identifying the category at each sample. Depth answers which surface is closer. The category determines which treatment it receives.
