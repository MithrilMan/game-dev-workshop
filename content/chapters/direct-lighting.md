## A shadow belongs to a particular light

Put a finger on the brightest part of the stone beside the cup. Imagine looking back toward the lamp from that point. You’d see the light. Move your finger a few centimeters into the shadow and try again. This time you’d see the side of the cup.

That’s one of the questions a game has to answer when it lights a surface. Can this spot see the source? In our picture the answer changes as you cross the edge of the shadow, even though the stone is the same color and the tabletop is perfectly level.

Now imagine a second lamp on the right. From inside the shadow you might have a clear view of that lamp. Its light would be direct too. Or the first lamp could be shining on a pale wall just outside the picture. Some of that light could bounce off the wall and reach the stone under your finger. For the stone, the light that came by way of the wall is indirect.

This is why a shadow can have a color of its own. Take warm sunlight out of a scene and the light that’s left in the shade might come mostly from a blue sky.

## A clear view of the lamp is only the beginning

Take a white postcard and hold it flat under a desk lamp. Slowly turn it on its side. You haven’t put anything between the lamp and the paper, but the card gets darker.

Imagine looking down at the card from the lamp. Face on, you can see the entire rectangle. At a steep angle it looks like a narrow strip. Some of the light that used to land on the paper now goes straight past it.

In the drawing we’ve made the rays parallel so you can see exactly what the angle does. At zero degrees the arrow pointing straight out of the card points toward the light. That arrow is called the surface normal. Follow the gold strip at the top as you increase Surface angle. It shows how much of the beam the card catches compared with the first picture.

Set the angle to 60 degrees. The paper still has the same area, but it looks half as wide to the light and catches half as much. You’ve just seen the reason for a piece of math that turns up in lighting code all the time. The fraction is the cosine of the angle between the normal and the direction toward the light. The rays are just a few examples. The width of the strip gives you the fraction even when it falls between two rays.

## Take the sun out of the courtyard

Look at the stone step just under the sword. In Compare, drag the divider across it. On one side there’s a cool light on the stone. On the other we’ve added the sun. The sun gives the edges a warmer color and makes the shadow much easier to see.

Switch to Scene and bring Sun power down to zero. Now try raising Sky fill. You can see the shape of the steps quite well. Leave those settings alone and choose Isolate. Where did the courtyard go?

To make that view the game draws the scene twice, once with the sun and once without it. It subtracts the second picture from the first to show you what the sun contributed. With Sun power at zero the two pictures agree everywhere. Even the glowing jewel disappears from the difference because it was glowing in both pictures.

Choose Sun at −65° and then Sun at +65°. These buttons bring the sun back and turn it around the courtyard. Watch the dark shape move from one side of the top step to the other. The top of the step hasn’t tilted. Something has come between it and the sun, just as the cup came between the lamp and the stone.

Now look at the different faces of a column. As the light moves, notice how a face that caught it squarely can end up catching only a little of it. Think back to the shadow and the postcard. A dark patch in Isolate can have either explanation. A clear path to the sun is no help to a face that points the wrong way.

## What changes if you move the light closer?

Outdoors we can treat sunlight as a set of parallel rays. The sun is so far away that climbing a few steps makes practically no difference to how far its light travels. That’s the kind of source the courtyard uses. Sun azimuth turns the light around the scene. You can’t use it to bring the sun closer.

At the table, distance matters. Picture a tiny bulb shining equally in every direction. By the time the light has traveled twice as far, it’s spread over four times as much area. A small patch of paper facing the bulb now receives a quarter as much light per unit area.

Go back to the cup. If you wanted the shadow of the bowl to fall on a different part of the stone, which would you change first, the power of the lamp or its position? What would you move if you wanted to keep the shadow exactly where it is but see more of the stone inside it?
