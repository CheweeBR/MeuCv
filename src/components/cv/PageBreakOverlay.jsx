export default function PageBreakOverlay({ breaks = [] }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {breaks.map((y, i) => (
        <div
          key={`${y}-${i}`}
          style={{ top: y }}
          className="absolute left-0 right-0 border-t border-dashed border-red-400/70"
        />
      ))}
    </div>
  )
}