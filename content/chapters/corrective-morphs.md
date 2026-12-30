## A good reach in a bad sleeve

Take a look at the two sleeves. Cover the elbow with a finger and compare the angle of the cuffs. It would be hard to tell from the cuffs alone which picture you were looking at. That’s exactly what we want to achieve when we fix the animation.

To see where the problem comes from, imagine making the character out of wire and cloth. Bend the wire at the elbow and you know where the wrist will go. What about a stitch in the sleeve right at the joint? Should it move with the upper arm or follow the forearm?

One common way of attaching a surface to a skeleton is called linear blend skinning. The artist decides how much influence each bone has on each point of the surface. For a stitch with equal influence from two bones, the computer works out where each bone would take it and puts it halfway between those two places.

Try tracing an arc in the air with your finger. Now draw a straight line between the two ends of the arc. Halfway along that line your finger is inside the curve. Something similar happens to the stitch. As the two bones turn farther apart, the average can pull the cloth inward. By the time the hand reaches the door, the elbow has lost much of its width.

## What would you like to move?

Pause the animation at the troublesome pose. An artist could take a sculpting brush and pull the cloth outward until the elbow looks comfortably rounded. She might also tuck a few points inward on the other side to give the fold a sharper crease.

Look at the white stitch in the drawing below. Suppose it needs to move down by 6 mm. That little journey is what we want to keep. The bent arm is already there every time we play this part of the animation.

Try Shape weight at 50%. The stitch moves 3 mm. At 100% it reaches the turquoise line the artist drew. Pick either of the gold joints and follow it while you move the slider back and forth. Neither joint has moved at all.

A morph target can store a whole collection of these individual offsets. The weight tells the computer how much of each offset to use. You might also hear an artist call it a blend shape or, in Blender, a shape key. What makes this one a corrective is the job it does for the bent arm.

## Who turns the correction on?

You could ask an animator to turn up the shape every time the character reaches for a handle. Then she picks up a cup, draws a sword, scratches her nose and suddenly you have dozens of places to make the same adjustment.

A rig can do that work by watching the elbow angle. The part that turns a measurement of the pose into a weight for the shape is often called a driver. It lets you reuse the artist’s work whenever the arm passes through a similar pose, even if the animation was made much later.

Choose Pinched sleeves in the study. At a bend of 108° the white marks are only 59% as far apart as they were with the elbow straight. Choose Restore one elbow. The right pair of marks opens back up. Look at the gold trim at both ends of that sleeve. It’s still where the bend took it.

Now leave Correction at 100% and press Play. Watch the right sleeve as the arms go from straight to fully bent. At the start the two sleeves agree. The slider allows the full correction, but the driver asks for very little of it until the elbow starts to lose width. Try stopping halfway and turning Correction down to see how much work it was doing at that angle.

## The crease is still an artistic decision

A tempting way to declare the job done would be to look at the number on the right, see 100% and move on. Try turning the view a little. Those marks measure the distance across a single ring of points in one direction. You could pull two points apart and still have a flat spot just beside them. A velvet sleeve might even look better with a deep crease and a little less width.

This study uses one deliberately simple shape to make the measurement easy to follow. The artist working on the character at the door has a better test. Play the reach at normal speed. Does the fabric begin to bunch as the elbow bends? Does it relax again as the door swings open? And all the while, is the hand still on the handle?
