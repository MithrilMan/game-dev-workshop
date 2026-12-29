## A bright lamp needs room above white

A sheet of white paper and a glowing lamp can both look white yet differ greatly in physical brightness. A high dynamic range rendering pipeline can retain values above ordinary reference white while lighting, exposure and effects are computed. Those values help a bright lamp drive bloom or reflections.

An HDR display output is a separate decision about how the final image maps to a screen’s luminance and color capabilities. A game can render internally in HDR and still deliver an ordinary display image. Check both the scene values and the actual output mode when comparing screenshots.

## Save the difference until it matters

Imagine the renderer stores a white sheet of paper at a value of one and a bright lamp at sixteen. Both appear in a polished tabletop that returns a quarter of the incoming signal in this simplified example. The paper’s reflection now measures one quarter. The lamp’s reflection still reaches four.

If the lamp had been cut down to one before calculating the reflection, its reflected image would be as dim as the paper’s. Keeping a large range during the lighting calculation protects a difference that matters even when the final picture is destined for a standard display.

## Where should ordinary white sit?

Compare the bars in the diagram. A bright glint can extend above the level chosen for ordinary white surfaces. The height of the bar represents a value. The drawing itself cannot guarantee that your screen emits that luminance. In the live temple, raise the white point at fixed exposure and full compression. Watch for paving detail on the mapped side where the reference is already white. This checks how much information survived inside the renderer.

Imagine showing white subtitles over a night street with a few bright headlights. Mapping the subtitles to the brightest light the screen can produce could make them overpower the scene. A separate reference level for ordinary graphics leaves room for intense highlights. A useful display check includes both a long reading passage and a small sun reflection so that each can be judged in context.
