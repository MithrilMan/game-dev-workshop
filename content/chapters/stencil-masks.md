## Give the portal an address on screen

Render the opening of a portal into a small integer buffer. A later drawing pass can test that stored value and show a distant room only where the portal wrote its mark. The surrounding stone frame remains untouched even if the room covers the entire screen.

A second portal can use another value or a different set of bits. Agree on ownership when several features share the buffer. A stencil value tells the renderer which test a pixel can pass. It carries no inherent information about the distance to the destination.
