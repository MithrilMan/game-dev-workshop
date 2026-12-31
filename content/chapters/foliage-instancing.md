## What would you send to the artist?

Imagine asking a modeller to make a pine forest. You agree on a tree with a bent trunk and three distinct tiers of branches. Once the artist has made that pine, what do you need to plant a second one farther down the slope?

You could send a very short instruction. Put the same tree beside the path, turn it a quarter turn and make it about half as tall. The artist already knows where every branch goes relative to the trunk.

That’s a useful way to think about an instance. A mesh records the shape of the tree as points joined into triangles. A separate set of numbers tells the game where to put that shape, which way to turn it and how much to scale it. Together those numbers describe a transform.

## How long is the list?

Add a few trees in the drawing. Look for the same three tiers on the smallest and largest pines. The list of placements gets longer. The game still needs just one description of that shape. Each placement can also carry a little extra information, such as a tint for the needles.

There’s another saving available here. Suppose the game already shares the model but sends the graphics processor a separate request to draw each pine. At the top of a watchtower, with a whole valley in view, preparing all those requests can take time.

With instanced drawing, the game can say “draw this mesh at all these places” in a single request. A group of copies drawn together like that is often called a batch. To go in the same batch, the trees have to agree on things like which mesh to use and how to shade it.

## Count the trees on the island

Choose Few candidates. The game tries a handful of planting sites and rejects locations that are too steep or too high. The count beneath the island tells you how many trees actually made it.

Switch to Many candidates. Most of the hillside fills in. Now look at the second number. Why does it still say two batches when the drawing above got away with one mesh?

On this island each tree comes in two pieces. One shared cylinder supplies the trunks. A separate cone supplies the crowns. The game prepares one group of all the trunks and one of all the crowns. Change View angle to look between the trees. The sizes and greens vary, but the same cone keeps turning up. Those two batches count the trees only. The ground and the rest of the scene have their own work to do.

## Walk down into the forest

From the watchtower you were looking at hundreds of tiny crowns. From the path, one branch might fill half your screen. A more detailed pine might use dozens of flat pieces carrying pictures of needles. Several pieces can cover the same patch of screen, and the graphics processor may have to examine each one before it knows which needles you’ll see.

Instancing helps with the repeated requests. The processor still has to place the triangles for each tree and work out what to draw. The two numbers below the island can’t tell you how fast the forest will run.

And what about that kink in the trunk? From the tower, a few turns and changes of scale might be enough to disguise it. Beside the path, where a player can stand between a pair of identical elbows, it might be time to ask the artist for a second pine.
