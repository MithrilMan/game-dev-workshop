import { projects } from './learn/projects'
import { lessonFor } from './learn/lessons'
import data from './generated.json'

type Stage = { id: number; why: string; exercise: string; result: string }
type Course = {
  slug: string
  title: string
  image: number
  question: string
  overview: string
  challenge: string
  stages: Stage[]
}
const step = (id: number, why: string, exercise: string, result: string): Stage => ({
  id,
  why,
  exercise,
  result,
})

const courses: Course[] = [
  {
    slug: 'render-a-frame',
    title: 'Render a frame',
    image: 247,
    question: 'How does a game render a frame?',
    overview:
      'Follow a deferred renderer from camera visibility to a displayable pixel. Each experiment isolates a different decision. Engines can combine or reorder these passes.',
    challenge:
      'A parapet hides a lamp from the camera. The lamp has a clear path to the visible floor. Which geometry can you skip? Which lighting work must remain? Trace one floor pixel through depth, material data, lighting and display mapping.',
    stages: [
      step(
        275,
        'A world contains far more objects than the camera can see. Start by rejecting bounds that lie completely outside its viewing volume.',
        'Narrow Field of view, then sweep Camera yaw across the towers. Predict which group will be considered next.',
        'The highlighted set follows the cone. A tower inside it can still be hidden behind another object. Being a candidate does not guarantee a visible pixel.',
      ),
      step(
        253,
        'Several candidate surfaces can cover the same pixel. A depth test usually keeps the nearest opaque one, regardless of the order in which the objects arrived.',
        'Select Compare. Set Display exponent to 1 and move Near plane away from the camera. Compare the paving on both sides.',
        'Perspective depth bunches distant values together. The linear view makes the spatial gap easier to read. Moving the near plane also clips geometry closer than the new limit.',
      ),
      step(
        254,
        'Imagine pausing before lighting a visible surface. What information should you save about it so that different lamps can shade it later?',
        'Rotate the gear, stop on a tooth and sweep Buffer channel from 0 to 3. Track the same point in every view.',
        'The same tooth lines up across color, normals and depth. Its normal describes which way it faces. The gold view previews how the surfaces could look after shading.',
      ),
      step(
        247,
        'Once the surface records are in place, each light can read them. Moving a lamp changes the shading even when the visible surfaces stay fixed.',
        'Move Lamp offset across its range. Add light passes while watching the normal image and the shaded sphere separately.',
        'The normal image stays fixed as the highlights move. Deferred shading separates this work from surface capture. Storing and reading the buffers still costs memory bandwidth.',
      ),
      step(
        263,
        'A lit edge can flicker as it crosses the pixel grid. In this example the renderer combines slightly offset observations before displaying the result.',
        'Set History weight to zero. Increase Jittered frames, then restore a high weight and inspect the thin stripe.',
        'More frames help only when the resolve uses them. This static edge avoids a harder problem in motion, where old samples may belong to a different surface.',
      ),
      step(
        232,
        'The accumulated scene can contain values much brighter than the display can reproduce. The last decision in this path is how to fit that range.',
        'Select Compare, raise Exposure by one stop and adjust White point. Examine the brightest stone beside the sword.',
        'The clipped side loses bright detail. The curve compresses those values so adjacent surfaces can still differ. The image now fits the display at the cost of changing their contrast.',
      ),
    ],
  },
  {
    slug: 'light-a-scene',
    title: 'Light a scene',
    image: 209,
    question: 'Why does a lit scene still look flat?',
    overview:
      'Build depth in a courtyard. Separate the sun from reflected light, anchor the props, then use air and focus to direct attention.',
    challenge:
      'Light a doorway so the player looks through it. Choose one change to direct light, one to indirect light and one to the camera. Decide which cue should survive if the others are disabled.',
    stages: [
      step(
        117,
        'Direct light is the clearest clue to the orientation of a surface. Shadows tell us what lies between that surface and the source.',
        'Reduce Sun power to zero. Restore it, switch to Isolate and turn Sun azimuth. Follow the shadow of a column across the paving.',
        'The sky still lights the stone without the sun. Turning the sun changes both the bright faces and the shadow direction.',
      ),
      step(
        118,
        'A shadow is rarely empty. Nearby lit surfaces can send tinted light into areas the original source cannot reach directly.',
        'Move the lamp toward the coral wall and lower Wall reflectance. Compare the spill with the patch beneath the lamp.',
        'The returning light weakens as the wall absorbs more. The direct patch remains, so changing the wall has a different effect from dimming the lamp.',
      ),
      step(
        112,
        'A broad fill can make props float. At a tight joint the surrounding geometry blocks many of the directions that contribute indirect light.',
        'Choose On the stone and drag the split across the pedestal. Switch to Isolate and increase Sample radius while looking at the shallow joints.',
        'Small radii pick out narrow gaps. A large radius casts a much wider dark band and can overstate the contact. This screen-space estimate cannot see hidden geometry.',
      ),
      step(
        208,
        'Light can reveal the space between objects as well as their surfaces. Suspended particles scatter some of the beam toward the eye.',
        'Set Air density to zero, turn Lamp angle and then restore the density. Follow the pool on the floor.',
        'The floor can be bright with no obvious beam. As the air thickens, the cone becomes legible and gives the eye a line to follow.',
      ),
      step(
        219,
        'Once the light guides the eye, the lens can reinforce the subject by leaving other depths less distinct.',
        'Choose Sword, change Aperture width and then select Background. Compare their edges.',
        'The sharp region moves with focus distance. A wider aperture increases separation but can hide details a player needs to read.',
      ),
    ],
  },
  {
    slug: 'build-a-material',
    title: 'Build a material',
    image: 35,
    question: 'How can one surface look like paint, brass or varnish?',
    overview:
      'Take a compass badge from raw brass to painted enamel. Compare two finishes under the same lamp, read a pixel, stamp a pattern with normals and test a clear varnish.',
    challenge:
      'Design a lacquered wooden shield with exposed metal studs. Which parts need metalness, which need a coat and where would you spend geometry on the silhouette?',
    stages: [
      step(
        33,
        'A material describes how light interacts with a surface. Begin with the metal response before judging the color of a reflection.',
        'Choose Paint, then Bare metal. Move Light angle and watch the gold area between the points of the compass.',
        'At zero the badges match. At full metal the right badge shows bright reflections and dark gaps between them. The painted reference keeps a body color even between highlights.',
      ),
      step(
        35,
        'On a relightable prop, a deep blue shadow and a patch of navy paint can look identical. Move the light to tell them apart.',
        'Compare Light left and Light right. Read the two marked pixels. Now try Painted shadow and move Light angle back to the left.',
        'The unlit reading stays fixed as the lamp moves. Painting the shadow changes that reading too. Now the badge carries a dark patch even when the lamp shines on it.',
      ),
      step(
        37,
        'Two metals can have the same tint but different highlight widths. Roughness changes how widely the surface spreads reflected directions.',
        'Choose Both polished. Increase Roughness and follow a bright strip on the right while keeping Light angle fixed.',
        'Sharp reflected features spread into broad patches. A surface can be metallic even when it reflects no crisp image.',
      ),
      step(
        39,
        'A normal map changes the local direction used by the lighting calculation. It can suggest stamped detail without adding a mesh for each ridge.',
        'Switch from Smooth to Stamped. Sweep Light angle across the sun, then compare both profiles in Grazing view.',
        'The raised pattern catches light but both outlines match. A real chip in the rim would have to change the silhouette.',
      ),
      step(
        54,
        'A thin glossy surface can sit above a rough base. Look for a narrow reflection over the softer base.',
        'Choose Bare paint, then increase Clear coat. Sweep Light angle and compare the reference.',
        'The narrow reflection moves over a broader response. Simply polishing the whole base would lose that distinction.',
      ),
    ],
  },
  {
    slug: 'design-an-effect',
    title: 'Design an effect',
    image: 167,
    question: 'How does an attack communicate timing and impact?',
    overview:
      'Stage a strike from its first preparatory movement to its last fading spark. Keep the warning, the motion and the aftermath readable at different speeds.',
    challenge:
      'Plan a strike that lands at one second. Decide when the warning must become readable, where the blade trail should end and how long sparks can persist before obscuring the next attack.',
    stages: [
      step(
        163,
        'Before the strike the pose can point away from the target. That reversal tells the player to expect a fast release.',
        'Scrub Throw frame toward 8. Set Wind-up to zero and restore it without advancing time.',
        'A deeper wind-up changes the silhouette. Neither the release on frame 13 nor the flight of the ball changes.',
      ),
      step(
        164,
        'The pose hints that danger is coming. A telegraph can also show where and when it arrives.',
        'Move Player position just across the outer boundary. Advance Elapsed to the end of the warning.',
        'The moving ring tells time while the fixed boundary tells reach. A player outside the boundary can be safe even when the timer expires.',
      ),
      step(
        167,
        'A fast weapon covers a long distance between poses. A ribbon joins sampled positions so the path remains visible after the blade passes.',
        'Widen Sweep, set Samples to three and then increase the sample count. Inspect the outside edge.',
        'Sparse samples cut across the arc. More sections follow the bend closely without changing the intended swing.',
      ),
      step(
        172,
        'The hit needs a short burst of energy. A continuous stream lets you separate the effects of spark lifetime and birth rate.',
        'Pause the sparks if they are moving. Double Lifetime without changing Birth rate. Increase Wind to separate the oldest sparks.',
        'A longer lifetime retains older sparks. Wind acts for longer on these, so the plume can spread farther even at the same live count.',
      ),
      step(
        170,
        'The effect must clear before the next cue. A moving threshold can remove patches while drawing a thin edge around the surviving area.',
        'Raise Cutoff across the crystal. Hold it near the middle and vary Rim width.',
        'The pattern decides what disappears first. The rim emphasizes the boundary without setting the overall progress.',
      ),
    ],
  },
  {
    slug: 'render-a-world',
    title: 'Render a world',
    image: 61,
    question: 'How do large worlds fit into a frame budget?',
    overview:
      'Start with repeatable pieces, then budget what the camera needs. Distinguish shared assets from fewer draws and less geometry.',
    challenge:
      'A forest runs slowly behind a castle wall. Predict which costs change if you instance the trees, lower their distant detail or remove the hidden ones. Choose a measurement for each.',
    stages: [
      step(
        61,
        'Reusable pieces need compatible edges. A team can assemble many facades from a few bays only if the connections line up.',
        'Increase Wall modules and move Door position from the first bay toward the last. Inspect the joints.',
        'The parapet stays continuous as the entrance moves. A repeatable kit solves assembly, but repeating it alone does not reduce draw submissions.',
      ),
      step(
        79,
        'Repeated vegetation can share one mesh while each copy has its own transform and variation.',
        'Raise Tree candidates and swing View angle. Compare the crown shapes at different sizes.',
        'The same crown repeats across many trees. Sharing geometry saves duplication while each visible tree still contributes shading and geometry work.',
      ),
      step(
        273,
        'Far away, small changes to a silhouette may occupy less than a pixel. A lower-detail substitute can then be sufficient.',
        'Move Distance across Switch distance, then change the threshold while holding distance fixed.',
        'The substitute uses a coarser outline. An early switch makes the jump obvious. A late one spends work on detail the player can barely see.',
      ),
      step(
        276,
        'Some objects inside the viewing volume are still fully hidden by nearer surfaces. A cheaper visibility test may let the renderer skip them.',
        'Minimize Wall opening and slide Observer position. Track which beacons reappear first.',
        'Visibility depends on the observer. A blocker that hides a whole group from one angle may leave it visible after a small move.',
      ),
      step(
        281,
        'A large rock face can need fine detail in one patch and coarse geometry elsewhere. A cluster hierarchy can choose detail below the object level.',
        'Keep a small Fine cluster budget and pan View center across the cliff. Then allow more detailed clusters.',
        'The refined patches follow the priority point. This model illustrates local selection and omits the full streaming and rasterization pipeline of Nanite.',
      ),
    ],
  },
  {
    slug: 'tactical-visibility',
    title: 'Reveal a tactical map',
    image: 197,
    question: 'What should a player see behind a wall?',
    overview:
      'Separate what a unit can detect, what its team knows and what the camera should show. Follow a scout past a row of pillars.',
    challenge:
      'Move two scouts around a corner and back. The explored room should stay on the map, the hidden enemy should disappear and a friendly unit should remain easy to find. Which state drives each decision?',
    stages: [
      step(
        198,
        'First decide whether one observer can see a point. Sight range alone cannot tell you what lies behind an obstacle.',
        'Compare Low eyes with Stand tall. Look for the first blocking point. Try another line by moving Target position sideways.',
        'Both eyes rise together. An obstacle lower than that horizontal segment stops blocking it. Taller masonry can still interrupt the line.',
      ),
      step(
        199,
        'A team has more than one observer. Each contributes a set of currently visible locations.',
        'Move Scout X until the two regions overlap. Reduce Scout range to zero. Watch the white overlap.',
        'Cells seen by both remain visible through the other observer. Simply clearing every cell touched by the moving scout would erase valid information.',
      ),
      step(
        197,
        'Current sight and remembered terrain have different lifetimes. A map can retain a room after the last scout leaves it.',
        'Alternate Small patrol and Leave post in Isolate. Look for an imprint of your first position, then compare Extend sight with On terrain.',
        'Only the current footprint moves. Gray is a fixed survey drawn in blue on the terrain. The previous slider position leaves no new memory.',
      ),
      step(
        200,
        'Now consider a friendly character that the player is allowed to see. The camera may still have a wall in its way.',
        'Move Runner X behind each pier. Increase Wall fade and check which surfaces change.',
        'Only the intervening pier fades. This changes presentation without expanding the scout’s permitted sight.',
      ),
      step(
        204,
        'Sometimes the wall must remain solid. An outline can help identify a selected object without altering the rest of the scene.',
        'Compare Selected depth with Fine edge. Widen the line around the sword and orbit until a column overlaps it.',
        'Only the selection feeds the outline. In a tactical game, filter that set by visibility first or the highlight can reveal something the player should not know.',
      ),
    ],
  },
]

export const learningPath = data.base + '/learn/'
export const paths = courses.map((course) => {
  const url = learningPath + course.slug + '/'
  return {
    ...course,
    project: projects[course.slug],
    url,
    stages: course.stages.map((stage) => ({
      ...stage,
      ...lessonFor(stage.id),
      url: url + data.entries[stage.id - 1].path.split('/').at(-2) + '/',
    })),
  }
})
export type LearningPath = (typeof paths)[number]
export const learningPages = paths.flatMap((course) => [course.url, ...course.stages.map((s) => s.url)])
export function learnPage(url: string) {
  if (url === learningPath)
    return {
      title: 'Learning paths',
      description:
        'Explore game development through guided experiments in rendering, lighting, materials, animation and visibility.',
    }
  const course = paths.find((c) => url === c.url || c.stages.some((s) => s.url === url))
  if (!course) return
  const index = course.stages.findIndex((s) => s.url === url)
  const stage = course.stages[index]
  return {
    course,
    index,
    title: stage ? data.entries[stage.id - 1].title + ' · ' + course.title : course.question,
    description: stage?.why ?? course.overview,
  }
}
