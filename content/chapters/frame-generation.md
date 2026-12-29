## More displayed frames than simulation updates

Suppose two rendered frames show a car at different positions. A frame generator estimates an intermediate picture using evidence such as motion vectors and changes in the images. Displaying that picture between rendered frames can make the car’s travel appear smoother.

Follow the background uncovered behind the car and the speedometer drawn over it. Those regions require different treatment from the body of the car. A generated frame contains no new game simulation step. Measure responsiveness separately from displayed frame rate, especially when the underlying render rate is low.

## Halfway is a prediction

A car moves eighteen pixels between two consecutive rendered pictures. Under steady motion, an intermediate image halfway through the interval would show the car nine pixels farther along. The gold figure in the diagram uses this same assumption. In the road study, set Between frames to 50%. The left side averages pictures without moving their contents and shows two faint cars. The right side uses the known travel of an isolated car layer to position a single car. A practical generator must estimate correspondence from the inputs it receives.

Estimating where pixels travel lets a generator bring corresponding details together. A rotating wheel is a harder case than the car door. Several nearly identical spokes can appear at the same locations after a turn, making the apparent motion ambiguous. A sparkle visible only between the two source pictures may leave no evidence in either one.

## Count the intervals as well as the pictures

Imagine rendered pictures arriving at a steady sixty per second. They are about 16.7 milliseconds apart. Filling every gap with one evenly spaced extra image would give a display interval of about 8.3 milliseconds, assuming the system can sustain that schedule and the screen can show it.

The moment a steering input reaches the game still depends on input sampling, simulation, rendering and presentation. A method that needs both pictures to estimate the midpoint must also schedule their availability. Watch a smooth replay to judge motion, then drive the same corner yourself to judge response.
