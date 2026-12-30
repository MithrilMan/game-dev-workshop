## Watch what happens to the star

Take Cutoff all the way down. There’s a large embroidered star in the middle of the curtain. Now press Play and follow the star as the spell works its way up from the hem.

The rooftops appear first. Then you get a glimpse of the mountains. By the time the moon comes into view you can still see bits of embroidery hanging in the air with nothing holding them up. The fabric between those bits is already gone.

Imagine doing the same reveal by making the entire curtain more and more transparent. You’d see a faint moon through the star almost immediately, and for a while the city would look as if you were watching it through a purple veil. Here the magician gets to keep the moon a secret until the spell reaches the middle of the window.

The gray curtain on the left gives away how the trick works. Look for the darkest patch near the hem. That’s where the first hole opens. The palest patches up by the rod hang on almost to the end. You’re looking at a mask, a picture the game uses to make a decision about each little bit of the cloth.

## When does one spot disappear?

Pick a spot on a fold of silk and imagine the artist has painted it halfway between black and white in the mask. We’ll call its value 50%. The game compares that number to a second number that changes as the spell plays. That second number is the cutoff.

As long as the cutoff is at or below 50%, the game draws this bit of silk. The moment it goes higher, the game skips it. The window was there the whole time. Now you can see it.

There’s one more decision to make while the spot is still there. Should it look like silk or like the hot edge of a fire? The drawing lets you try this with five spots, including the one at 50%.

Set Cutoff to 44% in the drawing. Our spot is still silk. Raise it one step to 45% and the spot starts to glow. With a rim six percentage points wide, everything from 45% up to but just short of 51% gets the fiery color. Even at a cutoff of exactly 50%, that middle spot is still glowing. One more step and you’re looking at the sky.

That little sequence plays out all over the curtain. The game can do the comparison in a fragment shader, the program that works out what a tiny part of a triangle should contribute to the picture. The shader can discard that fragment altogether, leaving whatever lies behind it visible.

## Why does the fire run faster in some places?

Try Thin rim in the live example. Look at the scrap of cloth floating in front of the moon. Switch to Wide rim. The orange spreads right across the scrap. Look carefully at the bite it takes out of the moon. Exactly the same piece of moon is missing.

Rim width is measured in steps along the gray scale. Imagine two stretches of fabric. On one of them the mask goes from dark to light in the width of your thumb. On the other it takes the whole width of the window to make the same change. The same six steps of gray will cover a much broader strip on the second stretch. Advance the spell at a steady pace and the fire will race across that broad strip.

This is why the design of the mask matters so much. A smooth sweep from black at the bottom to white at the top would lift the edge in a straight line like a roller blind. The cloudy marks you see here are a kind of noise. They let a tongue of fire run ahead in one place while a little island of cloth lingers in another.

## What if the magician needs to hit a cue?

Suppose a wolf howls just as the moon should appear. You’ve timed the first glimpse of the rooftops perfectly, but the howl comes a little early. You could speed up the whole spell. That would change the timing of the rooftops too. Try picturing the mask with one darker patch painted over the star. Now the cutoff can reach the moon sooner while the hem burns away just as before.

Look back at the magician at the top of the page. A dissolve can give his cloak that ragged, glowing edge. The sparks flying away from his shoulder are a separate part of the illusion. A game can release little particles along the moving edge and give each one a direction and a lifetime.

For one last comparison, open the Effect lab. Watch the orange edge eat into the red ribbon on the sword and the stone pillar beyond it. That version paints over a finished picture. If the player needs to see a moon through a hole in the curtain, the difference between painting over a picture and skipping the cloth itself suddenly matters.
