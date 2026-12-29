## Paint the river’s direction, then watch the bend

Think of a flow map as a plan of the river covered in tiny arrows. Two texture channels can encode the horizontal and vertical components of each arrow. The material uses the sampled vector to make foam appear to move downstream, splitting around an island and reuniting beyond it. To find the foam arriving at a particular spot, the shader looks a short distance upstream.

Inspect the vectors before judging the animated texture. In a common centered encoding, a mid-gray pair represents still water. Sampling those values as display colors can introduce an unintended current. The arrows describe a chosen flow and contain no automatic response to a newly fallen tree.

## Decode one arrow from the picture

Compare the color cells with the arrows in the illustration. Under a centered convention, doubling a channel and subtracting one turns the stored range into a signed component. Red at three quarters and green at one half become a horizontal component of one half and a vertical component of zero. That arrow points horizontally with half the length of a unit arrow.

Keeping the length lets the artist distinguish slow pools from fast channels. Normalizing every vector would discard that distinction unless speed came from another source. Check the texture’s vertical convention too. A positive green component can mean up or down depending on how the image and shader define their axes.

## Which way should you look up the foam?

Imagine a white dot on a black texture moving to the right. To draw the dot at its new position, the shader looks back to the left for its earlier value. This is why the offset used to fetch a moving pattern often carries the opposite sign from the painted direction of travel.

Run the current around a tight bend. Neighboring arrows pull samples apart, eventually stretching a recognizable foam patch into a streak. A second copy of the pattern can take over while the first resets. The map describes the local flow, while the animation scheme decides how that flow becomes visible.
