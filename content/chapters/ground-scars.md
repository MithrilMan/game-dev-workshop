## What would you expect the tyres to do?

Think of the last few seconds from the driver’s seat. You saw a flash, heard the blast and watched a cloud of dust roll across the road. Now the only clue to what happened is that black mark. You have a moment to decide whether to swerve.

Look at the paving stones in the illustration. The soot spreads across several of them, yet you can follow the same straight joint right through the centre. That’s a plausible result if something burned on the road. If the blast tore up half the road, you’d expect to see broken edges and a change of slope as well.

## Leaving soot on the stones

A convenient way to make that first kind of mark is to project an image onto the road. Artists call the projected mark a decal. Imagine a small projector aimed down at the point of impact. The stones keep their shape and the projected pattern tells the renderer which parts to darken. An artist can even make the burnt area look less glossy than the surrounding wet stone.

Look at the two strips of road from above. Could you tell which one is safe to drive across? The soot covers the same length of centre line in both. Now look at the orange profile underneath each road. It shows what you’d see if you sliced the road down the middle. Widen the mark and follow the bottom of the dip.

## How wide a hole can you make without digging any deeper?

Now turn the terrain in the 3D example until you can see the ridge on the near side of the impact. Switch from Small scar to Broad crater. A much larger area turns dark, so it’s tempting to say the explosion dug deeper. Check the number beside the radius.

In this example the ground is a grid of connected points. The demo pushes points near the middle down and lifts those in a narrow ring around it. The radius tells it how far from the centre to put the ring. At either setting the centre is lowered by 0.49 scene units relative to the original slope. You’ve stretched the bowl sideways. A wheel crossing the wider bowl would have a longer run down to the same depth.

Would it actually do that in the demo? There’s no vehicle physics here. A game usually gives its physics system a surface to test the wheels against, called a collision surface. If that still follows the old road, the tyres will seem to float above the bottom of the hole. To check a playable crater, drive slowly across the lip and watch where the tyres meet the ground.

## What should survive the next blast?

Suppose a second shell lands a metre away. With two separate decals you can fade the older one independently. After a long battle, though, you might have dozens of overlapping marks to draw on that bend. Another approach is to paint each hit into a shared texture, much as you’d dab charcoal onto the same sheet of paper. Now erasing just the first mark is harder because you’ve combined the two.

For a bend the player passes once at speed, a handful of fading scorch marks may tell the whole story. For a route they’ll drive back along, a crater that forced a detour on the way out is something they’ll remember. Keep its shape and its effect on the jeep in agreement, even after the last trace of soot fades.
