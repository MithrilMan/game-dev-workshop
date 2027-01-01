## Look for the answer in a reflection

Imagine the paper and the glowing metal reflected in a dark, polished shield. Suppose the shield sends a quarter of the incoming light back towards you. If the two things really were equally bright, their reflections would be equally bright too. You’d probably expect to see the stream blazing away in the shield long after the reflection of the paper became faint.

Give the paper a brightness of one and the metal a brightness of sixteen. A quarter of one is 0.25. A quarter of sixteen is four. Even a rather poor reflection of the metal can outshine the paper itself.

What if the renderer had already cut every value above one down to one? Both reflections would come out at 0.25. That early decision would have changed the lighting in a darker part of the picture.

## What gets lost at white?

The chart below shows seven brightness values. Think of one as an ordinary white surface under the workshop lights. The numbers along the bottom are what goes into storage. The bar heights tell you what you could get back out.

Start with Highlight headroom at its lowest setting. The four gold bars all hit the same ceiling. Raise the ceiling slowly. At twice white, you can tell 1.5 from 2, but the values 2, 3 and 4 still come back identical. The visual trick here is to use height for brightness so you can see exactly what survives on any screen.

## Try to get the paving back

In the temple, choose White at one and drag the divider across the sunlit paving. It should be hard to find a difference between the two sides. Choose White at six. Follow the joints between the stones across the divider. Where the reference washes out, you can pick out variations on the mapped side.

Both views start at the same exposure. The graphics hardware can keep values above one in an image stored with floating point numbers. To fit those values into the picture you see, the demo bends the brightness scale. This operation is called tone mapping. With Compression at its maximum and the white point at six, an input of six reaches white. Values between one and six now have room to look different.

Switch to Isolate. A white patch means the red, green and blue channels all reached at least one before that curve was applied. A coloured patch tells you which channels reached it. Try changing White point here, then change Exposure. Only exposure moves those boundaries. Back in Compare, bring Compression to zero to see what happens when you bypass the curve.

## Does that mean my screen is showing HDR?

The HDR label in this study describes the image the renderer works with. An LDR label means the browser is using a lower range target and some information can be lost before the controls get a chance to use it.

Getting a brighter highlight out of a physical screen is a separate job. The game has to prepare an HDR output and the display has to support it. That leaves an artistic decision. When a subtitle appears over the blacksmith’s bench, should its white letters shine as intensely as molten metal? Choosing a comfortable white for text leaves the brightest part of the display available for the pour.
