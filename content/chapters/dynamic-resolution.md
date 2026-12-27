## Spend fewer pixels during the explosion

A renderer aiming for a steady frame interval can monitor recent GPU time and lower the internal resolution when a dense effect fills the view. Rendering at eighty percent on each axis produces about sixty-four percent as many pixels, before any fixed costs or reconstruction work.

After the explosion the controller can raise resolution again. Rapid changes may produce distracting pulses of sharpness, so systems often smooth the response. A scene dominated by CPU simulation or geometry work may gain little because the expensive part barely depends on pixel count.
