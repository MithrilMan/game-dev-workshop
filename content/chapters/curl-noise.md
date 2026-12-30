## Follow one fleck of smoke

Imagine replacing the smoke with a few hundred tiny lights. It’s much easier to see where each bit goes now. Press Play and watch the yellow ring near the top of each picture. It follows one of the lights. Both copies start a little to the right of a dark patch.

On the left, the marked light heads almost straight into the patch. Halfway through the experiment it’s hard to pick it out among all the others. On the right, the same light swings below the patch and comes up on the other side. There’s still plenty of space between it and its neighbors.

Both pictures use the same map. It’s as if someone had laid out the same landscape twice and given the walkers on each copy slightly different directions.

## How to walk around a hollow

Look at a map of a mountain trail. The thin lines that loop around the summit are called contours. Every point on one line is at the same height. On a steep climb you cross lots of those lines in a very short walk.

Suppose you’re standing halfway up the slope. Point straight down the steepest route to the bottom. Now turn a quarter turn to your left. You’re facing along one of the contours. Take a small step, find the downhill direction again and repeat the turn. On a round hill you could walk all the way around and come back to the same spot.

Try the drawing below. It shows a hollow from above, with the lowest ground in the middle. At the start the two arrows are equally long. One walker sets off toward the bottom and the other sets off around it. Which one slows down as the ground gets flatter?

## Where does the noise come in?

A single round hollow gives you beautifully neat circles. A cloud of smoke made of those would look like a collection of little wheels. We want some wide turns, some tight ones and places where neighboring strands part company.

That’s a job for noise. Here the word means a pattern of numbers that varies irregularly from place to place. Nearby points have similar values, so if you read each number as a height you get a landscape of uneven hills and valleys. There’s no need to build that landscape in the game. It’s a convenient way to decide how a speck of smoke should move at each spot.

The direction of steepest ascent, together with the steepness, is called the gradient. In two dimensions, turning that arrow through a right angle gives us the current on the right. You can get the same arrow by starting downhill and turning the other way, as you did on the trail. The important part is to use the same rule everywhere, including between the hills.

Try raising Noise scale from 2 to 5. More hills and hollows now fit into the same patch of ground. Run the experiment again. Even though the particles still take the same kind of turn, the swirls have much less room to grow.

## Did any lights disappear?

Choose Release the dots. Each of the 64 squares starts with four dots. Choose After 52 steps. On the left only 21 squares still have a dot in them. All 256 lights are still there. Many are sitting almost on top of one another. On the right, at this scale, every square still has at least one.

For a moment, think of the smoke as a continuous sheet of ink. Draw a little circle on it and let the current carry the whole circle along. In the ideal two-dimensional flow on the right it might stretch into a long thin loop, but the area inside that loop stays the same. This is what people mean when they describe this flow as divergence free. There’s no hidden drain taking in ink at the center of the swirl.

So why can there be empty squares on the right when you change the scale? The dots are just a few marks on that imaginary sheet. As a square of ink stretches, the distance between two marks can grow. You could easily fit an empty grid square between them. The computer also moves the dots in little steps, and even a small error in the direction can add up. Counting occupied squares helps you spot a pileup. Measuring the area of that moving loop would be a different experiment.

## Back to the spell

Give the wizard’s smoke a gentle upward drift and let the current carry neighboring wisps around the same bends. You can fade each wisp with age, quite independently of where it’s going. That gives you a way to decide how long the spell lingers without waiting for the smoke to gather into knots.

For a cloud you can fly through, a single height map won’t do. The three-dimensional version starts with a field of arrows and uses a mathematical operation called the curl to produce the current. The idea is still to design motion directly. If you also need to know how heat from the spell lifts the air or how two gusts affect one another, you’ll need more than this motion rule.
