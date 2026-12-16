export default function BackgroundGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050508]"
    >
      <div className="bg-grid-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      <div
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.75) 0%, rgba(99,102,241,0.35) 45%, transparent 70%)',
        }}
      />

      <div
        className="absolute top-[30%] -right-32 h-[540px] w-[540px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.75) 0%, rgba(79,70,229,0.3) 50%, transparent 72%)',
        }}
      />

      <div
        className="absolute -bottom-48 left-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.65) 0%, rgba(124,58,237,0.35) 45%, transparent 72%)',
        }}
      />
    </div>
  )
}
