## Build a smile from offsets

Start with a neutral face and move its mouth corners into a smile while keeping the same vertices in the same order. For each vertex, the difference between the two positions describes how it should move. A weight scales those offsets from neutral towards the sculpted expression.

Combine the smile with a jaw opening. The two sets of changes can add together in a way that stretches the lip unnaturally. The individual shapes may be excellent in isolation. Inspect commonly used combinations before recording a whole dialogue scene.

## A weight describes a fraction of a change

Imagine one vertex at the corner of the mouth moving eight millimeters upwards and four millimeters outwards from neutral to a broad grin. With a simple linear target at half weight, that point rises four millimeters and moves out by two. Every other affected point has its own offset and follows the same fraction of its journey.

Move Smile weight through the drawing. The curved line represents a collective change in mouth shape. A real model also contains the lip surface behind that outline. It needs matching correspondences across the whole region, including points invisible from the front.

## Why halfway can look wrong

An eyelid has to slide around a curved eyeball. A straight path between a vertex’s open and shut positions can pass through the eye midway, even when both endpoint sculpts fit perfectly. On a production face, pause the blink halfway and inspect the lid in profile. The live mask here flattens the eyes to suggest closure. It lets you combine the blink and smile, but it cannot reveal penetration of a round eyeball.

An intermediate target can guide the lid over the curved surface. Another approach uses rotating joints for the broad arc and smaller shapes to refine the final contact. The choice depends on what the character needs to express. An in-game portrait with a large close-up eye may justify more intermediate work than a distant crowd character.
