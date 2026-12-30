## How would you make the spark bounce?

You could paint the whole journey into a short animation. Play it on the stairs, time three little sounds to the bright flashes and you have a convincing effect. As long as the spark takes exactly the same route every time, you even know when to set the oil alight.

Now let the player throw a torch. A spark that flies off the end might skip the middle step altogether. Another might land in the oil on its first bounce. You could spend quite a while trying to draw enough variations to cover all the throws.

Instead, give each spark a starting point and a velocity, which tells you how fast it’s travelling and in which direction. Let a little time pass. Gravity pulls the spark down as it moves forward, so you can work out where it should be now. Do that over and over and you have a flight.

There’s one more question to ask as you go. Did the spark cross a surface on the way from its previous position to its new one? If it did, you can find where it hit, give it a little upward kick and carry on from there. You also have something useful to tell the rest of the game.

## The second tick

Take the clock on the staircase back to zero. At 500 milliseconds the spark touches the first step. Just after that it’s back in the air. If you only looked at its current position, you’d have a hard time telling which stone it had struck.

That’s why it helps to keep a note of each impact. Programmers call a report like this an event. Advance to 1,100 milliseconds and look at the new line in the list. That’s the instant the game could find the oil on step two and light it. Move on to the last step. By now the spark has left the oil behind, but the fire it started could burn for minutes.

The drawing follows one planned path so you can revisit those instants. In a game the times and surfaces could come from the collision checks you just imagined.

## Why mention the processor?

Look at the picture again. Could you tell which processor worked out the bounces? You could draw exactly the same bright streaks with positions calculated on the graphics processing unit (GPU). And even when the CPU works out every bounce, it’s usually the GPU that draws the picture.

What matters for the oil is who needs the answer. If the CPU already has the hit and the code that handles fires runs there too, the two can share the result directly. A GPU simulation can detect collisions as well. Getting the result back to code on the CPU can involve a wait, or the game can arrange to collect it later. For a spark that only has to look good as it skips across the floor, why send a report at all?

## How many sparks are in the fire?

Try the two settings above the fountain. Watch the red sparks falling back towards the stone on the left as you switch. They stay in exactly the same places. Yet the CPU has thirteen more sparks to keep track of in the longer version. Where did they go?

The cutaway on the right shows the same fire. Here we’ve left out the collision check. When a spark passes through the floor, the game stops drawing it. In the cutaway you can follow it a little farther as a blue diamond. It will keep falling until its lifetime runs out.

At 1.8 seconds there are 215 sparks above the floor and ten underneath. Give each spark another tenth of a second and the count underneath goes up to 23. Every spark old enough to benefit from the extra time has already fallen through. Try shortening Lifetime to 800 milliseconds. Now even the shape of the fountain changes. Can you see why the falling red sparks have disappeared?

The study calculates a single instant, just as a new spark is born. With 125 births a second, one arrives every eight milliseconds. That’s why an extra hundred milliseconds can add thirteen whole sparks in this snapshot. In the separate Effect lab you can watch a different rule in motion. Those sparks bounce when they reach the line.

## Which sparks would you keep?

Imagine turning down the effects on a slower machine. If the only spark that could light the oil disappeared along with half the shower, the player would have a different puzzle to solve.

One way to avoid that is to keep a few important sparks under the game’s control. Let them decide where the fire starts. Surround them with as many decorative sparks as the machine can comfortably draw. A GPU is often a good fit for a large crowd following similar rules. To find out what actually saves time, measure the effect in the game. The two counts in the fountain tell you how many sparks you’re asking each part of the system to handle. They can’t tell you how long a collision check against a staircase will take.
