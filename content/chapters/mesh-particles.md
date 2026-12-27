## When a spark needs a back side

A glowing dot can face the camera throughout its flight. A tumbling brass shell needs a rim, a hollow end and a silhouette that changes with rotation. Assigning a small mesh to each simulated particle lets the renderer show those geometric changes under the scene lights.

Rotate one fragment slowly to check its pivot and local axes. A shard spinning around a distant origin looks weightless even under correct gravity. Choose the simplest geometry that still reads at its largest projected size, especially for bursts containing hundreds of fragments.

## Compare the same burst twice

The two panels place particles at matching positions. Cover the rest of each panel and compare just one fragment. The flat shape can communicate size and motion cheaply. The shaded faces of the solid also give the viewer an orientation. When those faces alternate between light and shadow, the fragment can read as tumbling even along a perfectly straight path.

Give a row of stone chips identical upward velocities and different initial rotations. Watch for a repeating notch or unusually bright face. A small library with genuinely different proportions can break that pattern more effectively than assigning a different shade of gray to each copy.

## Pick the right level of responsibility

A mesh particle can carry a detailed visible shape while its collision query treats it as a point or a sphere. A long splinter may then bury one end in a wall while its center is still outside. That compromise often passes unnoticed in a brief shower.

Follow the largest fragment until it lands beside the character’s foot. If the shape must come to rest convincingly or obstruct movement, promote that piece to a physical prop with a suitable collider. Smaller distant chips can continue using the same inexpensive particle rules.
