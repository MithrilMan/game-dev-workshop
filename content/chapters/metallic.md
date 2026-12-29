## Paint and steel can share one panel

A painted steel door contains two different visible surfaces. Light hitting intact paint mostly interacts with a nonmetal coating. At a deep scratch it reaches bare steel. A metallic mask tells the shader which interpretation of the base color to use in each place.

Try widening the scratch without touching roughness. The reflection changes character even if its sharpness stays similar. Intermediate values often appear because a pixel covers both paint and steel, especially at distance. A uniformly gray mask is a poor shortcut for making an ordinary painted object look shinier.

## Inspect the same gold color twice

Look at the sphere beside the sword. Set Metalness to zero and find a patch facing away from the bright studio panels. Raise Metalness without changing Roughness. Its color becomes more closely tied to the reflected environment. A region that looked like yellow paint may become surprisingly dark.

Choose Isolate to see the contribution of the studio environment. Compare the same spot on the sphere at both ends of the Metalness slider. The nonmetal can have a bright reflection too. The useful question is where the color of the surface appears. In the metallic case much of the colored return travels with the reflected studio, while the nonmetal has a broader colored body response.

## Read a chip from the center out

Use Bare area in the illustration to reveal the copper. Imagine magnifying the boundary. In an intact area, the shader needs the paint color and a low metal weight. In the middle of the chip it needs the copper’s reflection tint and a high metal weight. If only the mask changes, the metal may inherit the paint’s color.

At distance a single pixel may contain both materials. Filtered maps then supply intermediate values even when the source mask contained only two choices. That approximation can lose the distinct reflections of each layer. Check the transition at several distances before deciding how much fine chipped detail to keep.
