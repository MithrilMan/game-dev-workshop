## Build a campfire as a small system

A campfire has quick upward sparks, rolling flames and smoke that lingers after the flame dims. Separate Niagara emitters let these layers follow different schedules. A user parameter for fire strength can affect all three while each emitter translates it into appropriate spawn counts, sizes or colors.

Trace one spark through the stack. A spawn module assigns its initial velocity. Update modules change that velocity and fade the color over its lifetime. A renderer displays the resulting attributes. If every spark starts correctly but never slows, inspect the update stage before changing its initial speed.
