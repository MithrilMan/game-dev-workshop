## Why would the camera get snow wrong?

Imagine you’re playing a game where a raven guides you through a mountain pass. When it spreads its wings, you’re supposed to follow it. You’d like to see that first movement, when a few feathers lift away from its back.

The camera has to decide how bright to make the view. In a game with automatic exposure, a piece of code called a meter looks at the light in the scene. A simple meter tries to bring a typical brightness in the frame close to a middle gray. That’s a reasonable guess in a village with a mix of roofs, stone and sky.

Now turn toward the mountains. Snow fills most of the picture. The meter sees a lot of light and turns the exposure down. It has no way of knowing that you expect a snowfield in sunshine to look almost white. The snow comes out gray and the folds in the raven’s wing get hard to see.

You could brighten the sun, but the sunlight was fine when you were looking down the street. Instead, you can tell the camera to go a little brighter than its estimate. That instruction is exposure compensation. As you look around, the meter can keep adjusting underneath it.

## How much is one stop?

The control is usually marked in EV, short for exposure value. Zero compensation means you accept the starting exposure. Set it to +1 EV and you go up one stop. A patch of wing that had a light value of 0.10 now has a value of 0.20. Another stop takes it to 0.40. Each step doubles what you had. Go down a stop and you halve it.

These are linear values, which means that twice the light gives you twice the number. The numbers tell you what happens inside the renderer. To see why the picture on your screen can tell a different story, look at the two patches of snow below.

## Where did the footprints go?

Suppose the hollow of a footprint reads 0.60 and the sunlit snow beside it reads 0.80. In the example we’ve given the display a hard limit. Anything that reaches 1 comes out white.

At +1 EV the two values are 1.20 and 1.60. The game still has two different numbers, but you see exactly the same white in both patches. That’s how a footprint can vanish even as the feathers get easier to see. Bring compensation back toward zero and watch for the first hint of an edge between the whites.

Many games keep those higher values around long enough to make a better choice. A process called tone mapping can squeeze a wide range of bright values into the space near white. There may be just enough room to show the hollow of the print.

## Try it on the temple steps

The temple lets you hold the starting exposure still. There’s no automatic meter working against you as you experiment. Switch between No offset and One stop up. The bright shapes in Isolate mark parts of the picture that would hit the limit of our simple display. White means that all three color channels reached 1 or more. A colored mark means only some did.

Pick a white patch near the sword and switch to Scene. Can you still see a joint between two stones there? Try turning Compression all the way down and back up. You’re changing what happens to the bright values after exposure. Switch back to Isolate and you’ll find the same patch marked either way.

The Effect lab starts later, with a finished picture. Try darkening the marble. If two spots were already saved as the same white, all you can get from them is the same gray. Moving the slider back restores the original picture because the lab keeps a copy of it.

## Which detail does the player need?

Try the mountain pass again. If the whole view feels dim and a small lift lets you read both the wing and the trail, keep it. Then walk back into the village and check the sunlit walls. The offset will follow you there too unless the game changes it.

If the snow already looks right and only the wing is hard to read, look at the raven in the illustration. A thin blue reflection picks out the edges of its feathers. Giving the wing something bright to reflect could make that first movement visible while leaving every footprint on the path intact.
