## What’s in the space between the curls?

Take a look at the bottle. You can point to the parts of the picture that contain purple smoke. Now try to point to a place where the air is moving. That’s harder. A perfectly clear patch of air could be rushing past the mouth of the bottle. You’d only notice when the next wisp bent sideways.

A game can keep track of those two things separately. Imagine covering the picture with little squares. In each square, write down how much smoke is there. Then draw an arrow for the direction and speed of the air. A square with no smoke can still have a long arrow.

## First, let the air carry something

Move Advection time in the drawing. The blue puff starts to the right of the gold dot. Follow its outer edge as it goes around. That part sweeps ahead while the inside lags behind. The result is a curl.

Carrying something along with a flow is called advection. The drawing gives us the current in advance. We could use those same arrows to carry purple smoke, a patch of heat or a second color of dye. But where would the arrows themselves come from if someone opened a door or blew across the bottle?

## How the arrows change

Take one short step forward in time. A gust can push the air near the door. A moving pocket of air also carries its motion into the next part of the room. When the game updates the arrows, it may find that several now point into the same square and hardly anything is flowing out.

Imagine that square is a tiny box full of water. For more water to come in, some water has to leave. In many smoke effects the air moves slowly enough that the game makes much the same assumption. This is called treating the fluid as incompressible.

The game works out how pressure could redirect the flow to bring those amounts closer to balance. Changing one square affects its neighbours, so the calculation can take several passes over the grid. Then the game uses the revised arrows to move the smoke. The next step starts with the motion left over from this one.

## Try two jets of dye

In the live example, take Simulation step back to one. Find the two spots where the colors enter. Advance a little at a time. Both dyes travel through the same moving fluid, so the jets can affect each other even though the game keeps track of the two colors separately.

Compare No pressure solve with Twenty iterations. Both show step 56. This time, watch the shapes of the two plumes and the number underneath them. Each run has used its own pressure setting from the start. You’re seeing many small decisions accumulate.

## What does that number tell you?

Divergence measures how much the flow out of a small region exceeds the flow in. It can be negative too. If you simply averaged those differences, a square gaining fluid could cancel out a square losing it. The root mean square, or RMS, squares each difference before averaging and takes the square root at the end. A smaller reading here means the flow is closer to balance across the grid.

It’s quite possible to have a low reading and a fast current. Picture water racing through a straight pipe. As much goes out of a section as comes in, even when it’s moving very quickly.

The example gives you a flat grid of 104 by 52 cells. It has no trapdoor and no hot air rising from a bottle. To answer the opening question you’d need to know what the air on either side of the door was doing. A convincing curl in a still picture can’t tell you that.
