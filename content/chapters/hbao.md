## Find the skyline from the floor

Imagine a tiny observer standing on a paving stone and looking along one direction. A nearby step blocks the lower part of the sky. A taller wall behind it matters only where it raises the visible horizon farther. Horizon-based occlusion tracks these limiting angles through samples in the depth image.

Repeat the search along several screen directions and combine their contributions relative to the surface orientation. Widely spaced samples can jump over a thin rail. Even a very dense search has no direct evidence for a wall hidden behind the first visible depth layer.
