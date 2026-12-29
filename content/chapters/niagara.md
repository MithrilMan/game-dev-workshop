## Build a campfire as a small system

A campfire has quick upward sparks, rolling flames and smoke that lingers after the flame dims. Separate Niagara emitters let these layers follow different schedules. A user parameter for fire strength can affect all three while each emitter translates it into appropriate spawn counts, sizes or colors.

Trace one spark through the stack. A spawn module assigns its initial velocity. Update modules change that velocity and fade the color over its lifetime. A renderer displays the resulting attributes. If every spark starts correctly but never slows, inspect the update stage before changing its initial speed.

## Put out the fire without erasing the smoke

Stop creating new sparks and the old sparks can finish their arcs. Stop updating those same particles and they may hang in midair. Hide their renderer and they can disappear even if the simulation keeps advancing. The three changes produce quite different pictures from an identical starting frame.

In the live study set Bursts to two. Advancing Frame changes the trajectories of the 66 particles while leaving that initial count alone. The visible violet trails belong to fast particles. In the separate campfire diagram use System age to follow a smoke plume relative to the sparks. Imagine a wet log landing on the fire at that instant. An emitter can produce a brief extra puff while the system reduces flame strength. Existing smoke can continue to rise and thin until its own lifetime ends. Independent schedules let the effect show the cause of the change as well as the new state.

## One fire becomes a street of fires

Copy the campfire down a long street. Even a modest number of particles per fire can introduce repeated work to manage all the systems and emitters. Moving particle simulation to the GPU still leaves system management work on the CPU.

Stand next to just one plume until it fills the screen. Many overlapping translucent sprites can now shade the same pixels repeatedly. The distant street and the close smoke shot stress different parts of the effect. Compare the cost of managing active systems with the cost of drawing their layers before choosing what to simplify.
