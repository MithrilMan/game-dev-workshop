## Where was this button one frame ago?

A gold button on a character’s sleeve moves as the elbow bends and the camera pans. Project the same material point using the current and previous poses and camera transforms. Their difference tells a temporal algorithm where to look for the button’s earlier image.

A camera-only vector would miss the bend. Grass displaced in a shader also needs a previous position that includes its wind animation. Inspect a motion-vector view during a pan and a stationary-camera animation separately. Color conventions and direction signs vary between tools, so check the legend.

## From two positions to one arrow

Suppose the button was at pixel 100 along a row and is now at pixel 112. Its forward displacement is twelve pixels to the right. A shader starting at the current pixel and searching the previous picture needs to travel twelve pixels to the left. Both arrows describe the same motion from different starting points.

Change Motion in the diagram and follow the endpoints of the arrow. The driving study uses the forward convention too. At 60% Travel the car moves 21.6% of the frame width. An 80% pan shifts the scene back by exactly that much. A stationary plate on screen can therefore belong to a moving car. A renderer may express displacement in pixels or as a fraction of image width and height. Sending a value measured in one convention to a pass expecting the other can turn a small camera movement into an enormous jump.

## A good vector can lead to bad evidence

A loose strap passes in front of the button for a moment. When the button returns, the previous position of that point on the sleeve still exists mathematically. The old picture at that location contains the strap. A temporal filter needs an additional test before accepting the stored color.

Now imagine a bright glint sliding across a completely stationary button as a lamp moves. The surface point has zero screen displacement, yet its color changes sharply. A surface motion vector describes the path of the geometry. Tracking a reflected image or a changing shadow can require other information.
