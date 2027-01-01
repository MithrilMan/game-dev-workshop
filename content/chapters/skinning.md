## Ask both bones

Imagine putting two copies of a stitch on the sleeve. Glue one to the upper arm and one to the forearm. Bend the elbow and the copies move apart. Where should the real stitch go?

In linear blend skinning, equal weights put it halfway between the proposed positions. Give the forearm three quarters of the weight and the stitch lands three quarters of the way from the first proposal to the second. The drawing shows how influence passes from one bone to the other. The experiment lets you measure what happens when we average the actual positions.

## Why does the sleeve shrink?

Picture a stitch on the rim of a round cuff. One bone keeps it still. The other turns it halfway round the cuff. The midpoint between those positions is right on the axis. Repeat that for every stitch and the entire ring can collapse.

Choose Narrow blend and look at the gold band at the elbow. Now choose Wide blend. More rings share the transition. Did the centre get any wider? At a bend of 102 degrees the middle still measures about 63 percent of its original width. The centre ring gives each bone half the vote in both versions.

## A round bracelet has two diameters

Open the cuff study and compare a bend with a twist. Step through 0, 45 and 90 degrees. Both cut faces point straight at you. Decide which band stays round before revealing the guides. Then compare both diameters. Could you have told from just one measurement?

Try the 12 pixel view too. The table measures the mesh, while the enlarged pixels show what the player can actually see. For a soft sleeve I might adjust the weights or sculpt a correction for a deep bend. For a rigid bracelet I'd first try attaching it to a single bone so the band can keep its shape.
