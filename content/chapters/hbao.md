## Bring the mountains down to street level

Stand a book on a table and put a pencil right up against its cover. Imagine looking out from the tip of the pencil at table level. You’d have to look almost straight up to see over the book. Move the pencil a hand’s width away and much more of the room comes into view.

On a softly lit table you can often see a dark band where the book meets the wood. Each point along that band has a view much like the pencil’s first one. The book cuts off a large part of the overhead light. Farther away it takes up less of the view.

That gradual change is one of the things a game tries to capture with ambient occlusion. HBAO approaches it by asking where the skyline starts, even when the skyline is only a few centimetres high.

## Which summit counts?

Find the white point at the bottom of the drawing. Pretend that’s your eye. The two lines run from there to the tops of the ridges. Starting at the ground, how far would you have to look up before you could see clear sky?

With the near ridge low, the distant peak sets the answer. Raise the near ridge slowly. At first the gold line in the second picture stays still. You’ve hidden a little more of the far mountain, but you haven’t hidden any more sky. Watch what happens as the nearer tip crosses the line.

## Make the horizon change hands

The live study replaces the mountains with two blocks so you can put a number to that crossing. Choose Far skyline. The nearer block is 40 cm tall, the farther one 174 cm. Try to guess how tall the near block will have to grow before it sets the horizon.

Leave Far ridge alone and use the arrow keys to take Near ridge from 81 to 82 cm. The gold marker changes sides. How can something less than half as tall win?

The near face is 194 cm away. The far face is 413 cm away. Compare how much each line climbs for every metre it travels along the floor. The far line climbs about 42.1 cm. The near one climbs about 41.8 cm at the first setting and 42.3 cm at the second. The marker switches as soon as the near line becomes steeper. The angle itself barely changes.

## From one line to a shadow under a bench

Replace the book with a pencil standing upright. Looking straight towards it you could still get a very high horizon. Turn your gaze just a little to the side and you’ll see past it. The book would still be blocking the view.

To tell those situations apart, HBAO searches in several directions from a pixel. It samples a depth image, a record of the nearest surface the camera sees at each pixel. It compares the horizons it finds with the local slope of the surface and combines their contributions, taking distance into account. The live example shows just the search along one line.

On a bench, a broad seat can be easy to find while a thin leg slips between samples. If a little patch of shade under a leg flickers as you walk past, look at that contact up close. Making all the shade darker won’t help on frames where the search missed the leg entirely.
