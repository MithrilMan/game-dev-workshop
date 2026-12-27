## More displayed frames than simulation updates

Suppose two rendered frames show a car at different positions. A frame generator estimates an intermediate picture using evidence such as motion vectors and changes in the images. Displaying that picture between rendered frames can make the car’s travel appear smoother.

Follow the background uncovered behind the car and the speedometer drawn over it. Those regions require different treatment from the body of the car. A generated frame contains no new game simulation step. Measure responsiveness separately from displayed frame rate, especially when the underlying render rate is low.
