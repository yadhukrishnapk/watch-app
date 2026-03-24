export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-medium tracking-wide rounded-md bg-primary-500/10 text-primary-500 ${className}`}
    >
      {children}
    </span>
  )
}
