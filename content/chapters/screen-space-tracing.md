## Search a picture as if it were a scene

Start at a visible surface and project a candidate path into the camera image. Compare the path’s depth at successive locations with the visible depths stored there. A crossing can suggest an intersection useful for a reflection, a shadow or an indirect lighting estimate.

A depth image normally gives the front surface at each pixel. It says little about the thickness of that object or the room behind it. A generous thickness tolerance catches more potential hits but can stretch thin railings into solid barriers. Test a foreground fence against a distant background.
