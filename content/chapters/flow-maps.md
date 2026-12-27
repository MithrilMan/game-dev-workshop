## Paint the river’s direction, then watch the bend

Think of a flow map as a plan of the river covered in tiny arrows. Two texture channels can encode the horizontal and vertical components of each arrow. The material uses the sampled vector to move texture coordinates downstream, letting foam split around an island and reunite beyond it.

Inspect the vectors before judging the animated texture. In a common centered encoding, a mid-gray pair represents still water. Sampling those values as display colors can introduce an unintended current. The arrows describe a chosen flow and contain no automatic response to a newly fallen tree.
