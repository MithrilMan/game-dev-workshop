## Which parts of a shadow need a page?

A sun can cast shadows across a valley while the player studies the shadow of a railing at close range. Treating the shadow map as a large virtual address space lets the renderer populate small regions at the detail demanded by visible receivers. Unneeded portions need no equivalent full-resolution storage.

In an engine with a cache visualization, stand still and watch it. Stable regions can reuse previous work. A moving tree or a light changing direction can force relevant pages to be drawn again. A small visual movement can have a large cost if the object’s bounds cover a wide area of shadow space.

## Start from a pixel on the pavement

A patch of paving receives a shadow from the railing. To test that patch, the renderer needs a location in the light’s view. The recorded depth there can tell it whether the railing sits between the paving and the light. Nearby paving samples can refer to neighboring locations inside the same shadow page.

In the live grid, move Receiver position. Slate tiles have no stored answer. The study spends a fixed budget on nearby pages and draws a prescribed edge. In the diagram, the highlighted footprint instead determines how many pages are requested. A small motion within one tile may leave the set untouched. Crossing the edge of a page can require storage for another whole tile even if only a few of its samples are needed immediately. The diagram illustrates this granularity. It leaves out the several scales a large directional light may use to cover different distances.

## Two reasons to draw another page

Walk around the corner of a building while the sun and railing remain fixed. Newly visible paving may require a page the previous view never requested. Other parts of the street can still use their stored depths.

Now stop walking and let a flag wave above the street. A page may still be requested for exactly the same part of the ground, yet the moving flag has changed the depths seen from the light. That old page is no longer reliable. Compare the cache views with the camera moving and the flag moving separately.
