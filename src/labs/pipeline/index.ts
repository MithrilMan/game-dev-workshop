import type { Lesson } from '../contract'
import type { Axis } from '../../worlds/lessons'
const pct = (name: string, value = 65): Axis => [name, 0, 100, value, '%']
const count = (name: string, min: number, max: number, value: number): Axis => [name, min, max, value, '']
const lab = (a: Axis, b: Axis, observation: string, method: string): Lesson => ({
  controls: [a, b],
  observation,
  method,
})
const speed = pct('Travel', 70),
  source = pct('Sun position', 68)
const grid = count('Source width', 24, 150, 56)
const exposure: Axis = ['Exposure', -3, 4, 1, ' EV']
const distance: Axis = ['Distance', 1, 20, 11, ' m']
const stages: Axis = ['Frame', 0, 20, 13, '']
export const lessons: Record<number, Lesson> = {
  221: lab(
    pct('Shutter interval', 24),
    pct('Pan speed', 80),
    'Follow the skyline and taillights as the camera sweeps horizontally. Shorten the exposure to freeze both.',
    'The GPU averages 16 translated views of a layered illustration during one exposure. Strong motion reveals the separate taps. A real pan also changes perspective.',
  ),
  222: lab(
    pct('Car travel', 84),
    pct('Shutter interval', 26),
    'Keep an eye on the sharp lane markers while the moving car spreads over them.',
    'Integrate 16 car positions over the same stationary background. Separate layers preserve the newly visible road, which a single velocity buffer cannot always recover.',
  ),
  223: {
    controls: [pct('Shake strength', 100), pct('Timeline', 25)],
    cycle: { axis: 1, milliseconds: 2000, once: true },
    observation: 'The cyan marks stay still. Watch the gold diamond between them as the boulder hits. Use the timeline to step through the impact without playing the animation.',
    method: 'A single vertical wave moves the room relative to the camera. It starts at contact, changes direction and fades out over one second. The readout uses the original frame height before zoom. The stone and chips follow scripted paths. This example leaves out camera roll, collisions and changes in aim.',
  },
  224: {
    controls: [pct('Smoothing', 50), pct('Timeline', 50)],
    cycle: { axis: 1, milliseconds: 4000, once: true },
    observation: 'Press Play and watch the runner’s boots. When they stop, does the bridge stop moving across your screen? The cyan diamond marks the center. The black tick above the runner shows how far ahead they are.',
    method: 'A runner travels six meters in two seconds, then stops for two seconds. The camera moves faster when the gap is larger. Each point of Smoothing adds 4 milliseconds to the time it takes to halve a stationary gap. Zero locks the camera to the runner. The readout measures world distance. Use Reset to restore the original framing before checking the far ledge.',
  },
  225: {
    controls: [['Base horizontal FOV', 40, 100, 60, '°'], pct('Sprint effect', 0)],
    cycle: { axis: 1, milliseconds: 2000, once: true },
    observation: 'Press Play or move Sprint effect. Watch the little diamond on the gate and the red banners at the edges. How far did the camera travel?',
    method: 'A perspective camera stays at one spot on the bridge. The sprint adds up to 18° to its horizontal field of view. Play stretches that change over two seconds so you can follow it. The readout shows the actual angles after zoom. Home resets the viewing direction and zoom.',
  },
  226: lab(
    source,
    pct('Ghost intensity', 81),
    'Move the sun sideways. The colored ghosts cross the image center and travel in opposite directions.',
    'The shader places soft disks along the light-to-center axis. They approximate internal reflections without tracing lens elements.',
  ),
  231: lab(
    source,
    pct('Residue', 68),
    'Follow a few specks as the sun moves. They brighten and fade in place while the source travels.',
    'A deterministic screen mask modulates a broad halo. It represents dirt lit by scattered light on the lens, independent of world depth.',
  ),
  234: lab(
    count('Steps per axis', 2, 14, 6),
    pct('Grade mix', 88),
    'Reduce the table size to two steps per axis. Compare the sky and the car paint as the stylized grade fades in.',
    'A generated 3D RGB lookup texture remaps each pixel with trilinear interpolation. A coarse table misses the curved response between samples.',
  ),
  237: lab(
    exposure,
    ['Right image', 0, 2, 0, '', ['Direct sRGB', 'Wrong input', 'Match ACES']],
    'The left uses the ACES 2.0 display view. On the right, compare a direct conversion to the screen, a misread texture and the matching view. Zoom in on the folds in the sails.',
    'A painted sRGB texture stands in for a uniformly lit surface. Exposure doubles the light per stop. A 65 × 65 × 65 table sampled from OpenColorIO converts linear sRGB through ACEScg to the ACES 2.0 SDR 100 nits view on an sRGB display. Interpolation and 8-bit storage introduce small errors. Direct sRGB clips the exposed linear values and encodes them for the display. Wrong input skips sRGB decoding but uses the same ACES view.',
  ),
  238: lab(
    pct('Shadow toe', 50),
    pct('Highlight roll-off', 72),
    'Compare the darkest bumper trim and brightest sky as you adjust opposite ends of the curve.',
    'A custom rational curve compresses the upper range. A separate low-end factor darkens deep tones. Neither represents a measured film stock.',
  ),
  239: {
    controls: [pct('Tunnel cover', 90), pct('First second', 0)],
    cycle: { axis: 1, milliseconds: 2000, once: true },
    observation: 'Press Play and watch the striped barrier on the right. Replay the same second looking at the snowy peak in the opening.',
    method: 'A moving mask reveals two paintings of the same road. The meter averages linear luminance at 24 points. It divides 0.18 by that average and limits the result to 0.5× through 12×. Starting at 1×, the camera closes about 63% of the remaining gap every quarter second. Play runs at half speed. Colors above the display limit clip. The model has no histogram or memory of earlier viewpoints.',
  },
  240: lab(
    pct('Local correction', 78),
    pct('Meter radius', 31),
    'Look for detail inside the tunnel. Increase the radius until the bright sky begins to influence nearby dark panels.',
    'Every pixel adapts to a nine-tap neighborhood. The crude spatial average intentionally exposes halos at large contrast changes.',
  ),
  243: lab(
    count('Aperture spokes', 2, 12, 6),
    pct('Streak length', 73),
    'Count the bright rays at the sun and follow their tips as you lengthen the response.',
    'A radial intensity pattern around one bright source illustrates a diffraction star. It omits wavelength and wave-optics calculations.',
  ),
  245: lab(
    pct('Chroma boost', 77),
    pct('Compress to fit', 89),
    'Look at bright paint and sunset gradients. Reduce compression to clip channels, then fit saturated colors back into range.',
    'Expand color around luminance, then shorten the chroma vector until all RGB components fit a unit display cube. This simple projection is not perceptually uniform.',
  ),
  246: lab(
    count('Lights', 1, 8, 5),
    pct('Object spread', 65),
    'Move the columns across the pools of light. Follow the number of potential object–light pairs as you add lights.',
    'Point lights shade visible meshes in the Three.js forward renderer. The readout counts candidate pairs before culling, not fragment shader executions.',
  ),
  247: lab(
    count('Lights', 1, 6, 1),
    pct('Lamp position', 0),
    'Follow the ridge of the longest ray above the center. Move Lamp position from left to right with one light. Watch which face of the ridge catches the light. Check the same spot in the left picture.',
    'A WebGL geometry pass writes base color and view-space normals to two textures with a shared depth test. The left view displays the normal texture. On the right one shader reads both, adding diffuse light and a simple highlight for each direction. The first light moves in an arc over the shield. The others turn with it. There are no cast shadows.',
  ),
  248: lab(
    count('Depth slices', 1, 8, 4),
    pct('Light reach', 48),
    'The camera looks to the right. Teal cells put the lamp on their list. The gold circle shows its reach. Look for a white dot outside the circle that still has to check the lamp.',
    'This side view cuts through the lamp and one column of the camera view. The CPU tests the circle against every cell in the cut. Equal depth intervals keep the comparison simple. Light reach scales the radius from off to its maximum. The cells show which lights to test. No surface lighting or shadows are calculated.',
  ),
  250: lab(
    ['Ray angle', -29, 29, 9, '°'],
    count('Bounce limit', 0, 6, 3),
    'Follow the gold path to the first curved mirror. Rotate it toward a second mirror and inspect the new reflected direction.',
    'A geometric ray query intersects actual spheres and room planes. Each reflection begins just off the preceding hit to avoid immediately hitting the same surface.',
  ),
  251: lab(
    pct('Ray slope', 60),
    count('Step count', 3, 35, 16),
    'Find the coral sample that crosses the blue depth profile. Can the ray step completely over the narrow ridge?',
    'An edge-on view of a sampled screen depth strip. A crossing counts only within a small thickness. There is no information beyond the viewport.',
  ),
  254: lab(
    count('Buffer channel', 0, 3, 1),
    ['Model turn', -75, 75, 27, '°'],
    'Turn the gear and switch between base color, normals, depth and shaded output. Compare the same teeth across channels.',
    'Each view renders the same geometry with a different material override. A deferred renderer could store several of these channels in one pass.',
  ),
  255: lab(
    speed,
    pct('Camera pan', 24),
    'Compare the gold car vector with the cyan skyline vectors. Pan until the car displacement nearly cancels.',
    'Arrow tails mark previous sample positions and heads mark current positions. Only horizontal translation is modeled.',
  ),
  256: lab(
    pct('Amber opacity', 55),
    pct('Cyan opacity', 72),
    'Follow the shared region of the two circular panes. The left favors the last layer. The right balances both tints.',
    'The shader compares ordered alpha compositing with color accumulated by opacity and revealage. The weighted result is independent of order but approximates depth.',
  ),
  257: lab(
    speed,
    pct('Motion correction', 86),
    'Slide history into alignment with the moving car. Pay attention to the old road position near the bumper.',
    'A previous layer is warped by a fraction of its known displacement and averaged with the current one. No rejection mask catches mismatches.',
  ),
  258: lab(
    pct('Noise level', 60),
    ['Filter radius', 0, 5, 4, ' px'],
    'Look just above the gold band. How many pale dots can you count? Turn Noise level down to zero, then try changing the filter radius. Watch what happens to the dots on the right.',
    'We add the same pattern of grain to a drawing each time. The CPU takes a weighted average over a square around each pixel, favoring close neighbors with similar brightness. A radius of 4 includes up to 9 × 9 pixels. The two scores compare the input and result with the original drawing, which the filter never sees. They measure average absolute error in the green channel, from 0 to 255.',
  ),
  259: lab(
    count('Lookup limit', 1, 12, 8),
    pct('Surface tilt', 92),
    'Follow the three lines beside the checks. How far up the path can you still pick out the turquoise line between the gold ones? Try a flat view at 0% tilt as well.',
    'A shader estimates the patch under each pixel from changes in texture coordinates. It takes up to the selected number of filtered samples along the longer direction. Both settings use the same mipmaps. Tilt controls perspective on the panel. This model does not measure a hardware sampler.',
  ),
  260: lab(
    count('Coverage samples', 1, 8, 4),
    ['Edge angle', 6, 60, 24, '°'],
    'Compare the stepped diagonal on the left with partial coverage on the right. Look for intermediate edge colors.',
    'A magnified pixel grid evaluates one flat surface at a fixed sample pattern and resolves coverage. This is a shader model of MSAA, independent of the canvas sample count.',
  ),
  261: lab(
    pct('Contrast threshold', 18),
    pct('Blend strength', 84),
    'Raise the threshold until lower-contrast edges stop softening. Check the fine stripe beside the wing.',
    'This reduced FXAA example checks local luminance contrast and chooses a blend using edge direction. It omits the full endpoint search.',
  ),
  262: lab(
    count('Search distance', 1, 10, 5),
    pct('Coverage weight', 90),
    'Look for the ends of long stair steps along the sloped wing. Increasing search length lets more steps share a ramp.',
    'A simplified morphological filter measures horizontal edge runs and estimates subpixel coverage. It omits SMAA lookup textures and diagonal pattern tables.',
  ),
  263: lab(
    count('Jittered frames', 1, 12, 6),
    pct('History weight', 85),
    'Inspect the thin wing stripe. The right side combines displaced subpixel samples while the left retains a single sample.',
    'A static demonstration averages a short deterministic jitter sequence and blends it into the current frame. No moving geometry is reprojected.',
  ),
  264: lab(
    grid,
    count('Accumulated phases', 1, 12, 5),
    'Change the internal width, then gather additional jitter phases. Watch detail return at a fixed display size.',
    'This stationary reconstruction illustrates temporal super resolution by gathering staggered sample locations. Unreal TSR also handles motion, disocclusion and changing content.',
  ),
  265: lab(
    grid,
    pct('Missed motion', 0),
    'Follow the cable with the red lights to the left of the tower. Now try missing half the camera movement. Look for a second beacon at the top. This exercise runs without NVIDIA software.',
    'Each panel shows the same drawing at twice the input width. The left repeats each current sample four times. The right fills three positions in each block with samples from three earlier images. The camera shifted right by eight input pixels. Fractional shifts blend neighboring samples. The new strip on the right has only current data. This simple rule demonstrates an input problem. It cannot predict how a trained model will respond.',
  ),
  266: lab(
    grid,
    pct('Reactive mask', 77),
    'The left keeps the previous exhaust. Watch the cyan trail on the right. Increase the mask to reject old emission while keeping the rear body stable.',
    'This temporal FSR input model illustrates how a reactive region reduces history trust for changing particles. It does not execute AMD code.',
  ),
  267: lab(
    grid,
    pct('Jitter offset', 71),
    'This crop magnifies the tail lights. The strip below magnifies five sample cells. Move the cyan sample away from gold and check the extra detail in the right image.',
    'This XeSS input study combines two low-resolution samples to show how distinct subpixel locations can supply extra information. The illustration uses no Intel neural network.',
  ),
  270: lab(
    count('Mip level', 0, 6, 2),
    pct('Surface tilt', 62),
    'Choose a coarser mip to calm the far grid. Inspect the nearest tiles for lost detail.',
    'A repeating texture has a GPU-generated mip chain. The shader forces a single level across the ground to expose the compromise that automatic selection handles locally.',
  ),
  271: lab(
    count('Resident mips', 1, 7, 4),
    pct('Inspection zoom', 47),
    'Admit finer levels and follow the fine trim inside the nearest tile as you zoom in.',
    'The highest available mip limits detail. All levels are already local, so this models residency without a disk transfer.',
  ),
  272: lab(
    count('Arrived sections', 1, 8, 5),
    pct('Inspection turn', 42),
    'Watch missing sections of the station resolve from a coarse scaffold into solid panels.',
    'Eight chunks stand in for independently loaded mesh payloads. The display orders their arrival without reading external files.',
  ),
  273: lab(
    distance,
    ['Switch distance', 2, 19, 8, ' m'],
    'Move the probe away until the silhouette becomes angular. Change the threshold without moving the probe.',
    'The study scales both spheres to suggest distance. At the threshold it swaps to a coarser mesh with flat shading. The wire view shows the change in triangles.',
  ),
  274: lab(
    distance,
    ['Merge threshold', 2, 19, 8, ' m'],
    'Follow the beacon towers as a single stepped skyline replaces the separate structures. Windows and roof details disappear together.',
    'The cluster proxy combines the entire block into one mesh instead of simplifying each tower separately.',
  ),
  275: lab(
    ['Camera yaw', -38, 38, 12, '°'],
    ['Field of view', 24, 100, 54, '°'],
    'Rotate the view cone. The dim towers outside it remain visible only in this inspection view.',
    'The ground-plane slice tests tower bounds against both side planes. Touching a side keeps the tower as a candidate.',
  ),
  276: lab(
    pct('Wall opening', 35),
    pct('Observer position', 43),
    'Move the observer. Which beacons can be skipped entirely behind the wall?',
    'Two sight lines test the edges of each beacon. This is a top-down conservative example with one opaque wall.',
  ),
  278: lab(
    count('Cluster length', 1, 10, 4),
    pct('Clip position', 63),
    'Move the red cut plane. Coarser clusters retain more triangles beyond the visible portion.',
    'A strip of triangles is grouped into bounded batches. The test discards only batches entirely beyond the cut.',
  ),
  279: lab(
    count('Peripheral rate', 1, 6, 4),
    pct('Focus position', 56),
    'Move the high-rate band across the road. The coarse blocks change shading frequency without moving the car.',
    'The shader shares a color sample per block outside the focus band. It illustrates a shading-rate image without configuring hardware VRS or measuring savings.',
  ),
  280: lab(
    pct('Between frames', 44),
    speed,
    'Compare the double image on the left with the interpolated position on the right.',
    'One pane crossfades two car poses. The other warps the car layer using known travel. There is no optical-flow estimator and no prediction of newly exposed surfaces.',
  ),
  281: lab(
    count('Fine cluster budget', 0, 12, 7),
    pct('View center', 30),
    'Pan the detail priority across the cliff. Individual patches acquire smaller facets while distant patches remain coarse.',
    'This Nanite concept model selects patches by distance from a focus point. It omits virtualized streaming, rasterization policy and crack repair.',
  ),
  282: lab(
    count('Page budget', 1, 16, 10),
    pct('Receiver position', 64),
    'Move the receiver over the light grid. The nearest pages reveal the stepped boundary between lit gold and dark navy. Slate tiles have no data.',
    'Each resident page samples a fixed, curved shadow edge. Moving the receiver changes which pages fit in a finite pool. This models demand without rendering depth from a light or running the Unreal allocator.',
  ),
  283: lab(
    pct('Coverage target', 60),
    pct('Bounce strength', 74),
    'Look for dark gaps on the facing wall as the colored surface loses cached coverage.',
    'The target is rounded to the nearest whole strip. Gold tabs mark available surface data. This model tints strips to illustrate a missing lookup. It does not run Lumen, trace rays or simulate lighting updates.',
  ),
  284: lab(
    count('Bursts', 1, 7, 4),
    stages,
    'Scrub through the bursts. The same emitter creates short gold sparks and longer violet arcs at each spawn event.',
    'The scene separates spawn count, particle age and update forces to illustrate Niagara module roles without executing a Niagara graph.',
  ),
  285: lab(
    count('Resident pages', 0, 16, 9),
    pct('Track position', 54),
    'Move the tire track over the field. Only resident pages can display the stamp in the ground material.',
    'A procedural page mask gates a track written in world coordinates. Missing pages keep their coarse ground color. There is no real feedback queue.',
  ),
  286: lab(
    pct('Global frost', 62),
    pct('Glow strength', 57),
    'Observe different surfaces respond together. The separate beacon cores share one intensity.',
    'The same two parameters drive several materials. The exercise models a shared collection through Three.js rather than an Unreal asset.',
  ),
  288: {
    ...lab(
      count('Hit strength', 0, 100, 60),
      count('Frame', 0, 20, 17),
      'Replay the fall. Watch the two joints beside the gold sun. Do they open in the air or only after the stones reach the paving?',
      'This Three.js model illustrates clustering in Chaos. A hit above 30 frees the plaque. Its joints break above 70. Landing adds 20 to an intact plaque. These scores are invented for the lesson. The fall, bounce and separation follow fixed paths. Unreal Engine and its collision solver do not run here.',
    ),
    cycle: { axis: 1, milliseconds: 3100, once: true },
  },
}
