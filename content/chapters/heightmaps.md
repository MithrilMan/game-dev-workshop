## The terrain a heightmap cannot hold

Draw a vertical line through a hillside. If it hits the ground once, a grid can record the elevation of that hit at each horizontal location. Pass the same line through a natural stone arch and it may cross the roof, the underside and the ground beneath.

One stored height cannot keep all three intersections. Build the arch with separate geometry or use a volumetric representation. For ordinary hills, horizontal sample spacing controls the smallest ridge you can describe, while precision in the stored heights affects whether a gentle slope develops visible terraces.
