## A sprint without taking a single step

Choose Walking view. There’s a small bright diamond in the middle of the gate. Keep looking at it and press Play. If you prefer to step through the change yourself, move Sprint effect slowly to the right.

The diamond stays in the middle, but the whole castle shrinks around it. The two nearest lanterns slide inward. First a sliver of red appears at each edge of the picture, then you can see the gold suns on the banners.

Now for the trick. The camera has been standing on the same paving stone the entire time. Even the shadows haven’t moved. The only thing that changed was how wide an angle the camera could see.

A game can do this while you’re actually moving. Think about the view through the windscreen of a car. The mountain straight ahead might look much the same for several seconds. A fence post right beside you flashes by. Show more of those nearby objects while someone is running and you give them more clues about how fast they’re going.

## Where were the banners hiding?

Imagine standing on the bridge with both arms pointing toward the gate. Now spread them apart, keeping your elbows straight. Everything between your hands is in view. Your left hand marks the left edge of the picture, your right hand the right edge.

In Walking view the angle between your arms is 60 degrees. That gives you 30 degrees on each side of the gate. Each gold sun sits a little under 35 degrees off to one side. You can see the lanterns farther along the bridge, but the suns are just outside your reach.

In the drawing, bring Sprint effect down to zero. The tip of the blue triangle is where you’re standing. The two dots show the centers of the suns. Move the slider to about halfway and watch the sides of the triangle pass through the banners. On the right you can see the exact moment each gold disk starts to peek into the picture.

At full sprint, the camera sees 78 degrees across. Both suns fit comfortably inside the 39 degrees you have on either side. The screen hasn’t got any wider, so the game has to fit all those extra directions into the same space. That’s why the gate looks smaller.

## Would walking backwards look the same?

Suppose a guard is leaning against one of the lanterns and you want to get both the guard and the gate into a portrait. You can widen your view or walk back a few paces. Either way the guard gets smaller in the picture. So how could you tell which one the photographer did?

Compare the height of the guard with the height of the gate. When the camera stays put and the lens takes in a wider angle, everything scales around the center by the same amount. On this bridge the gate in Sprint view is about seven tenths as wide on your screen as it was in Walking view. The guard would shrink by the same proportion.

Now imagine the guard is two meters away and the gate is thirty meters away. Walk two meters backwards. You’ve doubled the distance to the guard. You’ve barely changed the distance to the gate. The guard looks much smaller relative to the gate now. A nearby post might even line up with a different window on the castle.

That’s a useful distinction when you’re designing a chase camera. If you want more room around the player without changing how their silhouette lines up with a doorway, try widening the angle first. If you need to see what’s behind their shoulder, you may need to move the camera.

## What does 60 degrees mean in your engine?

Reset the study and look at the two numbers under the bridge. They describe the very same picture. It’s twice as wide as it is tall, and the camera sees 60 degrees from left to right and about 32 degrees from top to bottom.

Some camera controls, including the one in Three.js used here, take the vertical angle. Typing 60 into one of those controls gives you a much wider picture than the Walking view in this example. Check which angle your game uses before copying a setting you liked elsewhere.

Try changing the base angle too. At 40 degrees the gate looms over the road. At 100 degrees you can already see both banners before you start running. Now try Play from each position. The game adds the same 18 degrees both times. Would you keep the same sprint effect for both players?
