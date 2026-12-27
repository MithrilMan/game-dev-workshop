import type { Lesson } from '../contract'
import { exercise as lab, pct } from './axes'

export const skyLessons: Record<number, Lesson> = {
  207: lab(
    ['Bank center', -230, 230, -52, ' cm'],
    ['Radius', 35, 220, 146, ' cm'],
    'Move the cool bank along the arcade. Inspect the nearest pier, the far pier and the open space between them. The haze stops at the stone.',
    'The shader intersects each front-view ray with a sphere, clips the path at the first modeled surface and applies exponential attenuation. A uniform bank and constant sky light keep the length effect visible.',
  ),
  208: lab(
    pct('Air density', 47),
    ['Lamp angle', -35, 35, 17, '°'],
    'Steer the overhead lamp and look for the cone between the ceiling and the pool of light. Thin air reveals the lit floor with little visible beam.',
    'A shader takes 28 samples through a conical light and estimates single scattering with extinction toward the eye and lamp. The room and receiving floor are analytic.',
  ),
  209: lab(
    ['Sun X', -85, 85, 32, '%'],
    pct('Shaft gain', 76),
    'Move the sun behind the comb of treetops. Increase the shaft gain to see streaks radiate through openings. Watch for light smeared over foreground details.',
    'A 32-tap radial blur samples a generated screen mask toward the light. The rays come from the image and have no independent depth.',
  ),
  210: lab(
    ['Cloud travel', -150, 150, 22, ' cm'],
    ['Sun tilt', -42, 42, 18, '°'],
    'The dotted line traces a ray blocked by the cloud. Follow it to the dark patch on the hills. At zero sun tilt the shadow sits directly below the cloud.',
    'Each hillside fragment projects toward a flat cloud mask that attenuates direct light. The rounded cloud is a visual guide. The readout assumes level ground and the soft edge is authored.',
  ),
  211: lab(
    ['Motes', 20, 460, 148, ''],
    ['Camera travel', -100, 100, 28, ' cm'],
    'Move the camera and compare the two circled motes. The lower one is four times closer and its trail grows four times as long. Motes brighten inside the sunbeam.',
    'Seeded particles use an explicit perspective divide and edge fade on a fixed forest view. Only the particles receive parallax. No wind or fluid solver moves them.',
  ),
  212: lab(
    ['Sun elevation', 0, 52, 9, '°'],
    ['Aerosol load', 0, 100, 38, '%'],
    'Lower the sun toward the horizon and compare the warm glow with the blue overhead sky. Add aerosol scattering around the sun.',
    'A spherical single-scattering model samples altitude, molecular density and aerosol density along each ray. A short secondary integration estimates sunlight. The angular sky map stretches the high sun. Coarse steps and omitted multiple scattering limit accuracy.',
  ),
  213: lab(
    ['Grid cells high', 6, 78, 17, ''],
    pct('Shadow weight', 81),
    'Look at the stepped edge below the hanging obstacle. Increase the grid resolution to narrow the steps. Reduce shadow weight and the darker wedge fills in.',
    'A regular three-dimensional grid quantizes both illumination and fog density. A short front-to-back integration combines the layers. This view recomputes cell values instead of caching a volume.',
  ),
  215: lab(
    pct('Edge erosion', 43),
    pct('Self-shadow', 74),
    'Separate the large cloud shapes with erosion. Then turn up self-shadow and compare the sun-facing tops with the thicker undersides.',
    'A shader marches through a seeded 3D noise field and integrates opacity. Three extra density lookups toward the sun approximate internal shadow. The light model omits multiple scattering.',
  ),
  216: lab(
    ['Air path', 5, 380, 155, ' km'],
    pct('Aerosols', 22),
    'Compare the three colored test beams at the source and far end. Watch blue weaken first as the path grows. The changing disk shows the recombined direct beam.',
    'Three representative wavelengths have different molecular extinction coefficients. Aerosol extinction is gray in this example. The model measures direct transmission and leaves redirected light out of the disk.',
  ),
  217: lab(
    ['Anisotropy', -70, 78, 45, '%'],
    ['Viewing angle', 0, 180, 42, '°'],
    'The beam enters from the left. Compare the long end of the turquoise lobe with the gold observer direction. The white ring marks the sampled radius. At zero anisotropy every angle gives the same intensity.',
    'A Henyey–Greenstein phase function sets radius relative to its peak. The readout compares the sampled direction with isotropic scattering. Radius shows relative density, not travel distance.',
  ),
  218: lab(
    ['Gap width', 4, 80, 31, '%'],
    ['Sun position', -80, 80, -24, '%'],
    'Move the backlight behind the canopy. Watch columns diverge from the source and change thickness as they pass the openings. The floor brightens beneath them.',
    'Each air sample projects toward a point source and tests an overhead aperture pattern. This bounded single-scattering approximation uses a nearby emitter to exaggerate the fan. Real sunlight is nearly parallel.',
  ),
}
