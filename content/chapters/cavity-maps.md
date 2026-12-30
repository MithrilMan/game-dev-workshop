## A cloth, a piece of chalk and a shield

Imagine you need to make that flower stand out from across a room. What would happen if the armorer rubbed a handful of chalk over the shield, then wiped the surface clean? Most of the chalk would come straight off. A little would stay in the cuts and make the flower much easier to read.

Choose Clean brass in the live example. The shield on the right has five petals and a jewel in the middle. There are also five small pits. Can you find them all? If the glare makes that difficult, look at the black circle on the left. Each white dot marks a pit.

That black and white picture is a mask. You can think of it as a stencil laid over the surface. Wherever it’s white, the artist has permission to apply a material. Wherever it’s black, the brass or jewel underneath stays as it was. A shade of gray lets some of the new material through.

Choose Rub in chalk. You should be able to pick out each pit now. Look for two circles near the edge of the shield. The inner circle fills with chalk. The outer rim already had a bright highlight, but it stays clean. Being bright in the picture tells you very little about whether a particular spot is a hollow.

## What exactly is in the map?

Drag Chalk all the way back to zero. The white lines on the left stay put. They describe the shape of the shield, so you can keep them even if the art director changes her mind about the chalk. You could put the red polishing paste from the opening picture into the very same cuts.

Now change Groove width. This time the black and white picture changes too. In this example we know where all the cuts are because we drew the flower ourselves. We can use the same curves to make the engraving look recessed and to draw its mask.

What if a sculptor has spent a week carving leaves, letters and tiny overlapping scales into a suit of armor? Tracing all that work again by hand would be a miserable job. There’s a useful way to let the shape of the sculpture do much of it for us.

## How far can you see from the bottom of a groove?

Imagine shrinking down until you can stand in one of the cuts. Look straight up and you’ll see sky. Look a little to the side and you’ll probably see a wall of brass. On the flat part of a petal you could look in almost any upward direction without meeting metal.

A program can ask the same question at many points on the sculpture. It sends out short lines called rays and checks how many hit something. This is a way of measuring ambient occlusion, or how much the surroundings block light that could arrive from different directions. To find fine cavities we give the rays a particularly short reach.

Try 5 mm of reach in the diagram. Both cuts have the same depth. In the narrow cut ten of the thirteen rays hit a wall. In the wide cut even a ray pointing almost sideways comes up short. The walls are eight millimeters away.

Increase the reach until the wider cut starts to register too. Then reduce it to one millimeter. Both readings fall to zero, even though neither cut has gone anywhere. Now imagine you want chalk in narrow lettering but none in the broad channels around it. Five millimeters would work well for these particular cuts. On a smaller shield you might have to shorten the reach again.

The drawing checks a few directions in a single slice so you can count them. A tool working on the sculpture samples directions all around each point. It can save the results in a texture that lines up with the simpler suit of armor the game actually draws. Making that texture in advance is called baking.

## Should a cavity be black or white?

Open a baked occlusion texture and you may find a dark line where our mask has a white one. An occlusion texture often records how much light can get through. A sheltered groove gets a low value and appears dark. For our chalk stencil we want a strong selection in the groove, so we’d invert those values. Check one familiar cut before applying a new map to a whole suit of armor.

There’s a good reason to keep the darker version too. A game may have enough detail to show the glint along the edge of a tiny cut but too little to draw a shadow inside it. A subtle reduction in the light coming from that hollow can give the engraving some depth again. Check it under a moving lamp. If the flower looks drawn on with a black pen, you may already have enough shadow there.

Back at the workbench, the red paste tells us something about how someone cared for the shield. The cavity map gave us the places where a cloth might leave a trace. Choosing what to leave behind is what gave the shield that history.
