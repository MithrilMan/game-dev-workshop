import type { LearningPath } from '../learning'
import sources from '../../content/sources.json'
import { frame } from './frame'
import { light } from './light'
import { materials } from './materials'
import { effect } from './effect'
import { world } from './world'
import { tactical } from './tactical'

const reading: Record<number, string> = {
  '33': 'https://learnopengl.com/PBR/Theory',
  '35': 'https://dev.epicgames.com/documentation/en-us/unreal-engine/physically-based-materials-in-unreal-engine',
  '37': 'https://dev.epicgames.com/documentation/en-us/unreal-engine/physically-based-materials-in-unreal-engine',
  '39': 'https://learnopengl.com/Advanced-Lighting/Normal-Mapping',
  '54': 'https://google.github.io/filament/main/materials.html',
  '61': 'https://dev.epicgames.com/documentation/en-us/fortnite/using-grid-snapping-in-unreal-editor-for-fortnite',
  '79': 'https://dev.epicgames.com/documentation/en-us/unreal-engine/foliage-mode-in-unreal-engine',
  '112': 'https://learnopengl.com/Advanced-Lighting/SSAO',
  '117': 'https://learnopengl.com/Lighting/Basic-Lighting',
  '118': 'https://dev.epicgames.com/documentation/unreal-engine/lightmass-basics-in-unreal-engine',
  '163': 'https://www.animationmentor.com/blog/anticipation-the-12-basic-principles-of-animation/',
  '164': 'https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/',
  '167':
    'https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-ribbon-effect-in-niagara-for-unreal-engine',
  '170': 'https://vfxdoc.readthedocs.io/en/latest/shaders/alpha-erosion/',
  '172': 'https://docs.godotengine.org/en/stable/classes/class_gpuparticles3d.html',
  '197': 'https://brendankeesing.com/blog/fog_of_war/',
  '198': 'https://www.redblobgames.com/articles/visibility/',
  '199': 'https://docs.openra.net/en/release/traits/',
  '200': 'https://opsive.com/support/documentation/ultimate-character-controller/camera/object-fader/',
  '204':
    'https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine?lang=en-US',
  '208': 'https://dev.epicgames.com/documentation/en-us/unreal-engine/volumetric-fog-in-unreal-engine',
  '219': 'https://dev.epicgames.com/documentation/unreal-engine/cinematic-depth-of-field-in-unreal-engine',
  '232':
    'https://dev.epicgames.com/documentation/unreal-engine/color-grading-and-the-filmic-tonemapper-in-unreal-engine?lang=en-US',
  '247': 'https://learnopengl.com/Advanced-Lighting/Deferred-Shading',
  '253': 'https://learnopengl.com/Advanced-OpenGL/Depth-testing',
  '254': 'https://learnopengl.com/Advanced-Lighting/Deferred-Shading',
  '263': 'https://learn.microsoft.com/en-us/samples/microsoft/xbox-gdk-samples/temporalantialiasing/',
  '273':
    'https://dev.epicgames.com/documentation/fortnite/level-of-detail-lod-best-practices-in-fortnite?lang=en-US',
  '275': 'https://learnopengl.com/Guest-Articles/2021/Scene/Frustum-Culling',
  '276': 'https://docs.unity3d.com/Manual/OcclusionCulling.html',
  '281':
    'https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine',
}
const lessons = [...frame, ...light, ...materials, ...effect, ...world, ...tactical]
export function lessonFor(id: number) {
  const matches = lessons.filter((s) => s.id === id)
  const source = sources.find((s) => s.url === reading[id] && s.terms.includes(id))
  if (matches.length !== 1 || !source) throw Error('Missing or ambiguous Learn activity or reading for ' + id)
  return { ...matches[0], reading: { title: source.title, url: source.url } }
}

// The header and home page only need the outline. Resolve activities and
// their full bibliography when a course or the static publisher needs them.
export function detailedStage({ url, ...stage }: LearningPath['stages'][number]) {
  return { ...stage, ...lessonFor(stage.id), url }
}
