## A texture you would never paint

Imagine a table with a column for each vertex and a row for each animation frame. A pixel can store the position of that vertex at that instant. A vertex shader looks up the current row and a neighboring row, then interpolates to play the motion smoothly.

This makes a complex offline simulation available as a reusable clip. Several fountains can sample the same data at different times. Longer clips and more vertices require more storage. A new obstacle dropped into the fountain will have no effect on a baked splash unless another system supplies the response.
