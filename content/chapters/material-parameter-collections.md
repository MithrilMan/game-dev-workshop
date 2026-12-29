## One storm, several responses

A weather system writes a shared rain intensity into a Material Parameter Collection. The road reads it to deepen puddles, the roof uses it to increase sheen and a window material increases the number of running drops. The same scalar drives several interpretations without a separate update for every object.

Place a road section under a bridge. It still receives the shared value, even though it should stay dry. Multiply the weather signal by local shelter data or an artist mask. The collection communicates the state of the storm, while each surface supplies its own exposure to it.

## A number with several meanings

Set Rain halfway in the diagram. A shared scalar can mean that the storm is at half its intended intensity. The roof material could respond almost immediately by sharpening reflections. The road could wait until the rain passes a threshold before revealing standing water. Two materials reading exactly the same value can therefore reach very different visual states.

In the live study the five tower bodies read Global frost, while their bright tips respond to Glow strength. Reduce the glow to zero. A frosted tower can remain pale with an unlit tip because each part reads the parameter relevant to its own material.

A vector parameter can carry several related components, such as a wind direction. A cloth material might use that direction to bend a banner while a puddle uses it to orient ripples. Giving both effects one source of direction helps them agree when the wind shifts.

## What happens when the storm ends?

Move Rain back towards zero. A formula based only on its current value has no way to distinguish a dry morning from the first minute after a downpour. The pavement would dry as fast as the rain stopped. A separate accumulated wetness signal that rises and falls more slowly can let reflections linger.

Now spill a bucket on one tile. Changing the shared wetness would affect every tile reading it. A local material parameter or a spatial mask can record the spill while the collection continues to describe conditions shared across the level. The distinction is about who needs to receive each change.
