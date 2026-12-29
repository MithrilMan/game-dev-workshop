## Shade the surface as you draw it

A triangle covers part of a market stall. The forward shader evaluates its cloth material and the relevant lanterns while processing the surface, then writes a lit color. A transparent awning can use a specialized shader and blend over the stall in a suitable drawing order.

If a nearer wall is drawn later, much of that earlier shading may be wasted. Drawing opaque surfaces in a helpful order or using an early depth pass can reduce this cost. Light lists can also keep each stall from evaluating every lantern in the market.

## A lantern reflected in three materials

Imagine the same lantern illuminating a painted stall, a polished helmet and a wet patch of canvas. The pigment on the stall scatters light broadly. The helmet needs a sharp reflection and the canvas may combine a dull base with a glossier surface layer. In a forward pass each shader can use the material information it has at hand to calculate that response immediately.

Now place a sheet of tinted glass across the stall. With the opaque surfaces drawn first, a transparent pass can combine the reflection of the lantern on the glass with the stall already visible behind it. Several overlapping panes require care because changing the order of those combinations can change the final color.

## Two ways to make the alley expensive

Try the seven columns first. Changing from one light to six raises the counter from seven to 42 possible pairs. Move Object spread. Some columns now catch different colors, yet the counter stays at 42 because it counts possibilities before any rejection. It cannot tell you the number of shader invocations.

Now add ten lanterns above a single helmet. The same small piece of geometry now has many lighting contributions to evaluate. Next remove the extra lights and hang several transparent banners in front of one another. Each layer may need shading at the same screen location even with very few lamps.

Choosing a smaller set of nearby lights for each region helps with the first problem. Reducing unnecessary overlapping layers helps with the second. A forward renderer can use clustered light selection while still producing shaded color as it draws each material.
