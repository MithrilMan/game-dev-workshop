## A glowing room beyond the doorway

A bright room can send indirect light into a darker hallway even when the bright walls are behind the camera. Lumen can use screen traces for detail present in the current view and other scene representations when the image cannot answer a query. Cached surface information helps estimate the light returned at hits.

Walk backwards until the room disappears from the image. If the hallway changes abruptly, compare what the camera saw with what the internal scene representation contains. A missing wall, a poorly represented interior or slow lighting updates can produce different symptoms. Inspect the relevant visualization before changing brightness.

## What did a ray find at the edge?

A patch of hallway floor receives light reflected from a red rug in the room. When the rug is visible in the picture, the renderer can use screen information to help establish that relationship. Follow the trace in the illustration until it reaches the edge. Beyond that point, the current picture has no samples of its own to offer.

Lumen can continue queries against other representations. Its software tracing path uses distance fields to describe nearby surfaces. A hardware tracing path can intersect triangles. In either case, locating a surface and determining how much light comes back from it are separate pieces of work.

## See what the cache knows

Lumen’s Surface Cache records information about surfaces from a set of viewpoints called Cards. Looking up prepared information at a hit can avoid evaluating the full material and lighting there every time. A complicated interior may have recesses that the available views describe poorly.

In the strip study lower Card coverage and raise Bounce strength. Only the strips with gold tabs pick up the red tint. The gaps illustrate a missing lookup. No rays are traced here, so use the diagram to examine the separate question of what happens at the screen boundary.

In an engine scene, try two changes in isolation. First turn the camera without moving any objects and inspect the cache coverage of the room that just left the picture. Then keep the camera fixed and swing the door shut. If the red tint gradually settles after the door stops, the time taken to update indirect lighting matters as much as the geometric visibility test.
