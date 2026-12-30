## An edge you can move without touching the model

Before we tackle the face, look at the rounded piece of armor over the shoulder. There’s a bright patch on one side and a darker patch on the other. You can tell which way the metal curves even though most of the little variations you’d expect to see on polished armor are missing.

Try the same trick on the orange ball in the temple. Choose Two tones. There’s a crisp curve dividing the dark lower left from the bright upper right. It looks almost as if someone dipped it in dark paint.

There’s an easy way to check. Move Light angle slowly from one end to the other. The dark patch changes shape and travels across the ball. Now choose Isolate. This shows the color that went into the lighting calculation. The ball is one solid color. Even if you swing the light all the way back, you won’t find a stripe painted on it.

Choose Compare and drag the divider right across the ball. On the smooth side you can travel from the brightest point into shade without ever finding a line. Where did the other side get such a precise edge?

## The difference a single degree makes

Think of the light at one point on a surface as a number between zero and one. For a moment, give yourself just two pots of paint, dark brown and warm gold. If the number is at least 0.500, use gold. Otherwise use brown. You’ve just picked a threshold, the point where you switch paints.

Try this on the curved arm guard in the diagram. The little ring marks one spot on the metal. The square underneath shows its color, enlarged so you can keep an eye on it.

Set Light angle to 76°. The value at the ring is about 0.506. Turn the lamp just one degree farther and it drops to about 0.497. On the smooth version you’d be hard pressed to tell the two samples apart. On the right, that tiny change takes the spot all the way from gold to brown.

Now turn the lamp slowly back toward zero. The marked spot stays gold long after it makes the jump. Meanwhile the edge continues to move because other points on the curved surface are reaching their own moment to change color. Put all those decisions together and you get the impression of a hand drawing a new shape for the shade every frame.

## Where did the number come from?

Run a finger around a round arm guard. Your fingertip would point out in a different direction at every stop. The direction straight out of the surface at a point is called its normal. A game can compare that direction with the direction toward the lamp. The more directly a patch faces the lamp, the brighter it can be.

Artists often adjust that result before choosing a tone. The temple example leaves some light even on a surface turned sideways to the lamp. In our arm guard drawing, the lamp travels around the guard at a fixed height. The numbers you saw at 76° and 77° belong to that particular setup. You can put the edge somewhere else.

Go back to Two tones and increase Threshold shift. Watch the dark shape grow. We’re asking a patch to face the lamp more directly before we let it have the bright color. A character artist can make a cheek look fuller or push a distracting sliver of shade out of an eye socket just by changing where a tone begins.

Now choose Six tones. Both presets put the lamp at 80° and leave Threshold shift at zero. What changes is the number of intervals we divide the light into. You can follow several arcs across the ball. The result is getting closer to a smooth curve, though you can still pick out individual steps. Try counting the transitions rather than the colors. Between six colors there are five places to switch. Turn the light toward the front and the darkest band can slip out of sight. Six available colors don’t guarantee that you’ll always see all six.

## Back to the shadow under the chin

There’s a complication on the adventurer’s neck. A patch of skin can face the light and still be in the shadow of the chin. Our ball experiment only considers which way the surface faces. It has no way to tell whether something else is in the way.

For the character you could also check whether the lamp can see that patch of skin. If the chin blocks the light, send the patch to the same dark color you already chose for the side of the neck. The cast shadow and the shaded side can then meet in one clean shape.

That choice matters when the adventurer turns. Imagine a thin bright gap appearing between the two patches of shade and sliding across the throat during a quiet line of dialogue. Your eye might follow the gap all the way across the shot. This is why it’s worth watching the whole turn. A beautiful still can leave you with a very distracting piece of animation.
