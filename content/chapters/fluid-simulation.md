## Make smoke go around a box

Picture a grid storing the velocity of air and the amount of visible smoke. The velocity transports the smoke. Forces such as buoyancy change the velocity, and in an incompressible model a pressure solve corrects motion that would locally squeeze or expand the fluid.

Place a solid box in the rising plume and the boundary conditions should redirect the flow around its sides. A coarse grid can miss narrow openings and smear small curls. Rendering the resulting density is a separate step, so attractive shading alone says little about how the smoke moves.

## What the swirl is carrying

Follow the cyan patch as you move Advection time in the drawing. The orange center stays fixed. Different parts of the patch turn through different angles and the compact blob stretches into a curved streak. This illustrates transport by a prescribed flow. It leaves out the step that would determine the velocity from pressure, forces and obstacles.

A useful mental separation is the difference between the air and the dye in it. A clear region can have a strong velocity even when it contains no visible smoke. Release a second puff there and it immediately reveals the motion that was already present.

## Why pressure enters the picture

Imagine four neighboring cells all sending air towards the center of a box. Without a compensating outward flow, that central region would gain material. For an incompressible flow the solver looks for a pressure field whose influence on velocity brings the net flow closer to balance throughout the grid.

In the live study the two jets inject colored dye into a common velocity grid. Each step transports the velocity, applies a pressure correction and then moves the dye. The readout shows the root mean square (RMS) of divergence. Squaring the local imbalances before averaging keeps a source in one cell from canceling a sink in another. A smaller reading means better local balance across the grid, even if some cells still have large errors.

The smoke density itself can still vary. A bright patch of dye can arrive on one side while clear air leaves on the other. To examine a simulation, compare a velocity view with a density view. A disappearing wisp might reflect excessive smoothing during transport even when the air continues to circulate.
