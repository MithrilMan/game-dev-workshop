## Give the automatic camera a brighter target

A snowy field can lead a meter to choose an exposure that makes the snow look gray. Positive compensation tells the system to aim for a brighter result. In a common photographic convention, one positive stop doubles the scene signal before the display curve, subject to exposure limits.

Look at the snow and the sky together. A highlight-compressing curve may show a smaller change in the sky than in the midtones. Compensation moves the overall exposure target. It cannot independently lift a face in shade while preserving every other patch of the frame.

## Predict which detail will disappear

Take two neighboring pixels on pale marble. Suppose their linear values are 0.6 and 0.8 on a scale where the image clips at one. With a one-stop increase, their values become 1.2 and 1.6 before clipping. Both reach the same displayed white. A darker pair starting at 0.1 and 0.2 reaches 0.2 and 0.4, leaving a visible difference.

In the live temple, switch to Isolate and raise Exposure from zero to +1 EV. The new white areas mark pixels where all three exposed channels reach at least one before the curve. A floating-point target can still hold their differences.

In the separate image comparison, drag the divider over the stone first and then the shaded foliage. That filter starts with an existing image, converts the stored colors to linear values and clips after multiplication. Lowering exposure here cannot recover the sky detail that was lost when the original image was made.

## A bias can follow the meter

Pan a game camera from a snowfield towards a dark pine forest. In automatic mode the meter’s estimate changes as the forest occupies more of the view. A fixed positive compensation can remain in force throughout, placing the result above the meter’s changing recommendation until an exposure limit intervenes.

A locked exposure would preserve the same overall multiplier through the pan. Choose the lock if the changing brightness of the landscape itself is the observation you want to compare.
