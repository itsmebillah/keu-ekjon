interface Star {
  id: number
  size: number
  top: number
  left: number
  opacity: number
  duration: number
}

export default function FloatingStars() {
  const stars: Star[] = Array.from({ length: 36 }).map((_, i) => {
    const seeded = (i * 9301 + 49297) % 233280
    const value = seeded / 233280
    return {
      id: i,
      size: 1 + (i % 3),
      top: (value * 137) % 100,
      left: (value * 251) % 100,
      opacity: .25 + (i % 5) * .12,
      duration: 3 + (i % 5),
    }
  })

  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-pulse"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            top: `${star.top}%`,
            left: `${star.left}%`,
            opacity: star.opacity,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
