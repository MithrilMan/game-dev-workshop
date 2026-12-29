## The castle wall hides the market

A thousand market stalls can lie inside the camera’s viewing volume while a stone wall covers them completely. Occlusion culling asks whether any part of their projected bounds could be closer than the existing occluders. A conservative answer lets hidden groups skip rendering work.

Open the gate or move the camera quickly around the wall. A result based on older depth information may still describe a closed view. Systems can keep uncertain objects visible, recheck them or allow margins. The cost of the visibility work must be smaller than the rendering it avoids.

## Which shape must stay small?

Imagine drawing a box around a market stall. If the entire box sits behind uninterrupted stone, then every piece inside it is hidden too. An oversized box can make the stall harder to reject because one corner may poke above the wall. The extra drawing costs time but leaves the view correct.

Now consider the wall itself as a blocker. Replacing it with a solid box that covers its open windows could wrongly erase stalls visible through the gaps. A safe approximation for the blocker must respect openings, while a safe bound for a candidate must contain all the geometry it might show.

## Walk past a narrow slit

The two controls change opposite things. Raising Wall opening in the beacon study exposes more of the far side. Raising Wall width in the diagram covers more of it. Follow the two outer boxes in the diagram. A line from the camera can reach part of each without crossing the wall. A renderer trying to reject a large region together must keep it if even a small section might be visible.

Place the camera in a long arcade and move from one pillar to the next. A precomputed visibility set can identify groups potentially visible from each location. A depth-based method can use a view of nearby surfaces to test the current arrangement. A moving door is a useful stress test for either approach because the visible region changes while the player stands still.
