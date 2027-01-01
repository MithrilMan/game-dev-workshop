## Start on the sunny side of the gate

Pick a spot of paving under your boot. To find out whether sunlight gets there, imagine looking towards it from the sun. If the gate is the first thing you see along that line, the stone is in shadow.

A shadow map records the distance to the first surface from the light's view. The piece of paving receiving the shadow is called the receiver. Its position tells the renderer which part of that map it needs to consult.

## Ask for a piece at a time

Imagine an enormous sheet of squared paper divided into small pages. In the drawing the gold footprint marks the area we want to look up. Slide it slowly across a join. Even a sliver crossing the line can add a whole page to the request.

Now compare Four pages and Sixteen pages. Here you're setting how many pages can be kept around the receiver. Follow the stepped shadow as it continues into the extra pages. Slate means we have no answer for that region yet. It would be a mistake to treat all of it as shade.

The study uses a fixed curve for the shadow so you can see which pieces are available. It doesn't compute the depths from a light or run Unreal Engine's page allocator.

## What changes when the gate opens?

Walk around the corner with the sun and gate still. You might need more pages for the newly visible lane, but the previous frame's answer for the paving can still be good.

Now stop walking and swing the gate open. You need the same piece of paving, but the iron that blocked the sunlight has moved. The saved depths there need updating. That's why I'd test a moving camera and a moving gate separately when looking for expensive shadow updates.
