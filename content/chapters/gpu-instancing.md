## One sculpture, a hundred addresses

Imagine giving a sculptor a plan of the palace. There’s a cross on every step where you’d like an owl to stand. Beside each cross you’ve written a height, a direction to face and the color of a scarf.

The sculptor only needs to design the owl once. The plan tells you how to use that design a hundred times. A game can do much the same thing. It keeps one mesh, the points and triangles that make up the owl, and a short record for each copy. Each of those uses of the mesh is called an instance.

There’s still a question about how the game hands the work to the graphics card. Even if every owl shares the same mesh, the game could ask for each one to be drawn separately.

## Count the requests

In the drawing, start with one instance. The gold dot stands for a request to draw something, usually called a draw call. With a single box there’s little to choose between the two pictures.

Add four more. Check the sizes and colors of the boxes along the bottom. Now count the gold dots. The same five boxes appear either way. On the right, one command tells the graphics card how many times to use the mesh and where to find the list of differences.

## How does it find the right scarf?

Pick the tip of an owl’s beak. The model describes where that tip sits relative to the owl itself. When the graphics card draws the third owl, it has a number identifying the third instance. It uses that number to look up the instructions for placing this copy on the steps.

Those instructions let the card turn, scale and move the beak into the right place. The same changes apply to the rest of the owl, so the little chip comes along for free. A material that knows which part of the model is the scarf can also use the color from that particular record.

Now give one owl a pair of outstretched wings. A change of tint won’t get you there. If that pose needs a different mesh, the artist can put the winged owls in a second group.

## Try it with crystals

Choose Two columns in the live study. Turn the platform until you can count the six rows. Now try Fourteen columns. You’ve gone from twelve crystals to eighty-four, yet the readout still says one instanced draw.

Look for a tall turquoise crystal beside a shorter purple one. They started as the same shape with eight triangular faces. The example uses a real instanced mesh in Three.js, stretching each copy vertically and assigning it a color. The pedestal gets its own drawing command. It isn’t part of the crystal count.

## Is the game any faster?

Imagine the palace from across the square. A hundred small owls might be easy for the graphics card to draw, yet asking for each one separately takes time on the processor running the game. Sending the list together can help with that part.

Walk up to the nearest owl until its feathers fill the screen. If the expensive part is now working out the light on every carved feather, a shorter list of commands may make very little difference. To find out what instancing bought you, keep the same owls and camera and compare the time spent preparing the drawing commands with the time spent rendering the picture.
