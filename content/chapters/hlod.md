## When the whole street becomes one object

Reducing every house to a simpler mesh still leaves windows, chimneys and hundreds of separate objects to manage. A hierarchical level of detail can replace a distant group with a combined proxy representing the block. The proxy may also consolidate materials and omit surfaces hidden inside the group.

Move towards the street and watch when individual houses take over. A proxy covering too large a region can remain visible because of one rooftop, reducing opportunities to cull the rest. Natural boundaries such as intersections help keep the replacement groups useful from several directions.

## Six roofs in one draw?

Count the individual buildings on the left side of the illustration. Each may already have a cheap distant mesh, yet the engine still needs to manage several objects. A proxy can combine their outer shapes, bake the appearance of walls into a shared texture and leave out surfaces completely hidden from the intended viewpoints.

The diagram keeps the windows even as neighboring roofs merge. In the live study, lower Merge threshold below the current distance. All eight towers become a stepped outline without windows. These proxies spend their detail differently. A player navigating by a lit window may need that cue even at a distance.

Combining vertices alone does not guarantee a single draw. A proxy retaining six incompatible material sections may still require several submissions. Inspect both the resulting mesh and its materials before estimating how much setup the block can save.

## A clock tower that cannot stand still

A moving clock hand might disappear into a texture baked when the proxy was created. If players can read the time from the distant hill, the dial may need its own live treatment even when the neighboring houses become a single object. Decide which details are landmarks and which communicate changing game state.

Now fly over the district. Roof surfaces hidden from the road become prominent, and an interior courtyard omitted from the proxy can come into view. A useful hierarchy can replace the whole neighborhood at long range, split it into smaller blocks nearby and eventually restore individual houses. Its boundaries have to fit the routes players can actually take.
