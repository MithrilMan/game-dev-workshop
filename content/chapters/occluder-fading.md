## A roof between the camera and the hero

In an overhead game, a roof can conceal the character while the character can still see the room perfectly. Test the path from the camera to the player and fade the intervening roof, cut a window around the projected player or hide a prepared section of the building.

Walk along the edge where the roof barely enters the path. Switching instantly on each intersection can make the roof flash. A small delay or separate enter and exit thresholds can steady the result. Keep the gameplay visibility rules independent of this camera aid.

## Choose the part of the hero to protect

Trace a line to the center of the character’s chest. A narrow branch crosses the head without touching that line. A second branch hides the weapon, and a nearby balcony takes away the feet. The single test still says the route to the chest is clear.

A game can test several points or sweep a small volume along the camera path to protect a larger part of the silhouette. Make the protected region too generous and a distant column starts to disappear before it actually hides anything. A small window around the hero can preserve architectural cues at the edge of the screen.

## Follow a tree through the fade

Use Fade to reveal the character behind the wall. In a street full of trees, imagine one canopy fading and exposing a second canopy just behind it. The game may need to keep track of several obstructions while the character moves between them.

A useful rule is to begin fading once a branch enters a small protected region and restore it only after it leaves a slightly larger region. In the gap between the two boundaries the branch remembers its previous state. This behavior, called hysteresis, keeps a slight camera wobble from repeatedly triggering opposite decisions.
