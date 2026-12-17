// Lightweight illustrated previews for each project (no screenshots needed).
// Data shown inside is illustrative UI, not real figures.
import type { ReactNode } from 'react'

function Frame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="theme-dark overflow-hidden rounded-2xl border border-line-strong bg-[#100c2a] shadow-2xl shadow-indigo-900/25">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[10px] text-muted">{url}</span>
      </div>
      {children}
    </div>
  )
}

export function EarthMock() {
  const bars = [38, 52, 47, 61, 58, 72, 66, 80, 74, 69, 84, 77]
  return (
    <Frame url="earth-tekniks · monitoring dashboard">
      <div className="space-y-3 p-4 text-[10px]">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-semibold text-ink">Site Monitor</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-0.5 font-mono text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" style={{ animation: 'pulse-dot 1.4s infinite' }} />
            LIVE · auto-refresh 5s
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: 'Moisture', v: '62%', p: 62, c: '#e879f9' },
            { k: 'Gauge temp', v: '34°C', p: 48, c: '#f59e0b' },
            { k: 'Devices', v: '8/8 OK', p: 100, c: '#34d399' },
          ].map(g => (
            <div key={g.k} className="rounded-xl border border-line bg-white/[0.02] p-2.5">
              <div className="text-muted">{g.k}</div>
              <div className="mt-1 font-display text-base font-semibold text-ink">{g.v}</div>
              <div className="mt-2 h-1 overflow-hidden rounded bg-white/5">
                <div className="h-full rounded" style={{ width: `${g.p}%`, background: g.c }} />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-line bg-white/[0.02] p-3">
          <div className="mb-2 flex justify-between text-muted">
            <span>Moisture · last 12h</span>
            <span className="font-mono">Chart.js</span>
          </div>
          <div className="flex h-20 items-end gap-1.5">
            {bars.map((b, i) => (
              <div
                key={i}
                className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-fuchsia-500/40 to-fuchsia-300"
                style={{ height: `${b}%`, animation: `bar-rise 1.2s ${i * 0.05}s cubic-bezier(.22,1,.36,1) both` }}
              />
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-line font-mono">
          {[
            ['DEV-03', 'Moisture', '61.8%', 'OK'],
            ['DEV-07', 'Temp', '35.2°C', 'WARN'],
          ].map(r => (
            <div key={r[0]} className="grid grid-cols-4 border-b border-line px-3 py-1.5 text-muted last:border-0">
              {r.map((c, i) => (
                <span key={i} className={i === 3 ? (c === 'OK' ? 'text-emerald-300' : 'text-amber-300') : ''}>
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

export function VelMock() {
  return (
    <Frame url="veldistributors.com">
      <div className="p-4">
        <div className="flex items-center justify-between text-[10px] text-muted">
          <span className="font-display text-sm font-bold text-ink">VEL</span>
          <div className="flex gap-3">
            <span>Products</span>
            <span>Services</span>
            <span>About</span>
            <span className="rounded-full bg-amber-400 px-2 text-black">Contact</span>
          </div>
        </div>
        <div className="mt-5 rounded-xl bg-gradient-to-br from-amber-500/25 via-orange-500/10 to-transparent p-5">
          <div className="h-3 w-3/5 rounded bg-white/80" />
          <div className="mt-2 h-3 w-2/5 rounded bg-white/50" />
          <div className="mt-3 h-1.5 w-4/5 rounded bg-white/15" />
          <div className="mt-1 h-1.5 w-3/5 rounded bg-white/15" />
          <div className="mt-4 h-5 w-20 rounded-full bg-amber-400/90" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {['from-sky-500/30', 'from-emerald-500/30', 'from-rose-500/30'].map((g, i) => (
            <div key={i} className={`rounded-lg border border-line bg-gradient-to-b ${g} to-transparent p-2`}>
              <div className="aspect-[4/3] rounded bg-white/5" />
              <div className="mt-2 h-1.5 w-3/4 rounded bg-white/30" />
              <div className="mt-1 h-1.5 w-1/2 rounded bg-white/15" />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

export function MackMock() {
  const days = Array.from({ length: 21 }, (_, i) => i + 8)
  return (
    <Frame url="mack-sparkle-glow.lovable.app">
      <div className="grid grid-cols-[0.9fr_1.1fr] gap-3 p-4 text-[10px]">
        <div className="space-y-2">
          <div className="font-display text-sm font-semibold text-ink">Choose a service</div>
          {[
            ['Bridal makeup', '3 hr'],
            ['Hair spa', '60 min'],
            ['Facial', '45 min'],
          ].map(([s, p], i) => (
            <div
              key={s}
              className={`flex justify-between rounded-lg border px-2.5 py-2 ${
                i === 1 ? 'border-pink-400/60 bg-pink-400/10 text-ink' : 'border-line text-muted'
              }`}
            >
              <span>{s}</span>
              <span className="font-mono">{p}</span>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-line p-2.5">
          <div className="mb-2 flex justify-between text-muted">
            <span className="text-ink">December</span>
            <span>‹ ›</span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {days.map(d => (
              <span
                key={d}
                className={`rounded py-1 ${d === 17 ? 'bg-pink-400 font-semibold text-black' : d < 12 ? 'text-white/20' : 'text-muted'}`}
              >
                {d}
              </span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {['10:00', '11:30', '2:00'].map((t, i) => (
              <span key={t} className={`rounded border py-1 text-center ${i === 1 ? 'border-pink-400 text-pink-300' : 'border-line text-muted'}`}>
                {t}
              </span>
            ))}
          </div>
          <div className="mt-2 rounded-md bg-gradient-to-r from-pink-500 to-fuchsia-500 py-1.5 text-center font-semibold text-white">
            Book appointment
          </div>
        </div>
      </div>
    </Frame>
  )
}
