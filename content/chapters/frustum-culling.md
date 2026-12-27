## The camera’s field of view has depth

Imagine a truncated pyramid extending from a perspective camera between its near and far planes. An object enclosed by a box entirely outside one of the boundary planes cannot contribute to this view. Testing that box can avoid submitting a much more complicated model.

A long bridge may cross the image even when its center is off screen. Testing only the center would make it disappear too soon. Conservative bounds keep uncertain cases visible. A building hidden behind another building can still be inside the frustum and needs a different visibility test.
