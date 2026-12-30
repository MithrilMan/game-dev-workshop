## Where did the folds go?

Imagine you’re cutting the trailer. The game team has sent you a frame from a sailing sequence. You can see the seams in the canvas when you open it in one program. Open the same file in another, and a whole stretch of sail looks as if someone has painted over it with white.

Try it with the ship here. Choose Original light and look at the big sail on the right. Then choose One stop brighter. In photography a stop is a factor of two, so we’ve just doubled the light in both pictures. Follow the curved seams out from the mast. Where can you still see them?

Think of two folds that send slightly different amounts of light toward you. Give one a value of 1.2 and the other 1.6. If the screen can only take values up to 1 and we give it the nearest value it can show, both folds get 1. The difference disappears. This is called clipping.

Leave the light alone and switch Right image to Match ACES. The folds come back. We still had the two original values in the scene. We just needed a way to show them.

## What does ACES do between the file and the screen?

Suppose the ship’s painter gives you a file. You pick a spot on the red hull, and your color picker gives you three numbers. How much light does each number stand for? And which shade of red does a full red channel represent? A color space tells you how to interpret those numbers. If two programs make different assumptions here, the paint can change before either artist has touched a light.

For the ship we’ve taken a painting stored in sRGB, a common color space for web images. Think of it as a texture on a flat card under a uniform light. We convert the colors into ACEScg, a working space designed for computer graphics. Here, doubling the numbers really does double the amount of light they represent. The original painting stays untouched.

At the other end, the artist needs to see the result. An ACES output transform takes the scene and prepares a picture for a particular kind of display. Part of that job is to squeeze a wide range of brightness into the range the display can show. It also deals with color. Watch what happens to the red hull and the turquoise water as you change exposure.

In this comparison, Direct sRGB takes the shortest route to a standard monitor. It cuts off values above white and encodes the rest for the screen. The left picture uses the ACES 2.0 view for the same kind of monitor. A cinema projector or a bright high dynamic range television would call for a different output choice. A team can keep one scene and make those choices when it’s time to deliver each version.

## What if both artists already use the same view?

Choose One stop brighter, then set Right image to Wrong input. This time both versions use the same ACES output. Look at the shadows just below the gold trim on the hull. The right picture has much lighter shadows. Someone has told the import tool that the painted texture already contains linear light values.

Here’s why that matters. Pick a gray pixel whose red, green and blue channels all read 0.5 in the sRGB file. You might reasonably assume that means half as much light as white. In sRGB, it means about 21 percent. The conversion from stored numbers to light is deliberately uneven, which leaves more room to describe differences in the shadows.

After we add a stop, the correctly imported patch goes from about 0.214 to 0.428. The mistaken one goes from 0.5 to 1. Now the display has been handed two genuinely different scenes. Try the black and white ends of the diagram too. A test card with only those two colors could let this mistake slip through.

## What should you send the trailer artist?

Ask whether they need to change the lighting. If they do, send the scene values in an agreed color space. A common choice in an ACES workflow is an OpenEXR file in ACES2065-1, the space designed for exchanging images. ACEScg is often where the artist does the work. The file extension alone won’t tell your colleague which one you used.

If they only need an approved still for a web page, you can send an image already prepared for that screen. Tell them the viewing step has already happened. Running the finished picture through the same step again changes its appearance a second time.

And the next time a sail turns white, try lowering the exposure before the picture is prepared for display. If the folds reappear, you still have them in the scene. If the only file you received is a screenshot with identical white pixels across that whole area, darkening those pixels will just give you a flat patch of gray.
