## The animation was fine on the studio floor

Imagine recording an actor walking across a flat room. You have the rhythm of the strides, the swing of the arms and the little shift of weight as each foot lands. Play that motion on a game character and the walk looks convincing. Then the player steps onto a curb.

For a moment, one foot belongs on the pavement and the other is still on the road. Move the entire character up to clear the curb and the lower foot floats. Keep the character down and the higher foot cuts into the pavement. The two feet need different answers.

## Find the stone first

A game can send a short, invisible line down toward the ground near the place where the boot is about to land. When the line hits a step, the game gets a point on the surface. This kind of query is often called a raycast.

Raise the step in the drawing. Watch the sole on the unadjusted side disappear into the stone. On the other side, follow the gold probe down to the tread, then look back up at the knee. Something had to give to get the sole onto that step.

## Work backwards from the boot

You know where the hip is and where you want the foot to end up. The thigh and shin have fixed lengths. Which way should the knee bend to join them? Solving for the joints from a desired end position is called inverse kinematics, usually shortened to IK.

There’s a small but important distance between the bottom of the boot and the ankle joint. If you send the ankle itself to the stone, the sole will end up buried. Changing from slippers to heavy boots is a good way to catch a mistake in that offset.

Now try Downhill sole and Uphill sole. The step height stays at 42 centimetres. Watch the arrow that sticks out at a right angle to the surface. That direction is called the surface normal. It helps the game turn the shoe so the toe and heel can both meet the slope. The live example gives the leg a known surface and keeps the foot planted throughout.

## What counts as standing still?

Try standing on an escalator. Your foot moves across the room, yet you’d be alarmed if it moved across the step. That’s the next problem a game has to solve once a boot has landed.

In the moving tread exercise, find the diamond on each step. Compare ticks 0, 6 and 12. Both boots start in the right place and both line up again at the end. Stop halfway. Which boot actually stayed planted?

One version holds the boot at a fixed point in the room. The other remembers where the boot landed relative to the step and carries that point along as the step moves. Set Tread to Stationary and the difference disappears. This is what animators mean by locking a foot to its support.

## When can you let go?

The player asks to turn just after the boot lands. A game that picks recorded poses to match the requested motion might already have found a good turning animation. Does that mean the planted foot should swivel immediately?

The exercise runs at 60 ticks per second. With a search every six ticks, a turn requested at tick 1 can be selected at tick 6. The boot stays planted until tick 12. Try a turn that lasts only through tick 4. The slower search misses it entirely. Searching every tick catches it, but the boot still lifts at the same time.

A real game could remember a brief request or break the step early to make a dodge feel quicker. When you see a boot slide, pause just before it happens. Was the ground wrong, did the support move, or did the character try to turn while the foot was still carrying weight? Each one calls for a different fix.
