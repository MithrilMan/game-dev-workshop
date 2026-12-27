## Use a door frame as a ruler

A straight door frame near the edge of a wide image may bow outwards or inwards as the lens maps angles to image positions. A radial distortion pass changes the sampled distance from a chosen optical center, often affecting corners much more strongly than the middle.

Slide the door from the center to the edge to distinguish this curvature from ordinary perspective convergence. Strong remapping can pull samples beyond the rendered image, requiring extra border area or a crop. Consider whether interface text should bypass the lens effect to remain easy to read.

## Barrel or pincushion?

Photograph a square sheet of graph paper straight on. Imagine its outer edges bulging away from the center like the sides of a barrel. Now imagine the middle of each edge pulled inwards while the corners remain farther out, like a pinched cushion. These familiar shapes give two common distortion patterns their names.

Move Lens distortion in the diagram. Follow a line that crosses the optical center and then another running close to the border. A radial transformation can change the spacing between marks on the center line while keeping it straight. The outer line visits many different radii, so different parts of it shift by different amounts and the line bends.

## Put a marker over a security camera feed

A game renders a warehouse with a conventional perspective camera, then warps the picture to resemble a door camera. Imagine using the original projected position of a crate to place a tracking dot over the warped feed. The dot lines up near the center but drifts away as the crate moves outwards.

Drawing the dot into the picture before the warp makes it follow the crate but bends its shape. Mapping the position through the same lens model and drawing a fresh dot afterwards lets it stay circular. Either choice still needs a rule for crates that slip outside the final crop.
