## Follow a point on the plate

Suppose the car moved five pixels to the right. Pick the top screw on its number plate. At the same screen location in the older image you might find a letter, a piece of bumper or even the road. Where should you look for that screw?

Start at its current position and go five pixels left in the saved picture. A renderer can store a little arrow for each visible point to describe that trip. It's called a motion vector. In the drawing, watch the link between the two positions of the white dot as you increase Displacement.

## Bring the cars together

Choose Old position and look for the double plate. Increase Motion correction slowly. The example knows how far the car travelled. It moves the old car by a fraction of that distance before mixing the two views. At full correction the plates line up. Set Travel to zero and try again. How much work is left for the correction to do?

## What was under the tyres?

The drawing marks a strip of newly uncovered background in gold. Revealing something that used to be hidden is called disocclusion. Go looking for that piece of road in the old picture and you'll find the car instead.

Our example can move a whole car over an intact road. A game saving just the last combined picture has a tougher job. A big difference in depth can warn it to ignore a sample. But even a perfect depth match can go stale. Drive through a pool of light and the very same screw can go from dark to dazzling. That's why finding the old sample and deciding how much to trust it are separate decisions.
