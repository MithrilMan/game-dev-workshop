## Start with a slice of cloud

Imagine cutting vertically through the bank. Near a thin edge the sunlight has very little cloud to cross. Under a tall billow there's a lot of cloud overhead. The droplets above can scatter light away before it reaches the droplets underneath.

Turn up Self-shadow in the drawing. Watch the bottom of the tallest part, then check its outline against the sky. You can make that hollow look much deeper without removing a single droplet.

## Look along two different paths

The game needs a way to ask how much cloud there is at a point in space. That's the density. The live example combines broad and fine patterns in three dimensions to make a repeatable bank of cloud.

Imagine walking into the picture in small steps. At each step with enough cloud, the shader looks towards the sun in three places to estimate how much light gets there. It also keeps track of how much of that light can reach you through the cloud you've already crossed. Taking successive samples along a line like this is called ray marching.

## Is there sky behind that patch?

Compare Unshadowed with Shaded lobes. Keep your eye on the edge of a billow as its underside darkens. Then try Edge erosion. This control can actually remove parts of the density field and open holes onto the blue sky.

For a flight scene I'd check the approach from the side as well. A gap that looks inviting from one angle may have another bank behind it. And if the shaded regions look like solid rock, remember that real light can scatter several times into a hollow. This short lighting calculation leaves those extra journeys out.
