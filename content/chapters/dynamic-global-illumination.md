## Where does the red come from?

Look at the red patch under the stairs. You could put a small red lamp inside the spell and get a patch like that wherever its light reaches the stone. The steps themselves also catch some of that light. Stone scatters light in many directions, so a little of the red that hits a step can travel back up to the underside of the stairs. Both routes give you red. A single picture makes it hard to tell them apart.

Here's a way to make the second route give itself away. Start with white sunlight and put something colorful in its way.

Imagine a long skylight above the rugs in the demo. From here you can't see the roof, but you can see exactly how far the shutter has opened by looking at the floor. The sunlight comes straight down. The wall with the sun and moon stands outside that strip of light.

Follow the white arrow down to the red rug in the drawing. The fibers absorb a lot of the green and blue in the sunlight. Much more of the red survives. Some of it travels back up at just the right angle to reach the wall. A white surface there now looks pink. Artists call this transfer of color between surfaces color bleeding.

## Which emblem will change first?

Set Shutter opening to zero and leave Bounce strength at 100%. The room is dim, but you can still make out the two emblems thanks to a little light we keep constant. Press Play and watch the wall as daylight moves from left to right across the floor.

The first bright strip appears on the red rug. Even before light reaches the middle of that rug, a warm patch starts to spread around the sun emblem. Stop halfway. The red rug is now in full sunlight and the blue one is still in shade. Look closely at the moon. A little red reaches that far too.

Why doesn't the wall have a sharp line down the middle like the floor? Pick a point on the crescent and imagine putting your eye there, looking down. You'd see bits of both rugs. Each lit patch can send some light your way. A patch nearby can fill quite a bit of your view, while a distant patch seen at a shallow angle looks tiny and contributes much less.

Now open the shutter all the way. The red rug gets exactly as much sunlight as before. The moon takes on a cool glow as the blue rug joins in. With both rugs bright, turn Bounce strength all the way down. The sunlight stays put on the floor. The wall goes back to the way it looked with the shutter closed.

## What makes the lighting dynamic?

Suppose you know the skylight will always be open. You could work out the pink and blue tints once, save them in a texture and show that texture on the wall whenever the player walks in. That's one use for a baked lightmap. Walking closer to the wall gives you a different view of the same lighting.

Now give the player a crank that opens the shutter as far as they like. A shadow moving across the floor will tell them the crank works. If the blue glow is already there before the first sliver of daylight reaches the blue rug, though, it looks as if someone has painted the wall.

Updating the reflected light as the shutter moves is the dynamic part of GI. In this room we know the exact shape of each sunlit rectangle. Every time you move the slider, we work out how much light each one sends to points across the wall, taking distance and angle into account. We stop after that first reflection. A real room would keep exchanging light between the floor, walls, furniture and ceiling.

## Why does the glow linger?

Put a chair on the rug and part of the floor disappears from view of the moon. Move the chair and another part comes back. In a game you might have hundreds of moving objects like that chair. Finding out which surfaces can light each other quickly becomes expensive.

One way to keep up is to save earlier lighting calculations and refresh a portion of them each frame. Unreal Engine's Lumen does this. A room where very little moves can look steady at a manageable cost. Switching off a bright light can reveal how much of the old result the game is still using.

Try closing the shutter in one quick movement. Our wall loses its color immediately. In a game that reuses older lighting, you might see a brief blue stain fade away after the floor has gone dark. Think back to the spell on the stairs. If it vanishes in a puff of smoke, watch the stone for the next few frames. How quickly does the last of the red go with it?
