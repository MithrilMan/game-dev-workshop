## The neon sign a screen cannot reproduce

A wide-gamut image can describe a vivid green outside the range of a particular display. Converting to the display’s coordinates may produce channel values it cannot emit. Simply clipping those values can shift the hue and merge several distinct colors into the same flat patch.

A gamut mapper can compress colors near the boundary while trying to preserve their perceived relationships. Compare a green gradient and nearby skin tones across the target displays. Tone mapping addresses brightness range, while gamut mapping also has to account for which colors are possible at each brightness.
