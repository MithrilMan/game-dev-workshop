## The castle wall hides the market

A thousand market stalls can lie inside the camera’s viewing volume while a stone wall covers them completely. Occlusion culling asks whether any part of their projected bounds could be closer than the existing occluders. A conservative answer lets hidden groups skip rendering work.

Open the gate or move the camera quickly around the wall. A result based on older depth information may still describe a closed view. Systems can keep uncertain objects visible, recheck them or allow margins. The cost of the visibility work must be smaller than the rendering it avoids.
