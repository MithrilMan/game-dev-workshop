## Open a door into a red room

A sunlit red wall reflects colored light onto a pale corridor through an open door. Close the door and the corridor should lose that warm fill, even where no direct sunbeam reached it. Updating this bounced contribution is a defining challenge for dynamic global illumination.

Watch both the color and the delay after the door moves. Reusing earlier lighting samples can stabilize noise but leave an orange glow behind for several frames. A simplified scene representation may also miss a thin door entirely and leak light after it has closed.

## Separate the two journeys of light

Place a pale card inside the hallway facing the sunlit red wall. Shade the card from direct sunlight with a small canopy. Open the door in the diagram and follow the colored spill along the inside wall. In the real setup the card can brighten because it now has a clear path to the illuminated plaster.

Cover the red plaster with a white sheet while leaving the sun and doorway unchanged. The card should lose much of its red cast. A fixed orange light hidden near the doorway might reproduce the first result beautifully, but it would need separate instructions to respond to the sheet.

## How soon should a room react?

A real-time renderer can update part of its lighting estimate each frame and combine new evidence with previous results. This can make a still room much steadier. The same memory becomes conspicuous when a large bright area suddenly disappears from view of the receiver.

Try four changes separately in a test room. Move a lamp, paint a wall, close a door and turn the camera. Each affects a different source of information. If only the camera turn changes an otherwise stable patch of indirect light, investigate how much of the estimate comes from the current screen image.
