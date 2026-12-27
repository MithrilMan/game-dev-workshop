## Inspect the room before anyone turns on the lights

Open the base-color view of a deferred renderer and the room may look flat. Switch to the normal attachment and the walls appear as patches of direction-coded color. A different attachment may store roughness and other material data. These aligned images describe the visible surfaces at each sample.

If a floor reflects like a mirror, look at its recorded roughness before adjusting the lights. A missing value at this stage travels to every later pass that reads it. More attachments allow richer materials while increasing the data written and read for the frame.

## Read straight down the stack

Pick a pixel just inside a red rug. At that location the base-color image might contain a deep red, the normal image might indicate a surface facing upwards, and the material image might record high roughness. Step one pixel sideways onto a polished red floor. The colors may look almost identical while the roughness changes abruptly.

Those images are often called attachments because they are separate storage destinations for one rendering stage. An individual channel might hold a scalar such as roughness. Two channels might encode a direction for later reconstruction. A bright green patch in a debug view can therefore be a useful measurement with no connection to the color of the rug.

## How much space does another property need?

At 1920 by 1080 pixels a single extra four-byte attachment requires about 8.3 million bytes for one sample per pixel, before alignment or compression. Doubling both dimensions raises that figure to about 33.2 million bytes. The lighting pass may then need to read those values again.

A renderer can sometimes recover a surface position from the depth buffer and the camera projection, saving a dedicated position image. That exchanges storage for reconstruction work. How much time this saves depends on the hardware and which later passes actually need the data.
