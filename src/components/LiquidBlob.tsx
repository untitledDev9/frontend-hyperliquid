interface LiquidBlobProps {
  className?: string
  color?: string
  delay?: string
}

function LiquidBlob({
  className = '',
  color = 'bg-emerald-400/20',
  delay = '0s',
}: LiquidBlobProps) {
  const mask = 'radial-gradient(circle, black 0%, transparent 70%)'

  return (
    <div
      aria-hidden
      className={`liquid-blob pointer-events-none absolute blur-3xl ${color} ${className}`}
      style={{
        animationDelay: delay,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  )
}

export default LiquidBlob
