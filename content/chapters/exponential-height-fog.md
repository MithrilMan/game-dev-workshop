## A walk up the bell tower

Imagine climbing the stairs inside the tower. At each landing there's a window. On the first floor you can barely make out the roofs across the street. A few flights up you can see the hills behind them.

One way to build this scene is to draw a blanket of fog up to the second window and leave the air above it clear. Now picture what happens as you walk up that last step. You might go from squinting through soup to seeing the whole valley in an instant.

A more gradual transition lets you see the view opening up as you climb. We need a way to describe how much fog there is at every height, even halfway between two windows.

## What does exponential mean here?

For a moment, imagine the windows are ten meters apart. Take the fog density at the lowest window as 100%. Suppose a climb of ten meters cuts that density in half. How much is left after another ten?

You're starting the second climb with only half as much fog. Half of that is a quarter. Read the blue bars beside the windows from the bottom up. You get 100%, 50%, 25% and finally 12.5%. The first climb makes a big difference. By the time you reach the top, the same climb takes away much less. That's the exponential part of the name.

Those bars describe the air just outside each window. They don't tell you yet whether you can see the lights across the valley.

## Could the higher lookout have the worse view?

Give two guards identical signal lamps. One guard watches from the lowest window, the other from ten meters higher up. Each looks straight across at a lamp at their own height.

Start with both lamps a hundred meters away. In the example we chose the fog so half of the lower lamp's light makes it through the air. Up above, the fog is half as dense. About 71% of the light gets through. The gold bars show the fraction that survives the fog alone.

Before you move the upper lamp, guess how far away it would have to be for the two gold bars to match. Try 200 meters. Each meter of the upper path contributes half as much fog, but there are twice as many meters. Both paths let half the light through. Keep going to 300 meters and the guard in thinner fog loses a larger share.

There's a reason the upper bar started at about 71%. Think of the 200-meter path as two identical stretches of air. The second stretch lets through the same fraction of what's left after the first. Roughly 0.71 times 0.71 gives you 0.50. We're setting aside how large or bright the lamp would appear at different distances to isolate what the fog does.

## Bring the fog down to the courtyard

Choose Uniform fog in the live scene. The air has the same density at every height. Distant leaves still fade more than nearby ones because there's more air in the way.

Now choose Low fog and look up a pillar from its foot toward the arch. We kept the density at a height of 1.2 meters the same. Above that height the fog thins. Below it the air gets denser. The leaves at the top stand out again while a veil hangs over the paving.

Layer height sets the altitude where the Density value applies. It doesn't mark the top of the fog. Raise it while keeping a positive Falloff and watch more of the courtyard disappear. Try the same thing with Falloff at zero. What can moving the reference height change when every height has the same density?

The courtyard is much smaller than the town in the drawing. Try a Falloff of 0.7 per meter here. The fog density now roughly halves for every single meter you climb. Higher values pack the transition into an even shorter climb.

## Looking up from the gate

Choose Isolate. White means nearly all the original light from the scene gets through. Black means almost none of it does. Compare that with the pale blue you see over the same places in Scene. The game adds the color of the haze as the original view fades. A patch of fog can look bright and still hide almost everything behind it.

When you stand down at the gate and look up, the view toward the bell runs through several different heights. The game has to account for the whole stretch of air, including the dense part right in front of your face. That's why a tower that looks perfectly clear from a nearby hill can disappear again just as you reach the foot of the stairs.
