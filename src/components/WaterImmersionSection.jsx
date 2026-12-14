import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IMMERSION_MODES, WATER_IMMERSION_IMAGE } from '../data/studioData'

const IMPACT_U = 0.401
const IMPACT_V = 0.652

const VERT_SRC = `#version 300 es
in vec2 aPos;
out vec2 vScreenUv;

void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
  vScreenUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
}
`

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vScreenUv;

uniform sampler2D uTex;
uniform vec2 uViewport;
uniform float uImgAspect;
uniform float uPanX;
uniform float uTime;

out vec4 outColor;

// Exact 20-vertex inner water meniscus & rim boundary in [0..1] UV space of water-immersion.jpg
// Kept ~4px inside the white rim so the rim itself remains 100% stationary
const int NUM_PTS = 20;
const vec2 WATER_POLY[20] = vec2[20](
  vec2(0.000, 0.758),
  vec2(0.090, 0.694),
  vec2(0.185, 0.634),
  vec2(0.285, 0.578),
  vec2(0.385, 0.534),
  vec2(0.495, 0.498),
  vec2(0.600, 0.480),
  vec2(0.710, 0.480),
  vec2(0.810, 0.502),
  vec2(0.878, 0.538),
  vec2(0.912, 0.580),
  vec2(0.888, 0.634),
  vec2(0.832, 0.714),
  vec2(0.758, 0.802),
  vec2(0.665, 0.900),
  vec2(0.572, 1.000),
  vec2(0.232, 1.000),
  vec2(0.158, 0.922),
  vec2(0.075, 0.838),
  vec2(0.000, 0.766)
);

// Exact signed distance to WATER_POLY (negative inside water, positive outside)
float waterPolySd(vec2 p) {
  float d = dot(p - WATER_POLY[0], p - WATER_POLY[0]);
  float s = 1.0;
  for (int i = 0, j = NUM_PTS - 1; i < NUM_PTS; j = i, i++) {
    vec2 e = WATER_POLY[j] - WATER_POLY[i];
    vec2 w = p - WATER_POLY[i];
    vec2 b = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d = min(d, dot(b, b));
    bvec3 cond = bvec3(
      p.y >= WATER_POLY[i].y,
      p.y < WATER_POLY[j].y,
      e.x * w.y > e.y * w.x
    );
    if (all(cond) || all(not(cond))) s *= -1.0;
  }
  return s * sqrt(d);
}

float getWaterMask(vec2 p) {
  // Quick bounding box rejection
  if (p.y < 0.472 || p.x > 0.92) return 0.0;
  float sd = waterPolySd(p);
  return 1.0 - smoothstep(-0.008, 0.001, sd);
}

float getStreamMask(vec2 p) {
  // Strict bounding box around the faucet water stream (spout lip 0.270 -> impact 0.652)
  if (p.y < 0.268 || p.y > 0.656 || p.x < 0.345 || p.x > 0.414) return 0.0;

  float t = clamp((p.y - 0.269) / (0.652 - 0.269), 0.0, 1.0);
  float centerX = mix(0.3635, 0.401, t);
  float halfW = mix(0.0118, 0.0044, t);

  float horiz = 1.0 - smoothstep(halfW - 0.0022, halfW + 0.0008, abs(p.x - centerX));
  float vert = smoothstep(0.269, 0.278, p.y) * (1.0 - smoothstep(0.642, 0.654, p.y));
  return horiz * vert;
}

