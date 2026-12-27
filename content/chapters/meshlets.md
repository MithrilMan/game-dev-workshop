## Cut the statue into small neighborhoods

A meshlet groups a bounded number of nearby triangles and the vertices they use. A renderer can store a compact local index list and bounds for each group. Before expanding its triangles, the GPU may reject a whole group lying outside the view or facing away under suitable conditions.

Tightly clustered triangles often share vertices and fit inside useful bounds. A group spanning distant fingers on a statue may have empty space in its bounds and resist rejection. Group size is a balance between local reuse, culling precision and the cost of processing many groups.
