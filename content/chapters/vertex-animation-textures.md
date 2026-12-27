## A texture you would never paint

Imagine a table with a column for each vertex and a row for each animation frame. A pixel can store the position of that vertex at that instant. A vertex shader looks up the current row and a neighboring row, then interpolates to play the motion smoothly.

This makes a complex offline simulation available as a reusable clip. Several fountains can sample the same data at different times. Longer clips and more vertices require more storage. A new obstacle dropped into the fountain will have no effect on a baked splash unless another system supplies the response.

## Pick a column and stay with it

Follow the third column in the drawing as you advance Frame. Its highlighted location moves down the table while the corresponding point on the right changes height. Moving across a row would instead visit different points at the same instant. The colors in this diagram identify samples. A real texture needs a documented encoding for the stored values.

That distinction explains a common kind of corruption. If an export step changes the ordering of the mesh vertices and the lookup depends on their old indices, each point can receive perfectly good motion belonging to its neighbor. A stable lookup coordinate carried with the vertex can preserve the association.

## How expensive is another second?

For a simple fixed mesh of ten thousand points, thirty samples per second need three hundred thousand position records for each second of motion. A texture holding additional surface directions needs storage too. Engines can trade precision, texture layout and sampling frequency against the size of the clip.

Watch a rigid slab rotating between two recorded poses. Moving its vertices along straight paths between the samples can make the slab appear to shrink halfway through a large turn. Encoding a rigid piece’s rotation separately or increasing the sampling rate can preserve the motion more faithfully. The simple table is one format among several used for different kinds of simulations.
