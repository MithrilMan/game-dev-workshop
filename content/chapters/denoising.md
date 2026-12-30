## Where did the specks come from?

Imagine a game where the only light in a room comes from a small window. To find out how much light reaches a particular spot on the table, the game could trace paths from that spot through the room. One direction might lead straight to the bright window. Another might lead under a cupboard.

If the game tries enough directions, it can get a good estimate of the light. But the player is already turning to look at the door. There’s only time to try a few. By chance one patch of the table gets a bright sample from the window and its neighbor gets nothing but dark wood. What should have been an even wash of light looks grainy.

You could spend more time tracing paths. You could also ask whether the two patches have something to tell each other. If they lie side by side on the same plain tabletop, there’s a fair chance they receive similar light. Averaging their estimates might get both closer to the truth.

Now imagine a thin strip of sunlight running across the table. Suddenly it matters which side of that strip each sample came from.

## Is the bright pixel a mistake?

Look at the five numbers in the drawing. Each one tells us how bright a pixel appears in one channel of an image. Four of them read 80. The one in the middle reads 155.

First suppose we’re looking at plain blue glaze. In a perfectly clean picture all five pixels would read 80. Try averaging the middle three. The new value at the center is 105. Use all five and it drops to 95. We’re getting closer.

Now suppose the potter painted a tiny dot there, and 155 was exactly right. We just made our best measurement worse. Nothing about the five numbers changed between those two stories. We’d need another clue to decide which story to believe.

## Try it on a row of painted dots

The blue teapot in the experiment gives us something we rarely have while a game is running. We know exactly what the picture looked like before the grain appeared. Set Noise level to zero and Filter radius to zero. Count the pale dots just above the gold band. There are nine.

Choose Small filter. We’ve added grain to the drawing on the left. The picture on the right is the filter’s attempt to clean it up. Look at the blue patch just to the left of the moon. Then choose Wide filter. Does the glaze look smoother? Can you still count the dots?

The two numbers beside Blue tell you how far the input and the result are from the clean picture in that plain patch. We measure the green part of each pixel on a scale from 0 to 255. A miss by 10 counts the same whether it’s too bright or too dark. We average those misses across the patch. Dots uses the same calculation at the centers of the nine dots. Smaller is better.

Notice how the two scores disagree about the wide filter. Now leave the radius at 4 and turn Noise level down to zero. Look again at the dots on the right. Any damage you can see this time came entirely from the filter.

## Why did the moon survive?

Our little experiment uses a bilateral filter. Like the average in the drawing, it gathers values from around a pixel. But it gives more say to neighbors that are close by and similar in brightness. The pale moon is so much brighter than the blue beside it that pixels across its edge have little influence on each other.

Each dot is fainter. And because it’s so small, even a modest square around it contains a lot of blue. With a radius of 4 the square is nine pixels across. The blue pixels get enough votes to wash out most of the dot. You can try a smaller radius to see how much of the pattern you can keep.

This is a drawing with grain added on purpose. In a game the renderer may have more clues. It might know from the depth of a pixel that a teapot ends here and a wall starts behind it. That’s a good reason to keep the two estimates apart. The paint and the glaze, though, are practically the same distance from the camera.

## What could another frame tell us?

Imagine taking another picture with a fresh set of random light paths. The grain would change. The little dot would still be there. A denoiser that draws on earlier frames can use that extra evidence.

If you turn toward the door, the teapot slides across the screen. The game has to find where the same bit of glaze was in the previous picture. And when the handle moves out of the way, you see a strip of wall that was hidden a moment ago. What would happen if the game trusted the old picture there?

For a few frames you might see a faint handle painted onto the wall. That’s a reason to watch a denoiser at work while you move, even when a still picture looks spotless.
