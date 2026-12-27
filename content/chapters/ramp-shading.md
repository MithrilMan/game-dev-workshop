## A painted answer to a lighting question

Imagine a strip of paint with navy at one end, warm red in the middle and pale gold at the other. The shader measures how a surface faces the light and uses the result as a position along that strip. A lip of red can now appear exactly where light turns into shadow.

Make the red interval twice as wide. The transition covers more of a curved object even though the lamp has stayed put. Hard boundaries in the strip give bands, while filtering between colors softens them. Check which end represents shadow before painting a ramp for a new shader.

## Read straight down from the strip

In the diagram, choose a point just beyond the first change of color. Follow it vertically to the sample below. Move First threshold past your chosen point. The sample switches color because the boundary in the lookup moved. Its place along the horizontal axis has stayed fixed.

Now choose a point far from that boundary. It can keep its color through much of the adjustment. This is the appeal of editing a ramp. You can make a change that affects a narrow family of lighting conditions while leaving most of the picture alone.

## How much room does the shadow get?

An angle calculation can give a signed value. A surface facing directly at a lamp gives one, a sideways surface gives zero, and one facing straight away gives minus one. Mapping that entire interval onto the strip puts the sideways case in the middle. Half the paint now describes surfaces facing away.

Another shader might clamp every negative value to zero before the lookup. The entire back of the object then samples the first color. A beautiful series of blues painted for the shadow side can be lost. If the result surprises you, try a diagnostic strip with four strongly different colors and rotate the light around a sphere.
