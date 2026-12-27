## Keep the visible surface, light it later

In the first stage the renderer records properties of the nearest opaque surface, such as a direction, a base color and roughness. Later lighting passes read those records. A lamp illuminating a small part of a city can then evaluate its contribution only where its influence matters.

The stored layout is a contract. A material that needs special information may require extra storage or a separate pass. Transparent layers pose a particular problem because several surfaces contribute through the same pixel. A single record describing the nearest surface cannot represent that stack.
