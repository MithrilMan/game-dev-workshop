## What the camera remembers

Imagine tapping the picture right in the middle of the lock. Follow a straight line from the camera through that spot into the scene. The first thing you hit is the rock. If you could keep going, you’d reach the lock a little farther on.

When the game draws an ordinary opaque scene it needs a way to settle which of those two surfaces you’ll see. It keeps a second piece of information alongside the color of each pixel. This is the depth of the closest surface it has found there. Together those values form an image called the depth buffer.

By the time the scene is finished, the pixel you tapped has the color of the rock and the depth of the rock. There’s no little list underneath it with the lock in second place.

So the game draws again, using the very same camera. This time it invites only the chest. It can skip painting the wood and metal because all we need is their depth. In Unreal Engine this extra image is called Custom Depth. The trick works because we changed which objects took part and kept the viewpoint exactly the same.

## Three places to put your finger

Try the ring in the drawing. To make the numbers easy to follow, we’ve made the chest and rock into flat cutouts. Think of the measurements as how far forward you’d have to travel from the camera, with one cutout at three meters and the other at six.

Start at the bottom. The ordinary picture has a rock there, but you’re below the chest. The second picture has nothing to report. That’s important. If we treated an empty spot as something very far away, we might end up putting a glow across the whole rock.

Raise the ring onto the hidden part of the chest. Now you have two answers at the same spot. Three meters in the scene, six in the picture of the chest alone. The larger number tells you that the chest is behind something. The difference is three meters. Does that mean the rock is three meters thick? There could be a perfectly good stretch of empty air between the rock and the chest.

Keep moving up onto the lid. Both pictures now say six meters. That part of the chest is already visible. You have enough information to give the hidden portion a different treatment.

## Try it with the temple sword

The temple uses the same idea with real geometry. The sword and its strip of cloth take the place of the chest. A planter and the leaves growing out of it get in the way.

Choose Leaves and drag the divider to the right edge. The gold color marks surfaces in a band of distances centered 1.5 meters in front of the camera. Look at the long leaf cutting across the grip. Now move the divider left. The leaf is still there, but its gold color disappears. The leaf never took part in the second drawing.

Choose Sword. The band is just as thick, but its center is now 5.2 meters away. Sweep the divider back and forth across the blade. On the scene side the stone wins. On the selected side you can follow the blade right down behind the planter. The stripes tell you which parts are hidden. Turn Depth tint all the way down to see the picture the player would have seen without our help.

Select Isolate to see the difference between the two depth readings. Find the blue part of the grip. Now find the orange patch where the leaf crosses it. Turn the camera to the right until the leaf clears the grip. Watch the orange patch shrink. Moving the distance band in this view does nothing. You’re looking at the difference itself, before we choose what to highlight.

## Where does the glowing line come from?

Neither depth picture contains a glowing line. To make one, the game can look a few pixels to either side of the spot you tapped. If the chest is present here and missing just next door, you’re at its edge. Because you’re using the picture that left out the rock, that edge continues all the way around the chest.

You can now combine two decisions. The edge test tells you where to draw the line. The comparison with the ordinary picture tells you where it might be useful to show it through an obstacle. A game might draw the hidden part in blue and leave the visible lid alone.

What if a health potion also needs a line, this time in red? Knowing that something is six meters away won’t tell you whether it’s a chest or a potion. You could give each kind of object a small identifying number. That’s a job for a related feature called a stencil buffer.
