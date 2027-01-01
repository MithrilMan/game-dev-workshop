## Hold a projector over the beach

Imagine pointing a projector straight down. You can cover the flat sand with a photograph quite easily. But the bottom and top of a vertical wall are almost the same place when seen from above. A single row of the picture gets pulled up the whole face.

Look at the walls in the drawing. Add a view from the side and you have a much better way to cover one wall. The wall around the corner needs a third view. Those three projection planes give triplanar mapping its name.

## Who gets the rounded corner?

On the live block, gold marks the projection from above. Teal and violet show the other two. Start with Broad blends and follow the gold into the violet around the corner.

Imagine a little arrow sticking straight out of the rock. This is the surface normal. How strongly it points along each axis determines how much of that projection you see. The shader divides the three contributions by their total so a corner doesn't get three times as bright.

Try Tight blends. A larger exponent gives an advantage to whichever direction was already ahead. What happens on a slope facing two axes equally? Both numbers change by the same amount, so they're still tied.

## Back to the cliff

Increase Texture scale and inspect how the pattern meets at the top. I'd try broad blends for mottled sand. For distinct stones, check whether you can spot a second faint copy of the same stone.

If a painted trail marker must read correctly across that edge, give it a placement of its own. Three views of an arrow pointing in different directions are a poor way to give directions.
