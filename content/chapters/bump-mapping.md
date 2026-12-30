## Why painting in a shadow gives the game away

Take just one hammer mark. You could paint a dark crescent inside the dent and a bright one on the opposite side. From the blacksmith’s doorway, with the fire off to the left, that might look quite convincing.

Now let the guard walk across the room and turn to face you. The fire is on the other side of the shield. Which side of the dent should be bright now? The painted crescents have a problem. They’re stuck to the metal.

What you’d really like to give the game is a description of the shape, so it can figure out where the light belongs at any moment. Let’s start with something easier to follow than hundreds of dents. The blacksmith is trying out a sun emblem on a square of brass. Look at the thin ring around the sun.

## Look across the ring

The picture on the left of the study is a height map. Imagine running a fingertip from the left edge of the picture toward the middle. Black means you’re down at the level of the tile. As the picture turns gray and then lighter, your finger would climb up the outside of the ring. As it gets darker again, you’d slide down the inside.

Here’s the clever part. To light one tiny patch of the ring, the game only needs to know which way that patch faces. It can get a good idea by comparing nearby heights. If the next sample to the right is higher, you’re on an uphill slope. A little sign planted squarely on that slope would lean to the left. On the other side of the ridge the sign would lean to the right.

The arrows in the drawing point the way those signs would lean. Each arrow sticks straight out of its little patch of surface. In computer graphics we call that direction a normal.

Look at the second picture. We’ve taken the same arrows and planted them on a perfectly flat line. The lighting calculation still uses their directions, so the part facing the lamp looks bright and the part facing away looks dark. The change in brightness is enough for us to see a ridge.

The percentages show how much direct light each patch would receive compared with a patch facing the lamp head on. Try setting Bump scale to zero in the drawing. All three patches receive 60% because the light still comes in at an angle. At +80%, the outside receives 88% and the inside receives just 22%. The middle still receives 60%. It’s the highest point of the ring, but right at the top the surface is level.

## Turn the ridge into a groove

Select Raised sun in the live study. Look at the leftmost part of the outer ring, where nine would be on a clock. There’s a thin bright line on the outside and a dark one just inside it. Switch to Engraved sun. The lines trade places.

The image on the left hasn’t changed. We’ve simply told the shader to treat an increase in the image value as a step down. Every little slope now leans the other way. This is how you could turn a pattern of bumps into the hammer marks on the shield.

Press Play and watch the brass tile turn almost edge on. The reflections change as it turns, but the whole design eventually fits inside a straight sliver. If we’d actually built that raised ring out of triangles, we’d see it stick up above the tile.

## Which parts would you build?

For the guard’s shield, I’d model the curved face and the rolled metal rim. When the guard lifts it against the sky, those shapes give the shield its outline. I’d put the tiny dents in a height map. If the blacksmith asks for shallower marks, I can turn down their strength without touching the model.

You may also see a purple image called a normal map in a game’s material editor. It can do the same lighting trick. The difference is what you keep in the image. With the grayscale map the shader works out the arrows by comparing heights. With a normal map you’ve already stored the arrows as colors.

There’s a simple way to judge the result. Take the shield back to the doorway and walk past the fire again. The dents should stay in exactly the same places on the metal. This time the little glints inside them should move.
