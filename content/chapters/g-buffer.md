## What color is a scale in the dark?

Pick a scale just below the rim. Imagine it’s in the shadow of the scale above it. In the finished picture it might look almost black. Can you tell from that dark patch whether the metal itself is dark, whether it faces away from the torch or whether something is blocking the light?

That’s a lot to ask of one color. When the game draws the shield, though, it has the answers to several of those questions right at hand. It knows the material the artist chose and which way the little pieces of metal face. It could save that information before it works out the lighting.

That’s the idea behind deferred shading. The game puts off the lighting calculation until it has a record of the surfaces the camera can see. The G-buffer is where it keeps that record.

## Lay the pictures on top of each other

Imagine a stack of transparent sheets the size of your screen. Put a pin through all of them at the spot you picked on the shield. Each hole now marks a different piece of information about the very same spot.

Try moving the ring across the ball in the drawing. Watch the highlight on the left. Then follow the matching rings on the right. Which of the three sheets changes as the surface curves away from you?

## Why does one of the pictures look like a rainbow?

The first sheet shows the base color, often called albedo. Our ball uses the same paint from one side to the other. The last sheet records roughness, a property that affects how spread out a reflection looks. That stays constant here too.

The middle sheet stores a direction. Imagine a small pin sticking straight out of the surface at each point. That direction is called the surface normal. On a ball, the pins fan out. The drawing turns the numbers describing each direction into red, green and blue values so we can see them. A patch of pink tells you something about the tilt of the surface. Nobody had to paint the metal pink.

## Follow one tooth around the gear

Switch between Paint channel and Normal channel in the live example. Find a tooth where you can see both its front and its side. The two faces can have the same paint and quite different normal colors.

Set Buffer channel to 2 for depth and turn the model. Watch the teeth on the near side trade places with those on the far side. Channel 3 shows a shaded result. By now you know a few of the things a lighting calculation needs at the same location to get from a flat color to that result.

Here the example draws the gear again for each view. A renderer can write several pictures together while drawing the geometry. Exactly what goes on each sheet varies. Some games even store smoothness where another might use roughness, so check the label before interpreting a bright patch.

## Back to the torch

Suppose a bright line appears across the middle of a scale that should be smooth. Pause there and check its normal image. If a sharp change in direction runs along that same line, you have a good reason to inspect the model or the surface detail the artist supplied. Turning down the torch might hide the line, but the next light that passes the shield could bring it straight back.
