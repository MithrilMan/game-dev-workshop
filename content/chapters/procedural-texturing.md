## Growing cracks that belong to a prop

Start with a ceramic pot. A procedural graph can divide its surface into cells, use the cell boundaries for fine cracks and widen them near a damaged rim. Changing one scale parameter produces a finer glaze pattern while keeping the damage tied to the same part of the pot.

Try the graph on a much larger pot. A pattern tied to normalized object coordinates grows with the model. A pattern measured in physical units keeps individual cracks the same size. Choose which behavior fits the material before generating an entire family of props.

## Bend the grain before coloring it

Turn down Knot strength in the illustration and follow a band from one side of the plank to the other. Imagine writing down which horizontal row each point belongs to. A repeating rule can turn that row number into alternating light and dark wood.

Now change the row number near a chosen center before looking up the color. Neighboring bands bend together around the knot. Increasing the control exaggerates that bend. Adding a speckled color over straight lines would leave the underlying direction unchanged. The stage at which a variation enters the graph determines which properties it can affect.

## One recipe, a row of different planks

Build a floor from ten copies of the board. A fixed recipe evaluated at identical local coordinates gives every plank the same knot. Give each board its own offset or seed for the knot position, while keeping grain spacing and the palette common. A stable choice per board keeps the pattern from changing between frames.

A procedural material can also be evaluated once and saved into ordinary images. That makes a complex recipe available to a simple shader, at the cost of fixing the resolution and the available variants. Keep the graph if a later art direction change might require thinner grain across the entire floor.
