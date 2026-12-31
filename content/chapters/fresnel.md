## Two views in one place

Pick a pebble in the foreground. Some of the light reaching you has bounced off that pebble and travelled up through the water into the air. Some has come from above the lake and bounced off the surface instead. At the place where you’re looking, those two contributions overlap.

You can try a version of this with a phone beside a window. Tilt the glass slowly. There’s an angle where the room behind you becomes surprisingly easy to see over the text on the screen. With the lake, you get a whole range of viewing angles in a single picture.

Depth matters too. On the far side the bottom could be many metres down. To see what angle alone does, imagine a shallow pool with the same pebbles and the same depth all the way across.

## Which angle do we measure?

Imagine a pencil standing upright on the water. It points straight out of the surface, in the direction a graphics programmer calls the normal. If you look down along the pencil, your viewing angle from that normal is zero. Lower your head toward the surface and the angle approaches ninety degrees.

The drawing follows light coming from air toward water. Start at zero. The reflected ray goes straight back along the incoming path. The other ray continues into the water. Tilt the incoming ray toward the surface and watch how much of the light takes each route.

## A small reflection can be easy to miss

At a clean air to water boundary, roughly two percent of the light reflects at a head-on angle. That’s enough to see a bright cloud reflected over a dark patch of lake bottom. It can be almost impossible to spot a dim reflection over pale, sunlit stones.

The starting fraction depends on the two materials. One property that helps describe how light travels through a transparent material is its refractive index. For this example we take air to be about 1, water 1.33 and a typical glass 1.50. Changing from water to that glass roughly doubles the head-on reflection, from two percent to four.

## Why use a ball to study a lake?

Look at the blue sphere in the live example. The middle faces you squarely. Toward the outline the surface turns away until you’re looking almost along it. You can compare the angles without moving the camera.

Try Water and Glass in Isolate. This view shows the fraction reflected, with lighter shades for larger fractions. Look at the middle first. The difference is small. Near the edge both materials reflect a much larger share. Switch to Compare. The left side uses the head-on fraction everywhere. The right lets it vary over the curve.

The sphere stands in for a single surface. The example uses a shortcut called Schlick’s approximation to estimate the change with angle. It mixes a simple sky with blue light from below. It doesn’t trace light all the way through a glass ball.

## Can a stronger reflection make the edge darker?

Bring Sky brightness down to zero and keep some light coming from below. Look at the rim in Scene, then check it again in Isolate. The rim still reflects the largest fraction. It now reflects a black sky, and very little of the blue from below makes it through there.

Next time a dark shape crosses the reflection on a lake, look up. There might be a stand of trees on the bank doing exactly what that black sky did.
