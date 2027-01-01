## Follow the green light home

Look at the patch of sunlight on the rug. For you to see the rug, some light has to bounce off it and reach your eyes. The fibres scatter light in many directions. What happens to the light that heads toward the wall instead?

The rug absorbs some colors more strongly than others. Much of the light leaving it is green. When that light hits the pale wall, some of it scatters toward you. Now you can see a green tint on a surface that nobody painted green. Artists often call this color bleeding.

Light arriving straight from a source is called direct light. The light that took a detour via the rug is indirect light. The word “global” is a clue to what makes this difficult for a game. To decide how one small part of the wall should look, the renderer may have to know about a rug all the way across the room.

## Put a partition in the way

Try a harder problem in the drawing. A lamp points at the left wall. A partition blocks the way to the floor on the right. Imagine you’re standing over there with your back to the partition. Could light from that lamp still reach the floor at your feet?

Start with Bounces at zero. The first arrow ends on the left wall. Add one bounce and follow the light up to the ceiling. From there it can get over the top of the partition. Before you add another bounce, guess where the next arrow will end.

## How did the floor turn violet?

The second bounce carries light from the ceiling to the back of the partition. It takes a third bounce for light to leave that violet surface and land on the floor. Just like the rug, the partition changes the color of the light it sends on.

The drawing follows one possible route. In a room there are countless others. Some light from the ceiling could land on the floor directly. A room with pale walls can feel surprisingly bright even where you can’t see a window.

## How much light makes it that far?

In the live example, choose Direct only. Find the bright patch with a ring around it. Switch to Two returns and follow the two arrows. Why does the number under the picture say only 44% of the starting energy remains?

The surface reflectance is set to 74%. That’s the fraction we let the surface send back out. The example then makes a deliberately simple assumption. Of the light reflected, 90% goes on to the next patch we’re following. Start with 100 units and about 67 get there. Repeat the same calculation with those 67 units and about 44 reach the next patch.

Turn up Bounce limit and take Surface reflectance down to zero. The directly lit patch survives. The later patches disappear. A real lighting system has to work out how much light each surface can receive from the others, taking their size, orientation and anything in the way into account. The fixed 90% here just lets you see what repeated losses do.

## Now roll up the rug

If the rug was the main source of green light, the tint should fade. A game that calculated the room’s lighting ahead of time might still show green long after you’ve carried the rug away.

That could be perfectly fine in a room where the rug is scenery. In a game where you can redecorate the room, try swapping it for a red one. The quickest place to look for the difference between stored and updated lighting may be the wall you never touched.
