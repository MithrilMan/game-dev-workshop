## What travels after a pebble lands?

The impact disturbs a small patch of the surface. Neighboring patches respond to the difference in height, carrying a disturbance outward while damping gradually removes energy. The expanding ring travels much farther than any particular patch of water moves sideways.

Drop two pebbles near each other. Where their waves meet, displacements can reinforce or cancel. An animated ring texture is economical for an isolated splash, while an evolving height field can also respond to other ripples and boundaries. Grid spacing limits how finely those interactions appear.

## The ring is a clock

Increase Time after impact in the illustration. The center stays on the white dot while the expanding rings grow fainter. The fading strokes represent decreasing wave height. The radius can grow while the visible height shrinks. For a simple game effect, doubling elapsed time at constant propagation speed doubles that radius. A fade curve can be tuned separately.

Take two raindrops landing at different moments. If their rings travel at the same speed, the older one stays larger at any given instant. Giving every new ring an independent start time lets the water tell a short history of the rain.

The live surface adds two sets of rings. The center sits equally far from both simultaneous impacts, so it always receives matching phases. A positive readout there shows two upward displacements reinforcing each other, and a negative one shows two downward displacements doing the same. Look off-center for cancellation, where a crest from one source can meet a trough from the other.

## What a wall changes

Put the first drop beside the straight edge of a pool. A ring drawn in open space simply continues across the paving unless a mask stops it. A modeled wave can return from the boundary and meet the part that traveled directly towards the viewer. That reflected motion helps establish the shape of the pool.

For a grid simulation, consider how far the disturbance travels during one update compared with the spacing of the grid. A method that exchanges information only with immediate neighbors can become unstable if asked to carry a wave across too many cells at once. Smaller simulation steps let nearby points respond in sequence.
