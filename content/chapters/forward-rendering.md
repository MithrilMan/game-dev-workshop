## Shade the surface as you draw it

A triangle covers part of a market stall. The forward shader evaluates its cloth material and the relevant lanterns while processing the surface, then writes a lit color. A transparent awning can use a specialized shader and blend over the stall in a suitable drawing order.

If a nearer wall is drawn later, much of that earlier shading may be wasted. Drawing opaque surfaces in a helpful order or using an early depth pass can reduce this cost. Light lists can also keep each stall from evaluating every lantern in the market.
