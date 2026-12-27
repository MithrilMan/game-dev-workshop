## Reading a texture that looks completely wrong

A purple and green image in a material folder might contain no intended color at all. Open its red channel alone and you may find occlusion. Green might describe roughness and blue metalness. Sampling the image once retrieves three independent values at the same coordinates.

Record the channel order with the asset. A different convention can turn polished patches into exposed metal. These masks usually need linear data sampling because a color conversion changes their numbers. Packing also means the channels share dimensions, mip levels and compression choices.
