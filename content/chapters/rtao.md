## Look up from a paving stone

Imagine laying a camera on the ground with a lens wide enough to see the entire sky above it. Under the bench the seat would fill a large patch of the photograph. Next to a leg you'd also lose a chunk of the view close to the ground.

Ambient occlusion estimates this enclosure. A renderer can send short rays out from the stone and count which ones hit something. Increase Ray length in the drawing. The wall hasn't moved. Why do the square hit marks only start appearing partway through the adjustment?

## Two controls that sound similar

Choose Stop short. The example sends out 96 rays but stops each after 65 cm. Switch to Reach the stone. The same directions now extend up to two metres. Look for endpoints on the sphere. Some lines seem to pass through it because we're looking at a three-dimensional fan from one side. Turn the view to check.

Leave the radius long and reduce Ray count. The stone is still within reach. We're just asking fewer questions about it. With eight equally counted samples, one extra hit changes the fraction by an eighth. With 96 it changes by barely one percentage point.

## Back under the bench

A short radius can pick out the feet while missing the seat altogether. Throwing more short rays at the problem won't help. Decide which scale of shade you want before spending more on samples.

These rays test objects in the scene, so a leg can still count after it leaves the picture. They don't calculate all the light bouncing around under the seat. A bench painted bright white might send quite a bit back towards the paving.
