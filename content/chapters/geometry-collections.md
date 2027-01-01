## When is a wall one object?

A builder might count every brick. A player looking for cover sees one wall. The physics system has a more practical question to answer. How many things do I have to move separately right now?

Imagine a wall built from eighteen bricks. For the moment all of them are stuck together. If you lift the wall by a crane, one motion describes what happens to the lot. The physics system can treat the wall as one rigid body. That means the distances between all the bricks stay the same as it moves.

Now imagine a crack running straight down the middle. Lift the left half and nine bricks come with it. Which of those bricks actually needs its own motion yet?

## Read the dots above the wall

Start with Break stage at zero in the drawing. The gold dot stands for the whole wall. Follow its two branches down to the panels. The left panel groups nine bricks and the right panel groups the other nine. In Unreal’s destruction tools, a group that holds its pieces together like this is called a cluster.

Advance to the first break. The top dot disappears. The two panels can now move apart, but the spacing between bricks within each panel stays exactly the same. Before you go any farther, imagine dropping just the left panel on the road. If it breaks into individual bricks, how many things can now move independently?

## Nine plus one

You still have eighteen bricks. Nine can move separately and nine are travelling together. That makes ten bodies. The lines above the wall describe how the pieces are grouped. They aren’t extra beams inside the masonry.

A Geometry Collection stores these relationships as a hierarchy. Think of opening a folder for the bridge, finding another for the railing and opening that to find the individual stones. Each piece also needs a shape and a record of where it belongs. The original arrangement is what lets those stones fit back together into a recognizable arch.

## Try a different wall

In the live model, choose Parent panels. There are four colored panels this time. Turn the view a little and follow the gaps between them. The stones within each panel still fit snugly together.

Switch to Loose pieces. The four colors remain, so you can trace each loose stone back to its group. All four groups have now let go. Take Break stage back to zero and you can see where all twenty-four pieces started.

This is an exploded view you control by hand. It shows which pieces belong together. It doesn’t run Unreal’s physics or calculate the force of a collision.

## Give the player time to see the fall

Go back to the bridge. If the railing disintegrates the instant a projectile hits it, the player may never recognize the heavy section that was about to fall. Try keeping that section together long enough to tumble through the air.

The grouping gives you that possibility. You still need to decide which stones are anchored to the bridge and how much damage each group can take. A useful test is to watch the first impact from the road below. Can you tell what’s coming down before it lands? That’s a better reason to choose where the wall breaks than simply trying to fit more rubble on the screen.
