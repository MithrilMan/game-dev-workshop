## Looking behind the lip of a brick

At an oblique angle the front edge of a raised brick should hide part of the mortar behind it. The shader follows the viewing direction through a virtual height layer, testing successive texture positions until it reaches the surface. It samples the brick material at that apparent hit.

Shallow views need a longer search across the texture. Too few steps can make the apparent hit jump between layers as you move. Despite the convincing overlap within the wall, the original mesh still defines its outside contour. Look along the end of the wall to find the illusion.

## A thread through the relief

Imagine lowering a straight thread from your eye through a stack of thin transparent sheets. The top sheet marks the highest possible point of a brick. Each lower sheet contains more of the relief. The first place the thread meets solid material determines which part of the wall you see.

Move Viewing angle and compare the entry point with the eventual sample. A ray aimed nearly straight into the wall changes little in the texture plane as it descends. Tilt the ray and it can travel sideways across several texels before finding mortar. That lateral shift is what makes nearby details seem to move against deeper ones.

## Keep the surface information together

Paint a wet stripe across the mortar. If the shader shifts only the brick color, the wet reflection can slide over the wrong brick as the camera moves. Look up the roughness and normal at the apparent hit as well. A slowly moving highlight is a good way to detect a missed texture lookup.

The view search answers which part of the height field faces the eye along that path. It leaves another question open. Can a lamp on the opposite side of the wall’s relief reach that patch of mortar? A separate search towards the lamp can approximate self-shadowing, with additional cost for the extra samples.
