## A map remembers. An army has to look again.

A scout discovers a bridge and a hostile patrol. You send the scout home. The bridge remains on your map. Do the soldiers stay there too? That is a game design decision, and the answer changes whether scouting is a one-time chore or a continuing source of tactical information.

A common approach keeps three states for each patch of terrain. Unknown ground has never been observed. Explored ground can show a remembered layout. Visible ground can show the present state of units and buildings. A remembered building may become outdated. Showing its destruction immediately could reveal that a battle took place behind the fog.

## Try losing sight of something

Reset the lab and find the patrol marked by a gold ring. Reduce the sight range to four cells. The patrol goes out of sight, but its tile remains dimly recognizable. Increase the range to seven cells and the patrol returns. Now move the scout towards the tall wall and compare an open direction with one blocked by stone.

Watch the visible and explored cell counts while adding the second observer and removing it again. The bright area can shrink, while the remembered area can only grow in this example. The path you took matters. A copied link restores the current observers and sight settings. It cannot reproduce the entire journey.

## Three questions behind one overlay

Line of sight asks whether an observer can see a location through the current obstacles. Shared vision decides whose observations you can use. Fog of war decides which information survives when all those observations stop. A game can change any one of these rules independently. A radar pulse might temporarily reveal a moving contact without uncovering terrain.

The example uses a flat grid and samples rays against a few walls. Trees are scenery. Other games may use elevation, hiding places or different sensors. The visible softness of an edge can be purely cosmetic, so a player should still have a clear cue when a target becomes selectable.
