## Swirls without a drain at the center

Direct particles along the slope of a smooth noise field and they can collect in its valleys. In two dimensions, turn each gradient through a right angle and the motion follows contours instead. This is a useful way to picture a divergence-free flow with circulating paths.

In three dimensions the curl of a suitable vector potential supplies the velocity field. Tracer particles can still cluster visibly because of emission, boundaries or numerical integration. A curl construction gives a characteristic style of motion without solving pressure, temperature and collisions for a complete fluid.

## Read the flow as a contour map

Pick a bright region of the potential in the diagram. Imagine standing on a hillside there. The steepest uphill direction is the gradient. Turn a quarter turn and walk across the slope. For a small enough step you stay close to the same elevation. Repeating the construction creates a route around the hill.

A neighboring hollow reverses which way is uphill. Applying the same quarter turn there makes the flow circulate in the opposite direction. The drawing uses a regular pattern to expose that relationship. A more irregular potential gives the swirls different sizes and bends while keeping the same local construction.

## Test a patch of tracers

Release particles in a small filled square and color its edges. In an ideal two-dimensional incompressible flow the square can stretch into a narrow ribbon while preserving the enclosed area. Its outline can become extremely complicated. A few widely spaced dots are poor evidence of whether the area survived.

Repeat the motion with smaller time steps. A simple integrator that follows a tangent for too long can drift outwards from a circular path. Likewise, multiplying the finished velocity by an arbitrary spatial mask can introduce convergence. The continuous curl identity describes a particular field, and later modifications need their own checks.
