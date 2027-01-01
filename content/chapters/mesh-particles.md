## Two decisions for every splinter

Imagine putting a dot on the centre of each bit of crystal and filming the explosion. Even if you could see only the dots, you could follow the burst. You’d know where each piece started, which way it went and when it began to fall.

A particle simulation can supply that information. The renderer still has to decide what to put at each dot. For a spark it could use a sprite, a small flat picture that turns to face the camera. For the crystal you might want the player to see one face disappear behind another. You can give each dot an orientation and draw a little solid model there.

## Make the gold disappear

Take the motion out of the problem for a moment. Set Mesh rotation to zero in the drawing and pick one fragment in the top row. Find its gold face. How far can you turn the fragment before that face disappears?

The centre stays put. An edge swings across it and a different triangle comes into view. The flat squares on the left keep facing you. You could paint a whole sequence of turning crystals on sprites, but then you’d have to decide which pictures make sense when the player walks around the burst.

## Walk around a frozen explosion

Choose Early burst in the live study. Then try Late burst. Once you can pick out individual pieces, leave Flight time alone and change View angle. Watch two fragments that seem to touch. How much space is there between them when you look along a different direction?

All 65 pieces use the same eight-faced model. The renderer draws copies, called instances, with individual sizes, positions and rotations. The study calculates those poses from the time slider, so you can wind it backwards through the same burst.

## Which piece will the player follow?

Picture a long shard skimming the floor. A collision test that follows only its centre could let the pointed end sink into the stone. Drawing a solid model doesn’t solve that.

If one shard lands by the player’s boot and becomes something they can pick up, give that piece a collision shape of its own. The little flashes that disappear in the distance can stay much simpler.
