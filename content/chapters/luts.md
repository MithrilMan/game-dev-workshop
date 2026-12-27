## A color recipe stored in a cube

Imagine a cube whose three axes are the red, green and blue components of an input color. Each location stores the output color chosen by a grade. The renderer finds the input’s position and interpolates among neighboring stored samples to approximate the transformation.

A small cube needs little storage but may struggle with steep changes between nearby colors. The input range and color encoding must match the one used when authoring the table. A color-only table also gives identical input colors the same answer wherever they occur in the image.
