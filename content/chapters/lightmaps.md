## Two identical walls need different sunlight

A row of identical arches can reuse the same stone texture. The first arch sits under a tree and the last catches direct sunlight. A lightmap gives their surfaces distinct addresses for storing the differing results of a lighting bake, even when their material coordinates repeat.

A small island in the lightmap gets few samples along its edges. A narrow shadow can then blur away or leak across an island boundary. Allocate more space where important lighting changes happen and leave padding for the filtering used during play.
