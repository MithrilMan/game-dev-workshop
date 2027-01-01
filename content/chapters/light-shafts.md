## Start at the dark end of the beam

A shaft seems to start at a high window and travel down to the floor. To make one from a picture, try asking the question the other way round. Pick a dark pixel down by the steps. Is there a bright opening between that pixel and the sun?

You could lay a ruler across a screenshot and check. If you did the same thing a little farther down the ruler, you’d find the same opening again. Brighten all the pixels that find it and a streak starts to appear.

## Which pixel should light up?

Take Shaft gain down to zero. Find A in the drawing and follow the dotted line back up towards the lamp. The larger ring marks the place where your search crosses the row of slits. What’s inside the ring? Make the same trip from B.

Raise the gain and check your prediction in the second picture. A lies under a slit along the direction of the search. B lines up with a solid divider. Both points are well below the openings. The difference comes from what each search found on the way up.

Because the lines all point towards the same centre, this family of image filters is often called radial blur.

## Try it with an uneven skyline

Choose Tree mask in the live example. Find a treetop near the bright disc. Switch to Radial streaks and trace the dark wedge that continues away from that tree. Move Sun X slowly. The trees stay planted, but the direction of the search changes and the wedges swing across the picture.

Here the program uses a separate image that marks sky and trees. For each pixel it checks 32 places along part of the line towards the sun. A sample over open sky contributes light. One over a tree contributes none. The result depends on how many openings the search encounters and where they fall along the line. That’s a little more involved than the single row of slits in the drawing.

## Walk out in front of the trees

Imagine a guard raising a shield close to the camera. If the filter looked for brightness in the finished picture, a glint on the shield could stretch into a shaft of its own. Using the separate sky image avoids that mistake.

But where should a shaft end when the shield passes in front of it? Those 32 samples contain no distances. For a shot where someone actually walks through a beam, it can be worth calculating which parts of the air are lit at different depths. The God Rays study lets you try that second approach.
