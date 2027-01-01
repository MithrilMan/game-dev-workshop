## What the camera collects

A photograph takes a little time to make. While the shutter is open, a moving tail light sends light to a succession of places on the sensor. Each gets only part of the exposure. The traffic light shines on the same spot the whole time.

Follow the moving object past the trees in the drawing. Raise Object speed. Imagine taking eighteen pictures during one exposure, laying them on top of each other and averaging them. Can you see why the gold ball grows dimmer as its streak gets longer?

## Putting motion back into a game frame

A game often draws the car just once, where it is now. It can also calculate where each visible point on the car appeared in the previous frame. Draw an arrow between those two screen positions and you have a motion vector. The renderer can use that arrow to decide which nearby colours to gather and in what direction.

A camera that's standing still gives the buildings zero motion. The body of the passing car has long arrows. Even on that one car the arrows can differ. Think of a spinning wheel, where the top travels forwards much faster than the point touching the road.

## Give the same car a longer exposure

Choose Freeze the car and read Car travel. Now choose Expose its path. Travel stays at 85. Only Shutter interval has changed. Look along the rear of the car and then at the streetlights. Can you get the sharp car back without touching the shutter?

Our example draws the car at sixteen positions over a separate street background. It knows exactly what's behind the car. A game working from a single frame has a harder job. If a red streak leaks across a post in front of the car, check which surface the blur sampled before turning the effect down for the entire race.
