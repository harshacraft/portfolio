// Draws the Lanyard ID card faces and the strap on canvases, returned as data URLs.
import { profile, education } from '@/data'

const W = 1024
const H = 1440 // matches the Lanyard portrait card ratio (1.6 : 2.25)

const loadImg = (src: string) =>
  new Promise<HTMLImageElement | null>(res => {
    const i = new Image()
    i.onload = () => res(i)
    i.onerror = () => res(null)
    i.src = src
  })

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function baseCard(ctx: CanvasRenderingContext2D) {
  const g = ctx.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, '#16233f')
  g.addColorStop(1, '#0b1220')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
  // dot texture
  ctx.fillStyle = 'rgba(255,255,255,0.05)'
  for (let y = 24; y < H; y += 32) for (let x = 24; x < W; x += 32) ctx.fillRect(x, y, 3, 3)
  // glow
  const r = ctx.createRadialGradient(W * 0.85, H * 0.1, 0, W * 0.85, H * 0.1, 700)
  r.addColorStop(0, 'rgba(96,165,250,0.45)')
  r.addColorStop(1, 'rgba(96,165,250,0)')
  ctx.fillStyle = r
  ctx.fillRect(0, 0, W, H)
}

async function fontsReady() {
  try {
    await Promise.all([
      document.fonts.load('700 80px "Space Grotesk Variable"'),
      document.fonts.load('500 30px "JetBrains Mono Variable"'),
      document.fonts.load('500 30px "Inter Variable"'),
    ])
  } catch {
    /* fall back to system fonts */
  }
}

export async function makeBadge() {
  await fontsReady()
  const photo = await loadImg(profile.photo)

  // ---------- front ----------
  const f = document.createElement('canvas')
  f.width = W
  f.height = H
  const c = f.getContext('2d')!
  baseCard(c)

  // header row (below the strap slot)
  c.fillStyle = 'rgba(255,255,255,0.55)'
  c.font = '500 26px "JetBrains Mono Variable", monospace'
  c.fillText('PORTFOLIO · ACCESS PASS', 80, 250)
  c.textAlign = 'right'
  c.fillStyle = '#93c5fd'
  c.fillText('2027', W - 80, 250)
  c.textAlign = 'left'

  // photo
  const px = 80,
    py = 290,
    pw = W - 160,
    ph = 640
  c.save()
  roundRect(c, px, py, pw, ph, 36)
  c.clip()
  c.fillStyle = '#1a2436'
  c.fillRect(px, py, pw, ph)
  if (photo) {
    const s = Math.max(pw / photo.width, ph / photo.height)
    const w = photo.width * s
    const h = photo.height * s
    // bias crop toward the face (upper-middle of the photo)
    c.drawImage(photo, px + (pw - w) / 2 - pw * 0.06, py + (ph - h) * 0.25, w, h)
  }
  const fade = c.createLinearGradient(0, py + ph * 0.6, 0, py + ph)
  fade.addColorStop(0, 'rgba(8,14,28,0)')
  fade.addColorStop(1, 'rgba(8,14,28,0.75)')
  c.fillStyle = fade
  c.fillRect(px, py, pw, ph)
  c.restore()
  c.strokeStyle = 'rgba(255,255,255,0.12)'
  c.lineWidth = 3
  roundRect(c, px, py, pw, ph, 36)
  c.stroke()

  // name
  c.fillStyle = '#ffffff'
  c.font = '700 92px "Space Grotesk Variable", sans-serif'
  c.fillText('SK', 80, 1050)
  c.fillText('Harshavardhan', 80, 1145)

  // roles
  c.font = '500 32px "Inter Variable", sans-serif'
  c.fillStyle = '#bfdbfe'
  c.fillText(profile.roles.join('  ·  '), 80, 1210)

  // footer strip
  const strip = c.createLinearGradient(0, 0, W, 0)
  strip.addColorStop(0, '#3b82f6')
  strip.addColorStop(1, '#06b6d4')
  c.fillStyle = strip
  c.fillRect(0, H - 150, W, 150)
  c.fillStyle = '#0b1220'
  c.font = '600 30px "JetBrains Mono Variable", monospace'
  c.fillText(`${education.degree.split(' (')[0].toUpperCase()}`, 80, H - 85)
  c.font = '500 26px "JetBrains Mono Variable", monospace'
  c.fillText(`${education.specialisation.toUpperCase()} · ${education.short} · ${education.years}`, 80, H - 45)

  // ---------- back ----------
  const b = document.createElement('canvas')
  b.width = W
  b.height = H
  const k = b.getContext('2d')!
  baseCard(k)
  k.fillStyle = 'rgba(147,197,253,0.14)'
  k.font = '700 520px "Space Grotesk Variable", sans-serif'
  k.fillText('SK', 40, 820)

  k.fillStyle = '#ffffff'
  k.font = '700 64px "Space Grotesk Variable", sans-serif'
  k.fillText('Let’s build', 80, 980)
  k.fillText('something.', 80, 1055)

  k.font = '500 30px "JetBrains Mono Variable", monospace'
  const lines: [string, string][] = [
    ['mail', profile.email],
    ['in', 'linkedin.com/in/sk-harshavardhan'],
    ['gh', `github.com/${profile.githubHandle}`],
    ['loc', 'Chennai, India'],
  ]
  lines.forEach(([tag, val], i) => {
    const y = 1150 + i * 58
    k.fillStyle = '#93c5fd'
    k.fillText(tag.padEnd(5, ' '), 80, y)
    k.fillStyle = 'rgba(255,255,255,0.85)'
    k.fillText(val, 200, y)
  })
  k.fillStyle = 'rgba(255,255,255,0.4)'
  k.font = '500 24px "JetBrains Mono Variable", monospace'
  k.fillText('click the card to flip ↺', 80, 250)

  // ---------- strap ----------
  // width is an exact multiple of the label so the strap tiles seamlessly
  const s = document.createElement('canvas')
  const strapFont = '700 52px "Space Grotesk Variable", sans-serif'
  const label = 'SK HARSHAVARDHAN  ✦  '
  const m = s.getContext('2d')!
  m.font = strapFont
  const lw = m.measureText(label).width
  s.width = Math.ceil(lw * 2)
  s.height = 120
  const sc = s.getContext('2d')!
  sc.fillStyle = '#1e3a8a'
  sc.fillRect(0, 0, s.width, s.height)
  sc.fillStyle = 'rgba(255,255,255,0.92)'
  sc.font = strapFont
  sc.textBaseline = 'middle'
  sc.fillText(label, 0, s.height / 2 + 2)
  sc.fillText(label, lw, s.height / 2 + 2)

  return { front: f.toDataURL('image/jpeg', 0.92), back: b.toDataURL('image/jpeg', 0.92), strap: s.toDataURL('image/png') }
}
