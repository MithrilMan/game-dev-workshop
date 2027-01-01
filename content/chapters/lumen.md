## What changed when you turned around?

Suppose the statue and the sun stay exactly where they are. Turn just far enough to lose sight of the wall while keeping the statue in view. Sunlight is still landing on the red paint. Some of it is still bouncing across the room. You’d expect that soft red tint to stay on the marble.

Now move a shutter across the shaft of sunlight. This time something really has changed in the room. You’d expect the tint to fade. How can a game tell the difference when the wall is outside the picture in both cases?

## Look past the edge of the picture

A renderer already knows a lot about the surfaces it just drew. Lumen can start by checking that information for a possible hit along a light path. This is called a screen trace. It’s especially useful for details that are right there in the picture.

In the drawing, make View width as wide as it goes. Follow the white line down to the ground and back up towards the tree. Now shrink the view. When the edge cuts across that line, the camera image runs out of information. The tree hasn’t gone anywhere.

Follow the cyan part in the second picture. It shows the job of a fallback trace. Lumen can look for a surface using a separate description of the scene. Depending on the project and hardware, it can use distance fields that describe how close you are to a surface, or hardware ray tracing against triangles.

## Finding a wall is only the first question

Suppose a trace from the statue reaches the wall. What colour is the paint there? How brightly is it lit? Answering those questions from scratch over and over would be expensive.

Lumen keeps information about nearby surfaces in a structure called the Surface Cache. It captures the surfaces from a set of viewpoints called Cards. Think of inspecting an ornate fireplace from several sides. A view from the front might describe most of the stonework very well and miss the underside of the mantel completely.

## Can you brighten a missing sample?

Choose Sparse cache in the live illustration. Look along the row of tabs on the floor. Four of the twelve tabs are gold. Match each one to a strip on the wall behind it. Try increasing Bounce strength. Do the gaps between the coloured strips fill in?

Now choose Full coverage. The red source wall stays the same, but every strip can pick up a tint. Set Bounce strength to zero and watch the tabs. Having information available and getting a strong red contribution are two different things.

The model rounds Coverage target to a whole number of strips. The tabs stand for available information. Real Cards can cover much more complicated areas. This illustration assigns colours directly to the strips so you can examine one limitation at a time. It runs no Lumen traces.

## Try the two changes separately

In an Unreal scene, turn the camera first. If the tint vanishes with the wall, inspect the Lumen Scene and Surface Cache views for the missing surface before you brighten the sunlight. Then hold the camera still and close the shutter. If the tint changes a little after the shutter stops, you have a different question to investigate. How quickly is the lighting updating?
