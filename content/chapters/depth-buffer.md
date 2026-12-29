## Which triangle owns this pixel?

A red wall and a blue crate both cover the same sample on screen. As opaque geometry is drawn, a depth comparison determines whether the new fragment is closer under the chosen depth convention. A successful fragment can update the stored value, keeping later distant geometry behind it.

Two nearly coincident surfaces may map to the same representable value and alternate visibly as the camera moves. This is called z-fighting. Inspect the near and far planes, depth format and surface spacing. Stored perspective depth generally needs conversion before it can be read as a distance in meters.

## Draw the crate twice

Suppose the wall is seven meters away and the crate three meters away at the sample we care about. Start with a clear depth that allows either one to pass. Draw the wall first. The sample briefly stores the wall’s depth and color, then the nearer crate replaces both. Reverse the drawing order and the wall fails its comparison against the crate. Both orders leave the same opaque result.

Now put a translucent window in front. You may want to test the window against the depth of the solid objects while letting several transparent layers contribute. Comparing against depth and writing a new depth are distinct choices. Writing the first pane as if it were solid can prevent another pane behind it from contributing later.

## Why a depth image can look empty

The diagram assigns light shades to nearby surfaces to make the separation clear. A raw buffer can use the opposite convention. Perspective projection also distributes its values unevenly with distance. Many distant objects can occupy a narrow interval of the stored range and appear almost identical when mapped directly to gray.

Try the live temple in Isolate. With Near plane at 0.1 m most of the picture is nearly white. Raise it toward 6 m and watch the blade separate from the background. The projection changes even though the camera stays put. Objects closer than the new plane can be clipped entirely.

To inspect a particular room, reconstruct view-space depth using the projection that produced the image. Display just the interval containing the floor and furniture. The change in visualization can reveal a missing chair or a wrongly occluding wall without changing the scene.
