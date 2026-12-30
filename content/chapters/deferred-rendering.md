## Follow a single rivet

Find the rivet at the very top of the gold shield. With the lamp on the left, its left edge catches the light. Move the lamp over to the right. The bright spot crosses the rivet, just as it crosses the big round boss in the middle.

Now try to find that moving spot in the purple picture. You can pick out every rivet, right down to the curve of its head. But you could watch that picture all day and never know when the guard walked past.

That’s what makes the picture useful. It describes the surface before either torch lights it. The game can consult it for both guards. To see how that works, imagine pausing the game halfway through drawing a single frame.

## What does the game know so far?

Suppose you put a pin through the picture, just to the left of the ridge that runs down the top point of the gold sun. Behind the pin there’s a little piece of gold, a blue shield and, in the armory, a stone wall. Only the gold is in view.

As the game draws the triangles in the scene, it compares their distance from the camera at that spot. The closest opaque surface wins. This part of drawing the frame is called the geometry pass. In our example the winning triangle leaves a mark in each of two images.

One image holds the base color. Look at the drawing of the point. Both sides of the ridge have the same gold paint. If you only knew the paint color, how would you know which side should light up?

The other image holds the answer. Imagine sticking a short pin straight out of each little face, perpendicular to the metal. One pin would lean left and the other would lean right. The direction of a pin is called a surface normal. The purple picture stores those directions as colors. The sudden change across the ridge tells you where the metal changes direction.

Look back at the portraits at the top. Can you follow the folds of the robe in the middle one? That’s the same idea. An artist has shown the shape in color. The two outer portraits use different materials, so you can’t use them to judge what a change of lighting alone would do. For that comparison, stick with the shield.

You may also hear the whole collection of images called a geometry buffer, or G-buffer. The important thing about the collection is that the same address works in every image. Look up the spot under your pin in both and you have the color and the direction of the very same piece of metal.

## Now let the guards in

In the lighting pass the game visits that spot again. It knows which way the surface faces. It also knows which way the light comes from. A face turned toward the lamp gets more light than one at a grazing angle. A face turned away can still catch light from a different lamp.

Choose Lamp on the left and then Lamp on the right. The bright and dark sides of the top point swap places. Now keep the lamp on the right and increase Lights to two. The second light has a cooler color. Notice what happens to the face that was dark. The game can add that light even if the first one contributed nothing there.

In this example one program on the graphics card loops over the lights. It reads the saved images and writes the finished picture on the right. We can keep the first pass on hold while you experiment because the shield and camera are standing still.

Drag the shield a little. Watch the purple picture this time. The rivet has moved to a different part of the screen. If we used the old images, we’d light a rivet where there might now be empty space. The demo draws fresh images when you move the camera. A game with moving characters will usually build them every frame.

## Would you always do it this way?

Imagine a quiet room with one lamp. If the game works out the lighting as it draws the shield, it can send the finished color straight to the picture. That approach is called forward rendering. It can handle several lights together too. Seeing two reflections on a shield won’t tell you which approach a game uses.

The appeal of deferring the lighting is easier to see in a crowded hall. Many objects overlap and dozens of lights reach different parts of the room. The lighting pass can concentrate on the surfaces that ended up visible. But saving all those images and reading them back takes time and memory, even in the quiet room.

The demo takes another shortcut. Its lights shine in fixed directions, like distant suns. To see how close a real torch is to the rivet, the game also needs the rivet’s position. It can save that position or work it out from the depth at that pixel and the camera settings.

Now put the shield in a glass case. At the spot under your pin, you can see a reflection on the glass and the gold behind it. If you keep only the nearest surface, you lose the gold. Keep only the gold and you lose the glass. That’s why a game might use deferred rendering for the armory and draw the glass over the lit shield in a separate pass.
