## Cut the statue into small neighborhoods

A meshlet groups a bounded number of nearby triangles and the vertices they use. A renderer can store a compact local index list and bounds for each group. Before expanding its triangles, the GPU may reject a whole group lying outside the view or facing away under suitable conditions.

Tightly clustered triangles often share vertices and fit inside useful bounds. A group spanning distant fingers on a statue may have empty space in its bounds and resist rejection. Group size is a balance between local reuse, culling precision and the cost of processing many groups.

## Make one neighborhood’s address book

Take a square made of two triangles sharing an edge. Six triangle corners refer to only four different positions in the simplest case. A meshlet can list the four vertices once and use small local numbers for the six corners. The same idea applies to a larger patch that fits the renderer’s limits for vertices and triangles.

Look at two neighboring colors in the diagram. A vertex on their shared boundary can appear in both local lists. Splitting the surface into very small patches may increase the proportion of boundary vertices. Grouping triangles that rarely share an edge can also waste the opportunity to reuse work within a patch.

At 50% Clip position in the strip study, fifteen panels lie on the visible side. Groups of ten force the middle batch to survive. Its five extra panels account for the ten triangles marked beyond the cut. The strip shows the cost of coarse rejection without measuring vertex reuse.

## Can the entire palm face away?

On the broad palm of a statue, many triangles can point in similar directions. A renderer can bound that range of directions and, for suitable one-sided surfaces, reject the whole group when every triangle faces away. A curved group wrapping around the thumb may contain triangles pointing in opposite directions, making that decision much harder.

A meshlet describes how geometry is grouped. A mesh shader is one programmable way to process such groups. The data layout and the shader stage are related design choices, and seeing a colored cluster view alone does not establish which path a renderer uses.
