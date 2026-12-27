import { AdditiveBlending, BufferGeometry, Points, ShaderMaterial, Sphere, Vector3 } from 'three'

const vertexShader = /* glsl */ `
  uniform float newest, phase, secondsPerSpark, lifetime, wind, bufferHeight;
  varying vec3 radiance;
  varying float glint;

  vec3 seeds(float id) {
    vec3 p = fract(id * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yzx + 33.33);
    return fract((p.xxy + p.yzz) * p.zyx);
  }

  void main() {
    // Rank zero is the latest birth. Keep its identity as it moves down the queue.
    float rank = float(gl_VertexID);
    float id = mod(newest - rank, 65536.0);
    float age = (phase + rank) * secondsPerSpark;
    float t = age / lifetime;
    vec3 a = seeds(id + 0.5);
    vec3 b = seeds(id + 73.1);
    float noisePhase = b.x * 6.2831853;

    // Three loose streams originate at the bronze inlays, with stray sparks all around.
    float sector = floor(a.x * 3.0) * (20.0 / 3.0);
    float spoke = b.y < 0.24 ? a.x * 20.0 : sector + 2.4 * (a.y - 0.5);
    float angle = floor(spoke + 0.5) * 0.3141593 + age * (1.72 + 0.38 * a.z);
    float lift = age * (0.77 + 0.34 * b.z);
    float spread = smoothstep(0.0, 0.7, age);
    float radius = 0.59 + 0.10 * (a.y - 0.5) + 0.34 * sin(min(lift, 3.0) * 1.04);
    vec3 pos = vec3(cos(angle) * radius, lift, sin(angle) * radius);
    vec3 eddy = sin(noisePhase + age * vec3(3.2, 4.3, 2.6) + pos.zxy * 2.1);
    pos += spread * (eddy * vec3(0.10, 0.035, 0.10) + age * (a - 0.5) * vec3(0.13, 0.03, 0.13));
    pos.x += wind * age;

    vec4 view = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * view;
    float diameter = mix(0.058, 0.18, b.y * b.y);
    float pixels = diameter * bufferHeight * 0.5 * projectionMatrix[1][1] / max(0.01, gl_Position.w);
    gl_PointSize = clamp(pixels, 6.0, 64.0);

    float presence = smoothstep(0.0, 0.055, t) * (1.0 - smoothstep(0.63, 1.0, t));
    float pulse = 0.5 + 0.5 * sin(age * (5.0 + a.y * 3.0) + noisePhase);
    glint = pow(pulse, 8.0) * b.y;
    vec3 gold = mix(vec3(1.0, 0.73, 0.22), vec3(1.0, 0.25, 0.025), 0.64 * t + 0.36 * a.z);
    radiance = gold * presence * (1.5 + 1.4 * pulse + 3.4 * glint) * min(1.0, pixels / 6.0);
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 radiance;
  varying float glint;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float d2 = dot(p, p);
    float core = exp2(-40.0 * d2);
    float halo = 0.075 * exp2(-6.0 * d2);
    float star = glint * 0.32 * exp2(-9.0 * d2 - 170.0 * min(p.x*p.x, p.y*p.y));
    // Premultiplied additive RGB, preserving the destination alpha for later passes.
    gl_FragColor = vec4(radiance * (core + halo + star), 0.0);
  }
`

export function createSparks() {
  const uniforms = {
    newest: { value: 0 },
    phase: { value: 0 },
    secondsPerSpark: { value: 0 },
    lifetime: { value: 1 },
    wind: { value: 0 },
    bufferHeight: { value: 1 },
  }
  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    premultipliedAlpha: true,
    blending: AdditiveBlending,
    toneMapped: false,
    depthWrite: false,
  })
  const geometry = new BufferGeometry()
  geometry.setDrawRange(0, 0)
  geometry.boundingSphere = new Sphere(new Vector3(0, 2.5, 0), 13)
  const object = new Points(geometry, material)
  object.name = 'Sword sparks'
  object.position.set(0.48, 0.88, 0.42)

  function update(time: number, rate: number, lifetime: number, wind: number, height: number) {
    // Include births before time zero. Only the emission clock changes on the CPU.
    const clock = time * rate + 0.5
    const newest = Math.floor(clock)
    const phase = clock - newest
    const count = Math.max(0, Math.ceil(rate * lifetime - phase))
    uniforms.newest.value = newest % 65536
    uniforms.phase.value = phase
    uniforms.secondsPerSpark.value = rate > 0 ? 1 / rate : 0
    uniforms.lifetime.value = lifetime
    uniforms.wind.value = wind
    uniforms.bufferHeight.value = height
    geometry.setDrawRange(0, count)
    return count
  }

  function dispose() {
    object.removeFromParent()
    geometry.dispose()
    material.dispose()
  }

  return { object, update, dispose }
}
