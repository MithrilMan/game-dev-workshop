## Hide the seam where water meets stone

A flat water surface intersects a curved rock along a perfectly sharp line. For a visible water pixel, compare the distance to the water with the distance to the opaque rock behind it. When the gap is small, blend towards a clearer edge or introduce a shallow-water color.

A wider fade makes the transition cover more of the bank. This measurement is taken along the viewing direction. Look across a shallow beach and the measured gap can increase even though the water is barely ankle deep. True vertical depth requires different information.

## Turn the gap into a weight

Imagine a material that reaches its full contribution when the sampled gap is twenty centimeters. A simple linear rule gives it half its contribution at ten centimeters and none at contact. Beyond twenty it stays at full strength. The water color and the value controlling how much of that color survives are separate choices.

Increase Fade distance in the diagram. The waterline meets the bank in the same place, but the transition extends farther into the lake. A gentle beach spends a long distance near the surface. A steep pier wall can cross the same range in a much narrower strip of the picture.

## Which surface supplied the depth?

Look down on a submerged step through shallow water. The step is closer to the surface than the bottom around it, so the water can fade over the step too. That may be desirable for clear shallows. A shoreline effect intended only for the beach might need a mask to exclude the stairs.

A depth texture can report only the surfaces included when it was produced. A transparent piece of ice may be missing from an opaque depth pass. If a fade works around stone but fails around ice, inspect that texture and check that the water and background distances are expressed in compatible units.
