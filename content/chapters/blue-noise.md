## Why some noise looks less blotchy

Scatter a small number of samples independently and some land in clusters while other areas stay empty. A blue-noise distribution suppresses much of that broad variation while retaining irregularity at fine scales. The resulting error often looks like fine grain instead of slowly varying patches.

Inspect a dim gradient with only a few available brightness levels. A well-chosen threshold texture can distribute the quantization choices across neighboring pixels. Repeating one small tile can reveal a grid. Changing tiles every frame also introduces a separate question about how the noise behaves over time.
