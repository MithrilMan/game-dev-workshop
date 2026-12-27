## Start with a description of the sea

Instead of placing every crest, describe how much wave energy belongs to different wavelengths and directions. Wind can favor one direction while shorter waves add surface texture. Evolving the phases and applying an inverse fast Fourier transform turns those frequency components into a grid of changing surface values.

The grid naturally repeats. A distinct long swell can give away the tile from an aircraft, so ocean renderers often combine several patch sizes. A broad statistical sea also needs extra local interaction if a boat is supposed to leave a wake.

## Read the sea at two scales

Imagine painting a height profile across a bay. A smooth swell sets the rise and fall of the boat. On top sits a much smaller chop that breaks the reflection of the sky into fragments. In the diagram, vary Short waves while following the largest crest. The small variations can change the appearance dramatically without moving the boat very far.

Each component has a wavelength, an orientation, a strength and a phase describing where it is in its cycle. Several components can reinforce one another at the same spot at one instant and cancel there a moment later because different wavelengths need not move at the same speed.

## What the transform contributes

One way to find the height at a point is to add the contribution of every wave. Doing that independently at every point repeats a great deal of work. For a regularly sampled grid of frequencies, the inverse FFT can share intermediate calculations across locations, making a large collection of waves practical to evaluate together.

The illustrated profile contains only a few components you can pick out by eye. A spectrum-driven sea typically samples many. The transform organizes that sum, while the choice of spectrum determines whether the result feels like calm water or an approaching storm.
