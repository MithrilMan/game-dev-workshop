## A breeze without moving the water

Choose Swell alone and look a little below the middle of the picture. There’s a smooth gold streak on the face of a wave. Switch to Add ripples. The streak breaks into tiny pieces. Some of them have appeared in places that used to be dark.

Try going back and forth while watching the edge of the sea against the hills. The water looks rougher, yet the outline stays put. Even the sun is in exactly the same spot. We’ve frozen the scene so you can take your time with this one change.

To see how the game does it, imagine taking a pocket mirror down to the beach.

## Where does the light go?

Hold the mirror still in the sun. A friend standing a few steps away sees a flash when you get the angle just right. Turn your wrist a little and the flash is gone. The light is still bouncing off the mirror. It’s just going somewhere else.

How would you tell a game which way the mirror faces? Imagine sticking a pencil to the middle of the glass so it stands straight out at a right angle. Now you can describe the direction the pencil points. That direction is called the surface normal.

The normal is useful because of a simple rule about reflection. Look at the drawing with Normal tilt at zero. The incoming ray makes an angle with the normal. The outgoing ray makes the same angle on the other side. Follow it all the way to the eye.

Now turn the normal by five degrees. In this side view the reflected ray swings through ten degrees. Why twice as far? The normal has moved five degrees and the angle you have to match on the other side has also grown by five. That’s quite a change for such a small turn of the wrist.

## A mirror at every spot on the wave

You could imagine the whole sea covered in tiny mirrors. Most of them send the sunlight somewhere else. From the camera, you might see a reflection of the pink sky in one patch of water and very little light in the next. Wherever a patch faces just the right way, you catch a glimpse of the sun.

A broad, smooth wave has a lot of neighbors that face nearly the same way. That’s how you get a continuous streak. Tilt a few of those little mirrors and some of them stop sending sunlight toward you. Others start. Now you have glints.

In the live scene the larger waves are made of triangles. The game already has a normal for each point across those waves. We’ve also made a little image called a normal map. Where an ordinary image might store the blue of the water, this one stores directions. Each direction tells the game how a tiny patch should face relative to the larger wave underneath.

That last part matters. Imagine a small mirror lying flat on the sloping side of a wave. If the detail map says “no tilt here,” the mirror should follow the slope of that wave. Point it straight up toward the sky instead and you’ve just lost the very shape you were trying to enrich.

## A stronger breeze or smaller ripples?

Choose Add ripples again. Change Ripple strength slowly. This controls how far the small patches lean away from the broad wave. At zero you can run the other slider from one end to the other without changing the picture. Every bit of the detail map is being ignored.

Bring the strength back up and try Repeats per 36 m. The game is laying copies of the same small image across the sea. At five repeats each copy covers 7.2 meters. At seventy it’s barely half a meter across. Watch how closely the glints crowd together on the nearest patch of sunlight. There are several ripples inside each copy.

Drag the view a little to one side. Notice how the light slips away from the part of the wave you were following. This is a useful way to spot the difference between a reflection and a streak of gold painted onto the water. A painted stripe would stay on the same patch as you moved.

If you’ve tried Detail Mapping, think back to the gold sun on the banner. The cloth example used its small repeating image to lighten and darken the dye. Here the little image tells the game where to look for reflected light. Move the camera and the answer changes.
