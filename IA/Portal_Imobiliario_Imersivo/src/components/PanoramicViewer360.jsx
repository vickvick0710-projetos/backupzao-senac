import React, { useRef, useEffect, useState, useCallback } from 'react'
import { Compass, RotateCw, Smartphone, Glasses, Volume2, VolumeX, Sparkles } from 'lucide-react'

export default function PanoramicViewer360({
  imageSrc,
  title,
  zoomLevel = 1,
  onResetZoom
}) {
  const canvasRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [yaw, setYaw] = useState(0) // Rotação horizontal (graus)
  const [pitch, setPitch] = useState(0) // Rotação vertical (graus)
  const [gyroActive, setGyroActive] = useState(false)
  const [vrBoxMode, setVrBoxMode] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [gyroSupported, setGyroSupported] = useState(false)

  const lastPointerRef = useRef({ x: 0, y: 0 })
  const imageRef = useRef(null)
  const animFrameRef = useRef(null)
  const orientationRef = useRef({ alpha: 0, beta: 0, gamma: 0, active: false })

  // Carrega imagem panorâmica
  useEffect(() => {
    setImageLoaded(false)
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = imageSrc
    img.onload = () => {
      imageRef.current = img
      setImageLoaded(true)
    }
  }, [imageSrc])

  // Checa suporte a giroscópio no dispositivo
  useEffect(() => {
    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      setGyroSupported(true)
    }
  }, [])

  // Gerenciador de Giroscópio
  const toggleGyroscope = async () => {
    if (!gyroSupported) {
      alert('Giroscópio não disponível neste dispositivo.')
      return
    }

    // Suporte para permissão em iOS 13+
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const permission = await DeviceOrientationEvent.requestPermission()
        if (permission !== 'granted') {
          alert('Permissão de giroscópio negada.')
          return
        }
      } catch (err) {
        console.warn('Erro ao solicitar permissão de giroscópio:', err)
      }
    }

    setGyroActive((prev) => {
      const next = !prev
      orientationRef.current.active = next
      return next
    })
  }

  useEffect(() => {
    const handleDeviceOrientation = (event) => {
      if (!orientationRef.current.active) return
      const { beta, gamma } = event // beta: [-180,180], gamma: [-90,90]
      if (gamma !== null && beta !== null) {
        setYaw((prev) => (prev - gamma * 0.05) % 360)
        setPitch(Math.max(-75, Math.min(75, beta - 45)))
      }
    }

    if (gyroActive) {
      window.addEventListener('deviceorientation', handleDeviceOrientation)
    }
    return () => {
      window.removeEventListener('deviceorientation', handleDeviceOrientation)
    }
  }, [gyroActive])

  // Renderizador Panorâmico no Canvas (Cilíndrico / Equirretangular Leve)
  const renderPanorama = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !imageRef.current) return
    const ctx = canvas.getContext('2d')
    const img = imageRef.current

    const width = canvas.width
    const height = canvas.height
    if (width === 0 || height === 0) return

    ctx.clearRect(0, 0, width, height)

    const drawViewport = (vx, vy, vw, vh, offsetAngle = 0) => {
      ctx.save()
      ctx.beginPath()
      ctx.rect(vx, vy, vw, vh)
      ctx.clip()

      // Cálculo do deslocamento baseado no yaw e zoom
      const fovScale = zoomLevel
      const imgWidth = img.width
      const imgHeight = img.height

      // Normaliza o ângulo de 0 a 360
      const currentAngle = (yaw + offsetAngle) % 360
      const normYaw = currentAngle < 0 ? currentAngle + 360 : currentAngle

      // Mapeamento horizontal
      const pxPerDegree = (imgWidth * fovScale) / 360
      const srcCenterX = (normYaw / 360) * imgWidth
      const srcCenterY = (imgHeight / 2) - (pitch * (imgHeight / 180))

      const viewAspect = vw / vh
      const srcH = (imgHeight / fovScale) * 0.85
      const srcW = srcH * viewAspect

      // Desenha a fatia da imagem panorâmica com wrap-around contínuo de 360°
      let srcX = srcCenterX - srcW / 2
      let srcY = Math.max(0, Math.min(imgHeight - srcH, srcCenterY - srcH / 2))

      // Se sair da borda esquerda ou direita, desenha em duas partes para rotação contínua
      if (srcX < 0) {
        const wrapW = -srcX
        const cutPercent = wrapW / srcW
        ctx.drawImage(img, imgWidth - wrapW, srcY, wrapW, srcH, vx, vy, vw * cutPercent, vh)
        ctx.drawImage(img, 0, srcY, srcW - wrapW, srcH, vx + vw * cutPercent, vy, vw * (1 - cutPercent), vh)
      } else if (srcX + srcW > imgWidth) {
        const rightW = imgWidth - srcX
        const cutPercent = rightW / srcW
        ctx.drawImage(img, srcX, srcY, rightW, srcH, vx, vy, vw * cutPercent, vh)
        ctx.drawImage(img, 0, srcY, srcW - rightW, srcH, vx + vw * cutPercent, vy, vw * (1 - cutPercent), vh)
      } else {
        ctx.drawImage(img, srcX, srcY, srcW, srcH, vx, vy, vw, vh)
      }

      ctx.restore()
    }

    if (vrBoxMode) {
      // Modo VR Box: tela dividida estereoscópica com separação interpupilar
      const halfW = width / 2
      drawViewport(0, 0, halfW, height, -2) // Olho Esquerdo
      drawViewport(halfW, 0, halfW, height, 2) // Olho Direito

      // Linha divisória central e retículo VR
      ctx.fillStyle = '#000000'
      ctx.fillRect(halfW - 1.5, 0, 3, height)

      // Mira nos dois olhos
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.7)'
      ctx.lineWidth = 2
      ;[halfW / 2, halfW + halfW / 2].forEach((cx) => {
        ctx.beginPath()
        ctx.arc(cx, height / 2, 5, 0, Math.PI * 2)
        ctx.stroke()
      })
    } else {
      // Modo padrão tela cheia
      drawViewport(0, 0, width, height, 0)
    }
  }, [yaw, pitch, zoomLevel, vrBoxMode])

  // Loop de Animação
  useEffect(() => {
    let active = true
    const loop = () => {
      if (active) {
        renderPanorama()
        animFrameRef.current = requestAnimationFrame(loop)
      }
    }
    loop()
    return () => {
      active = false
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [renderPanorama])

  // Redimensionamento do Canvas
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current
      if (canvas && canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth
        canvas.height = canvas.parentElement.clientHeight
        renderPanorama()
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [renderPanorama])

  // Controles de Arraste (Mouse e Touch)
  const handlePointerDown = (e) => {
    setIsDragging(true)
    lastPointerRef.current = { x: e.clientX, y: e.clientY }
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    const dx = e.clientX - lastPointerRef.current.x
    const dy = e.clientY - lastPointerRef.current.y
    lastPointerRef.current = { x: e.clientX, y: e.clientY }

    const sensitivity = 0.25 / zoomLevel
    setYaw((prev) => (prev - dx * sensitivity) % 360)
    setPitch((prev) => Math.max(-75, Math.min(75, prev + dy * sensitivity)))
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  return (
    <div
      className="relative w-full h-full bg-black overflow-hidden select-none cursor-grab active:cursor-grabbing"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <canvas ref={canvasRef} role="img" aria-label={title} className="w-full h-full block" />

      {!imageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-ouro text-xs font-montserrat">
          <Sparkles className="w-5 h-5 animate-spin mr-2" />
          <span>Carregando ambiente tridimensional 360°...</span>
        </div>
      )}

      {/* Overlay com Dica de Arraste e Status */}
      <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 pointer-events-none">
        <div className="bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full text-[11px] text-areia font-montserrat flex items-center gap-2">
          <Compass className="w-3.5 h-3.5 text-ouro animate-spin" style={{ animationDuration: '10s' }} />
          <span>Arraste com o dedo ou mouse para girar 360°</span>
        </div>
        {gyroActive && (
          <span className="bg-emerald-600/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
            Giroscópio Ativo
          </span>
        )}
        {vrBoxMode && (
          <span className="bg-ouro text-oliva-dark text-[10px] font-bold px-2 py-0.5 rounded-full">
            Modo VR Box (Estereoscópico)
          </span>
        )}
      </div>

      {/* Barra Flutuante de Ferramentas WebXR & Giroscópio */}
      <div className="absolute top-4 right-4 flex items-center gap-2">
        {/* Ativar/Desativar Giroscópio no Smartphone */}
        <button
          type="button"
          onClick={toggleGyroscope}
          className={`px-3 py-1.5 rounded-full text-xs font-montserrat font-semibold flex items-center gap-1.5 backdrop-blur-md border transition-all ${
            gyroActive
              ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg'
              : 'bg-black/60 text-white/90 border-white/20 hover:bg-black/80'
          }`}
          title="Ativar Giroscópio (Movimente seu celular para olhar ao redor)"
        >
          <Smartphone className="w-3.5 h-3.5 text-ouro" />
          <span className="hidden sm:inline">Giroscópio</span>
        </button>

        {/* Modo Óculos VR Box (Cardboard) */}
        <button
          type="button"
          onClick={() => {
            const nextMode = !vrBoxMode
            setVrBoxMode(nextMode)
            if (nextMode && !gyroActive && gyroSupported) {
              toggleGyroscope()
            }
          }}
          className={`px-3 py-1.5 rounded-full text-xs font-montserrat font-semibold flex items-center gap-1.5 backdrop-blur-md border transition-all ${
            vrBoxMode
              ? 'bg-ouro text-oliva-dark border-white font-bold shadow-lg'
              : 'bg-black/60 text-white/90 border-white/20 hover:bg-black/80'
          }`}
          title="Modo Óculos VR Box (Encaixe no óculos VR para imersão estereoscópica)"
        >
          <Glasses className="w-3.5 h-3.5" />
          <span>VR Box</span>
        </button>
      </div>
    </div>
  )
}
