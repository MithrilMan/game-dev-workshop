## Would you miss a crack?

Picture two versions of the cheek. In one, a chip breaks the edge of the stone. In the other, a simpler surface bridges the chip. From across the valley, the difference between their outlines might be a fraction of a pixel. Stand under the statue’s nose and you might be able to fit your hand in the gap.

You could build a detailed statue and a simpler one and switch between them as a whole. What happens when you need the detailed cheek and could happily live with the simpler ear at the same time?

## Let different parts make different choices

When preparing a mesh, Nanite groups triangles into clusters and builds a hierarchy with simpler representations. During rendering, the size of the difference a simplification would make in the current picture helps determine how much detail to keep. This difference is often described as projected error.

Increase Projected detail demand in the drawing. Watch the region on the left first. It represents the near part of the surface. By the time the far side begins to subdivide, the near side already contains many small triangles. Compare that with the uniform grid beside it.

## Move the detail without buying more

In the cliff study, choose Prioritize left and look along the top edge of the rock. Four sections have fine facets. Predict what will happen to the triangle count when you choose Prioritize right.

The count stays put. Each coarse section uses two triangles and each fine one uses 98. With four fine and eight coarse sections, that’s 408 either way. Now reduce Fine cluster budget to zero. Moving View center can no longer bring the little ridges back.

The gold marker makes the exercise easy to steer. This model simply favours nearby sections. A real carving can need fine detail at the very edge of your picture. Nanite also handles visibility, streaming geometry into memory and the joins between levels, all outside this exercise.

## Take a second look at the ruins

Imagine ivy covering the statue. Through every little gap you can see another leaf or a piece of stone. Even a very good choice of triangles may leave many surfaces competing for the same pixels. Compare Nanite’s cluster and overdraw views. Where do you see lots of geometry, and where do you see layers of it piling up? Those questions can lead you to quite different changes.
