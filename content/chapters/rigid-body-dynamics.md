## Hit a crate in the center, then near a corner

A free crate struck through its center of mass gains linear motion. A similar impulse applied off center can also set it spinning. The rotational response depends on how its mass is distributed and the direction of the impulse relative to the center.

Once the crate reaches the floor, contact forces, friction and restitution determine its slide and bounce. A simplified collision shape can make a detailed handle pass through the ground even though the body itself is behaving consistently. Display the collision proxy when diagnosing an unexpected resting pose.

## Two motions in the same block

Move Time after impact and track the center of the square. Then track the dark mark near its corner. The center travels through an arc while the mark also revolves around that center. The distance between the mark and every corner remains fixed. This is the defining geometric constraint of an ideal rigid body.

The diagram prescribes a trajectory to make the two motions visible. In a simulation, an impulse changes the momentum of the center of mass. Its turning effect also depends on the perpendicular distance from that center to the line of action. A hit near a corner directed straight through the center can produce very little spin.

## Where the mass sits matters

Imagine two wheels of the same radius and mass. One has most of its mass in the rim, while the other concentrates it near the hub. Give both the same turning impulse about their axles. The rim-heavy wheel gains less angular speed because its moment of inertia about that axis is larger.

For a rolling prop, a surprising spin may come from the assumed mass distribution even when the total mass is correct. Inspect the center of mass and collision shapes together. A decorative handle can shift the intended balance considerably if the physics model treats it as solid metal.
