## What would the camera see without any air?

Imagine we could take the atmosphere out of the picture for a moment. We’d leave the sun in place and keep the camera looking out over the sea.

A ray of sunlight could still come straight down the lens. Another could bounce off a wave and reach the camera that way. But if you aimed the camera at a patch of empty sky above the sun, where would the light in that part of the picture come from? There’s no surface up there to reflect it.

Put the air back. Now some sunlight on its way past the camera meets a molecule and changes direction. A little of it heads down the lens. From the camera’s point of view, that light came from the patch of sky you were looking at.

## The missing blue

Sunlight contains a mixture of colors. The molecules in the air scatter blue light more readily than red. Air molecules are much smaller than the wavelengths of visible light. At that scale, even a small change in wavelength has a large effect on scattering. Blue sits at the short end of the range. This is called Rayleigh scattering.

Picture the light on its way to the camera. Every time a bit of blue light takes a turn, there’s a little less blue continuing straight ahead. Meanwhile, blue light that started off in other directions can turn toward the camera. That’s how you can lose blue from the direct light and gain blue in the rest of the sky.

In the drawing, the first camera points straight at the source. The second picks up a ray that took a detour. Shorten Air path to eight kilometers and look at the blue bar. Then lengthen the path. How much blue still makes it all the way without a turn?

## Why evening makes such a difference

With the sun high overhead, the route through the air is fairly short. With the sun close to the horizon, its light takes a much longer, slanting route through the lower atmosphere. That gives the light many more opportunities to change direction.

Choose High sun in the experiment. Out of every hundred parts of blue light that started toward you, about 76 make it through our eight kilometers of air directly. About 95 parts of red make it through too.

Switch to Low sun. Over 85 kilometers the blue reading drops to about 5 percent. The red reading is still around 55 percent. Even the red light has dimmed. The sun looks warmer because the green and especially the blue have dropped away so much faster.

Look above the sun again. Some light took a shorter route down through the upper part of our layer before changing course toward you. The blue bar for the direct beam can’t tell you the color of that patch. To draw it, the game has to work out how much light reaches the air along that line of sight and how much of it scatters your way.

## What makes the glow around the sun?

Choose High sun again and set Aerosols to zero. Now raise it slowly. Watch the region just outside the disk as well as the numbers underneath.

Aerosols are tiny particles suspended in the air, such as dust or droplets. Many are large enough to scatter a lot of light through small angles. That makes the region close to the sun particularly bright. In game engines you’ll often find controls for this part of the atmosphere under the name Mie scattering.

In this experiment the extra particles scatter the same fraction of each color out of the direct beam. They also send much of that light onward in nearly the same direction. That’s why a stronger glow next to the sun can go hand in hand with less direct light reaching you.

## How much sky does a game have to calculate?

Follow just one of those bent paths. You need to account for the sunlight’s journey to the bend, the chance of it turning toward the camera there and the journey from there to the lens. The experiment adds up contributions like that along each viewing direction. It stops at one turn per path, a simplification called single scattering.

Light can turn again, of course. A patch of air in the shadow of a mountain can still receive light from the rest of the sky. Including those extra journeys can make a considerable difference to a scene at dusk. Some engines store the results of expensive parts of the calculation in small tables they can look up again.

Next time you build an evening sky, try leaving the color of the sun alone at first. Lower it and see what the air does to the light on the water. Then look up.
