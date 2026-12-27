import { base } from './generated.json'
export const comparisons = [
  {
    overview: 112,
    slug: 'occlusion',
    title: 'Ambient occlusion',
    question: 'Which geometry can darken a corner?',
    ids: [133, 134, 135, 136, 137],
    scene:
      'A post stands beside a doorway. Pan until the post leaves the frame while the floor beneath it stays visible.',
    insight:
      'Screen-space methods lose the post as it leaves the depth image. A ray query or distance field can still find it if the representation includes it. Horizon sampling and slice integration change how visible depths are interpreted.',
  },
  {
    slug: 'surface-detail',
    title: 'Surface relief',
    question: 'Will the bricks change the silhouette?',
    ids: [39, 40, 42, 41],
    scene:
      'Look almost parallel to a brick wall. Track the outer edge, the mortar inside the wall and the highlights as you move.',
    insight:
      'Normals change the lighting. Height-based parallax can hide mortar behind the near edge of a brick within the polygon. To give the outer edge actual bumps, displace sufficiently dense geometry.',
  },
  {
    slug: 'lighting-passes',
    title: 'Lighting pipelines',
    question: 'When does each pixel meet its lights?',
    ids: [246, 247, 248],
    scene:
      'A market has a hundred lanterns, shiny stalls and a glass roof. Most lanterns only reach a small part of the view.',
    insight:
      'Forward and deferred describe when shading happens. Clustering describes how to choose lights. Either pipeline can use clusters. A deferred renderer can also draw glass in a separate forward pass.',
  },
  {
    slug: 'edge-quality',
    title: 'Edges in motion',
    question: 'Which samples help a distant fence stay still?',
    ids: [260, 261, 262, 263, 264],
    scene:
      'Follow a diagonal fence across the sky. Stop moving, then pan slowly and watch for flashing segments or a fading trail.',
    insight:
      'Coverage samples help geometry edges. Image filters infer edges from one frame. A temporal method combines frames and must decide when an old sample still belongs. TSR also reconstructs a larger output grid.',
  },
  {
    slug: 'geometry',
    title: 'Geometry at scale',
    question: 'What happens when a city shrinks to a skyline?',
    ids: [273, 274, 281],
    scene:
      'Fly away from a street until only a row of rooftops remains. Think about how many objects you can still distinguish.',
    insight:
      'An individual LOD reduces the work within one building. HLOD can combine the entire street. Nanite can select smaller clusters within visible meshes. A world may still use proxies for distant regions.',
  },
]
export const comparisonPath = (slug: string) => base + '/compare/' + slug + '/'
