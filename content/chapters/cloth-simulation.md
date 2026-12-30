## What happened just before he stopped?

Picture the knight coming to the cliff from a sprint. The bottom of the cape might still be streaming out behind him. If he’d walked up slowly, the same cape might be hanging almost straight down. Freeze the knight in the same pose in both cases and you can see the problem. Knowing where the clasps are tells you very little about where the rest of the cloth ought to be.

An animator can draw every fold for a particular shot. In a game you get to decide when to stop, turn or jump. One way to let the cape respond to all those choices is to give it a little memory of its own.

Imagine sewing a grid of dots onto the cape. For each dot, the game remembers where it is and where it was a moment ago. If a dot moved forward between those two moments, a reasonable first guess is that it will keep moving forward. Gravity pulls it down a little. A gust might push it sideways. The dots sewn to the clasps are special. Wherever the shoulders go, those dots have to follow.

There’s an obvious problem with that first guess. Let the loose dots fall long enough and they’ll end up on the ground while the top of the cape is still on the knight.

## Why fixing one gap can open another

Pick three dots in a column near a clasp. Suppose the gaps between them are both ten centimeters. The fabric can fold quite easily, but it takes a good pull to make those gaps much longer. We can give the game a rule to enforce after it moves the dots. Each pair should be ten centimeters apart. A rule like this is called a constraint.

Set Corrections to zero. Compare the two drawings. After the drop, both free dots have moved down four centimeters. The bottom two dots moved together, so the gap between them is still ten. The first gap is now fourteen.

Advance to one correction. The top dot is pinned. The only way to close that four-centimeter gap is to pull the middle dot up by four. Before you move the slider again, look at the bottom pair. Where did the extra four centimeters go?

At two corrections, the game fixes the lower gap. Both dots are free and have the same mass, so they share the work. The bottom one moves up two centimeters. The middle one moves down two. Now the lower gap is perfect, and the upper one has opened up to twelve.

Checking both gaps once is one pass. Try another pass. With four corrections in all, the upper gap is down to eleven centimeters. See if you can predict its length after the eighth correction. We haven’t let any more time go by. We’ve spent more effort getting the cloth into a plausible shape for this one instant.

## A banner that stretches like rubber

Let’s hang a banner from three fixed pins so we can take the knight’s movements out of the picture. Choose One pass in the live example. The little dot at the center of the hem started level with the two arrows. Look at how far below them it hangs now. Then look for the squares near the pins that have been pulled out of shape.

The game has taken 48 small steps. Each time it moved the dots it checked every link once, including diagonal links that help keep the squares from collapsing sideways. Look directly below the center pin. The first vertical link there is about 84 percent longer than it started. That’s the worst stretch anywhere in the banner. That sounds enormous. Has the whole banner nearly doubled in length?

The fabric started out thirteen squares tall. The center of the hem has dropped by about one and a half rows. The number for the worst link tells you something useful about a local problem, but you’d get a wild overestimate if you applied it to every row.

Choose Twelve passes. The game takes the same 48 steps with the same gravity and no wind. This time it checks the links twelve times per step. The dot finishes less than a quarter of a row below the arrows. The extra passes let a correction near a pin work its way farther through the fabric.

## Would that fix the knight’s cape?

Turn up Wind and rotate the view to the side. The hem can rise above the arrows even with stretched links. Part of the cloth is now reaching out toward or away from you. A shorter outline in the picture doesn’t tell you the fabric has shrunk.

Now imagine the knight stopping so abruptly that the loose fabric swings into his back. The dots could all be the right distance apart and still go straight through his armor. Nothing in our banner tells them where the knight is.

A game can give the solver simple shapes around the torso and arms and ask it to keep the cloth outside them. Keeping one fold from passing through another takes another kind of contact check, called self-collision. The banner leaves both out. If the cape stretches like rubber, look at the links. If it disappears through the knight’s back, it’s time to look at what the cloth is allowed to touch.
