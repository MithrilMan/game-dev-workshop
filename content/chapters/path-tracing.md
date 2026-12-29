## Why a still picture gets cleaner as you wait

One camera path may hit a table, bounce towards a wall and eventually sample a lamp. Another may reach a dark ceiling. Each path contributes evidence about the light reaching the pixel. Averaging many appropriately weighted samples gives a more stable estimate of the scene.

Small bright sources and glossy indirect paths can make rare samples disproportionately important. In ordinary independent Monte Carlo sampling, reducing typical noise by half takes roughly four times as many samples. Better sampling strategies try to spend more paths on the directions that contribute useful light.

## Read a path in both directions

Start at the viewer in the illustration. A path meets the floor, turns towards a painted wall and connects to the lamp. Now read it backwards. Light from the lamp illuminates the wall, the wall reflects colored light towards the floor and some of it travels back to the viewer.

Tracing from the camera focuses work on paths that can affect the picture. At a suitable surface the algorithm can deliberately sample a point on a light and test the connection instead of waiting for a random direction to hit a small bulb. A single visible point can combine many such contributions.

## More paths or longer paths?

Raise Paths in the diagram and watch the variety of routes. Increasing the number of paths per pixel gives more estimates to average. Allowing a path to continue through more scattering events changes which journeys it can include. A room behind a screen might need several reflections before any light reaches the corner.

In the live box, the ceiling emits light. With Surface hits set to one, only a direct view of the ceiling can return light. At two, a path can reach the floor and then the ceiling. At three it can first visit the shaded underside of the ball, then the floor, then the ceiling. This demo renders a fresh estimate at each setting, so waiting longer adds no samples.

Now render a small region of the sheltered corner. Doubling the sample count with a very short path limit may only make a dark result cleaner. Letting light travel through the missing reflection can change the mean brightness itself. That distinction helps separate missing transport from ordinary sampling noise.
