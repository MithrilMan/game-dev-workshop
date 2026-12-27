## The gap under a boot

Stand a character in strong sunlight and zoom in where the boot meets the road. A conventional shadow map may miss the last few millimeters because of its sampling scale or the offset used to avoid self-shadowing. The resulting bright slit makes the boot appear suspended.

A short screen-space search towards the light can find an intervening sole and repair that slit. Follow the shadow direction while rotating the sun. Unlike broad environmental darkening, this contribution depends on a particular light. Geometry absent from the depth image remains a blind spot.

## Why the gap appears at all

Imagine one square of the main shadow map covering both the heel and a patch of exposed pavement. It has too little information to describe the exact outline of the tread. On top of that, a small bias used to avoid self-shadowing can favor the pavement in a close comparison. Both effects matter most where surfaces nearly touch.

A contact pass can take advantage of a close camera. The boot may cover hundreds of screen pixels, with enough detail to distinguish its sole from the pavement. Testing a short segment towards the lamp in this view can recover a narrow band of missing shadow.

## Lift the heel as a test

Compare the feet in the illustration, then imagine animating the right heel through the start of a step. As the heel lifts, the dark mark should separate from it in the direction set by the lamp. The part under the planted toe should stay attached.

A dark oval permanently fixed to the ankle would move with the heel. It might still help a player judge a jump from far away. Up close that shortcut loses the toe’s changing contact, a clue that can make a careful walking animation feel less grounded.
