## Paint and steel can share one panel

A painted steel door contains two different visible surfaces. Light hitting intact paint mostly interacts with a nonmetal coating. At a deep scratch it reaches bare steel. A metallic mask tells the shader which interpretation of the base color to use in each place.

Try widening the scratch without touching roughness. The reflection changes character even if its sharpness stays similar. Intermediate values often appear because a pixel covers both paint and steel, especially at distance. A uniformly gray mask is a poor shortcut for making an ordinary painted object look shinier.
