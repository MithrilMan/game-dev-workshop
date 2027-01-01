## What goes wrong with one exposure?

Imagine taking two photographs from the same spot. In the first you can follow the road through the village, but the desk is almost black. In the second you can read the book and barely make out the mountains.

Changing the exposure of the entire picture is a little like turning up a lamp that shines on everything at once. Every time you brighten the book, you brighten the sky as well. If the renderer still has the original range of brightness available, you have another option. You can decide how much help each part of the picture needs before you send it to the screen.

## Try it with a pair of scissors

Cut the well exposed window out of the first photo and put it over the window in the second. The drawing below gives you a similar shortcut. It already knows where the room ends and the window begins.

Move Interior gain. Watch the box inside the room, then check the tree beyond the frame. The tree keeps the same contrast while the box comes out of the shadows. You’ve given the two parts of the picture separate treatment. But who cuts out the window when the player starts walking?

## Ask the neighbours

In the tunnel study, imagine a tiny square of nine dots around every pixel. The program measures brightness at the centre and at eight places nearby. If the average is low, it can brighten the centre. If the average is high, it can turn it down. Meter radius changes how far apart the dots sit.

Choose Small neighborhood. Find a patch of tunnel wall just beside the bright opening. Now choose Broad neighborhood. Some of the dots measuring that dark patch have reached across the edge into daylight. The average rises. That part of the wall can get less help than an equally dark patch farther inside.

Look for faint repeated arcs around the opening. The example uses very few readings on purpose. As different dots cross the same boundary they can leave several echoes of its shape. Take Local correction down to zero. Which edges belong to the tunnel and which ones disappear with the correction?

## How bright should a tunnel feel?

A game might take more readings and give less weight to a neighbour whose brightness is very different from the point being adjusted. That can keep the daylight from influencing the wall so strongly.

But consider the moment you drive out. You want time to spot a car waiting in the shade and you still want the burst of sunlight as you emerge. Try judging the correction by those two events. If every patch looks equally easy to see, you may have lost the feeling of coming out into the open.
