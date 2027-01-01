## Give the weather system one job

Suppose the roof and road belong to different artists. The first knows how wet tiles reflect light. The second has a way to make water collect in the gaps between cobblestones. They agree on one thing. A number called Rain goes from zero on a clear day to one in a downpour.

In Unreal Engine they can put that number in a Material Parameter Collection. Each artist adds a reference to Rain in the instructions that draw their surface. The weather system changes the value for the current game world. Every material that reads it gets the update, including the roof of a house added next week.

## Who decides how wet looks?

Set Rain halfway in the drawing. Watch the two white marks as you raise it. Both become brighter, but who decided the road should have a longer reflection?

That choice belongs to the individual materials. The drawing gives the marks different lengths and uses the same number to fade them in. A game could go further. The roof could start shining at the first hint of rain while the road waits for a puddle to form.

## Two values, five towers

Try Base paints in the live example. Pick one green tower and one brown one. Imagine a cold snap hitting the town. As you raise Global frost, each tower starts at its own paint colour and moves towards the same pale blue. Can you tell which was brown at full frost?

Now lower Glow strength. The five lights go out together. The frost remains. A collection can hold many values, and a material can read just the ones it needs. This Three.js model passes two numbers to the tower surfaces and beacons to show the relationship.

## A dry spot under a bridge

Look back at the street. To keep the sheltered stones dry, the road could multiply Rain by a map of exposure to the sky. A value of zero under the bridge would cancel even the heaviest downpour there.

What happens when the storm ends? A street controlled entirely by the current rain would dry in an instant. If you want the puddles to linger, keep track of the water left on the ground. That’s a second piece of information worth sharing.
