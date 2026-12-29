## A cable thinner than one pixel

A distant cable can hit the sample point in one frame and miss it in the next. Temporal anti-aliasing deliberately varies the sample position slightly between frames. After aligning earlier results with the current view, the renderer can accumulate evidence of how much of the pixel the cable covers.

Move a bright character in front of it. History from the cable now belongs to a different surface and must lose influence quickly. Excessive reuse produces trailing edges, while aggressive rejection brings back shimmer. Examine slow pans, fast movement and newly uncovered areas separately.

## A tiny shift with a specific purpose

Imagine a cable that covers roughly one quarter of a pixel. If a fixed center sample keeps missing it, staring at the same image longer adds no information. Shift the sample slightly for each frame and it may land on the cable once in four observations. Averaging those four equally would give one quarter of the cable color and three quarters of its surroundings.

In the diagram, increase History length and follow the new sample marks. In the wing study first set History weight to zero. Increasing Jittered frames now has no visible benefit because the result is discarded. Raise the weight to let those positions contribute. This deliberate sampling shift is called jitter. The idealized count assumes a stationary scene and matching observations. An actual temporal filter can weight recent evidence more heavily and restrict older colors to keep a moving edge from leaving a trail.

## Why a stationary sign can leave a ghost

A shop sign switches from bright green to black. The sign itself has stayed put and a perfect motion vector will keep pointing to the same location. An old green sample is geometrically aligned but describes a light that is now off.

Try the cable and the sign in the same scene. A long memory that steadies a distant cable can delay the disappearance of a flash. A good test includes a camera pan past the cable and a locked view of the changing sign. They challenge different parts of the decision about when to keep the past.
