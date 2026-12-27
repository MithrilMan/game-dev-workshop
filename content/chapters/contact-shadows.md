## The gap under a boot

Stand a character in strong sunlight and zoom in where the boot meets the road. A conventional shadow map may miss the last few millimeters because of its sampling scale or the offset used to avoid self-shadowing. The resulting bright slit makes the boot appear suspended.

A short screen-space search towards the light can find an intervening sole and repair that slit. Follow the shadow direction while rotating the sun. Unlike broad environmental darkening, this contribution depends on a particular light. Geometry absent from the depth image remains a blind spot.
