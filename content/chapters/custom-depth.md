## A second record of a hidden object

The main depth buffer at a wall pixel contains the wall. A character standing behind it leaves no visible depth there. A separate depth pass restricted to selected objects can record the character’s distance at that same pixel, leaving both measurements available to a later effect.

Compare the two distances to decide where the selected object is hidden. Compare neighboring selected depths to find its border. If two selected characters overlap, the extra buffer usually retains only the nearer one at each point. Additional layers need a different representation.
