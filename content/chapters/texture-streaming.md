## A sharp sign arrives a second late

The player enters a street and the shop sign is initially blurry. A coarse mip was already in memory, so the sign could be drawn immediately. Higher-resolution mip data needed for reading the letters is still arriving. The streaming system balances projected need, storage bandwidth and available memory.

Turn away and back. If the sign repeatedly loses detail, its higher mips may be evicted as nearby assets compete for space. If it stays blurry even with free memory, inspect the requested resolution, source texture and distance estimates before increasing the pool.

## A texture can be wanted before it is ready

Use Proximity in the sign diagram to compare the painted surface before and after the finer level appears. Focus on the outline of the object. The letters gain detail within that outline while the mesh keeps its shape. The tiled study separates zoom from availability. Increase Inspection zoom with one level resident. The blurry tiles grow without gaining any fine trim. Keep the zoom fixed and admit the missing levels. The texture is already local, so this tests the consequence of residency without timing a transfer.

In a running game three different resolutions might be relevant at the same instant.

The projected size of the sign suggests a level of detail worth displaying. The memory budget and the competing needs of nearby objects determine which level the streamer can afford to request. The renderer has to work with the finest useful level already present until the new data arrives. Those decisions can be separated by several frames.

## Why a billboard can displace an entire shelf

Imagine a square texture with a 1024-wide level in memory. Loading the next finer level at 2048 adds four times as many texels as that 1024 level alone. A close view of one billboard can therefore represent a large request compared with many distant labels.

Repeat the street entrance with the billboard facing away. If the nearby signs now retain their lettering, compare the resident resources in the two runs. First-time storage delays and repeated competition for a full pool can look identical in a single screenshot. The return journey helps reveal which is happening.
