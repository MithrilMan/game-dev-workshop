## Lighting the head and boots separately

A tall character stands half inside a low tunnel. The head catches reflected daylight from outside while the boots sit in warm shadow. A three-dimensional field of precomputed lighting can be sampled at different points across the character, preserving that gradient as it moves.

Some systems store denser groups of samples near static geometry, where lighting often changes rapidly. Visualize their spacing around entrances and stairs. A very thin divider may fall between samples and allow illumination to bleed through. The stored field also reflects the scene at bake time.
