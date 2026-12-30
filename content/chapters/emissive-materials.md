## A blue stone in the dark

Imagine putting two things on a table. One is a piece of white paper. The other is a phone displaying a blue square. In daylight the paper might be the brightest thing on the table. Close the curtains and switch off the light. The paper practically disappears, but you can still see the blue square.

The paper was sending some of the daylight back to your eyes. The screen has its own source of light. A surface in a game can do both. The glass on a phone can reflect a window while the game also draws the picture shining through it.

Try Blue inlay on the sword. Just below the red ribbon there's a blue diamond set in gold. You can make out its color in the dim light. Switch to Emission on. The diamond is much brighter, yet the leaves behind the sword look just as dark as they did before.

Now turn Scene lights down to zero. Can you still tell where the hilt ends and the blade begins? You should see two diamonds and a narrow blue streak floating in the dark. Those shapes tell you exactly which parts of this sword supply light of their own.

## How do you get just the cracks to shine?

Go back to the rock in the cave. You could draw a separate glowing object for every little fork in the crystal. There's a simpler way to tell the game where to put the light. Imagine laying tracing paper over the rock, drawing along the cracks in white and filling the rest with black.

That drawing is an emission mask. At each point on the crystal, the game reads a number from the drawing. White means one, so the main crack gets the full amount of turquoise light the artist chose. Black means zero. A gray branch with a value of one half gets half as much.

In the illustration, lower Strength to 50%. How much should the thinner branches get now? They started at half strength and you just halved the entire effect. That's a quarter of the original maximum. The numbers tell you how much emission we asked for. Your eyes won't necessarily judge the branch to be exactly a quarter as bright.

Try taking Strength all the way down. The tracing stays exactly as it was. You can still see the facets of the rock, but the cracks have gone dark. An artist can use that separation to make the cracks slowly pulse without painting a new pattern for every frame.

## Why is there blue around the sword?

Return to Emission on and turn Scene lights down again. Look at the black space around the diamond. Raise Halo slowly. You can watch the blue spread beyond the edges of the stone. At high settings it gets hard to tell that the stone was a diamond at all.

Choose Isolate and move Halo again. The little shapes stay put. This view shows what the material added before the game spread any brightness around. The example turns that signal down so you can see more of its range. Go back to Scene and lower Emission to zero with Halo still turned up. Where did the blue cloud go?

This kind of soft glow is called bloom. Our example takes the extra brightness from the sword and blends a blurred copy into the image. Even the empty space behind the sword can turn blue. We haven't worked out how a single ray from the diamond would reach the gold around it.

## Could you read the map?

Picture holding a folded map next to the crystal. If its light really reaches the paper, the fold facing the crystal should catch more blue than the fold facing away. Put your hand between them and you might cast a shadow across the route.

Some renderers can use emissive surfaces as sources of light for the rest of the scene. The result depends on the lighting method, the size and brightness of the source and what's in the way. A game can also put a separate blue light alongside the crystal to get the effect the artist wants.

The sword demo does neither. You could spot that sword across a pitch-black room. If you wanted the player to read by it, you'd still have some lighting work to do.
