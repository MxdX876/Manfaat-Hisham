export function BeamBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-background" />
      <div className="absolute left-1/2 top-[42%] h-[34vh] min-h-64 w-[22vw] min-w-48 -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-[#182cff]">
        <div className="absolute inset-[14%] bg-gradient-to-b from-[#ff2211] via-[#ff8a00] to-[#e7ff00]" />
        <div className="absolute -left-[12%] top-[20%] h-24 w-[124%] rounded-[50%] bg-black/65 blur-md" />
        <div className="absolute -bottom-[4%] left-[4%] h-24 w-[92%] rounded-[50%] border-[1.75rem] border-[#00d5ff]" />
        <div className="absolute bottom-[5%] left-[25%] h-16 w-1/2 bg-[#e7ff00]" />
      </div>
    </div>
  )
}
