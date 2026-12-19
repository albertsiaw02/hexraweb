import { MeshGradient } from '@paper-design/shaders-react'

export function ShaderBackdrop() {
  return (
    <div className="shader-backdrop" aria-hidden="true">
      <MeshGradient
        className="shader-backdrop-mesh"
        colors={['#EAF5FF', '#A2D2FF', '#3898EC', '#0B4F9F', '#48CDE0']}
        speed={0.22}
        distortion={0.48}
        swirl={0.18}
        grainMixer={0.12}
      />
      <div className="shader-backdrop-wash" />
    </div>
  )
}
