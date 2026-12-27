## A painted answer to a lighting question

Imagine a strip of paint with navy at one end, warm red in the middle and pale gold at the other. The shader measures how a surface faces the light and uses the result as a position along that strip. A lip of red can now appear exactly where light turns into shadow.

Make the red interval twice as wide. The transition covers more of a curved object even though the lamp has stayed put. Hard boundaries in the strip give bands, while filtering between colors softens them. Check which end represents shadow before painting a ramp for a new shader.
