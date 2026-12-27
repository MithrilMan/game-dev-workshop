## Make smoke go around a box

Picture a grid storing the velocity of air and the amount of visible smoke. The velocity transports the smoke. Forces such as buoyancy change the velocity, and in an incompressible model a pressure solve corrects motion that would locally squeeze or expand the fluid.

Place a solid box in the rising plume and the boundary conditions should redirect the flow around its sides. A coarse grid can miss narrow openings and smear small curls. Rendering the resulting density is a separate step, so attractive shading alone says little about how the smoke moves.
