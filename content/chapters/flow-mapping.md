## Why sliding a picture isn’t enough

Imagine drawing the surface of a river on a long strip of transparent plastic. Pull it downstream over a painting of the riverbed. Seen from above, the flecks of white paint look a little like moving foam.

Now put a rock in the middle of the river. The painted flecks go straight through it. You’d like some to go around the left side, others to go around the right, and the ones caught near the bank to linger there a while.

A flow map gives the game a set of local directions. Think of little arrows painted across the water. Each tells the game which way the pattern should travel there. A longer arrow can make it travel faster. The companion entry on Flow Maps shows how a picture can store these arrows.

## Why the foam stretches

In the drawing, seven marks start in a line across a channel. Advance Advection time. Advection is the name for being carried along by a flow. Here the middle of the channel runs faster than the edges. Imagine a thin thread joining the seven marks. With every second you give the current, that thread would have to stretch a little farther.

That’s a problem if your foam started out as a nicely painted patch of tiny bubbles. Eventually those bubbles turn into long streaks. You could put them back where they started every few seconds. Now you’ve got the jump we saw at the rock.

## Where does the game look for the foam?

Pick a spot in the middle of the current. Suppose the pattern should travel two centimetres to the right in a second. What belongs at your spot a second from now? A good first guess is whatever was two centimetres to the left. The game can look there in the original texture and draw that color at your spot.

This explains a detail that can seem backwards when you first try it. To make the pattern travel downstream, you look upstream for the color. How far you look depends on the local arrow and how long you’ve let the pattern run.

In the live example, the arrows curl around a centre. Compare Before wrap and After wrap. On the left, the gold streaks go from strongly bent to their original shape in one step. The game has gone back to reading the pattern at its starting positions.

## Let a second copy take over

Try the same two presets while watching the right half. The streaks there keep their bend. The game reads the same texture twice, with one copy half a cycle ahead of the other. When the first copy needs to jump back, the second is halfway through its journey and supplies the entire picture. Half a cycle later they trade places.

Set Cycle phase to about a quarter and look closely at the bright streaks. Both copies are visible now. Turn Flow strength down to zero and they fall together. Turn it back up and you may spot a faint double image. That’s the cost of hiding the restart.

For foam, two overlapping streaks can look perfectly natural. For a little red leaf the player is following down the stream, a second leaf appearing out of nowhere would be rather odd. Give that leaf a position of its own and let the moving texture take care of the water underneath.
