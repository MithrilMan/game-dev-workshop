## What color should a moving character pick up?

A guard walks from a blue courtyard into a warm doorway. The nearby walls can use baked surface textures, but the guard carries its own moving mesh. Samples placed in the space the guard occupies can describe the incoming diffuse illumination at several positions and directions.

The renderer blends nearby samples as the guard walks. A single probe on the other side of a thin wall can tint the wrong room. Inspect the path at shoulder height and near the floor. Strong transitions need enough samples to describe both sides.
