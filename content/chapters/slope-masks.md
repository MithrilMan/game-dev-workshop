## Where snow settles on a cliff

Compare the surface normal with the upward direction. A horizontal shelf faces up and scores highly. A vertical wall scores near zero, even halfway up a snowy mountain. This simple relationship lets snow follow the ledges of a changing mesh without repainting every rock.

A slope test knows orientation but has no knowledge of the sky. A ledge inside a cave may qualify as readily as an exposed summit. Combine orientation with shelter or artist masks when accumulation matters. Use a smooth transition if tiny changes in the rock normals make snow sparkle.

## Put a number on a ledge

Take a shelf that tilts sixty degrees away from horizontal. Its upward-facing normal tilts sixty degrees away from vertical. For unit vectors, the dot product with the upward direction is the cosine of that angle, or one half. A rule accepting values above one half keeps gentler slopes and rejects steeper ones.

Move Slope limit in the illustration and track a flank halfway down the mountain. Allowing a greater angle admits that flank. If you are editing the raw dot-product cutoff in a material graph, the corresponding change goes in the opposite direction. A wider range of angles requires a lower minimum cosine.

## Which normal should decide?

A broad stone slab can point upwards while its tiny engraved ridges face sideways. A mask driven by the overall shape gives the whole slab a chance to collect snow. A mask driven by every tiny change in the shading normal can produce a salt-and-pepper pattern. Choose the scale of the supporting surface before adding finer breakup.

Turn the slab upside down. Its downward normal now gives a negative value. Taking the absolute value would allow snow to settle on the underside as easily as the top. That choice may be useful for selecting all horizontal faces of a building, but it loses the distinction that gravity makes important here.
