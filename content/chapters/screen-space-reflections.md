## Two places to look

Pick a pixel in the water. That's where we want to draw a reflection. The pixel we'd like to borrow might be much higher up, at the tip of the sail. Both have to be available for this trick to work.

Pan the rectangle in the drawing. Follow the top of the tree and its upside-down partner. The crown leaves the picture before the base of the trunk. Where does the reflection start losing detail first?

## Finding a colour to borrow

A game knows roughly how far away the water is from the depth recorded at that pixel. It also knows which way the surface faces. Together these let it work out the direction you'd look along in a mirror.

The renderer follows that path across the picture in small steps. Where the depth of the path meets a visible surface, it can try the colour already drawn there. That saves drawing the whole harbour from another viewpoint.

## Lose the sail on purpose

Choose Whole boat, then Crop the sail. Keep Water chop at zero so you can match the top of the boat to the missing part of the reflection. Now increase chop. The remaining shapes waver. Does the missing tip come back?

This example uses a simple mirrored lookup to isolate the edge problem. It skips the depth search. In a real trace, taking smaller steps can help find a thin mast that was visible all along. If the sail is outside the picture, there's nothing there to find. For still water where the whole boat matters, a second camera mirrored across the water can supply the missing view.
