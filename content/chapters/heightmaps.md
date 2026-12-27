## The terrain a heightmap cannot hold

Draw a vertical line through a hillside. If it hits the ground once, a grid can record the elevation of that hit at each horizontal location. Pass the same line through a natural stone arch and it may cross the roof, the underside and the ground beneath.

One stored height cannot keep all three intersections. Build the arch with separate geometry or use a volumetric representation. For ordinary hills, horizontal sample spacing controls the smallest ridge you can describe, while precision in the stored heights affects whether a gentle slope develops visible terraces.

## Turn the strip into a hill

Follow a bright sample in the illustration down to its corresponding position on the profile. Change Vertical scale. The bright point keeps its place along the horizontal axis while the height it represents changes. A hill can become a cliff even when every stored sample stays exactly the same.

Suppose black represents sea level and white represents a hundred meters. A linear sample of one half gives fifty meters. Set the lower boundary to minus twenty meters and the upper one to eighty, and that same sample now gives thirty. A landscape import needs both the size of the elevation range and a reference for its position.

## Read the stair steps

A grid with one hundred and one samples evenly covering a hundred meters has one hundred intervals, each a meter wide. A narrow ditch falling entirely between samples may never reach the mesh. Refining the horizontal grid helps the ditch, but a gentle hillside can still appear to have terraces.

With only 256 evenly spaced height values covering a hundred meters, consecutive elevations are about 39 centimeters apart. Increasing the available precision can make much subtler changes representable. Store heights as data throughout the editing process. A color adjustment that looks pleasant in a grayscale preview can alter the entire elevation profile.
