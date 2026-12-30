## Where would you put the camera?

Imagine you’re making a game about a lighthouse keeper. From the middle of the bay you can see the lighthouse, the setting sun and a long line of hills. You want the player to be able to turn all the way around. One wide photograph might cover most of the horizon. What happens when the player looks straight up?

Try an experiment. Put a camera on a tripod and take a square picture that covers 90 degrees from left to right and another 90 from top to bottom. Turn the camera a quarter turn and take another. Keep going until you have four pictures around the horizon. Point the camera straight up for the fifth and straight down for the sixth. Keep the point you’re looking from in exactly the same place for all six.

You could print the pictures and tape them together with the images facing inwards. Put your eye back at the center of the box and each part of the landscape appears in the direction where you saw it. The village painting shows how to fold the paper. The lighthouse in the experiment gives us a chance to check the fit.

## What happens at a corner?

Choose 39° and look at the smaller picture on the left. There’s the sun, the strip of light it leaves on the water and, at the very edge, half a lighthouse. Switch to 51°. The sun has gone and the other half of the lighthouse has turned up on the opposite edge.

Now watch the larger picture on the right as you switch back. The tower shifts a little, but you can always see the whole red stripe. There’s no moment when one picture has to take over the entire screen. How is that possible?

Hold one finger up in front of you. Without turning your head, point another finger at something a little farther to the right. You can see both fingers at once, yet they’re in different directions from your eye. The game makes use of exactly that difference. Each pixel in the view has its own direction. One pixel can get its color from the left half of the tower while the pixel next door gets its color from the right half.

## How does a direction find a picture?

In the drawing, imagine you’re standing on the white dot in the middle of the room. The names on the walls are the directions used in this example. Straight ahead is +Z, to your right is +X and above you is +Y. The minus signs mark the opposite directions.

Start by looking straight ahead. Then turn right. For a while your gaze still meets the front wall, just farther along it. At 45 degrees you’re looking exactly at the join. Turn a little farther and you’re looking at the right wall. The two rings in the live example show the same trick. The ring in the game view stays put. Its partner on the selected face jumps from about 90% of the way across one picture to about 10% of the way across the next.

There’s a neat shortcut for finding the wall. Imagine walking two paces forward for every pace to the right. In a square room, starting from the center, you’ll reach the front wall first. Swap the two numbers and you’ll hit the right wall first. A graphics processor compares how far the direction goes along each of three axes, ignoring the signs at first. The largest amount picks the axis. The sign tells it which end. The proportions tell it how far across the picture to look.

Try changing Elevation. You’ll recognize the moment the center of the view leaves the four walls. Which face holds the stars? Which one holds the water directly beneath you?

## Why a knight’s helmet can use the same six pictures

Now put a polished helmet on the deck. To draw the sky behind it, the game looks up colors in the directions you’re facing. To draw the sky on the helmet, it follows your line of sight to the metal and works out which way it would bounce. The curved surface sends neighboring rays in different directions. That’s how the long line of hills can wrap around a small patch of steel.

There’s one last thing to try in your imagination. Sail towards the lighthouse. How much bigger should the doorway look when you get close enough to step ashore?

The six pictures can tell you what was in each direction from the middle of the bay. They don’t tell you how far away the door was. Turning your head works beautifully. Moving the boat needs more information. That’s a good reason to build a tower you can actually sail up to, even if the distant sky is still just six pictures.
