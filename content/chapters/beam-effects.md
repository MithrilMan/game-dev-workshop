## Joining two moving endpoints

A repair beam connects a tool socket to a vehicle that is driving away. Its endpoints need fresh positions each frame. Intermediate points can form a straight core, a sagging cable or an irregular lightning path, while a scrolling texture suggests energy traveling along the connection.

Keep the endpoints fixed while adding noise to the middle. If random offsets reach the ends, the beam appears to miss its target. When gameplay requires an obstacle to interrupt the connection, use the actual hit location to terminate the visible effect too.

## A moving line has two frames of reference

Change Target height and look at the beam’s length as well as its slope. The source stays fixed while the endpoint moves. Every point a quarter of the way along the beam can be reconstructed by taking the source and moving a quarter of the current displacement towards the target. An arc can bend those intermediate positions without disturbing the two ends.

What about a pulse traveling down the beam? Advancing the pulse by half the beam each second makes it arrive in two seconds regardless of distance. A pulse advancing at a fixed speed in meters per second takes longer to reach a distant target. The two effects communicate different rules.

## Read the impact from every angle

Look straight along the line from behind the weapon. Its projected length becomes tiny. A thin strip built across that line can lose a stable facing direction and twist as the camera passes the axis. The side view that looked perfect in the editor is now the least useful test.

A compact spark at the contact and a separate glow at the muzzle can preserve both endpoints when the connecting strip nearly disappears. If the hit location matters to aiming, check it from the actual firing camera as well as a spectator view.
