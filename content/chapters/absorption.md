## What happened to the red?

Imagine you’re the artist building that flooded ruin. You could paint each step a little bluer than the one above it. From the entrance, it might look convincing. Then the player swims down the stairs, turns around and looks back. The blue paint stays on the bottom step, even with the player’s torch a few inches from it.

To see what the paint trick misses, take a look at the two diving helmets. They’re copies of the same model under the same lights. On the right, we’ve put an imaginary tank of water between the helmet and the camera. You can make the tank longer without moving the helmet or changing the light that falls on it.

Choose One meter and look at the little white lamp on top. White light contains a mix of wavelengths. As it travels through water, some of its energy is taken up by the water itself. That’s absorption. In this tank we lose more red than blue, so the lamp starts to look cool. Switch to Two meters. The red paint darkens considerably, yet you can still make out the bars across the glass.

There’s a clue in that word “darkens.” If you put a blue layer over the whole scene in a paint program, even a black shadow can turn blue. With absorption alone, a patch that sends no light toward you stays black. The water can only take light away.

## How much gets through the second meter?

Suppose the lamp sends 100 units of red light toward the camera. The first meter of our water absorbs half. That leaves 50. You might expect another meter to take the remaining 50, but the second meter only gets half as much light to work with. It absorbs half of what reaches it, leaving 25.

Now try the same calculation with blue. We’ve set up the water to let 90 out of every 100 units through each meter. After two meters you still have 90 percent of 90, which is 81. The lamp looks bluer even though you’re receiving less blue light than before.

You’ve just used the Beer–Lambert law for a uniform material. The fraction that gets through is called transmittance. Once you know it for a meter, you can multiply by that same fraction for each extra meter. The numbers here are deliberately easy to work with. A real sample of water would need measurements at many wavelengths.

## Can you bring the color back?

Keep the path at two meters and move Red lost per meter to zero. The red enamel comes back, but the white lamp takes on a new tint. The water is still removing green and blue. Now bring Water path all the way down to zero. The helmets should match, whatever you do with the red slider.

Back on the staircase, swimming closer shortens the journey from the stone to your eyes. It does nothing to shorten the sunlight’s journey from the surface down to the stone. If very little red light gets that far, the stone can hardly reflect any red back at you. Switch on a white torch beside the step and the gold can come back. That’s a lovely way to let the player discover a painted inscription in a flooded room.

## Which distance should the game use?

Picture two divers at the same depth, looking at the same step. One is close enough to touch it. The other is across the hall. A shader that checks only how far below the surface the step lies would give both divers the same view of its color. For the return trip, you need the length of the route the light takes through water to each camera.

There’s one more thing to notice in the illustration. You can see shafts of sunlight in the water itself. Some light has been redirected toward you by particles along the way. That’s scattering, and it helps explain why the distant arches fade into a luminous haze. Our helmet experiment leaves that light out so you can see exactly what absorption does on its own.
