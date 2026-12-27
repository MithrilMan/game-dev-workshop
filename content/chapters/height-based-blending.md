## Let the stones emerge before the grout

Pour a little sand over cobblestones. The sand first fills the low joints, then creeps over the sides and finally buries the crowns. A plain color interpolation would fade every stone uniformly. A height-aware blend compares local relief with the advancing layer to decide what remains exposed.

Raise the fill level while watching one rock. If a depression appears dry while its crest disappears, inspect the height convention. The height range of each input also matters. An exaggerated sand grain can compete with the entire cobblestone if both maps use unrelated scales.

## Read one cobble at three points

Imagine the bottom of a joint has height zero, the shoulder of a stone has height three and its crown reaches five. A mud surface at height two hides the joint but leaves the shoulder and crown visible. At four, just the crown remains. A uniform half-strength blend could leave every point visibly half muddy instead.

Move Mud level and follow the tops of the shortest and tallest stones. Their disappearance happens at different times. The drawing uses a literal side view to explain the ordering. In a shader, the comparison might produce only a mask used to choose the visible color, shading direction and roughness at each point.

## Why the edge can sparkle

A hard test switches directly from stone to mud where two heights meet. If the stone has tiny noisy ridges, small camera changes can make the winning material alternate from pixel to pixel. A narrow transition range lets the contributions trade places more gradually while retaining the larger exposed islands.

At foot level, check the top of the paving against a bright doorway. A material mask alone leaves the original stone outline and collision unchanged. If a heavy boot should sink into deep mud or if the filled joints should hide part of that silhouette, the surface shape and motion need separate treatment.
