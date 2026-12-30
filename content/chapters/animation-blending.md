## What would you draw in the missing frame?

Imagine an animator has handed you two short loops. In one, the courier walks at a comfortable pace. In the other, she’s running flat out to catch the last ferry. Freeze both loops just as her right leg reaches forward.

If you had to draw her hurrying without quite breaking into a run, you’d have a good starting point. Let that leg reach a little farther than it does in the walk. Bend her elbows more. Tip her body forward, but keep her a little more upright than she is in the sprint.

The game can do much the same thing with the character’s skeleton. An animation clip tells it how to position and turn the bones at any given moment. Take a single instant from a clip and you have a pose. With a pose from each clip, you can work out a new one somewhere in between.

## What exactly is halfway?

In the experiment, the courier on the left always walks. The one on the right always runs. You’re in charge of the one in the middle.

Choose All walk. Follow the turquoise leg from the hip down to the knee. At this point in the stride, the thigh points 22 degrees forward from vertical. Choose All run and the middle courier’s thigh now points 52 degrees forward, just like the runner’s.

Set Run weight to 50%. Half the difference between 22 and 52 is 15 degrees. Add that to the walk and you get 37 degrees. Look at the reading below the couriers. You’ve just done the same calculation as the game for one joint.

The word “weight” tells you how much influence each pose has. At 50% the two clips get an equal say. The knee has its own bend, and the ankle moves along with the bones above it. That’s why halfway between two thigh angles doesn’t necessarily put the boot halfway between the two places it used to be.

Press Play. Both clips advance and the game keeps making that calculation with a fresh pair of poses. You can change the weight as they move. Try easing into the run over a couple of steps. Then try going from one extreme to the other as fast as you can. There’s the jump we saw on the bridge.

## They both start on frame one. Is that enough?

Suppose the first frame of the walk has the right foot in front, but the first frame of the run has it behind. You’ve asked the same leg to swing in opposite directions. A perfectly good average of those two poses can give you a courier who barely takes a step.

The diagram uses the same legs as the experiment. We’ve fixed the hips so you can watch the angles. Leave the mix at equal weight and slide the run ahead by half a stride. What happens to that 37-degree angle?

## A courier who shuffles when she should be speeding up

At the end of the slider, the walking thigh still points 22 degrees forward. The running thigh points 20 degrees back. Their average is just one degree forward. If you saw that little shuffle in your game, making the transition last longer could leave the character shuffling for longer too.

Instead, line up the moments when the same foot lands in both clips. A walk might take a full second to come back to that foot. A run might take only six tenths of a second. A quarter of the way through each loop is 0.25 seconds into one and 0.15 seconds into the other. That fraction of a repeating movement is its phase.

In the 3D experiment, move Phase from 25% to 75%. Both couriers switch their leading foot together. We’ve slowed the loops to the same pace so you can see the relationship. In a game you can vary how quickly they play as well as how much each one contributes.

## What if she needs to wave at the ferry?

You could animate a walk with a wave, then a jog with a wave, then a sprint with a wave. You’d have three more clips to make every time you wanted her to do something different with her hands.

Another option is to let the walking and running clips keep control of the legs while an extra clip takes over the waving arm. Animators call the selection of bones affected by that layer a mask. Let the wave influence the shoulder and a little of the upper spine too, and the courier can turn toward the boat without interrupting her stride.

One last thing to check on the bridge. The couriers in our experiment all stay in one place. Your character has to get somewhere. If she takes longer steps but the game still moves her forward at walking speed, her boots can skate backward across the boards. Once the poses look right, watch where those boots land.
