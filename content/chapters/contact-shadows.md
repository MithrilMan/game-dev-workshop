## A shadow you’d miss if it went away

Look at one of the coins lying flat on the table. There’s barely any space between the coin and the wood for a shadow to fall into. And yet you can see a narrow crescent of darkness along one side. Why?

A real coin has some thickness. Light comes in at an angle from the left. To get to the wood just beyond the right rim, some of that light would have to pass through gold. Move a little farther to the right and the light can get over the top of the coin. The crescent is the strip in between.

It’s quite easy to lose that strip in a game. Suppose the sun lights a whole market square. One way to work out its shadows is to draw the square from the sun’s point of view and record how far the light can travel before hitting something. This picture of distances is called a shadow map. It might have plenty of detail for the awning over the stall. The coin, on the other hand, might fit entirely between two places where the map takes a measurement.

Now imagine you’ve leaned in to inspect the wares. The coin takes up a hundred pixels on your screen. Could the game use some of that detail to work out which parts of the table are in shadow?

## What a camera knows about a coin

As the game draws the scene it usually keeps a record of how far away the nearest visible surface is at each pixel. This is the depth buffer. Look straight down and you can picture the result as a relief map. The wood is a flat plain. The coin is a small plateau.

Pick one spot on the wood, just to the right of the coin. That’s the white dot below. From there, take tiny steps toward the sun. At each step you’ve moved a little to the left and a little higher off the table. Look up the height of the surface at that place in the picture. Have you stepped inside the coin?

The first time you do, you have an answer for that one spot on the wood. It’s in shadow. Repeat the test for the neighboring spots and you can draw the entire crescent.

Now raise the coin in the second drawing. The first few steps can pass underneath it. Keep lifting until the search ends before it gets high enough to reach the gold. Did the coin suddenly stop casting a shadow in the real world? Or did we just run out of steps?

## Take a little light off the table

Choose On the wood in the study. Both pictures show the same coin from directly overhead. We’ve left the coin out of the main shadows altogether so you can see exactly what a short search adds. Look at the wood immediately to the right of the gold. Which coin looks more as if you could pick it up?

Turn Sun angle from −90° to 90°. The bright parts of the decoration move in both pictures. Only in the second picture does a narrow strip of wood go dark on the other side. That dependence on the direction of a particular light is a useful way to tell this effect apart from ambient occlusion, which asks how much of the surrounding environment a point can see.

Choose On the wood again. Bring Coin lift up slowly and notice how the patch moves. With this camera the coin stays exactly the same size as it comes toward you. Its changing shadow is the only clue to the lift.

Here the search takes 25 steps. Each one rises a fifth of a millimeter, so the last point is 5 mm above the wood. Try 71% lift, then use the right arrow to go up one more step. You’ve moved the underside of the coin from 4.97 to 5.04 mm. Both pictures now agree because the search ends in empty air.

## Why keep the shadow map?

There’s another difficulty hiding in that relief map. The camera can see the top of the coin. How could it know where the underside is? In this example we’ve told the shader that a coin is 1.8 mm thick. A game doing the same thing with an unfamiliar object may have to guess. Imagine using the thickness of a coin for the whole table.

And if the coin slips just outside the picture, it’s gone from the camera’s depth buffer. It might still cast a shadow across the part of the table you can see. A shadow map drawn from the sun can include things the player’s camera can’t see.

That’s why it makes sense to keep both. Let the sun’s view take care of the long shadow of the awning. When the player leans in, use the detail in the camera’s view for those last few millimeters around the gold.
