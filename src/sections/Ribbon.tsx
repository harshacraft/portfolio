import TextLoop from '@/components/reactbits/TextLoop/TextLoop'

/** Crossed ribbons between sections. The SVG is 1200x520, so it's cropped to a band. */
export default function Ribbon() {
  return (
    <div className="relative z-10 -my-6 h-[150px] overflow-hidden sm:h-[210px] md:h-[250px]" aria-hidden="true">
      <div className="absolute top-1/2 left-1/2 w-[max(100%,1000px)] -translate-x-1/2 -translate-y-1/2">
        <TextLoop
          text="Developer ✦ Graphic Designer ✦ AI Explorer ✦ Open to Internships"
          shape="line"
          speed={80}
          separator="✦"
          tilt={-4}
          cross
          crossAngle={9}
          crossColor="#1e1b4b"
          fontSize={30}
          fontWeight={700}
          letterSpacing={3}
          uppercase
          ribbon
          ribbonColor="#4f46e5"
          ribbonWidth={58}
          edgeFade={0}
          draggable
          scrollBoost={0.6}
          pauseOnHover={false}
        />
      </div>
    </div>
  )
}
