## Two photographs and a missing moment

Imagine taking two photographs of a ball. In the first it’s on the left of a ledge. In the second it’s farther to the right, at exactly the same height. Where was it halfway between the photographs?

If it rolled along the stone at a steady speed, you could put it halfway across and be exactly right. But what if the first picture caught it just as it bounced off the ledge, and the second caught it when it landed again?

Try the slider in the drawing. At the start and the end, the pictures agree perfectly. In the middle they disagree by the entire height of the bounce. The two photographs alone can’t settle the question.

## Why you can’t just fade one picture into the other

Try First instant in the driving example. The two halves show the same car. Now choose Halfway. Count the cars on each side.

On the left, each picture contributes half of its color at every spot on the screen. In the first picture the road was empty where the second car appears. Mix the two and you can see the road right through the car. You get two ghosts and neither is in the place you wanted.

On the right, the example knows how far the car moved. If the car travelled eighteen pixels to the right, the halfway picture would put it nine pixels to the right of its starting point. Try taking Travel down to zero. Why do the two methods suddenly agree?

## Where does the motion come from?

Our example gets a considerable head start. It has the car and the road separately and knows exactly where to put the car. A frame generator working on a busy street has a harder job.

The engine can supply motion vectors, little arrows that describe how points on a surface moved between views. A generator can also compare the images themselves to estimate how visible patterns travelled. That second technique is called optical flow. With a good estimate you can move corresponding details toward one another before combining the images.

Look at the patch of road that comes into view behind the car. There’s no matching patch in the earlier picture because the car was in the way. Or think of a bright glint that appears only halfway through a turn. Like the bounce, it might leave no trace in either picture.

## What does the frame counter tell you?

At a steady 60 rendered frames a second, consecutive pictures are about 16.7 milliseconds apart. Fit one extra picture evenly into each gap and the screen can show a change about every 8.3 milliseconds, provided the whole system and the display can keep up.

The important word there is “show.” To estimate the middle picture from both neighbours, the generator needs the later one available. The game has to schedule when those pictures reach the screen. Meanwhile it has its own schedule for reading the brake pedal, working out how the tyres respond and rendering the result.

Try judging the same corner twice. Watch a replay and follow a fence post as it crosses the screen. Then drive the corner yourself and brake at the post. How smooth the fence looks and how quickly the car responds are both worth knowing. A single frame counter can’t answer both questions.
