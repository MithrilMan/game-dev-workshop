## A rock that looks as though it grew

Choose Sharp edge and look near the two wooden posts in the lighthouse scene. Just to their left, a small orange patch of rock sticks out of the water. Try to guess how big that rock is.

Now choose Wide fade. Look at the same patch on the right. You can follow the orange much farther down, almost to the bottom of the picture. Several smaller stones around the island have come into view too. It’s tempting to say that the tide went out.

Check the posts on the left. The water still meets the wood at exactly the same height. In fact, the entire left picture stayed the same. What changed on the right was how much of the blue water you could see in front of the rock.

To see an actual change of tide, lower Water level. Both pictures respond this time. The posts stick farther out of the sea and more of the island is dry.

## How can the water tell there’s a rock behind it?

Imagine looking through the picture with one eye closed. Pick a point just beyond the dry part of the rock. A straight line from your eye through that point meets the water first. A little farther on it hits stone.

The game has already drawn the solid parts of the scene. When it drew the rock, it kept a record of how far away the stone was at each spot in the picture. That record is the depth buffer. The water can look up the distance to the stone underneath the very pixel it’s about to color.

It also knows how far away its own surface is. Once both distances are expressed in the same units, the water can subtract one from the other. The difference tells us how much space separates the two surfaces along that line of sight.

Right at the waterline the gap closes to zero. A little way out, you’re looking through a thin layer of water. Farther from the island there may be a long stretch of water in front of the seabed. We can use that difference to decide how much blue to put over the stone.

## How quickly should the blue come back?

Suppose we want the water to reach its usual tint after 48 centimeters. At a gap of 24 centimeters we’d keep half of that tint. At 12 centimeters we’d keep a quarter. Beyond 48 we’d stop increasing it. That’s the simple rule behind the Fade distance control.

What does half mean here? The water in the demo normally contributes 86% of the final color. The solid surface behind it supplies the rest. Keeping half the tint brings the water’s contribution down to 43%. That leaves you with quite a clear view of the wood or stone behind it.

Notice what happens if you increase Fade distance while leaving everything else alone. It now takes a longer stretch of water to reach full strength. On a gently sloping rock you might see a broad patch of orange. At a steep drop the same transition can fit in a very narrow strip.

## Can you measure the tide this way?

In the drawing, both post tops are 24 centimeters underwater. Follow the white line straight down to the first post. It travels 24 centimeters in water. Follow the slanting line in the other picture. It travels twice as far to reach the wood.

Set the drawing’s Fade distance to 48 centimeters. Seen from above, the wood keeps half the usual water tint. Seen from the lower angle, it gets the full tint. The tide hasn’t moved an inch.

You can try this in the harbor. Reset the live view, raise Water level to 100 cm and set Fade distance to 64 cm. The two wooden tops are now 24 centimeters underwater. From the starting camera the line through the water is about 32 centimeters long. You’ll see about half the tint on the right.

Tilt the camera down toward the horizon. With the picture focused you can press the down arrow six times. The path through the water grows to 48 centimeters and the posts now get three quarters of the tint. The vertical distance stays at 24 centimeters the whole time.

That’s a useful distinction if you’re building a game where the character can wade out to the island. Let the material use the view to soften the shoreline. To decide whether the character needs to start swimming, compare the height of the water with the ground under their feet. Otherwise you could put them in over their head just by turning the camera.
