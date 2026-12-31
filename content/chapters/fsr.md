## What did you just switch on?

Imagine a game drawing a street at 1280 by 720 pixels and sending it to a screen with 1920 by 1080 pixels. That’s less than half as many starting pixels as there are places to fill on the screen. The game could save quite a bit of work on lighting and materials if it could build a convincing larger picture from that smaller one.

That last job is called upscaling. The original FSR upscaler looks at the current image. For example, it can use the direction of an edge to decide how to continue it through the gaps between samples. This is a spatial approach.

A temporal upscaler such as FSR 2 can also look back in time. When the game takes samples at slightly different positions each frame, an earlier picture may have caught a thin stroke of lettering that the latest one missed. The trick is knowing when that earlier information still belongs in the picture.

## Try following one brick

Suppose you’re walking past the shop. The bricks are fixed in the world, but each brick slides across the screen as you walk. The game can provide a motion vector, an arrow that helps the upscaler find where a visible point was in the previous picture.

Now a cloud of smoke passes in front of the wall. The color you see comes partly from the brick and partly from the smoke. The motion vector might describe the brick perfectly. It tells you very little about what the smoke did.

Try the drawing. Find the brick where the cloud used to be. If you give the old picture a lot of say in the result, you can still see a puff there. Turn up Reactive mask and see how much of that puff survives.

## What does the mask tell the upscaler?

For a temporal upscaler that accepts this input, the game can mark places where the latest picture deserves more trust. A bright particle, a spark or a patch of translucent smoke can change rapidly even when the surface behind it barely moves.

Why not use the strongest setting everywhere? Think about the lettering on the wall. The history that gave us a ghost of the smoke might also be the reason we can read those little letters without watching them flicker. We’d like to give up that extra information only where we need to.

## Look behind the bumper

Try Trust old exhaust. Find the cyan glow to the left of the car’s rear bumper. Now choose Reactive exhaust. Watch the right half of the picture. The stray glow recedes and the current plume behind the car becomes clearer. The left half keeps the old glow for comparison.

Lower Source width. Both views get blockier, even when the old plume is gone. You’ve found two different reasons an image can look wrong. One is carrying a stale color forward. The other is having very few samples in the first place.

The road is a small experiment with those two choices. We know where both plumes are and choose their weights directly. It doesn’t run AMD’s upscaler or measure how well any version of FSR performs.

## A fair comparison in a game

If a friend says the smoke looks better in their game, find out which version and quality setting they’re using. Compare the same camera movement and the same output size. Watch the edges of the letters as well as the smoke.

Check frame generation separately. Upscaling asks what belongs in the pixels of a larger picture. Frame generation asks what another picture between two moments might look like. A game can offer both in the same menu.
