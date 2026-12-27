## A wheel that becomes a disk

At arm’s length the player can see through the spokes of a wagon wheel. Across a field the whole wheel occupies a few pixels. A simpler mesh or even a textured disk can preserve its dominant appearance while reducing the number of small triangles.

Inspect the switch against a bright background, where a missing opening changes the silhouette. Screen size often predicts the useful detail better than distance alone because zoom and object scale matter. Separate thresholds for switching in and out can prevent rapid toggling near a boundary.

## Spend triangles where they still change the picture

Move Distance in the illustration and watch the outside corners of the simplified shape. The smaller the projected size, the smaller the screen displacement caused by replacing a curve with a few straight segments. A similar change on the wheel rim can be hard to see from the opposite field and unmistakable in a close shot.

A reduction that removes every spoke may save many triangles but also turn a transparent region into a solid patch. A texture containing a filtered image of the spoke pattern can preserve some of that average appearance. It may still reveal its flatness as the wheel turns towards a side view.

## A small gap between two thresholds

Suppose a game selects the simpler wheel when its diameter falls below forty screen pixels. A gently bobbing camera makes it measure thirty-nine, then forty-one, then thirty-nine again. Using one boundary for both directions could change the wheel model on every bob.

Keep the simpler version until the wheel grows beyond forty-five pixels. Within the intervening range the previous choice persists. This small memory, called hysteresis, prevents repeated switches near a boundary. A large visual difference will still pop when the switch finally happens, so the two representations should agree at the intended viewing size.
