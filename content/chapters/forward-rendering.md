## Follow the glint on one visor

Pick a bright spot on the curved metal. To work out its color the game needs quite a few things. Which way does that patch of metal face? How polished is it? Where are the lanterns? And from where are you looking at the helmet?

The game already has some of that information when it draws the helmet. Its model is made of triangles. As the graphics processor works out which parts of the screen a triangle covers, it can also work out the position and orientation of the surface at each of those places.

A small program called a shader can now read the material, check the lights and calculate the color for that spot. The blue lamp might contribute a narrow, bright reflection. The red one might barely reach the same spot. Add their contributions and the visor has a lit color ready to put in the picture.

## Why call it forward?

We’ve gone straight from drawing a piece of the helmet to shading it under the lights. Another perfectly reasonable approach would be to save the material properties and surface directions for the visible parts of the scene, then come back later and work out the lighting for the picture as a whole. That second approach is called deferred shading.

The two approaches can produce very similar pictures. The useful question is when the game needs the lights. In the drawing below, each lamp can reach just one sphere. Switch on a lamp. Find the arrow that tells you which sphere needs it, then follow that sphere into its draw on the other side.

## What happens when the lights overlap?

The live scene has seven columns. Choose One light and look for a bright patch on a column near the middle. Now choose Six lights. Some of those surfaces can catch several colors at once.

Look underneath the scene. Seven columns and six lights give you 42 possible pairings. That number is easy to misread. Did the graphics processor draw the columns 42 times?

It can draw a column and go through several lights inside the same shader. And plenty of the possible pairings might contribute nothing at all. Try moving Object spread while leaving the number of lights alone. A column can move out of the bright part of a lamp’s reach. The number of possible pairs hasn’t changed.

That’s why the readout counts possibilities rather than drawing commands or time spent rendering. It also counts just the columns. You’re seeing actual lights on the ground around them too.

## A whole street of lanterns

Imagine taking the helmets outside into a night market. There might be hundreds of lamps along the street. Checking every lamp for every little patch of metal would be wasteful when most of them are several stalls away.

One solution divides the view into small regions and prepares a list of lights that could reach each one. The shader looks up the list for the part of the visor it’s drawing. You’ll come across the term clustered shading for techniques that group work this way. The game can still calculate the lit color as it draws the helmet.

Now hang a pane of tinted glass in front of the stall. The renderer can draw the helmets first, then shade the glass and blend its reflection with the picture behind it. Hang three panes in a row and you may have to shade all three in the right order. A shorter list of lamps helps with the lighting calculations, but you still have three layers to see through.
