## A mirror, a minimap and a trail of footprints

A rendering pass can make an image that another pass consumes. A minimap displays a second camera’s view. A mirror uses a reflected viewpoint. A footprint system can instead draw small stamps into a persistent texture and let snow sample the accumulated result.

Decide what should happen to the previous contents before drawing. A camera view normally replaces them. Footprints depend on preserving them. If each update must read yesterday’s marks and write a new result, alternating between two targets avoids reading and overwriting the same image in one operation.
