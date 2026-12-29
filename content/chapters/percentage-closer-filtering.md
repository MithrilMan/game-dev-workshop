## Average the answers to the shadow test

At the edge of a crate shadow, one sample from the light’s depth map might say the ground is visible while the next says it is blocked. Perform several comparisons across a region and average their visible fraction. The result can express a partially shadowed pixel.

Averaging the depths first would invent a surface somewhere between the crate and the ground. Comparing before averaging keeps those two possibilities separate. Filter width and sample count are separate choices. The temple keeps five filtered lookups and moves them farther apart as you raise Filter radius. This covers more ground, but it can leave speckles where the taps miss a thin shadow. Even a perfectly smooth edge at a fixed width gives no evidence of how high the crate is above the floor.

## Make a four-sample shadow by hand

Suppose a receiver lies five meters from the lamp. The four neighboring map entries record surfaces at two, two, eight and eight meters in the same comparable units. Two samples find a blocker before the receiver. Two leave the path clear. With equal weights the filtered result gives half the direct contribution.

Now average the four depths first. The result is five meters. A single comparison with that average can only return one decision, and even a tiny bias may flip it. This numerical difference explains why a shadow filter treats its inputs differently from a filter on an ordinary color image.

## Interpret a gray edge carefully

Move Passing tests in the illustration. With eight white cells, the center strip shows 50% visibility. A transition from dark to light can be made from many binary answers. The fraction describes the sampled region around this shadow lookup. It need not represent the exact fraction of a physical lamp visible from that point.

Compare the shadow of a thick railing with a thin wire beside it. Enlarge the filter until it spans the width of the wire’s shadow. Lit samples on both sides can now dilute every lookup on the wire. The railing may look smoother while the wire’s shadow almost vanishes.
