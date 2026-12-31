## An explosion on a sheet of paper

Look at the fireball in the illustration. Imagine cutting a square window in a piece of card and placing it over the first picture. Slide the card to the next picture, then the next. If you could hold the window still and move the sheet behind it quickly enough, you’d see the fireball grow and fade in place.

An effects artist can make those pictures by hand or by recording a much more expensive simulation. The game gets a single image containing all the frames, often called a sprite sheet or texture atlas. The flipbook is the animation you get by playing through them in order.

## How does a particle pick a picture?

A particle can be as simple as a point in the world with a position, a size and a certain amount of time to live. To make it visible, the game draws a small rectangle there. You might hear that little picture called a sprite.

Try moving Particle age in the drawing. Watch the outline around the selected picture. When you get to the end of the first row, the outline jumps all the way back to the left. The expanding ring beside it stays perfectly centred. How does the game keep it from jumping too?

## The window moves in the texture

Each corner of the sprite has an address on the sheet. The two numbers in that address, usually called U and V, tell the renderer how far across and how far along the other axis to look. In our drawing, each picture takes up a quarter of the width and half the height of the sheet.

To advance one frame along a row, the game shifts all four addresses across by a quarter of the sheet. At the end of the row it moves them back to the start and down one row. The corners of the sprite itself can stay exactly where they were in the game world.

That’s also why the empty space around the little spark matters. Imagine cropping each picture tightly around the fireball and stretching every crop to fill the same window. Even the tiny first spark would fill the frame. Much of the sense of expansion would disappear.

## How long does each frame last?

Say the eight drawings cover a second. If each gets the same time, you see each one for an eighth of a second. Give another particle two seconds to live and it can spend a quarter of a second on each picture. Both particles can use the same sheet. Each one just needs to know how far through its own life it is.

The live example has a third row, for twelve pictures in all. Move Cells skipped to ten so only the last two remain. Before you try the two presets, predict which picture you’ll see a quarter of the way through.

Compare Just before with Next cell. At 49% you’re still looking at picture eleven. At 50% the last picture takes over completely. That abrupt switch is easy to see when you’ve only got two drawings to work with.

If the burst looks jerky, you could fade one drawing into the next. That works rather well for a soft cloud. Try imagining it with the sharp ring in the drawing, though. Halfway through the fade you might see two faint rings instead of one ring halfway between them. Sometimes the missing thing really is another drawing.
