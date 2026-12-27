/* Purely decorative background: a top hairline, two soft glows and a faint grid. */
export function FooterDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)',
        }}
      />
      <div className="absolute -left-60 top-20 size-[36rem] animate-liquid bg-brand/20 blur-[120px]" />
      <div className="absolute -right-48 bottom-10 size-[28rem] animate-liquid bg-sky/15 blur-[110px] [animation-delay:-4s]" />
    </div>
  )
}
