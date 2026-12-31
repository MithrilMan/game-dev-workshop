## Try the reach yourself

Imagine a mug on the far side of a desk. Keep your back against the chair and reach for it. If the mug is just beyond your fingertips, what do you do? Chances are you lean forward a little. Your arm hasn’t grown. You’ve moved the point where it starts.

An animator can give a game character the same problem. The lever is at a known spot in the world. The hand should end up there. Working backwards from the hand to find a suitable elbow and shoulder pose is called inverse kinematics.

If the shoulder stays in one place, there’s a limit to what the elbow can do. Once the arm is straight, the only way to gain more reach is to involve another part of the body.

## Watch the feet while the hand moves

In the drawing, look at the gap between the hand and the gold target. Now move Body shift, but keep your eye on the two feet. They stay on the same spots. The knees change shape as the hips move over them. By the time the hand reaches the target, both legs have helped.

Imagine simply sliding the entire character toward the lever instead. You’d close the gap too, but both boots would skate across the ground. That’s why the feet matter even when the only thing you want to animate is a hand.

## What does the solver get to choose?

Think of the hand and each foot as having a little handle. Ask the solver to put the hand on the lever and leave the other two handles exactly where they are. Then tell it which joints can move and how readily they should give way.

A character in a rigid breastplate might have very little freedom to bend through the back. A gymnast could fold at the waist. Even with the same reach and the same foot positions, those characters should look different.

The live model gives you one part of that choice. Start with Hips locked. Both feet have to stay on their blocks and the shoulder stays where it is. The pink line shows how far the hand falls short. Switch to Hips free. Follow the back leg as it straightens and check the new distance below the figure.

## Why is there still a gap?

At the farthest setting the lever is deliberately out of reach. The hips can move toward it only until the back leg runs out of length. Moving any farther would require a foot to leave its mark or a leg to stretch.

Leave Hip freedom high and slowly bring Reach down. Watch for the moment the gap closes. Keep bringing the lever closer. Eventually the hip shift falls to zero. Bending the arm is enough again.

The example tries a series of sideways hip positions, rules out those the legs can’t reach and weighs a smaller hand gap against the effort of moving the hips. It then bends the limbs to fit. Everything happens in one plane. A full rig could also twist the chest, roll a shoulder forward or let a heel rise.

## When should she take a step?

Go back to the character in the illustration. Imagine the lever is heavy enough that she has to pull it toward her. Getting a fingertip to touch it is a poor test of whether she can do that.

You might want her to step nearer, plant the front boot and take a proper grip before she pulls. The solver can help her meet those new targets. Choosing to give up the old foothold is what makes the action look intentional.
