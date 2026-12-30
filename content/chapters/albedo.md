## The gate was closed when you took the picture

Suppose you made the courtyard by photographing an old stretch of paving. You lined up the photograph with the ground in your game, added a gate and set the sun to match the time of day. With the gate closed, it all looked convincing. You might never have noticed that you had two shadows in exactly the same place.

One came from the gate you built. The engine can work out which stones lie in its shadow and let sunlight reach them again when it opens. The other came from the real gate on the day you took the picture. As far as the engine knows, you’ve asked for some very peculiar striped paving stones.

Try opening the gate below. Keep your eye on the little patch of orange inside the ring. Several dark bars pass over it. If you had to pick one color for that bit of stone, which would you choose?

## What does the game need to know about a stone?

Let’s start with a simpler material. Imagine a perfectly matte gray tile. Shine 100 units of light on it and suppose it sends 20 back out into the room, scattered in all directions above its surface. Its diffuse albedo is 0.2. Double the light and the tile now sends back 40 units. It looks brighter, but it’s still returning the same fraction.

An orange stone returns a larger fraction of the red light than of the blue. To describe a whole courtyard we can store three numbers, one each for red, green and blue, at every point in an image. Artists call this image an albedo map or a base color map. Once we have it, the game can work out how the courtyard ought to look in the morning, in the shade of the gate or under a blue evening sky.

Look again at the white arrow. Like the bars, it runs across several stones. Yet you’d want it in the map. Someone painted it there. If you picked up one of the stones and carried it indoors, part of the arrow would come with it.

## Can you find the color of the blue paint?

The compass gives you a chance to check your answer against the actual paint we used. On the right you’re looking at a curved enamel badge under a lamp. On the left we’ve asked the renderer to show the colors we gave it before it did any lighting. Each white ring marks the same spot on the enamel.

Choose Light left, then Light right. The reflection travels across the face. The blue inside the ring on the right gets darker as the lamp moves away from that side. The sample on the left keeps the same six digits, #247EB2. You can try this with green paint too. Move Paint hue to about 120° and sweep Light angle back and forth.

Now choose Light right again. Before you select Painted shadow, try to predict what will happen on the left. We’re leaving the lamp exactly where it is and making the same mistake we made with the courtyard photograph.

A dark patch appears on both badges. Move the lamp back toward the left. You can put a bright reflection right over the patch, but the left sample still gives the game a darker blue to work with. That’s what artists mean when they say the lighting is baked into the color map.

## Why can’t I just pick the color from a screenshot?

Suppose a pixel looks dark gray. It might be pale limestone on a cloudy day or charcoal in full sun. A color picker can tell you exactly what appeared on the screen. It has no way to tell you how much light fell on the material in the first place.

Even the numbers on the unlit side take a little care. The six digits describe a display color in a common encoding called sRGB. Take a channel halfway up its scale, 128 out of 255. Once decoded for the lighting calculation, that’s about 0.216 on a scale of zero to one. If the engine reads the stored number directly as roughly 0.5, you’ll get much more reflected light than you intended. Check the texture’s color space before you start repainting it.

There’s another wrinkle on the rim of the compass. Here the gold stripe is yellow paint. If you wore through it to bare brass, the same base color input would have a different job in a metallic material. It would describe the color of the metal’s mirrorlike reflection. That’s why a material editor also needs to know where the metal is exposed.

## Getting the courtyard back

If you still have access to the courtyard, go back when the gate is open. Find a stone crossed by one of the bars in the first photograph and match the grain in the second. Now you have a much better idea of which dark flecks to keep. Even on an overcast day you’ll want to check for glare, color from nearby walls and dark crevices.

Back in the game, stand where you took the first picture and open the gate. The bars should slide off the paving. The arrow should still point the way.
