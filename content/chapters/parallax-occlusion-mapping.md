## Looking behind the lip of a brick

At an oblique angle the front edge of a raised brick should hide part of the mortar behind it. The shader follows the viewing direction through a virtual height layer, testing successive texture positions until it reaches the surface. It samples the brick material at that apparent hit.

Shallow views need a longer search across the texture. Too few steps can make the apparent hit jump between layers as you move. Despite the convincing overlap within the wall, the original mesh still defines its outside contour. Look along the end of the wall to find the illusion.
