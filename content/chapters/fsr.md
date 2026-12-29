## Ask which FSR operation the setting controls

A menu offering FidelityFX Super Resolution can refer to different techniques. The original spatial upscaler uses the current image. Temporal upscaling methods also use earlier observations, motion information and scene data to reconstruct detail at a higher output resolution. Frame generation is a separate operation.

Compare the same moving railing and translucent smoke with the exact implementation and internal resolution recorded. A motion vector may accurately track the wall behind the smoke while saying little about the smoke itself. Integration choices for such changing regions can visibly affect the final image.

## Why a cloud can inherit a wall’s history

A shop wall fills a pixel for several frames. A translucent puff of smoke drifts across the same location. The current color now combines the wall and the puff, but there may be only one depth and motion value describing the wall. Aligning the old image using that motion value retrieves a stable picture of the wall, with no evidence of the new smoke.

In a temporal FSR integration that supports it, a reactive mask lets the game identify pixels whose appearance may have changed too much to rely heavily on old samples. In the diagram, follow this extra input into the temporal path. A stronger response can make the smoke arrive promptly while also reducing the stability of fine lettering visible through it. In the road study, look for the old cyan exhaust to the left of the bumper. The mask replaces that stale glow with the current plume. Its shape and blend weights are illustrative.

## Make the comparison fair

Record the same puff in front of a brick wall and then against open sky. Keep the output dimensions, scene resolution, exposure and sharpening fixed where possible. If a trail follows the smoke only over detailed scenery, investigate how the translucent layer is represented before increasing sharpness.

A spatial upscaler can be judged from the current input alone. For a temporal path, include the frames immediately after a cut and the later frames after the view settles. Record any frame generation setting separately from the upscaling method.
