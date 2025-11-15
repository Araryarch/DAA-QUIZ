interface ActionButtonProps {
  variant?: 'primary' | 'secondary'
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
}

export const ActionButton = ({
  variant = 'secondary',
  disabled = false,
  onClick,
  children,
}: ActionButtonProps) => {
  const variantClasses = {
    primary:
      'bg-zinc-900 text-white hover:bg-zinc-800 focus:ring-2 focus:ring-zinc-900',
    secondary:
      'bg-white border border-zinc-300 text-zinc-700 hover:bg-zinc-50 focus:ring-2 focus:ring-zinc-900',
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors outline-none ${variantClasses[variant]} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
    >
      {children}
    </button>
  )
}
