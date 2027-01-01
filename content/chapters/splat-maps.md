## A paintbrush that lays down a mixture

Imagine standing with one foot in the grass and the other on the road. Somewhere between your boots the ground could be three quarters dirt and one quarter grass. A splat map gives the game a place to write those proportions, called weights.

A colour image has room for several numbers at each spot. In this example the amount of red tells the game how much dirt to use, green stands for grass and blue for stone. Find the white marker. What would equal parts red and green give you on the hillside?

## Why a yellow patch can grow grass

Red and green together look yellow when you open the map as a picture. The terrain shader reads the channels separately. If it divides each weight by their sum, equal red and green with no blue produce a half dirt, half grass mixture. Add a little blue and stone takes a share from both. If all three are zero, the artist needs a rule for what appears on bare ground.

Try Footpath and Wide trail. Follow the orange bend over the crest and watch the outline of the hill. Here a formula based on distance from the path supplies a soil weight at each point of the terrain grid. It blends the existing colour towards brown without moving any ground. The percentage describes an average across the grid.

## Can you paint a wheel rut?

A map with roughly two samples per metre can describe a cart road quite well. A tyre track a hand's breadth across might slip between samples altogether. If the pebbles look sharp and the tracks look mushy, try a finer mask just along the road. If the wheels should actually sink into the mud, you'll also need to change the shape of the ground.
