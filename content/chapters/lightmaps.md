## Two identical walls need different sunlight

A row of identical arches can reuse the same stone texture. The first arch sits under a tree and the last catches direct sunlight. A lightmap gives their surfaces distinct addresses for storing the differing results of a lighting bake, even when their material coordinates repeat.

A small island in the lightmap gets few samples along its edges. A narrow shadow can then blur away or leak across an island boundary. Allocate more space where important lighting changes happen and leave padding for the filtering used during play.

## What one texel buys

Take a wall four meters wide with a lightmap region spanning sixty-four texels across it. Each texel covers roughly six centimeters along that direction. A shadow cast by a two-centimeter wire can fall entirely between samples or be diluted into a slightly darker strip once filtered. Changing the sharpness of the brick texture will leave that wire shadow unchanged.

Give the wall twice the lightmap width and twice the height. The spacing halves on both axes, while the region now contains four times as many texels. This trade makes a long empty ceiling a useful place to economize and a carved doorway a candidate for more space.

## Read the layout like a floor plan

The illustration leaves a gap between the lit and shaded walls in texture space. A sample near the boundary can read several neighboring texels at once. If an unrelated dark island begins immediately beside a bright one, part of its shadow can appear on the wrong wall.

Try following a suspicious line across the surface. If it coincides exactly with a split in the lighting UVs and keeps that shape under different camera angles, examine padding and how the edge texels were filled. A line aligned with the actual lamp and an occluder may instead be a legitimate shadow.
