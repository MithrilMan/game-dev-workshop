## Open a door into a red room

A sunlit red wall reflects colored light onto a pale corridor through an open door. Close the door and the corridor should lose that warm fill, even where no direct sunbeam reached it. Updating this bounced contribution is a defining challenge for dynamic global illumination.

Watch both the color and the delay after the door moves. Reusing earlier lighting samples can stabilize noise but leave an orange glow behind for several frames. A simplified scene representation may also miss a thin door entirely and leak light after it has closed.

## Separate the two journeys of light

Open the shutter in the diagram. Follow the white arrow to the sunlit floor, then the orange arrow to the card sheltered under a small canopy. The canopy blocks the direct path from the opening. The floor is still visible from the card, so the card can brighten.

Try the same test in the hallway. Place a pale card where it faces the illuminated red plaster but gets no direct sunlight. Opening the door gives the card a view of that wall.

Cover the red plaster with a white sheet while leaving the sun and doorway unchanged. The card should lose much of its red cast. A fixed orange light hidden near the doorway might reproduce the first result beautifully, but it would need separate instructions to respond to the sheet.

## How soon should a room react?

A real-time renderer can update part of its lighting estimate each frame and combine new evidence with previous results. This can make a still room much steadier. The same memory becomes conspicuous when a large bright area suddenly disappears from view of the receiver.

Try four changes separately in a test room. Move a lamp, paint a wall, close a door and turn the camera. Each affects a different source of information. If only the camera turn changes an otherwise stable patch of indirect light, investigate how much of the estimate comes from the current screen image.
