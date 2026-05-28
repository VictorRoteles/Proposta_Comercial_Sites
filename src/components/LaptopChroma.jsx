import { useEffect, useRef } from 'react'

const VERT = `
  attribute vec2 a_pos;
  attribute vec2 a_uv;
  varying vec2 v_uv;
  void main() {
    v_uv = a_uv;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAG = `
  precision mediump float;
  uniform sampler2D u_mockup;
  uniform sampler2D u_site;
  varying vec2 v_uv;

  void main() {
    vec4 m = texture2D(u_mockup, v_uv);
    vec4 s = texture2D(u_site,   v_uv);

    // chroma key: isolate green screen
    float greenness = m.g - max(m.r, m.b);
    float key = clamp((greenness - 0.15) / 0.25, 0.0, 1.0);

    // spill suppression on edges
    vec4 deSpill = m;
    deSpill.g = min(m.g, max(m.r, m.b));

    gl_FragColor = mix(deSpill, s, key);
  }
`

function createShader(gl, type, src) {
  const sh = gl.createShader(type)
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  return sh
}

function createProgram(gl) {
  const prog = gl.createProgram()
  gl.attachShader(prog, createShader(gl, gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, createShader(gl, gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  return prog
}

function createTexture(gl) {
  const tex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  return tex
}

function uploadVideo(gl, tex, video) {
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video)
}

export default function LaptopChroma({ mockupSrc, siteSrc, onLidClosed }) {
  const canvasRef  = useRef(null)
  const mockupVid  = useRef(null)
  const siteVid    = useRef(null)
  const glState    = useRef(null)
  const rafRef     = useRef(null)
  const pendingSite = useRef(null)
  const isSwapping  = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas.getContext('webgl', { alpha: false })
    if (!gl) return

    canvas.width  = 1280
    canvas.height = 720

    const prog = createProgram(gl)
    gl.useProgram(prog)

    // fullscreen quad
    const verts = new Float32Array([
      -1,-1, 0,1,
       1,-1, 1,1,
      -1, 1, 0,0,
       1, 1, 1,0,
    ])
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW)

    const aPos = gl.getAttribLocation(prog, 'a_pos')
    const aUv  = gl.getAttribLocation(prog, 'a_uv')
    gl.enableVertexAttribArray(aPos)
    gl.enableVertexAttribArray(aUv)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0)
    gl.vertexAttribPointer(aUv,  2, gl.FLOAT, false, 16, 8)

    const texMockup = createTexture(gl)
    const texSite   = createTexture(gl)

    const uMockup = gl.getUniformLocation(prog, 'u_mockup')
    const uSite   = gl.getUniformLocation(prog, 'u_site')
    gl.uniform1i(uMockup, 0)
    gl.uniform1i(uSite,   1)

    glState.current = { gl, texMockup, texSite }

    // mockup video
    const mv = document.createElement('video')
    mv.src         = mockupSrc
    mv.loop        = true
    mv.muted       = true
    mv.playsInline = true
    mv.crossOrigin = 'anonymous'
    mv.play().catch(() => {})
    mockupVid.current = mv

    // site video
    const sv = document.createElement('video')
    sv.src         = siteSrc
    sv.loop        = true
    sv.muted       = true
    sv.playsInline = true
    sv.crossOrigin = 'anonymous'
    sv.play().catch(() => {})
    siteVid.current = sv

    // detect "lid closed" moment: sample center pixel brightness
    // We use a small readback to avoid full-frame CPU hit
    const detectCanvas = document.createElement('canvas')
    detectCanvas.width = 8; detectCanvas.height = 8
    const detectCtx = detectCanvas.getContext('2d')

    let lastClosed = false

    function loop() {
      const { gl, texMockup, texSite } = glState.current

      if (mv.readyState >= 2) {
        gl.activeTexture(gl.TEXTURE0)
        uploadVideo(gl, texMockup, mv)
      }
      if (sv.readyState >= 2) {
        gl.activeTexture(gl.TEXTURE1)
        uploadVideo(gl, texSite, sv)
      }

      gl.viewport(0, 0, 1280, 720)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

      // detect lid closed: sample center of mockup video
      if (mv.readyState >= 2) {
        detectCtx.drawImage(mv, 0, 0, 8, 8)
        const px = detectCtx.getImageData(3, 3, 2, 2).data
        // average brightness of center pixels
        const brightness = (px[0] + px[1] + px[2] + px[4] + px[5] + px[6]) / 6
        const isClosed = brightness < 30 // very dark = lid closed

        if (isClosed && !lastClosed) {
          // lid just closed — swap site video if pending
          if (pendingSite.current) {
            sv.src = pendingSite.current
            sv.play().catch(() => {})
            pendingSite.current = null
          }
          if (onLidClosed) onLidClosed()
        }
        lastClosed = isClosed
      }

      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafRef.current)
      mv.pause(); mv.src = ''
      sv.pause(); sv.src = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mockupSrc])

  // when siteSrc changes, queue the swap for the next lid-close moment
  useEffect(() => {
    const sv = siteVid.current
    if (!sv) return
    // queue it — the render loop will pick it up at the dark frame
    pendingSite.current = siteSrc
  }, [siteSrc])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  )
}
