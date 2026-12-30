## Which part of the door is crooked?

Choose Straight bands and look at the two red stones halfway up the sides of each tile. You could stretch a piece of string between them and it would lie right along the white vein.

Now choose Bend the stone. On the right tile, the middle of the vein dips well below that imaginary string. Follow the little gold thread just above it. Even where the white vein takes a tight turn, the gold follows it around the bend.

If you were painting this by hand, you might sketch the white line first and trace another path alongside it in gold. The game has a useful shortcut. There’s only one recipe for drawing the stone, and that recipe still makes straight bands. All the bending happens before the game asks it for a color.

## Take a color from lower down

Imagine you have the striped design on a piece of paper and a blank sheet beside it. You’re going to make a copy, one dot at a time. Mark a spot on the blank sheet. To make an exact copy, you’d go to the same spot on the original sheet, see what color is there and put that color inside your mark.

Try that in the drawing below. Start with Offset at zero. The two rings sit above the white stripe. Both contain green.

Leave the ring on the copy exactly where it is. This time, go 40 pixels farther down the original sheet to get the color. You’ve landed right in the middle of the white stripe. Paint that white at the spot you marked on the copy.

Here’s the part that can feel backwards. You looked down to find the color, so the white stripe on your copy has come up. Try moving the slider slowly and watch the thin gold line arrive at the ring first.

What would happen if you used the same instruction everywhere? You’d simply move the whole design up by 40 pixels. The drawing gets its arch by using the full offset in the middle and gradually reducing it to zero at either end.

## Where the name comes from

The two numbers that say where you are on a sheet are its coordinates. The set of positions where you can ask for a color is the domain of the pattern. That’s the part you change when you warp it.

A game can make a much more interesting bend than our single arch by giving every spot its own little arrow. The arrow tells you how far to go and in which direction to find the color to copy. Taken together those arrows form a field.

You could pick the direction of every arrow by tossing a coin, but the result might look as if someone had sprayed the door with flecks of paint. The shader in the study uses two patterns of smooth noise. Imagine two cloudy pictures. The brightness in one tells you how far left or right to look. The brightness in the other tells you how far up or down. Nearby spots tend to give similar answers. That’s what lets you follow a vein for quite a distance even when the path it takes is complicated.

## Make the stone look expensive

Go back to the tiles and take Warp strength down to zero. Move Field scale from 1 to 12. Nothing happens to the marble. You’re changing the arrows, but you’ve told the shader to travel none of the distance they suggest.

Now turn Warp strength all the way up and try the same sweep. At 1, the white band makes a broad bend. At 12, look for little islands of white cut off from the main vein. In some places the arrows turn back so quickly that several parts of the tile end up sampling the very same piece of white stone.

For the doors I’d start around 60% strength and a scale of 3. That leaves room for a long sweep of white that you can see from across the hall. Up close you can still pick out individual threads of gold.

There’s one last detail worth checking. Look at the fine gold border that runs around each tile. How does it stay straight when the gold inside the marble is in such a tangle? The shader keeps the original coordinates too. It uses those when it draws the trim, just as a craftsperson might fit a straight brass frame around a particularly wild piece of stone.
