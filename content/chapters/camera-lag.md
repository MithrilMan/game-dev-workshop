## Watch the boots

Choose Locked camera and press Play. For the first two seconds the runner moves to the right at three meters per second. How far across your screen do they travel?

Hardly at all. The camera moves exactly as fast as the runner, so you see the stonework and the flags rushing past instead. The instant the runner stops, the bridge stops sliding across the screen. There’s the landing on the far side, marked with a red flag.

Now choose Smooth follow and play the same run. This time the runner pulls ahead of the little diamond at the center of the frame. Look at the boots just as they reach the gold strip. They come to a stop on the strip and stay there. Yet the whole bridge keeps moving to the left for a moment, carrying the runner along with it. That last bit of movement is entirely down to the camera.

Try switching between the two buttons without pressing Play. Both show the instant the runner stops. In one view you can see the other side. In the other you’d be jumping into the unknown.

## What tells the camera how fast to move?

Imagine you’re filming the run from a cart on rails alongside the bridge. You’re trying to stay level with the runner. You have one simple rule for driving the cart. The farther ahead the runner gets, the faster you drive.

At first you’re side by side, so your cart is stationary. The runner sets off, opening a gap. Now you start to move. As long as you’re slower than the runner, the gap keeps growing even though you’re picking up speed. Eventually you’re traveling at almost exactly the same speed. Look at the black tick above the runner and the diamond in the middle of the view. For much of the run they stay roughly the same distance apart.

Why haven’t you caught up? Think about what would happen if you did. With no gap at all, your rule would tell you to stop the cart. To keep moving at the runner’s speed, you need to be a little way behind.

Once the runner stops, there’s nothing opening up the gap anymore. You cover the first stretch quickly. As you get closer you slow down, until the camera barely moves. That’s the gentle finish you saw at the bridge.

## How long does the player have to wait?

In the diagram, take the controls just as the runner stops. The first view shows where the camera and the runner are along the bridge. The second shows what you’d see on screen. Move forward 200 milliseconds, about the time it takes to say “jump.”

The gap goes from 86 centimeters to 43. Another 200 milliseconds brings it down to about 22 centimeters. It takes the same amount of time to cover half of whatever distance is left. That interval is called the half-life. In the live study, Smoothing at 50% gives a half-life of 200 milliseconds. At 100% it takes twice as long. At zero the camera stays level with the runner.

This also explains why the word “lag” can be misleading. A camera that simply replayed the runner’s position from 200 milliseconds ago would carry on at full speed for those last 200 milliseconds and then stop abruptly. Our camera starts slowing down as soon as the runner stops. You can feel the difference even if both views trail by about the same distance during a sprint.

## Would you keep the lag?

For this jump I’d want the player to see the far ledge earlier. One option is to place the camera’s target a little ahead of the runner. Now the camera can still ease into a stop, but it’s trying to center a point farther along the bridge. Before shipping that change I’d try turning around. If the point instantly flips from a meter ahead to a meter behind, the camera suddenly has two meters to cover.

There’s another decision to make in a game where the player can aim. You might like the weight of a slow follow when the character moves, yet want the view to turn immediately when the player moves the mouse. You can smooth the camera’s position and leave its rotation under direct control.

If you try this in Unreal Engine, look for Camera Lag Speed on the spring arm that carries the camera. The name matters. A higher positive speed makes it catch up sooner, whereas a higher Smoothing setting here makes it take longer. In either tool, I’d judge the result by going back to that last stone. Does the player know where to jump before it’s too late?
