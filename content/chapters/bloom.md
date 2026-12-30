## A bright gem and a dark seam

Choose No bloom on the sword. There's a turquoise diamond in the middle of the guard, where the blade meets the handle. Follow one of its sloping edges. Can you see the thin strip of dark material between the gem and the gold frame?

Now choose Add bloom. The gem looks bright enough to cast a blue haze over its setting. The dark strip is much harder to pick out. Look a little farther away at the red cloth and the stone pillars. They're still the same color.

It's tempting to think we turned up a lamp inside the sword. In fact, the game could do this part of the job after it had finished drawing the whole scene. Imagine handing a friend a photograph of the sword and asking them to add the glow. They have no idea how far it is from the gem to the nearest pillar. They can still see which parts of the photograph are bright and which pixels sit next to them.

## What happens to a black pixel?

Here's one way your friend could work. Make a copy of the photo. Keep just the brightest parts of that copy, blur them until their edges spread out and lay the result over the original, adding the two pictures together.

Why keep the original? Imagine doing the blur directly on the only copy you have. The gem would lose its sharp edges, and you'd soften the leaves and the scratches in the gold at the same time. Keeping the two pictures separate lets you decide how much glow to add without losing the detail you started with.

Try the drawing below at a Threshold of 2. We're looking at just five pixels in a row, and measuring one color, say blue. Four pixels are black. The one in the middle has a value of 4. A game can keep track of values well above 1 while it works. That's what the high dynamic range (HDR) label in the study refers to. At the end, the game fits those values into the range the display can show.

Our copy keeps whatever is above the threshold. Take 2 away from 4 and you have 2 left to spread. That's the number in the second row.

Follow the black pixel immediately to the right of center. In this little blur it gets a fifth of the amount we kept, so it picks up 0.4. The pixel one place farther away gets half as much. You can already see the beginning of a soft edge. The original black pixel is still worth zero, so adding the glow brings its final value to 0.4.

Now raise Threshold to 4. There's nothing left to spread. The center of the original picture is still just as bright. Check the last row against the first.

## How wide should the glow be?

Return to the sword and choose Add bloom again. Switch to Isolate. This is the copy before the blur. The gem and the bright line down the blade stand out against black. Lower Threshold to zero and watch the rest of the scene come back. If you send all of that into the blur, even the leaves will contribute to the haze.

Choose Add bloom to restore the starting values. Take Spread down to one pixel and look at the narrow line down the blade. Then try 32 pixels. The glow reaches farther, but it can also get fainter as it spreads. The live filter works across rows and down columns, giving nearby pixels a larger share than distant ones.

Leave Spread where it is and try Gain. This multiplies the blurred picture just before we add it back. Turn it up and watch the strip of darkness below the gem fade. Now dial it back until you can distinguish the gem from the blade again. Which version would you want if the player needed to recognize the shape of the socket?

## Can the crescent light the room?

Imagine the door swinging open. The crescent moves out of view, but your character is standing right beside it. Should their hand still look blue?

If the crescent is a source of light in the world, it might well light up those fingers even from outside the picture. Our bloom filter has a more immediate problem. Once the crescent has left the frame, the filter has no blue crescent pixels to work with.

You might want both effects. A light near the lock can reveal the grain of the stone and the shape of the hand. Bloom can make the symbol feel intensely bright when the player looks straight at it. Turn each effect off in turn and you'll be able to tell which one is doing which job.
