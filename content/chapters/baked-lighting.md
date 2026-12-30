## Why calculate the same shadow sixty times a second?

Suppose you're making a game set in a ruined monastery. The sun hangs low over the courtyard and stays there for the entire level. At first the gate is just scenery. You can walk up to it, look through it and turn around, but you can't open it.

Pick one spot on the paving where a bar blocks the sun. When you walk across the courtyard, that spot moves across your screen. It might even go out of sight. Yet the answer to a fairly expensive question, how much light reaches that piece of stone, hasn't changed at all.

Once you notice that, there's an opportunity to save work. While you're making the level, you can have a tool work out the lighting at thousands of places on the floor and keep the answers. Artists call this process baking. The calculation might take quite a while, but it can finish before anyone ever launches the game.

## What exactly did the game save?

Imagine lifting the paving out of the courtyard and unrolling a sheet of paper over its footprint. Wherever sunlight reaches the ground, leave the paper white. Wherever a bar blocks it, color the paper black. Take away the gate and the pattern on the paper will tell you where every one of its bars used to be.

The first picture below is that sheet, seen from above. Slide the ring from the open center of the diamond to one of the vertical bars. The second picture shows what the game draws at the same spot. It knows what the tile looks like from one texture and how much sun it gets from another. In the shade you can still make out the stone and the joints between tiles.

This is a very simple bake. All we've saved is which parts of the floor can see the sun. A more ambitious bake can also record the light that bounces off the surrounding walls. A pale courtyard wall might send enough warm light into the shadow to give it a golden tint. Following those extra paths is one reason artists are willing to spend time on a bake.

## Then somebody gives the player a key

Try Closed at bake in the study. The gate sits between the two posts. Find the shadow of the diamond and note which tiles it crosses. Now choose Open in game. The gate slides left. The opening is clear. The very same tiles still carry the diamond.

What went wrong? The tool that made the map knew where the gate was. The floor only got the result. A dark patch of floor has no record of which particular bar blocked the sun. When the game moves the ironwork, there's nothing in that texture that knows it ought to change.

You can prove this to yourself with the two sliders. Gate now is what the player controls. Leave it at the far left. Gate at bake is where the gate stood when the tool did its calculation. Slide that one to the left as well. This little example can afford to rebuild the map every time you move the second slider. Watch the pattern travel across the floor while the real gate stands still.

Once the two positions agree, shut the gate using only Gate now. You've fixed the open position and broken the closed one. A bigger, sharper lightmap would give you a beautifully detailed picture of exactly the same mistake.

## What should stay in the bake?

Start with the two stone posts. Their shadows belong in the map as long as the posts and the sun stay put. Leave the gate out of that calculation. You can now let the game work out the gate's shadow from its current position each time it draws the scene. The gate is a small part of the courtyard, so the game still gets to reuse most of the work.

There's one more question worth asking when you walk your character into the archway. How does the character know how bright it is under there? The lightmap describes the floor, and your character's face is some distance above it. A common solution is to save additional lighting samples at points in the air. These are called light probes. As the character walks, the game can blend nearby readings to light the face.

When you come back to this courtyard, try watching the posts, the gate and the character separately. Three things in one patch of sunlight can be drawing on three different answers to the question of what needs to change as you play.
