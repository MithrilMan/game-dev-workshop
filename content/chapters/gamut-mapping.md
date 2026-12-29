## The neon sign a screen cannot reproduce

A wide-gamut image can describe a vivid green outside the range of a particular display. Converting to the display’s coordinates may produce channel values it cannot emit. Simply clipping those values can shift the hue and merge several distinct colors into the same flat patch.

A gamut mapper can compress colors near the boundary while trying to preserve their perceived relationships. Compare a green gradient and nearby skin tones across the target displays. Tone mapping addresses brightness range, while gamut mapping also has to account for which colors are possible at each brightness.

## Read the triangle carefully

Each corner represents one of the destination display’s primary colors. In this view, mixing the primaries can reach points inside the triangle. A point outside calls for a color the chosen primaries cannot reproduce directly. Moving it towards a neutral point brings it into the available region while reducing its saturation.

The illustration leaves out an important dimension. A chromaticity diagram describes the proportions of light, without specifying the full range of brightness each mixture can reach. A display may produce a vivid color at moderate brightness yet lack the output to show the same color at a very high brightness.

## Three greens on a dashboard

Imagine a battery gauge with three increasingly vivid green regions. The brightest green is outside the target gamut and the middle one lies close to the boundary. Pinning every outlying green to the nearest available edge can leave the last two regions almost indistinguishable.

The road study shortens outlying colors toward gray until the channels fit. Two colors on the same line from gray can therefore still land on the same boundary. Starting a gentle compression a little inside the boundary instead makes room to separate the last two greens. The compromise is that some colors the display could already reproduce also change. Inspect a smooth gradient alongside the stepped gauge. The gradient exposes abrupt changes in the mapping, while the gauge tests whether the player can still distinguish its intended states.
