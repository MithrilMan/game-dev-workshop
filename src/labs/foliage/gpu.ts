import { DataTexture, LinearFilter, RedFormat, ShaderMaterial, WebGLRenderer, WebGLRenderTarget } from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Resolve white coverage over black. Only the resolved red channel is used for
// display, so framebuffer alpha and browser compositing cannot tint the result.
export function makeGPU(mask: Uint8Array, width: number, height: number) {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2', { antialias: false })
  if (!gl) return
  const supported: Int32Array = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA8, gl.SAMPLES)
  if (!supported?.length) return
  const renderer = new WebGLRenderer({ canvas, context: gl })
  const texture = new DataTexture(mask, width, height, RedFormat)
  texture.magFilter = texture.minFilter = LinearFilter
  texture.needsUpdate = true
  const material = new ShaderMaterial({
    alphaToCoverage: true,
    depthTest: false,
    depthWrite: false,
    uniforms: { mask: { value: texture }, shift: { value: 0 } },
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `
      uniform sampler2D mask;
      uniform float shift;
      void main() {
        vec2 size = vec2(textureSize(mask, 0));
        vec2 pixel = gl_FragCoord.xy;
        bool cutoff = pixel.x < size.x;
        pixel.x = mod(pixel.x, size.x) - shift;
        float a = texture2D(mask, pixel / size).r;
        if (cutoff && a < 0.5) discard;
        gl_FragColor = vec4(1., 1., 1., cutoff ? 1. : a);
      }`,
  })
  const quad = new FullScreenQuad(material)
  const rgba = new Uint8Array(width * 2 * height * 4)
  let target: WebGLRenderTarget | undefined
  return {
    render(shift: number, samples: number) {
      if (gl.isContextLost() || !supported.includes(samples)) return
      if (target?.samples !== samples) {
        target?.dispose()
        target = new WebGLRenderTarget(2 * width, height, { samples, depthBuffer: false })
      }
      material.uniforms.shift.value = shift
      renderer.setRenderTarget(target)
      if (
        gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE ||
        gl.getParameter(gl.SAMPLES) !== samples
      ) {
        renderer.setRenderTarget(null)
        return
      }
      quad.render(renderer)
      renderer.setRenderTarget(null)
      // The texture and readback use the same row order, including row zero.
      renderer.readRenderTargetPixels(target, 0, 0, 2 * width, height, rgba)
      return gl.isContextLost() ? undefined : rgba
    },
    dispose() {
      texture.dispose()
      target?.dispose()
      quad.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
