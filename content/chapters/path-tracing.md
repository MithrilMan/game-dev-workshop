## Why a still picture gets cleaner as you wait

One camera path may hit a table, bounce towards a wall and eventually sample a lamp. Another may reach a dark ceiling. Each path contributes evidence about the light reaching the pixel. Averaging many appropriately weighted samples gives a more stable estimate of the scene.

Small bright sources and glossy indirect paths can make rare samples disproportionately important. In ordinary independent Monte Carlo sampling, reducing typical noise by half takes roughly four times as many samples. Better sampling strategies try to spend more paths on the directions that contribute useful light.
