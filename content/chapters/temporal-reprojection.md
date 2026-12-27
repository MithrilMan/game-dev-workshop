## Borrow yesterday’s view of the same stone

A noisy shadow estimate on a paving stone may be improved by combining it with earlier estimates. First locate the stone in the previous image using motion information or its reconstructed position. This realignment lets the renderer reuse history even while the camera moves.

Now let a character uncover the stone. The old location may contain the character’s boot, which is unrelated evidence. Depth, surface orientation and color comparisons can help reject it. Accept too much history and the boot leaves a trail. Reject too much and the shadow becomes noisy again.
