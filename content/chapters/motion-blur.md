## The distance traveled during an exposure

A camera recording a moving wheel gathers light over an interval. During that interval the rim may cross many pixels while the hub barely moves. The resulting image mixes positions along the wheel’s path. Longer exposure produces a longer streak for the same speed.

In the road study the whole image slides together, so even the car streaks. Now imagine panning smoothly to follow a racing car. The body can remain relatively sharp while the road and spectators streak past. This is a useful reminder that projected motion relative to the camera matters. A game approximation using one image can struggle where a moving object reveals hidden background.

## A twelve-pixel prediction

Suppose a bright wheel hub moves across the image at 720 pixels per second. During an exposure lasting one sixtieth of a second it travels twelve pixels. An exposure half as long gives six pixels. These estimates assume steady motion along a straight line. They describe distance in the picture, so a nearby wheel can leave a much longer streak than a faraway wheel traveling at the same speed on the road.

Vary Shutter time in the illustration and watch the space between two neighboring features. When a streak grows as long as that gap, the features start to run together. The display can still present frames at the same rate while the chosen exposure within each frame changes.

## What was behind the car?

A car passes a roadside sign. For part of an exposure a particular sensor location receives red light from the car. For the rest it receives white light from the sign. A single rendered frame might contain only the red car at that location and hide the relevant letter completely.

A filter searching nearby pixels can make a plausible guess. Rendering several moments inside the exposure can actually reveal the missing letter as the car passes. That difference shows up most clearly at the edge of a rapidly moving silhouette.
