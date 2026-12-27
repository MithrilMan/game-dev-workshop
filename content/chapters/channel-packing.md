## Reading a texture that looks completely wrong

A purple and green image in a material folder might contain no intended color at all. Open its red channel alone and you may find occlusion. Green might describe roughness and blue metalness. Sampling the image once retrieves three independent values at the same coordinates.

Record the channel order with the asset. A different convention can turn polished patches into exposed metal. These masks usually need linear data sampling because a color conversion changes their numbers. Packing also means the channels share dimensions, mip levels and compression choices.

## Decode one pixel of a scratched tool

Use the convention in the illustration. Imagine a pixel whose red, green and blue channels contain one, one quarter and one respectively. With white meaning fully open in the occlusion map, that pixel describes an exposed, fairly smooth metal. A neighboring patch of matte paint can keep the same red value while green rises and blue falls to zero.

Follow the blue channel into the roughness input by mistake. The exposed metal now gets maximum roughness and the paint gets minimum roughness. The scratch appears dull while the paint looks polished. A visual error that dramatic can come from two crossed connections in a perfectly valid texture.

## Which maps belong together?

Suppose the occlusion map covers an entire jacket once while the roughness map repeats every few centimeters to describe fabric. Reading the same coordinate for both cannot produce both scales. A shader could sample the packed texture twice, yet the opportunity to obtain both values from one lookup has gone.

Compression introduces another trade. A smooth roughness transition can reveal steps under a moving light even when the neighboring binary metal mask looks fine. Inspect the compressed result channel by channel on the intended platform. The most sensitive measurement can determine the format needed for the entire image.
