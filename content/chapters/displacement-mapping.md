## Could you balance a ruler on it?

Imagine laying a ruler across the face of the tile. The two rings around the sun look like good places to rest the ends. But what if the center of the sun sticks out farther than either ring? The ruler would rock on that one high spot.

Choose Embossed brass. You’re looking almost straight across the surface, just where you’d put your eye to check for a gap under the ruler. Follow the low ridge near the left corner toward the middle. By the time you reach the center you can see quite a hump above it. A ruler resting on the very top would clear both rings.

Now try Flat brass. You can still see the entire design in the picture on the left. What’s missing on the right is the height. The picture tells the game where to put the high spots, and the Relief height slider tells it how far to push them out.

## How do you turn a drawing into a piece of metal?

Take a sheet of graph paper and draw the sun on it. Put a pin through every place where two grid lines meet. Imagine pushing the pins up from underneath, each by an amount you read from the drawing. A pin in a black patch stays where it is. One in a white patch rises as far as it can. A pin where the drawing has a value of 0.5 comes up halfway.

Now stretch a thin skin over the pinheads. The pinheads are what a 3D artist calls vertices. Join three neighboring ones and you get one little triangle of the skin. If one pin rises farther than the other two, that triangle tilts. Enough tilted triangles together can describe the curve of a single ray of the sun.

There are 160 squares along each side of the brass tile in the example. Split every square in two and you get the 51,200 triangles you see in the readout. Try taking Relief height from zero to full with the tile facing you. The triangle count holds steady. All the movement comes from changing the positions of the vertices you already had.

There’s a useful twist to this arrangement. Suppose the artist also wants to cut lettering into the brass. They can choose a middle gray to mean “leave the metal alone.” With that choice, lighter marks push the surface out and darker ones push it in. Pass that same drawing to a material that expects black to mean zero and the background lifts right off the original surface. Even the darkest cut stops at the old surface.

## What happened to the fine line around the sun?

Imagine cutting through the outer ring to see its profile. You’d see a small ridge, like the one in the diagram. We’ll space the pins 4 millimeters apart so you can see exactly what each one does.

Start with the peak over a pin. You get the full height in the mesh, though the rounded ridge has turned into a tent with straight sides. Move the ridge by 2 millimeters. The peak is still there in the drawing, exactly as tall as before. But both pins now sit at the bottom of the slope. The only surface the game can draw between those two points is flat.

Keep moving to 4 millimeters and the ridge comes back. Imagine that happening all the way around a circular line as it crosses a square grid. Some stretches of the ring come out high, others barely rise at all. You can see a hint of that uneven edge on the brass tile. A sharper drawing alone can leave you with exactly the same problem. You need some vertices in the places where the drawing changes.

## How much of the design needs to stand up?

Press Reset and then Play. As the tile tips away, watch for the moment when the nearer ring starts to hide the ends of the rays. A player inspecting the tile can learn something about the shape from that movement alone.

Now think about the hundreds of tiny hammer marks the smith left on the brass. You might want those to sparkle as the player turns the tile. You’d have to put the camera awfully close to see one side of a hammer mark hide the other. An artist can use displacement for the sun and its rings, then use bump mapping to give the metal that last bit of texture through the way it catches the light.

The same decision comes up on a much larger scale in a mountain pass. A notch in the crest can reveal a watchtower on the other side. The grain of the rock can usually wait for the lighting. Ask which details could change what the player can see past the edge.
