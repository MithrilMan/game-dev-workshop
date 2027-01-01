## Tell the game where the star lives

Imagine a sheet divided into four equal cells. A square on screen would normally read a texture from one edge to the other. To show just one icon, it needs to read half the width and half the height, starting at the correct corner of the sheet.

The pair of numbers that tells the renderer where to look is usually called a UV coordinate. Change Atlas cell and follow the outline on the sheet. Watch which icon appears on the square beside it.

## Leave some breathing room

In the drawing, increase Sprite gap. You can move the pictures apart if there's room left at the outside edges. What if the size of each cell has to stay fixed?

Try Tight packing and Reserved space with the star selected. The sheet is 256 pixels across. Each cell gets 128. Reserve 20 pixels on each side and the picture has 88 pixels of width left. The preview shows the entire cell, so you can see exactly what that space costs.

## Why a gap can still leave a fringe

To draw a small icon the renderer may average colours over a patch of the sheet. A patch near the border can include a neighbouring icon or the dark gap itself. Smaller stored versions of the sheet, called mip levels, can already have those colours mixed together.

One solution is to extend the edge colours of each picture into its margin. The study shows the space you'd reserve, leaving it dark so you can see it. Before shipping the inventory, inspect the smallest menu size. That's where a clean full-size sheet can give you a nasty surprise.
