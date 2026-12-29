## Search a picture as if it were a scene

Start at a visible surface and project a candidate path into the camera image. Compare the path’s depth at successive locations with the visible depths stored there. A crossing can suggest an intersection useful for a reflection, a shadow or an indirect lighting estimate.

A depth image normally gives the front surface at each pixel. It says little about the thickness of that object or the room behind it. A generous thickness tolerance catches more potential hits but can stretch thin railings into solid barriers. Test a foreground fence against a distant background.

## A puddle searches for a shop sign

Imagine a reflection ray leaving a puddle and heading towards a bright sign across the street. Projected onto the screen, its path runs up several rows of pixels. At one sample the ray lies in front of a visible shop wall. A few steps later the ray lies behind it. Somewhere between those samples it may have met the wall.

In the live depth strip set Ray slope to 60% and compare three steps with 35. The coarse samples straddle the narrow ridge without landing inside it. The closer spacing finds a point just behind its front surface, within the accepted thickness. A renderer can revisit the interval with smaller steps to locate the crossing more closely. At a likely hit it can use scene color already available there. This is especially attractive when the visible surface carries detailed material shading that would be expensive to reproduce.

## The sudden step at a bollard

Place a narrow bollard between the viewer and the shop. The recorded depth jumps from a far wall to the near post at its outline. The ray can go from in front of the wall to behind the post without ever hitting either one. A thickness rule helps reject some false crossings.

Pan until the sign leaves the frame while the puddle stays visible. Taking finer steps inside the picture cannot recover the missing letters. A renderer can fade an uncertain reflection towards a probe or trace against another scene representation when the screen search runs out of evidence.
