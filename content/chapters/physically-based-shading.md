## What the shader does with the artist’s numbers

An artist supplies base color, metallic and roughness for a brass buckle. At a visible point the shader combines these parameters with the normal, the direction towards the light and the view direction. Its reflection model determines how much radiance is sent towards the camera from that direction.

A surface model can handle energy and angles consistently yet still produce an unconvincing image if the lighting or exposure is implausible. Test the same buckle in several environments. Physically based shading is one part of a rendering workflow that also includes material acquisition, illumination and display.
