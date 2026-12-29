## Follow a thin antenna through DLSS Super Resolution

A game renders a smaller image and supplies supporting data such as motion vectors and depth. A trained reconstruction model uses information across frames to estimate the output at display resolution. A thin antenna can draw on earlier observations when it falls between current samples.

Inspect it against the sky during a pan and again after a camera cut. Misaligned motion or stale history can leave a trail. Specify Super Resolution when comparing results. Other features carrying the DLSS name can generate intermediate frames or reconstruct ray-traced signals, which answer different questions.

## What does the network have to work with?

Picture two moments during a slow pan. In the first picture the antenna falls on a sample and appears as a dark dot. In the next it passes between samples. If the renderer can tell where that part of the building moved, the previous dot becomes evidence for a thin line in the new output.

Follow the History, Network and Output blocks in the diagram. The game supplies observations from this particular scene. A trained model brings patterns learned during training to the task of reconstructing a higher-resolution image. The blocks explain the relationship between the inputs. They contain no measurements from an actual DLSS run. The road study stops at the same boundary. A deliberately simple blend exposes a second bumper when the motion estimate is wrong. The distance between the copies illustrates the input error. A trained model could respond differently.

## How to compare two quality modes

Choose a fixed display resolution and replay a camera move that includes the antenna, a rotating sign and a wall coming out from behind a vehicle. Keep other image treatments constant, especially sharpening and motion blur. Record the input resolution of each run alongside the mode name.

A crisp antenna in a paused frame says little about whether it flickers during the pan. Watch the sign for lingering text and the uncovered wall for a momentary loss of detail. If frame generation is also available, compare reconstruction with that option held fixed so additional presentation frames do not change the question.
