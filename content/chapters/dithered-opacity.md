## A fade made of tiny holes

A tree between the camera and the player needs to fade while ordinary solid geometry remains behind it. A dithered material compares the desired opacity with a different threshold at each pixel. Half opacity can mean that roughly half the samples survive as solid tree and the others disappear.

With temporal accumulation the renderer can vary the pattern and combine several frames into a smoother appearance. Pause on one frame to see the actual coverage. A fast camera turn or a renderer with little history can expose grain, particularly around fine branches and high-contrast backgrounds.
