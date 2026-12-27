## A bright screen lights the desk

A glowing monitor occupies a large region of the image. A screen-space bounce estimate can use nearby visible color and depth to add a tint to the desktop, responding quickly when the picture changes. The method reuses information the main camera has already collected.

Tilt the camera until only the desk remains visible. The monitor may stop contributing or its old color may linger briefly in the history. A stable baked or world-space lighting solution can supply a base layer, while screen-space detail adds local changes visible in the current view.

## A bright pixel has to mean something

Consider a glossy red notebook on the desk. A patch of it may look almost white from the camera because the surface happens to reflect a bright window. From the direction of the nearby wall that same patch may look red. Borrowing its photographed color as evidence of what it sends to the wall is an approximation.

That approximation is often better for diffuse surfaces. Set a saturated matte folder beneath a white shelf. A faint patch of color on the underside should be easier to predict than the exact response of a chrome pen lying next to it.

## Keep the receiver still

In the diagram, follow the colored wall past the camera rectangle. In a game, keep a small part of the shelf visible while rotating the view until the folder leaves the frame. Lock exposure and hold the lights still. If the patch loses its color near the edge of the frame, the method may have lost its sample source.

There is a second way to lose it. Move a book between the camera and the folder while preserving the path from the folder to the shelf. The nearest depth now belongs to the book. This can change the estimate even when everything involved still lies inside the screen rectangle.
