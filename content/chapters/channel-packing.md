## Three pictures of one shield

Start with the lion shield in the illustration. Suppose the player can pick a color for the trim, another for the lion and a third for the ornaments in the corners. The game needs a way to tell which part of the picture belongs to each choice.

Look at the three small images beside the shield. The first is white wherever the trim goes and black everywhere else. The next one picks out the lion. The last one picks out the corners. A picture that selects part of a surface like this is called a mask.

You could give the game three separate files. But think about what’s inside a single pixel of a normal color picture. It already has room for three numbers. Usually one says how much red to show, another says how much green and the last says how much blue. What would happen if we put the three masks there instead?

Take a pixel in the middle of the lion. The first mask is black, the second is white and the third is black. Put those values into red, green and blue in that order. An image viewer will show you bright green. The player can still choose a purple lion. The green channel just tells the game where to put the purple.

The large shield is an example of a finished design. The odd-looking square in the live example is what a packed file can actually look like. This time we’ll use its three channels to describe how a material reacts to light.

## Why some metal dots look pink

Imagine a panel with nine metal studs. Choose Metalness. On the left, the middle dot in the top row looks blue and the one in the bottom left looks pink. On the right they’re both white.

The right side is showing you just the blue channel. Wherever there’s a stud, blue is at full strength. On the rest of the panel it’s zero. We’ve asked the game to treat the white places as exposed metal. All nine studs qualify.

Where did the pink come from? Choose Occlusion. This reads the red channel. It gives us a dark ring where we want less indirect light to reach the surface. The top middle stud lies inside that dark band. The bottom left one lies outside it, where red is strong. The image viewer combines that red with the blue of the stud and shows you magenta.

Set Mask channel to 2. You’re now looking at green, which carries a diagonal stripe of roughness. In the stripe we want reflections to spread out. Off the stripe we want them sharp. The stripe can cross a stud because these masks describe different properties of the same spot.

## Polish just one stud

At the very center of the image all three channels are at full strength. In an eight-bit channel that means 255, the highest number a byte can hold. The three values together look white. Read as material data, they say that the middle stud is fully exposed to indirect light, rough and metallic.

Imagine that the armorer polishes the stud. In the diagram, turn Roughness down to zero. Watch the green number drop while red and blue stay at 255. The stored pixel has turned magenta again, yet the illustration of the gold stud stays gold. The reflection has tightened to a small bright spot. The gold color comes from a separate material setting.

This particular order is often called ORM, short for occlusion, roughness and metalness. It works with the glTF 2.0 material format. You can point both the occlusion and metallic-roughness inputs at the same image. Each knows which channels to read.

## Why bother packing them together?

When the game draws a pixel of that shield, it works out which point in the texture belongs there. A shader, the little program that shades the pixel, can look up that point once and get all three numbers back together. That’s especially handy when lots of surfaces need several masks each.

Suppose the shield also has a fine hammered pattern. You want it to repeat twenty times across the face while the nine studs appear just once. Even if you could squeeze another mask into the file, you’d have to ask for a different location to get the repeating detail. Putting everything in one file doesn’t guarantee one lookup.

There’s one last trap if you’re opening someone else’s project. An engine can treat an image as a photograph and convert its color values as it loads or reads them. That conversion changes the numbers in the middle of the range. If a half-rough surface comes out suspiciously glossy, check that the packed texture is being read as linear data with sRGB color conversion disabled. If you see a shiny stripe where nine studs should be, open the channels one by one. You already know what to look for.
