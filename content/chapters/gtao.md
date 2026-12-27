## Why the direction of the opening matters

Two corners can leave the same amount of sky visible. One opening sits directly above the floor and the other hugs the horizon. Diffuse illumination weights directions nearer the surface normal more strongly. A visibility estimate that simply counts open directions can miss this distinction.

GTAO estimates horizon angles in slices through the depth image and integrates a cosine-weighted contribution across those slices. The underlying reference quantity is well defined, but the depth image is still an incomplete account of the room. Test thin objects and screen boundaries before judging the result.
