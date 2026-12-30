import type { Lesson } from '../contract'
type Axis = Lesson['controls'][number]
const percent = (label: string, value = 65): Axis => [label, 0, 100, value, '%']
const angle = (label: string, value = 24, limit = 70): Axis => [label, -limit, limit, value, '°']
function lab(first: Axis, second: Axis, observation: string, method: string): Lesson {
  return { controls: [first, second], observation, method }
}

export const lessons: Record<number, Lesson> = {
  1: lab(
    percent('Shape contrast', 78),
    percent('Head size', 40),
    'Start at zero contrast, then exaggerate the shoulders while keeping both helmets identical. Which explorer looks ready to hold a doorway and which looks ready to sprint?',
    'Boxy shoulder guards widen one silhouette. Tapered plating narrows the other. The impression depends on pose and context.',
  ),
  2: lab(
    percent('Arm extension', 72),
    ['Turn', 0, 90, 20, '°'],
    'Extend the spear. Turn slowly until its shaft merges into the helmet. Keep turning and look for the gap to reopen on the other side.',
    'The same meshes are rendered in solid ink against a luminous panel. Depth collapses when a weapon lines up with the torso.',
  ),
  3: lab(
    percent('Plane separation', 75),
    percent('Path brightness', 80),
    'Lower separation and follow the trail to the tower. Can a bright route guide you even when the mountain layers merge?',
    'Unlit gray materials group a landscape into large depth planes. The numbers are assigned gray values from 0 to 255.',
  ),
  4: lab(
    percent('Warm arrival', 88),
    percent('Midpoint darkness', 65),
    'Look at the last window. Which ending makes its light easier to pick out? Keep that ending and take the storm away with Midpoint darkness.',
    'These are three painted plans for a level. Each slider blends colors in a single panel. The window has the same amber paint throughout. The sky and hillside change together, without a lighting simulation.',
  ),
  6: lab(
    percent('Tower gap', 54),
    ['Viewer shift', -100, 100, 16, '%'],
    'Frame the glowing beacon between two towers. Now shift the viewpoint until a wall swallows it.',
    'Near and far layers slide by different amounts to approximate lateral parallax. The opening is a shape made entirely by its neighbors.',
  ),
  11: lab(
    percent('Worn edges', 72),
    angle('Key light', -40),
    'Move the key light from one side of the chest to the other. Each painted chip darkens with its plank, yet its pale edge always sits above a dark stroke.',
    'A brush-like texture is drawn procedurally on each plank. The strokes mimic authored wear and stay fixed to the UVs.',
  ),
  12: lab(
    angle('Catchlight angle', 30),
    percent('Star shape', 84),
    'Compare the soft reflection on the left with its stylized twin. Move the light and sharpen the star without changing the iris.',
    'A shader places both marks in eye coordinates and blends a soft spot with a four-point star. It is an art-directed response to a light control.',
  ),
  14: lab(
    ['Shell offset', 0, 18, 8, ' mm'],
    angle('Object turn', 22),
    'Set the offset to zero and restore it gradually. Find the new border around the object and check which internal details lack a line.',
    'An expanded mesh renders only its back faces in ink. Each unit represents ten centimeters. The method follows the silhouette and cannot trace paint boundaries.',
  ),
  18: lab(
    percent('Team paint', 60),
    ['Squad hue', 0, 290, 170, '°'],
    'Shrink the team paint on all three drones. Does the center drone still read as the outsider? Follow the crest and shoulder panels.',
    'A shared tint changes selected panels on two chassis. The opposing hull uses a fixed coral accent and its own crest. Nearby hues can still conflict.',
  ),
  19: lab(
    percent('Color overlap', 82),
    percent('Symbol size', 75),
    'Look for the two neighboring rival towers. How small can the marks get before you have to stop and look closely?',
    'Each row shows six flags from two teams in the same order. Color overlap moves the allied cloth from turquoise to the orange used by rivals. This removes one clue without trying to reproduce any particular person’s vision.',
  ),
  20: lab(
    ['Target bearing', -135, 135, 62, '°'],
    ['Elevation', -65, 65, 21, '°'],
    'Move the objective beyond a corner of the viewfinder. The arrow remains inside the frame and rotates toward the missing target.',
    'A front-facing target uses perspective division. Off-screen directions intersect a safe rectangle. Behind the camera the arrow uses the lateral direction without dividing by negative depth.',
  ),
  23: lab(
    percent('Brush radius', 48),
    ['Push or pull', -100, 100, 75, '%'],
    'Pull up the center of the clay, then press a crater into it. Widen the brush and watch which straight lines bend inside the turquoise ring.',
    'A radial falloff displaces densely sampled vertices on a clay tablet. The ring marks the tool footprint. The operation has no remeshing or volume preservation.',
  ),
  24: lab(
    ['Radial edges', 6, 32, 14, ''],
    percent('Eye opening', 62),
    'Narrow the eyelid. Which edges follow the opening and which run across it? Reduce the radial edge count to expose the coarse corners.',
    'The gold triangles on the left cross the aperture. The turquoise quad loops on the right follow the moving lid over a fixed iris. This is a geometric sketch of a blink.',
  ),
  25: lab(
    ['Refinement', 0, 4, 2, ' passes'],
    percent('Corner support', 45),
    'Compare the control cage and the refined body. Bring support rings close to the ends to hold a sharper shoulder.',
    'Catmull–Clark face, edge and vertex rules refine a closed quad cage. Finite iterations approximate the limit surface. The original points remain visible at left.',
  ),
  29: lab(
    percent('Camera spacing', 60),
    ['Feature error', -10, 10, 3, '°'],
    'Set feature error to zero. The coral ring should surround the gold point. Add a small error, then widen the camera spacing and watch the gap.',
    'Two camera rays intersect in a horizontal slice. Only the right bearing is perturbed. The diagram zooms out for distant intersections. Real reconstructions estimate many correspondences and poses.',
  ),
  30: lab(
    ['Engine pairs', 1, 3, 2, ''],
    percent('Exploded view', 44),
    'Separate the ship into its canopy, fins and engine pods. Assemble a light courier and a heavier tug from the same parts.',
    'Mirrored pod pairs attach at regular sockets. The modular kit illustrates reuse and clearances without testing thrust or flight.',
  ),
  31: lab(
    ['Trim band', 1, 3, 2, ''],
    ['Repeat count', 1, 8, 4, '×'],
    'Pick a strip on the sheet at left. The same strip runs along the parapet and two side posts. Change repeat count to spot the seams.',
    'Each trim samples the same narrow interval along V. Scaling U repeats the motif. The shorter posts fit the same count by compressing each copy.',
  ),
  32: lab(
    ['Atlas cell', 1, 4, 3, ''],
    ['Gutter', 0, 20, 6, ' px'],
    'Pick an icon in the shared sheet. Compare its large crop on the right while changing the distance between icons.',
    'Four procedural icons share a 256-pixel texture. A second mesh uses UVs from one cell. The dark gap shows reserved spacing only, without mip-safe edge extrusion.',
  ),
  34: lab(
    angle('Lamp angle', 36, 62),
    percent('Right roughness', 65),
    'Look at the white spot on the left ball. Can you make the other ball match it? Move the lamp and see if they still match.',
    'A shader adds the red diffuse reflection to a white highlight using a modified Phong model. Each angle in the readout measures how far you can look away from the mirror direction before the glossy part drops by half. Both balls receive the same directional light and a faint fill. The slider sets the shape of the peak in this example. Engines can use different roughness scales.',
  ),
  42: lab(
    angle('View tilt', 48, 72),
    ['Depth samples', 2, 48, 18, ''],
    'At zero tilt both rings frame mortar. Tilt the view and watch the gold dot in the right cross section climb the side of a brick. Try two depth samples to see where it misses the surface.',
    'Below each wall is a magnified slice through the gold marker. The left lookup goes straight down. The right shader steps along the view ray and interpolates between samples at the first crossing. Only texture coordinates shift.',
  ),
  44: lab(
    percent('Thread contrast', 94),
    ['Weave repeats', 4, 40, 10, ''],
    'Look inside the gold disk. Reduce Weave repeats to four to see the strands cross. Now turn Thread contrast down to zero. Can you tell the banners apart?',
    'Both banners use one print and the same folds. The right one also samples a repeating 64 × 64 grayscale texture. The shader multiplies the print by a brightness value at each crossing. The graphics card filters the weave with mipmaps as it gets smaller. The fibers have no physical thickness.',
  ),
  45: lab(
    ['Blend exponent', 1, 16, 5, ''],
    ['Texture scale', 2, 12, 5, '×'],
    'The three projection directions have different tints. Tighten the blend on the curved stone and watch the transition bands shrink.',
    'A fragment shader samples three axis planes and normalizes powered absolute normal components. Diagnostic tints expose the weights.',
  ),
  46: lab(
    ['Mask channel', 1, 3, 2, ''],
    percent('Feature size', 58),
    'Choose Metalness. Follow the center dot as you shrink Feature size. Why does it change color on the left while staying white on the right? Try channel 2 to find out.',
    'We write three masks into one 255 × 255 data texture. Each panel reads it once per pixel. The right view copies just one channel into all three display colors. Feature size rebuilds the texture. Changing Mask channel only changes the readout. The texture is uncompressed.',
  ),
  47: lab(
    ['Bake size', 4, 96, 48, ' px'],
    angle('Light direction', 40),
    'The left tile shows encoded normals. Turn the light on the right and look for the relief that survives a tiny bake.',
    'The CPU estimates each slope from neighboring height samples and stores the normal in RGB. A flat tile uses those directions for shading. There is no mesh projection cage.',
  ),
  48: lab(
    percent('Paint loss', 47),
    percent('Dust cover', 30),
    'Chip away the teal coating until bare steel shows. Add dust and watch it cross the paint boundary.',
    'Two independent noise masks mix metal, enamel and dust in order. The graphic shader blends colors only, without a layered reflection model.',
  ),
  49: lab(
    percent('Knot distortion', 81),
    ['Growth bands', 3, 22, 10, ''],
    'Straight grain goes around a knot when you raise distortion. Increasing the band count tightens growth rings across the entire board.',
    'A warped coordinate drives a periodic color ramp. Fine ripples add irregularity. The function describes a plank surface instead of a biological growth model.',
  ),
  50: lab(
    percent('Diffusion radius', 65),
    ['Light position', -100, 100, 8, '%'],
    'Slide the narrow light across the two wax medallions. The right surface lets red light leak farther than green and blue.',
    'A separate blur width per channel approximates a diffusion profile on the receiving surface. The highlight stays sharp. No internal paths are traced.',
  ),
  51: lab(
    percent('Transmission', 76),
    ['Glass thickness', 1, 35, 12, ' mm'],
    'Compare the bare pattern with the one behind the green slab. Changing thickness removes more red than green.',
    'The shader scales incoming color by a transmission weight and exponential absorption per channel. Flat parallel viewing omits refraction and surface reflections.',
  ),
  52: lab(
    percent('Scattering', 65),
    ['Light offset', -100, 100, -18, '%'],
    'Move the bright disc behind the curtain. Increase scattering until the window bars soften while the broad glow remains.',
    'A disk of offset samples averages a backlit scene on the right. The left stays clear. This screen-space model omits thickness and internal light transport.',
  ),
  59: lab(
    percent('Alpha cutoff', 48),
    percent('Edge softness', 54),
    'The gray source mask stays visible at left. On the right, watch where the checkerboard appears through discarded leaf fragments.',
    'The shader discards samples strictly below the cutoff. At zero even the black background survives. At one only fully opaque samples remain. Softness changes the input gradient.',
  ),
  60: lab(
    ['Sky colors', 2, 10, 4, ''],
    percent('Dither amount', 100),
    'Follow the stripe that meets the top of the mast. Pull Dither amount down to zero and bring it back up. Watch the sky on either side of the mast as you do it.',
    'Each panel has a sky with the colors shown above it. The left sky rounds to the nearest color along the gradient. On the right a repeating grid of four by four pixels changes the point at which each pixel rounds up. The boat, sun, land and sea have their own colors. Zooming enlarges the pixels of the drawing.',
  ),
  61: lab(
    ['Wall modules', 3, 7, 5, ''],
    ['Door position', 1, 7, 4, ''],
    'Move the entrance along the facade and change the number of wall bays. The arch, pillars and parapets still meet at the same joints.',
    'Each bay snaps to fixed sockets. The seven positions run from left to right across the full wall. On shorter walls multiple positions snap to the same bay.',
  ),
  62: lab(
    ['Grid divisions', 2, 24, 7, ''],
    percent('Brush radius', 48),
    'Shrink the green brush, then subdivide the ground. Follow the white vertex dots to see why a coarse mesh produces angular patches.',
    'The CPU assigns colors only at vertices. Rasterization interpolates them over each triangle. A brush can fall entirely between samples.',
  ),
  63: lab(
    ['Block shift', -100, 100, 34, '%'],
    ['Stripe count', 2, 12, 6, ''],
    'Slide the raised blocks along their walls. The left block carries its stripes. On the right they stay registered with the lower wall.',
    'One shader uses local position and the other uses the transformed position in global axes. This illustrates texture swimming when geometry moves.',
  ),
  64: lab(
    percent('Stamp jitter', 80),
    ['Stamp density', 2, 9, 5, ''],
    'Start with the tidy rows at zero jitter. Follow a gold lichen cluster as it drifts across the dotted cell boundary. The entire cluster stays intact.',
    'A seeded set of irregular stamps varies offset, rotation and size on a shared substrate. The complete stamps are drawn on a texture without per-cell clipping.',
  ),
  66: lab(
    ['Gust phase', 0, 300, 90, '°'],
    percent('Bend strength', 68),
    'Scrub the passing gust from side to side. The tips of the reeds move together in patches while their roots stay attached.',
    'A position-dependent sine drives curved blade geometry. Deflection increases quadratically with height. There is no aerodynamic solver.',
  ),
  67: lab(
    ['Walker position', -100, 100, -15, '%'],
    percent('Reach', 59),
    'Move the walker through the reeds. The gold circle marks the ground area under pressure. Increase reach and compare stalks near the walker with those rooted beyond the circle.',
    'Each plant bends away from the contact center using a smooth distance falloff. This instantaneous response has no memory or recovery time.',
  ),
  71: lab(
    ['Noise frequency', 1, 6, 3, '×'],
    ['World offset', 0, 150, 35, '%'],
    'Watch the center seam between tiles. On the upper shelf each block starts its own noise patch. The lower shelf samples one continuous field.',
    'Smooth value noise is sampled in local or shared coordinates. The offset pans through that field while the actual tile boundaries remain fixed.',
  ),
  72: lab(
    percent('Random offset', 78),
    ['Patch count', 2, 8, 5, ''],
    'Compare the regular pebble pattern with the blended version. Increase offsets until the repeating diagonal is hard to follow.',
    'The shader mixes randomly shifted samples using smooth grid weights. It omits histogram correction, so stronger blending can reduce contrast.',
  ),
  73: lab(
    percent('Tint variation', 70),
    ['Patch frequency', 1, 6, 3, '×'],
    'Watch the broad bands of straw and grass change size. The spacing of individual tufts remains fixed.',
    'Low-frequency value noise modulates the color of a repeated grass mesh. This is a material change without an extra shadow term.',
  ),
  74: lab(
    ['Arc length', 15, 160, 103, '°'],
    ['Sticker height', -70, 70, 26, '%'],
    'Move the hazard tape up and down the drum. Extend its arc and watch the same stripes stretch around the painted surface while the rivets stay put.',
    'An open cylindrical mesh follows the barrel with a small radial offset and separate UVs. This opaque strip demonstrates the geometry only. It does not blend into a deferred renderer’s surface buffers.',
  ),
  75: lab(
    ['Page column', 1, 6, 3, ''],
    ['Resident pages', 1, 4, 3, ''],
    'Shift the gold request window over the large texture. Inspect its four slots at right. A missing page replaces detail with a coarse patch.',
    'A CPU model maps resident slots to numbered regions of one texture. Empty slots leave a flat color in the request window. There is no disk streaming or timed eviction.',
  ),
  77: lab(
    ['Bend', -100, 100, 60, '%'],
    ['Road width', 15, 95, 52, ' cm'],
    'Turn the straight road into an S bend. Widen the strip and watch the inside edge pinch near the sharpest turn.',
    'A Catmull–Rom spline supplies sampled positions and tangents. Perpendicular offsets form the two sides. Dashes are spaced by arc length.',
  ),
  78: lab(
    ['Layout seed', 1, 90, 31, ''],
    percent('Path clearance', 55),
    'Keep the seed fixed and increase clearance. Watch pines beside the trail turn into crosses at rejected planting sites. Change the seed to test the same rule on a new grove.',
    'Each trunk needs a minimum distance from the sampled trail centerline. The rule tests planting points only. Branches may overhang the trail and neighboring crowns may overlap.',
  ),
  80: {
    controls: [angle('Viewing angle', 65, 65), percent('Card alignment', 100)],
    observation:
      'Press Play and follow the gold ball. Then try Turn 65° again and lower Card alignment. How much of the picture can you still see?',
    method:
      'The left tree posed once for the picture on the right, with the same camera and lights. Each turntable rotates in place. At full alignment the card turns back by exactly the same angle. The width is measured from the front of the stage. Drag the whole stage to peek behind the card, then press Home on the view to return.',
    cycle: { axis: 0, milliseconds: 5200, once: true },
  },
  81: lab(
    ['Branch phase', 0, 300, 75, '°'],
    percent('Sway', 65),
    'Follow the gold sockets as the branches sway. Each fan of leaves rotates about its own attachment to the trunk.',
    'A vertex shader rotates leaf positions around stored pivots and turns their normals with them. Branches use matching rotations. The pivots and phases come from vertex attributes here, with no hierarchy or exported texture.',
  ),
}
