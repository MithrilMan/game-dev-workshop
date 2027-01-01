## A box around the antler

Imagine packing the triangles of one antler tip into a little box. If the entire box falls outside the camera’s view, everything inside it must be outside too. That’s a useful shortcut. You can decide to skip a group with one test against its bounds, a simple shape enclosing the group.

What if your box also had to reach down to the stag’s nose? Even with the whole antler out of sight, the nose could keep the box in view. This is one reason to group triangles that live close together.

## Why keep a local list?

Look at one square in the drawing. A diagonal divides it into two triangles. Count their corners separately and you get six. Count distinct positions and you get four. If the triangles share the vertices along that diagonal, you can list those four vertices once and refer to them by number.

A meshlet does that for a small patch of a model. Move Meshlet size up. Count the triangles inside a single coloured patch. As the patches grow, neighbouring triangles get more opportunities to share entries in the same list. All 64 triangles are still there.

## Make the cut in a bad place

In the live strip, leave the red line halfway across. Each of the 30 panels contains two triangles. We want only the 15 panels on the left. With Small groups you can keep exactly those 15.

Choose Large groups. The first ten panels belong together. So do the next ten. Can you throw that second group away? Five of its panels are still needed. The five gold panels on the other side of the line account for the ten extra triangles in the readout.

Now try a Cluster length of five. Where does the red line fall relative to a group boundary? Moving it a little makes the cost of that lucky fit apparent.

## Back to the stag

This strip counts triangles that survive one group test. It can’t tell you how fast the GPU will draw them. Tiny groups give you precise cuts and more groups to test. Try the antlers and the broad cheek separately before choosing a size.

A mesh shader is one way to process meshlets on the GPU. The coloured patches describe how you organised the data. They tell you little about which shader actually drew it.
