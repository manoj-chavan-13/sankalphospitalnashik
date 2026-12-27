export function FooterHeading({ children }) {
  return (
    <span className="flex items-center gap-3 text-base text-white">
      <span className="h-px w-6 bg-sky" />
      {children}
    </span>
  )
}
