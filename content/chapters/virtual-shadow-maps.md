## Which parts of a shadow need a page?

A sun can cast shadows across a valley while the player studies the shadow of a railing at close range. Treating the shadow map as a large virtual address space lets the renderer populate small regions at the detail demanded by visible receivers. Unneeded portions need no equivalent full-resolution storage.

Stand still and watch the cache visualization. Stable regions can reuse previous work. A moving tree or a light changing direction can force relevant pages to be drawn again. A small visual movement can have a large cost if the object’s bounds cover a wide area of shadow space.
