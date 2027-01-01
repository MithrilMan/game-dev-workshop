## Give the smoke time to leave

In Niagara you could build the campfire as one system. An artist can place that system beside a tent and give it a control for how fiercely the fire is burning. Inside it, several emitters can look after different parts of the effect. One might send up sparks in little bursts. Another might release smoke steadily.

Try System age in the drawing. Watch one of the gold sparks in both pictures. The second picture adds smoke without changing the flight of that spark. When the burst ends, what’s left for the eye to follow?

## Follow one spark through the editor

Imagine a spark that shoots up, slows down and fades. First decide when to make it. When it appears, give it a starting position, a speed and a lifetime. Niagara calls that moment particle spawn.

As time passes, gravity changes the velocity. The spark moves and its colour fades as it approaches the end of its life. Those are particle updates. Niagara lets you assemble small operations called modules to do those jobs. A renderer then uses the resulting data to draw something, perhaps a glowing speck or a short trail.

If the spark leaves the log at the right speed but goes on climbing forever, which step would you inspect first?

## Did we create more particles?

Choose Early burst. Two bursts have supplied 33 particles each. Switch to Later arc. The shower now fills much more of the picture. Check the count before changing anything else.

Move Frame slowly and watch the violet streaks begin to fall while the gold sparks are still high. Now add one burst. Which control changed the initial count? The example calculates the paths from the selected frame so you can retrace them. It illustrates the jobs of the modules without running Niagara.

## Back to the rain

Imagine three ways to put out the fire. Stop spawning sparks and the ones already in the air can finish their arcs. Freeze their updates and they can hang over the log. Hide their renderer and they can vanish even if the simulation keeps moving.

For that last hiss as rain hits the wood, you could stop the regular spray, ask for a single puff of smoke and let the existing plume drift away. One change in the weather can start one event and bring another to an end.
