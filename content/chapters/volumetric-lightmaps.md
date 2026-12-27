## Lighting the head and boots separately

A tall character stands half inside a low tunnel. The head catches reflected daylight from outside while the boots sit in warm shadow. A three-dimensional field of precomputed lighting can be sampled at different points across the character, preserving that gradient as it moves.

Some systems store denser groups of samples near static geometry, where lighting often changes rapidly. Visualize their spacing around entrances and stairs. A very thin divider may fall between samples and allow illumination to bleed through. The stored field also reflects the scene at bake time.

## Why put samples in empty air?

Climb a stairway with a glowing window at the landing. The baked lighting on each step can describe how bright its tread should be. A character holding a parcel needs a different answer halfway up the flight, in the space above those steps. The parcel may face the window, the floor or the adjoining dark corridor as it turns.

The extra samples in the drawing form a field around the stairs. Each can encode the broad directions light comes from. At a point on the moving parcel the renderer blends nearby samples and uses the orientation of that patch of cardboard to evaluate the diffuse response.

## Spend resolution near the change

Place a bright window in a large warehouse. The open rafters may have almost the same lighting across several meters. Beside the window frame the illumination can change over a fraction of a meter. An adaptive structure can reserve small cells for the latter region.

A uniform grid would need eight times as many cells if the spacing were halved on all three axes. That cost explains the appeal of refinement near geometry. For a test, carry the parcel under a low overhang and watch its top edge. A bright strip sliding through solid material calls for checking sample positions on both sides.
