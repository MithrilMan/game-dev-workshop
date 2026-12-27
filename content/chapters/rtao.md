## Ask the scene a short question

At a point beneath a bench, send short rays in directions above the floor. Some meet a leg or the seat before their allowed distance runs out. Others escape. Combining those outcomes estimates how enclosed the point is, including contributions from geometry behind the camera.

Changing the radius changes the question. A short query sees the feet of the bench, while a longer one may also reach the seat. A handful of rays can leave speckle. Compare a static view with a moving bench to see how temporal smoothing handles the changing result.

## A column just outside the picture

Change Ray length in the diagram and watch where orange hits first appear. A ray that stops in open space at a small radius can hit the wall when extended. This is a question about geometry near the receiver. The wall can contribute even when the main camera faces away, as long as it remains available to the ray queries.

For a test, place a freestanding panel beside a white mat. Keep the mat visible as you turn away from the panel. If the darkening suddenly disappears at the picture edge, investigate whether the implementation uses screen information or excludes the panel from the structure being traced.

## How much faith to put in four rays

In a simple equal-weight experiment, let one of four rays strike the panel. The estimated blocked fraction is one quarter. A single extra hit doubles that estimate. Four hundred rays with one hundred hits give the same initial fraction, but one more hit moves it only slightly.

A real-time renderer can spread samples over successive frames to reduce fluctuations. Watch the mat immediately after pulling the panel away. The old shadow may linger while its stored samples lose influence. A static image gives little warning about this delay.
