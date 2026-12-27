## What the shader does with the artist’s numbers

An artist supplies base color, metallic and roughness for a brass buckle. At a visible point the shader combines these parameters with the normal, the direction towards the light and the view direction. Its reflection model determines how much radiance is sent towards the camera from that direction.

A surface model can handle energy and angles consistently yet still produce an unconvincing image if the lighting or exposure is implausible. Test the same buckle in several environments. Physically based shading is one part of a rendering workflow that also includes material acquisition, illumination and display.

## Find the tiny mirrors that matter

Imagine the buckle covered in microscopic reflective facets, each tilted slightly differently. Pick a lamp and a viewpoint. The facets that send the lamp’s reflection directly to the eye face approximately halfway between the directions towards the lamp and towards the eye. The angled facets in the drawing illustrate that selection.

A microfacet model estimates how many suitable orientations are present. It also accounts for the fraction reflected at the interface, known as the Fresnel response. A facet can be correctly angled yet sit in the shadow of a neighbor or be hidden from the eye. Masking and shadowing terms estimate how much of that contribution survives.

## Rotate a polished buckle under a strip light

On a smooth finish, many facets face nearly the same way. The reflection of the strip looks crisp as it sweeps across the buckle. Increase roughness and a wider range of orientations participates. A larger area can now show a trace of the strip while the brightest part becomes less intense.

The wider highlight need not imply that the buckle has gained energy. The light is distributed differently across directions. A broad, nearly uniform sky can make this distinction hard to see, which is why a dark studio with one bright strip makes a useful material test.
