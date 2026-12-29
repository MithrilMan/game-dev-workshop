## A fade made of tiny holes

A tree between the camera and the player needs to fade while ordinary solid geometry remains behind it. A dithered material compares the desired opacity with a different threshold at each pixel. Half opacity can mean that roughly half the samples survive as solid tree and the others disappear.

With temporal accumulation the renderer can vary the pattern and combine several frames into a smoother appearance. Pause on one frame to see the actual coverage. A fast camera turn or a renderer with little history can expose grain, particularly around fine branches and high-contrast backgrounds.

## Count four samples

Imagine four neighboring pixels assigned thresholds of one eighth, three eighths, five eighths and seven eighths. At half opacity, the first two survive the test. Reducing opacity to a quarter leaves just the first one. In an ordinary depth-writing masked pass, that one pixel can block another surface as completely as a brick wall.

The drawing labels its slider Discard fraction. Raise it and more of the backdrop appears. The live barrier uses Opaque coverage, so its slider runs the other way. At 25% coverage four cells in each group of sixteen remain solid. Look at a single surviving mark, then back away until individual marks become hard to distinguish. The apparent fade depends on the scale at which your eye combines the foreground and background.

## Stack two fading screens

Place two screens at different depths and give both the same half-coverage pattern at the same screen positions. Everywhere the front screen has a hole, the back screen has one too. The pair still covers only half the view. If the patterns were independent, the back screen would fill roughly half of those remaining holes and the combined coverage would approach three quarters.

This difference explains why two fading layers can seem to lock together. A changing pattern can help break that correlation, but it gives a temporal filter more variation to resolve when objects move.
