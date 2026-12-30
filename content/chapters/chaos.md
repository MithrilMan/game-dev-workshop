## A piece of wall can be one object or many

Imagine building that tower in a level editor. You could make the entire tower a single solid object. Hit it hard enough and you might knock the whole thing over like a chess piece. A hole in the side would be out of the question.

At the other extreme you could make every stone a separate object right from the start. Now the game has to work out how to keep a tower standing before you’ve even fired a shot. And you still have to decide what holds the stones together. A pile of loose blocks behaves very differently from a wall set in mortar.

It helps to think about the moment when a group of stones earns the right to move on its own. The slab in the picture has come away from the tower. The stones inside the slab are still holding together. Those are two separate decisions.

## Watch the wings beside the sun

We’ve taken the problem down to three stones above a gate. The middle stone carries a gold sun. The other two carry its wings. Imagine the stones joined into a single plaque, with a mounting that holds the plaque against the gate.

Choose Hit at 45 and press Play. The plaque comes off the gate, drops to the paving and stays in one piece. Now try Hit at 60 and play it again. The wings end up on either side of the sun with daylight between them.

When did the second plaque actually break? Set Frame to 10 and use the Hit strength slider to move between 45 and 60. The stones are in exactly the same place in both cases. Leave the strength at 60. At frame 11 the plaque touches the paving. Advance one more frame. Only now can you see the gaps opening up in the second version.

A set of pieces that the physics system can move together is called a cluster. During the fall, the three stones in each example behave as one rigid body. That means if you marked a point on each wing and measured the distance between the marks, it would stay the same no matter how the plaque moved. Once the joints break, each stone can go its own way.

## What broke first?

To make the experiment easy to follow, we gave our gate two rules. A hit above 30 breaks the mounting. A score above 70 breaks the joints between the stones. If the plaque falls in one piece, landing adds another 20 points.

That explains why the two falls looked identical for so long. Both hits were strong enough to knock the plaque loose. The first landing brought the score to 65, so the joints held. The second took it to 80.

Try a hit of 50 in the diagram. The plaque reaches exactly 70 on landing. Add one point to the hit and watch the result change. Then try 71 in the live example. Stop at frame 6 this time. The wings are already moving away from the sun, well before they reach the paving.

Those numbers are rules we invented for this illustration. The browser plays out a few possible paths so you can wind the same event back and forth. In an Unreal project you’d let Chaos calculate the motion and the contacts. A slab might clip a ledge, spin and hit the ground on one corner. Each of those events can change what breaks next.

## How do the pieces get into the game?

The artist can start with an intact model of the tower and decide in advance where it could break. Cutting it into matching pieces is called fracturing. One advantage of doing this before the game runs is that the artist can work on the surfaces that will only become visible when the wall opens up. Think of the rough stone inside a smooth plaster wall.

Unreal keeps the pieces and information about how they fit together in an asset called a Geometry Collection. You can group stones into slabs, then group those slabs into sections of tower. The game can keep the upper section together while releasing a much smaller group at the breach.

There’s another question besides which pieces belong together. Which neighbors are actually holding one another up? Chaos records connections between pieces and can break those connections as the structure comes under strain. Part of the tower can also be anchored to the ground. That’s why a hit near the base can have very different consequences from one that chips a battlement at the top.

If your entire tower turns to gravel on the first hit, slow the scene down and follow the slab above the breach. Does it ever move as one piece? If you wanted the player to see that enormous weight coming down, the moment to work on is the interval between the slab leaving the wall and the stones leaving the slab.
