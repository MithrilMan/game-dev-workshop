## One fire, hundreds of little journeys

Suppose lighting the brazier opens a gate. The moment it catches, the game has enough information to open the gate and start the effect. From then on you could lose half the sparks and still play exactly the same game.

Look closely at one spark. It starts near the flame, rises, drifts sideways and fades. You can describe that little journey with a handful of numbers, including a birth time and a starting speed. In graphics we call one such item a particle. The part of the effect that produces new ones is the emitter.

Now consider what the graphics processor needs to work out where that spark is. If it knows how long the spark has been alive and how the air is moving, it can make a good guess without waiting to find out where any other spark went. A GPU is very good at doing many such calculations at once.

## How many are in the air?

Imagine the fire has been burning for a minute. It gives off 200 sparks every second and each lives for one second. There are about 200 in the air. As the next hundred arrive, the oldest hundred go out.

What if you want the sparks to reach higher? Give each one a second longer to live. You’ve just doubled the number in flight, even though the fire still produces exactly the same number per second. Try changing the lifetime below and watch which end of the age chart fills up.

## Where would a gust show up first?

In the 3D example, pause the motion and compare Still air with Crosswind. Look at the bottom of the shower first. The new sparks continue to appear in the same places. Look higher up and the whole trail leans to one side.

Each spark here gets a little program called a vertex shader to calculate its position. The CPU supplies the time and the settings. The shader works out the age of a spark from its place in the stream of births. It also uses a number tied to that birth to give it a repeatable path. That’s why you can switch back and find the same curl in the shower.

Crosswind adds 0.9 metres of sideways travel for every second of life. A two second old spark shifts 1.8 metres. One that just appeared barely moves. Try reversing the wind while paused. The whole trail swings across at once because you’ve changed the wind for the entire history of every spark. A real gust arriving now would take time to bend the trail.

## When a spark matters to the game

The example can draw the entire shower in one go because it can reconstruct any moment from the clock. Other GPU systems keep positions and speeds from one frame to the next. That lets them remember, for instance, that a spark hit a stone and bounced. The separate Effect lab lets you play with bounces in a small simulation on the CPU. Its live count illustrates the same lifetime calculation. It won’t tell you which processor is faster.

Suppose a single ember can now set the player's cloak on fire. How will the game know that it touched the cloth? Getting that information back from the GPU can introduce a delay. For a hazard that needs an immediate response, you could track a few dangerous embers in the game and let the GPU fill in the harmless spray around them. The player gets a shower of sparks and the game can say exactly what started the fire.
