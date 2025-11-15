interface SectionDividerProps {
  className?: string
}

export const SectionDivider = ({ className = '' }: SectionDividerProps) => (
  <div className={`h-px bg-zinc-200 ${className}`} />
)
