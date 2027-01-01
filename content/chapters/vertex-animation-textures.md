## Read the picture like a timetable

Think of the flag as a net. Each knot is a vertex, a point where the little triangles meet. Give every knot a column in a table and every instant of the animation a row. Read across a row and you have a pose. Read down a column and you have the travels of one knot.

In the drawing, follow column 5. As you advance Frame, a brighter square lifts the gold point higher. This little table only has to describe height. A texture can also store several numbers at one address, enough to move a point in three directions.

## Watch one fold travel

Compare Read frame 1 with Read frame 6. Look for the white dot on the flag and the marked cell in the table. The flag has 903 points. The preview shows eight along the middle seam. Teal shows motion towards you and violet away from you.

Set Motion scale to zero and scrub through the frames again. The selected row still changes, but the flag stays flat. The shader reads a recorded offset for each point and multiplies it by the scale before adding it to the original position.

## Why did the flag come apart?

Imagine exporting a new copy of the mesh. It looks identical at rest, but the exporter has numbered the points in a different order. A point beside the pole can now pick up a perfectly good recording of the flapping tip. Check that each vertex still knows which column belongs to it.

For the battlements, one clip can serve many flags. If a rider has to push a particular flag aside, decide how you'll add that response. The recorded rows can only tell you what happened when you made them.
