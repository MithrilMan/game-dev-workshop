## Follow a bounce around the corner

From a visible patch of wall, trace directions into the surrounding scene. A ray might hit a sunlit orange floor outside the camera view. Evaluating light returning from that hit adds a warm contribution to the wall. Many such paths estimate the indirect lighting.

Try the scene with a tiny bright doorway. Most directions miss it and a few contribute strongly, so neighboring samples can disagree sharply. Denoising and reusing samples across frames help stabilize the estimate. Sudden changes then test how quickly old lighting is discarded.
