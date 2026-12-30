## Try this with your hand

Hold your hand a few centimeters above a sheet of white paper near a window. Lower it slowly. Just before your fingertips touch the paper, you’ll see a narrow dark band beneath each one. Lift your hand again and the bands spread out and fade.

Now picture an ant standing on the paper. Out in the open, it can look up and see the window, the ceiling and the walls. All of them are sending some light toward the paper. As the ant walks under your hand, more and more of that view becomes the underside of a finger.

That’s the question behind ambient occlusion. Pick a point on a surface and look out in all the directions from which light might arrive. How much of that view do nearby objects block? “Ambient” refers to the light from the surroundings. “Occlusion” means something gets in the way.

## What does the floor see?

Let’s give the ant a simpler world. Above the floor is a sky equally bright in every direction. There’s just one ball, 50 centimeters across. For this experiment we’ll ignore any light the ball itself might bounce back onto the floor.

The gold dot marks the patch of floor directly below the center of the ball. Imagine a glass dome over the dot. Paint the directions that hit the ball dark and leave the rest blue. Look straight down on that dome and you get the disk in the diagram.

Why flatten it into a disk? Think of sunlight skimming across a floor late in the day. A beam spreads out over more floor than it would at noon, so each patch gets less light. Flattening the dome gives those low angles less room in the picture. That lets us read the blue area as the fraction of light that gets through.

Try lowering the ball all the way, then lifting it until the gap is 25 cm. How much light do you think comes back when the gap is just half the width of the ball?

## Three quarters of the light is back already

When the ball touches the dot, it fills the whole view from there. With a gap of 25 cm, its center is twice as far from the dot as before. In the flattened view the dark disk is now half as wide. Half the width and half the height give it a quarter of the area. The other three quarters are open sky.

That rapid change is one reason the little patch of darkness at the base of a prop is so convincing. A ball just above the floor and a ball resting on it can have almost identical outlines from the player’s seat. Often you can tell which one is which by looking at the floor.

Now put a lamp beside the ball. Move it around and the long shadow it casts will swing across the floor. The ball still blocks exactly the same part of the sky above the dot. A game can use both clues at once.

## Finding the same effect in the temple

Choose Without AO. Look at the bottom rim of the stone pedestal that holds the sword, especially where the rim crosses a pale paving slab. Switch to With AO. A dark line follows the curve of the stone. Notice the thinner bands that appear between the stacked rings too.

Choose Isolate to see what the game is adding. White means leave the picture alone. The darker a patch is, the more the renderer will dim it. Bring Strength down to zero. A completely white image here means you’ve removed the effect everywhere. Switch back to Scene and the temple is still there.

With AO on again, try changing Sample radius. A small radius picks up the narrow joints. A larger radius brings more of the pedestal into the calculation for points farther out on the paving. If the darkening has the right width but looks like a line drawn in ink, ease off on Strength instead.

## What the camera can’t tell you

A game can’t usually afford to check the entire world in every direction from every point. The temple uses a shortcut called screen-space ambient occlusion, or SSAO. The renderer knows how far away the first surface at each pixel is. It uses those distances to reconstruct nearby pieces of the scene and estimate which ones stick up above the surface we’re shading. The Samples slider sets how many places it checks. Try four and look for grain around the base.

There’s a catch. A pillar just outside the picture can still block part of the sky. The camera has no depth reading for it. If a patch of shading disappears as you turn your head, you may be seeing the limits of that shortcut.

For a second opinion, open the Effect lab. Those images were rendered in Blender with access to the actual geometry. You can compare a reach of 36 cm with 150 cm. The settings in between blend those two renders. Only the ambient light changes there. The live temple darkens the whole picture for clarity, so even sunlit stone can lose some brightness.

Return to the staircase in the opening picture. Follow a tread from its bright front edge to the darker strip at the back. What would the ant see from there? The upright face of the next step fills much of the view, just as your fingers did on the paper.
