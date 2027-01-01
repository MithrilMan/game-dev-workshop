## What would the dragon see?

Imagine putting a tiny camera on the top of the dragon’s head and pointing it straight out from the surface. Much of the view would be blue sky. Move the camera under the chin and it would see a lot more grass.

Light arriving from those directions can tint white stone. The artist could arrange a blue lamp above the statue and a green one below it. But a panorama of the hill already tells us where the bright sky, the setting sun and the dark ground are. Could we put that information to work?

## Find the window in the ball

Start indoors with a single bright window. In the drawing, follow the two gold panes around the outside of the ring. As you turn the room, look for the matching pair on the ball. The drawing keeps the shapes simple so you can follow their direction. A real mirror ball would bend the image.

A polished surface lets you recognise the panes because each little patch reflects a narrow set of directions towards you. Roughen it with fine scratches and neighbouring directions start to contribute too. First the frame gets fuzzy, then the window becomes a broad glint.

White stone spreads reflected light even more widely. To work out the colour of the dragon’s brow, the renderer can gather light from a whole half-dome of directions, giving more weight to light arriving squarely on the surface. The frame of a window might disappear completely while the stone still looks much brighter on the side facing it.

## Who put a studio in the ruins?

Choose Room off in the live example. The little gem still shines. Now choose Room on. Look for pale rectangles in the copper ball and a glint on the sword guard. Can you find a window in the ruins with the right shape to explain them?

For this experiment the renderer has made an environment image from a separate studio with bright panels. The Isolate view turns off the sun and the general sky and ground light. When you bring up the room, it’s those studio panels you’re seeing in the metal. The gem supplies its own light at either setting.

Leave the room on and raise Roughness. Watch the rectangles lose their edges. A game can prepare several versions of the environment ahead of time, each combining light over a wider range of directions. When it draws the ball it can use the appropriate version for the finish of the metal.

## Put the statue under a roof

Suppose you wheel the dragon from the hill into a stone shelter. The image of the hill still contains a beautiful blue sky. It has no way to tell the renderer that you’ve just put a roof over the statue.

Check the brow again. If it’s glowing blue in a dark room, changing the white stone to grey would spoil the outdoor view. Look at which environment is lighting the statue indoors and how the game accounts for the shelter between the stone and the sky.
