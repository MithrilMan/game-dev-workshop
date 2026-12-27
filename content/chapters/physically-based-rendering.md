## What stays the same when the light changes?

Imagine a copper kettle, a chalk cup and a glass marble in the same kitchen. Carry them outside. All three change appearance immediately. The copper now reflects a strip of sky, the chalk looks cooler and the marble bends an image of the garden. You still recognize the materials. Preserving that identity under different lights is the point of physically based rendering.

The renderer starts with a budget of incoming light. Some can reflect at the surface, some can enter the material and some can be absorbed. In a passive material the outgoing light cannot keep growing with each bounce. A physically based model ties the competing responses together so a stronger surface reflection leaves less energy for light traveling into the body.

## A painted chip is two materials

Look closely at a scratched metal tool. The intact paint behaves like a nonmetal even though steel sits underneath it. An exposed chip can be metallic. A material mask describes where each response belongs. In a common metalness workflow the base color of paint describes its diffuse color, while the base color of bare metal tints its reflection.

Roughness answers a separate question. A polished steel handle and a sandblasted one can both be metallic. Many tiny surface orientations spread reflections on the sandblasted handle. The bright shapes become harder to recognize even when plenty of light still returns to the viewer.

## Read the studio like an experiment

In the temple, keep the camera still and watch the gold guard on the sword. Lower Metalness while leaving Roughness alone. Does it look more like yellow paint? Now restore Metalness and raise Roughness. The reflection spreads over the guard without turning it into paint.

Try Isolate. This view removes the direct and hemisphere lights so you can inspect the contribution of the room, including indirect diffuse light. Turn Environment down to zero. The guard goes dark, while the cyan gem still emits light of its own. The Specular column in the breakdown above shows a different separation. It picks out just the surface reflection under direct lights.

A studio reflection is part of the evidence. A smooth metallic object under a nearly black environment may appear black even with a correct material. Give it something bright to reflect before changing its base color. A stylized game can use the same principle with hand-painted colors and exaggerated lighting.
