## Is that just perspective?

Stand in the aisle between two long shelves and look towards the far door. The shelves appear to get closer together in the distance. In an ordinary perspective rendering you could still lay a ruler along each shelf. The lines converge, but they’re straight.

Now try the ruler against the outer pillars in the library picture. The middle of each pillar bows away from the centre. That’s a different clue. Somewhere between the room and the picture, the magnification changed across the view.

## Try a sheet of graph paper

In the drawing below, find the vertical line through the exact centre. Pick another a few squares to the right. Turn up Lens distortion and compare them.

The middle line stays straight. Each point on it moves along the line towards the centre. On the other line the ends are farther from the centre than the middle is. They get pulled in more strongly, so the line looks as if it bulges outwards. The familiar rounded outline gives this pattern its name, barrel distortion.

## Bend the grid both ways

Start with Straight lines in the live test. Switch to Radial bend, then drag Curvature through zero to the other end. When the edges bow inwards you’re looking at the opposite pattern, called pincushion distortion. Switch from Isolate to Scene and look for the bend in the pillars beside the sword. The same calculation places both the grid lines and the stones.

The game does this by working backwards. For each spot in the finished picture it asks where to fetch a colour from the original view. Try Radial bend again and lower Overscan to one. The black corners are places where that question has no answer. The program has reached outside the picture it rendered.

Raise Overscan until the corners fill in. Check how many grid squares you can still see. This demo crops into the view. In a production camera you might render a wider image in the first place to leave room for the bend.

## Keep the tracking dot on the book

Imagine the security feed puts a little circle over a stolen book. The book moves from the centre of the desk to the edge of the frame. If you draw the circle where the book was before the picture bent, it will drift off the cover.

You could draw the marker into the feed first and bend both together. The circle itself would then change shape. If you want it to stay round, work out where the centre of the book ends up after distortion and draw a fresh circle there.

Try one final check with Straight lines selected. Increase Fringe. The white lines split into colours near the corners because the demo now fetches red and blue from slightly different places. You can have that coloured fringe even when the green grid is straight.
