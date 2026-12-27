## A sharp sign arrives a second late

The player enters a street and the shop sign is initially blurry. A coarse mip was already in memory, so the sign could be drawn immediately. Higher-resolution mip data needed for reading the letters is still arriving. The streaming system balances projected need, storage bandwidth and available memory.

Turn away and back. If the sign repeatedly loses detail, its higher mips may be evicted as nearby assets compete for space. If it stays blurry even with free memory, inspect the requested resolution, source texture and distance estimates before increasing the pool.
