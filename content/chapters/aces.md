## Keep a color meaningful across tools

A painted texture, a lighting render and a shot sent to another application may each use different assumptions about color. An ACES workflow defines transformations and working spaces so the team can identify the source encoding, process scene values consistently and choose a suitable output transform for a display.

A game engine may offer an ACES-inspired filmic curve that reproduces part of a familiar look. That label alone gives little evidence about how imported textures or exported frames are interpreted. Follow a known color chart through the actual input, working and display stages.

## Trace one gray patch

A texture artist supplies a neutral ramp encoded for viewing on a standard monitor. A lighting artist supplies a scene-linear render in a declared working space. The same number halfway along a stored channel can mean different amounts of light in the two files. Their encoding determines how each should be interpreted. In the road study the middle chip stores an sRGB code of 0.5. Decoding it gives about 0.214 in linear light. At one stop of gain the decoded value reaches only 0.428, while using the code as light reaches one. The study keeps the sRGB primaries throughout, illustrating one input mistake in isolation.

Follow the two arrows entering the common space in the diagram. With the appropriate conversions applied, corresponding scene values can participate in the same calculation. ACEScg is one scene-linear working space designed for computer graphics. An output transform then prepares the result for a chosen viewing environment.

## The texture that should stay numeric

A character artist also delivers a grayscale roughness map. Its values tell the shader how to spread reflections. A gray value halfway along the scale represents a parameter selected by the artist. Running it through the same color conversion used for a painted jacket could change the apparent polish of the material.

When two tools disagree, inspect the first place the ramp or the material changes. A roughness difference may point back to texture import. If the scene values agree but the displayed image looks unusually contrasty, check whether a viewing transform was baked into an export and then applied again in the receiving application.