void main() {
  float vpAspect = uViewport.x / max(uViewport.y, 1.0);
  vec2 uv = vScreenUv;
  if (vpAspect > uImgAspect) {
    float scaleY = uImgAspect / vpAspect;
    uv.y = (uv.y - 0.5) * scaleY + 0.5;
  } else {
    float scaleX = vpAspect / uImgAspect;
    uv.x = (uv.x - 0.5) * scaleX + 0.5 + uPanX;
    uv.x = clamp(uv.x, 0.0, 1.0);
  }

  float waterMask = getWaterMask(uv);
  float streamMask = getStreamMask(uv);

  // Pixel-exact passthrough outside the water & stream: faucet, tub rim, wall, window stay 100% static
  if (waterMask <= 0.001 && streamMask <= 0.001) {
    outColor = texture(uTex, uv);
    return;
  }

  vec4 color = texture(uTex, uv);

  // 1. Bathtub Water Surface: concentric outward ripples + gentle ambient waves + subtle reflections
  if (waterMask > 0.001) {
    vec2 impact = vec2(${IMPACT_U}, ${IMPACT_V});
    vec2 d = uv - impact;
    vec2 ell = vec2(d.x, d.y * 2.4);
    float dist = length(ell);

    // Outgoing concentric ripples radiating from stream impact point
    float rippleAtten = exp(-dist * 5.0) * smoothstep(0.0, 0.022, dist);
    float ripple1 = sin(dist * 92.0 - uTime * 7.6) * rippleAtten;
    float ripple2 = sin(dist * 52.0 - uTime * 5.0 + 1.3) * exp(-dist * 3.2);

    // Gentle ambient water waves across the tub surface
    float waveA = sin(uv.x * 30.0 + uv.y * 17.0 - uTime * 2.0);
    float waveB = cos(uv.x * 20.0 - uv.y * 27.0 + uTime * 1.55);
    float waveC = sin((uv.x + uv.y * 1.25) * 42.0 - uTime * 2.9) * 0.45;

    vec2 radialDir = dist > 0.0005 ? normalize(ell) : vec2(0.0);
    vec2 disp = radialDir * (ripple1 * 0.0038 + ripple2 * 0.0020)
              + vec2(waveA * 0.0016 + waveC * 0.0009, waveB * 0.0012);

    // Keep underwater circular drain crisp under subtle surface refraction
    float drainDist = length((uv - vec2(0.506, 0.90)) / vec2(0.036, 0.044));
    float drainDamp = mix(0.25, 1.0, smoothstep(0.65, 1.35, drainDist));

    // Only sample displaced pixels inside the water mask so no white rim pixels ever bleed
    vec2 candUv = clamp(uv + disp * waterMask * drainDamp, 0.0, 1.0);
    float candInWater = getWaterMask(candUv);
    vec2 safeUv = mix(uv, candUv, candInWater);

    vec4 waterSample = texture(uTex, safeUv);

    // Subtle specular sunlight reflections & caustic shimmer on wave crests
    float crest = max(0.0, ripple1 * 0.58 + waveA * 0.25 + waveC * 0.25);
    float glint = pow(crest, 2.3) * 0.085 * waterMask;
    float impactGlow = exp(-dist * 36.0) * (0.06 + 0.05 * sin(uTime * 11.5)) * waterMask;

    waterSample.rgb += vec3(glint + impactGlow, glint + impactGlow, glint * 0.94 + impactGlow);
    color = mix(color, waterSample, waterMask);
  }

  // 2. Pouring Faucet Water Stream: dual-phase seamless downward flow advection
  if (streamMask > 0.001) {
    vec2 flowDir = normalize(vec2(0.0375, 0.383));
    float p1 = fract(uTime * 1.75);
    float p2 = fract(uTime * 1.75 + 0.5);

    float w1 = 1.0 - abs(2.0 * p1 - 1.0);
    float w2 = 1.0 - abs(2.0 * p2 - 1.0);

    float wobble1 = sin(uv.y * 85.0 - uTime * 22.0) * 0.0011;
    float wobble2 = sin(uv.y * 85.0 - uTime * 22.0 + 3.14159) * 0.0011;

    vec2 uv1 = uv - flowDir * (p1 * 0.048) + vec2(wobble1, 0.0);
    vec2 uv2 = uv - flowDir * (p2 * 0.048) + vec2(wobble2, 0.0);

    uv1.y = clamp(uv1.y, 0.272, 0.650);
    uv2.y = clamp(uv2.y, 0.272, 0.650);

    vec4 s1 = texture(uTex, uv1);
    vec4 s2 = texture(uTex, uv2);
    vec4 flowingStream = (s1 * w1 + s2 * w2) / max(w1 + w2, 0.001);

    float streak = pow(max(0.0, sin(uv.y * 56.0 - uTime * 20.0)), 6.0) * 0.075;
    flowingStream.rgb += vec3(streak, streak * 0.98, streak * 0.92);

    color = mix(color, flowingStream, streamMask);
  }

  outColor = color;
}
`

function compileShader(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s)
    return null
  }
  return s
}

export default function WaterImmersionSection() {
  const [activeMode, setActiveMode] = useState(0)
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const gl = canvas.getContext('webgl2', { alpha: false, antialias: true })
    if (!gl) return

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) return

    const program = gl.createProgram()
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return

    const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    const vbo = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW)

    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uTex = gl.getUniformLocation(program, 'uTex')
    const uViewport = gl.getUniformLocation(program, 'uViewport')
    const uImgAspect = gl.getUniformLocation(program, 'uImgAspect')
    const uPanX = gl.getUniformLocation(program, 'uPanX')
    const uTime = gl.getUniformLocation(program, 'uTime')

    const mainTex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, mainTex)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([27, 25, 23, 255])
    )

    let imgReady = false
    let imgAspect = 16 / 9
    let animTime = 0
    let lastTs = null
    let rafId = null
    let inView = false

    const renderFrame = (timeSec) => {
      if (!imgReady) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const vw = canvas.clientWidth || window.innerWidth
      const vh = canvas.clientHeight || 520
      const tw = Math.round(vw * dpr)
      const th = Math.round(vh * dpr)
      if (canvas.width !== tw || canvas.height !== th) {
        canvas.width = tw
        canvas.height = th
      }

      // On portrait/narrow screens (< 768px), shift framing left within safe cover bounds so faucet + stream + tub stay centered with zero edge clamping
      const vpAspect = vw / Math.max(vh, 1)
      const maxPan = Math.max(0, (1 - Math.min(1, vpAspect / imgAspect)) * 0.5)
      const panX = vw < 768 ? -Math.min(0.14, maxPan) : 0.0

      gl.viewport(0, 0, tw, th)
      gl.useProgram(program)
      gl.bindVertexArray(vao)

      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, mainTex)
      gl.uniform1i(uTex, 0)

      gl.uniform2f(uViewport, vw, vh)
      gl.uniform1f(uImgAspect, imgAspect)
      gl.uniform1f(uPanX, panX)
      gl.uniform1f(uTime, timeSec)

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const tick = (ts) => {
      if (!inView) {
        rafId = null
        lastTs = null
        return
      }
      if (lastTs !== null) {
        animTime += Math.min((ts - lastTs) / 1000, 0.05)
      }
      lastTs = ts
      renderFrame(animTime)
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (!rafId && inView && imgReady) {
        lastTs = null
        rafId = requestAnimationFrame(tick)
      }
    }

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
      lastTs = null
    }

    const img = new Image()
    img.onload = () => {
      imgAspect = img.naturalWidth / Math.max(img.naturalHeight, 1)
      gl.bindTexture(gl.TEXTURE_2D, mainTex)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      imgReady = true
      renderFrame(animTime)
      startLoop()
    }
    img.src = WATER_IMMERSION_IMAGE

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting)
        if (inView) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.05 }
    )
    io.observe(section)

    const resizeObs = new ResizeObserver(() => renderFrame(animTime))
    resizeObs.observe(canvas)

    return () => {
      stopLoop()
      io.disconnect()
      resizeObs.disconnect()
      gl.deleteTexture(mainTex)
      gl.deleteBuffer(vbo)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(program)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-[60vh] sm:h-[68vh] md:h-[78vh] w-full overflow-hidden bg-[#1B1917]"
    >
      {/* Stationary background scene with WebGL2 live water-only flow & ripples */}
      <canvas
        ref={canvasRef}
        aria-label="Laminar water flow in stone resin bathtub"
        className="absolute inset-0 h-full w-full block"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />

      {/* Subtle Mode Caption & 4 Horizontal Pill Indicators */}
      <div className="absolute bottom-7 left-0 right-0 z-20 flex flex-col items-center px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={IMMERSION_MODES[activeMode].id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mb-4 max-w-md"
          >
            <span className="block text-[9px] tracking-[0.34em] uppercase text-white/80 mb-1">
              {IMMERSION_MODES[activeMode].label}
            </span>
            <p className="text-xs sm:text-[13px] font-light text-white/90 leading-relaxed">
              {IMMERSION_MODES[activeMode].caption}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-2.5">
          {IMMERSION_MODES.map((mode, idx) => (
            <button
              key={mode.id}
              onClick={() => setActiveMode(idx)}
              aria-label={mode.label}
              className={`h-[3px] rounded-full transition-all duration-400 cursor-pointer ${
                activeMode === idx
                  ? 'w-8 bg-white'
                  : 'w-4 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
