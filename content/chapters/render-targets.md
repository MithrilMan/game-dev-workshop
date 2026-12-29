## A mirror, a minimap and a trail of footprints

A rendering pass can make an image that another pass consumes. A minimap displays a second camera’s view. A mirror uses a reflected viewpoint. A footprint system can instead draw small stamps into a persistent texture and let snow sample the accumulated result.

In the temple study the first pass draws the scene into a smaller image. Look at a stair edge with Bilinear filter off and on. The screen pass can soften the stair without changing the dimensions of its source.

Decide what should happen to the previous contents before drawing. A camera view normally replaces them. Footprints depend on preserving them. If each update must read the last update’s marks and write a new result, alternating between two targets avoids reading and overwriting the same image in one operation.

## Give each step an address

Imagine a square snowfield twenty meters wide represented by a texture a thousand texels across. One texel covers about two centimeters on the ground. A boot thirty centimeters long can span roughly fifteen texels along its length. A thin groove on its sole might be too small to record even though the overall print looks convincing.

Advance Steps in the illustration. Each contact adds a mark in the offscreen image. The grass darkens at matching locations on the right. A snow material reading the same mask could instead change its roughness or apparent indentation. The target holds the evidence of the contact. What the mark looks like on the surface depends on how the material interprets it.

## Let snow cover the tracks

Call the current texture A and the next one B. Sample A, reduce each mark slightly to account for fresh snow, add any new prints and write the result into B. On the next update read B and write A. Each update starts with the complete result of the last one.

A larger field covered by the same texture gives every footprint fewer texels. Moving a small detailed region with the player can preserve local resolution, but then the system must decide what happens to old tracks when they leave that region and the player later turns back.
