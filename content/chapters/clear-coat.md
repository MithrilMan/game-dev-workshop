## A bright stripe you can’t paint on

Suppose you’re making a racing game. The car looks good in the showroom, so you take a picture of the fender and use it to color your model. The first time the car drives into a tunnel, the white stripe goes with it. You’ve given the car a racing stripe in the shape of the showroom lights.

You know what ought to happen instead. As the car passes under each lamp in the tunnel, a fresh reflection should sweep across the hood. The little flecks should stay put in the paint, though different ones might catch the light.

So you take the stripe out of the picture and let the game work out the reflection. Now you have a choice. How shiny should the paint be? If you give the whole surface a soft finish, you lose the distinct edges of the lamps. Polish it until you can count the lamps and you may lose the softer glow you liked underneath. Why is it so hard to get both?

## Where the light can turn back

Imagine the painter has just sprayed a transparent finish over the red paint. Hold a lamp over the panel. Some of its light bounces off the very first surface it meets, where the air ends and the clear finish begins. You can see this kind of reflection in a window at night. Even though you can see through the glass, you can often see the lamp behind you in it too.

The rest of the light enters the finish. Some reaches the paint, where pigment absorbs part of it and little flakes can reflect it in different directions. Some finds its way back out through the finish and into your eyes. That’s how you can see the red paint and the reflection of a white lamp in the same place.

Look at the yellow arrow in the two drawings. Each follows a different part of the light from the same lamp. Start with Coat roughness at zero. The arrows coming straight off the coat line up so closely that they look like a single arrow. Light coming back from the paint leaves in many directions.

Now imagine rubbing the top with fine sandpaper. Even from close up the panel might still look flat, but a tiny patch on one side of a scratch faces a slightly different way from a patch on the other. Turn up Coat roughness. The outgoing arrows spread out. The same thing happens to the image of the lamp. Its edges become harder to pick out.

We’ve kept the path through the paint fixed in the drawing so you can follow one change at a time. In real life a scratched finish can also make it harder to see through to the paint.

## Can you count the lights?

Choose Blue paint in the live example. Both pawns are in the same room. Look at the soft patch of light on the left side of each round head. Can you tell whether the room has a single large window or several small lamps?

Choose Gloss coat. On the right pawn you can now pick out individual white rectangles. A little farther down, a long streak follows the curve of its neck. Move Light angle slowly and watch the rectangles travel over the blue. The pawn on the left sees the same room turn. You still get a sense of which side is lit, but it’s much harder to identify the lights by their shape.

Try bringing Clear coat halfway down. The little rectangles grow fainter. Do their edges spread out the way the arrows did when you scuffed the surface in the diagram?

The two controls describe different changes. In the live example you’re choosing how strongly the finish contributes to the picture. The smoothness of that finish stays the same. In the diagram you’re changing the smoothness itself. If you’re trying to show a spot someone has rubbed dull, that distinction matters.

## Back in the tunnel

The game can calculate both reflections at the same spot on a single model. It also needs to account for the light that turned back at the top. Imagine a hundred units of light arriving and five reflecting immediately. At most ninety-five can enter the finish. If you simply added another bright reflection to a fully lit car, you’d be spending some of that light twice.

For the fender, give the paint its flecks and the clear finish its polish. Drive under the lamps again. The test is the stretch of darkness between two lights. You should be able to watch one white stripe leave the hood before the next arrives, with the same red paint there all along.
