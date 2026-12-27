## Give the spell a halo and spare the subtitles

A night scene may contain bright windows, a white interface and one magical rune. If only the rune should glow, render or identify its contribution separately. Blur that selected image at several scales and add the resulting halo back to the scene.

Selection controls which pixels produce the glow. It does not automatically control where the blurred result lands. A wall in front of the rune can acquire an unwanted bright fringe, and a late interface layer can cover part of the halo. Check occlusion and composition order together.

## Which pixels are allowed to contribute?

Compare the crystal and the white lamp in the illustration. Raise Halo strength while watching the outer edge of the lamp. The crystal gains a broad glow while the lamp stays sharp. An ordinary brightness threshold might have admitted the lamp before the colored crystal, simply because the lamp’s pixels are brighter.

A selection mask can multiply the luminous image before the blur. Dark values remove potential contributors. Bright values let them feed the spread. Applying the same tight mask after the blur would trim the halo back to the crystal silhouette and lose the surrounding air that makes it look luminous.

## A glow around a hidden object

Slide the crystal behind a stone pillar in a test room. With only a sliver exposed, that sliver can still contribute a halo that spills over the projected edge of the stone. Hide the crystal completely and its visible contribution should vanish if the aim is ordinary camera bloom.

If the full glow remains, inspect how the selected objects were drawn. A separate layer may contain the whole crystal because it never saw the pillar’s depth. Compare that layer with the visible scene before changing the blur radius. The right radius applied to the wrong input still gives the secret away.
