## Average the answers to the shadow test

At the edge of a crate shadow, one sample from the light’s depth map might say the ground is visible while the next says it is blocked. Perform several comparisons across a region and average their visible fraction. The result can express a partially shadowed pixel.

Averaging the depths first would invent a surface somewhere between the crate and the ground. Comparing before averaging keeps those two possibilities separate. A larger filter spreads the transition over more samples, but a fixed search width alone cannot tell how high the crate is above the floor.
