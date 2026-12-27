## Inspect the room before anyone turns on the lights

Open the base-color view of a deferred renderer and the room may look flat. Switch to the normal attachment and the walls appear as patches of direction-coded color. A different attachment may store roughness and other material data. These aligned images describe the visible surfaces at each sample.

If a floor reflects like a mirror, look at its recorded roughness before adjusting the lights. A missing value at this stage travels to every later pass that reads it. More attachments allow richer materials while increasing the data written and read for the frame.
